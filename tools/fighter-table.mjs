// Plays every super once and writes its real phase times into docs/fighters.md.
//   node tools/fighter-table.mjs --write
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {LOCAL_FIGHTERS} from '../src/engine/rules/local-lineup.js';
import {loadEngine, startBattle, battleParts, root} from './headless-engine.mjs';

export const docsFile = root + 'docs/fighters.md';
const marks = ['<!-- phases:start -->', '<!-- phases:end -->'];

/** Frame counts from the real 60 Hz match: when each act starts, when a parry works, when the hit lands. */
export async function measureSuper(engine, id, side = 0) {
  const rival = id === 'hetav' ? 'tushar' : 'hetav';
  const match = await startBattle(engine, ...(side ? [rival, id] : [id, rival])), {battle} = match, target = battle.fighters[1 - side];
  match.tick(5);
  battle.triggerSuper(side, false);
  const move = battle.superMove, open = [];
  let frames = 0, hit = null;
  while (battle.phase === 'super' && frames < 1500) {
    const hp = target.hp;
    match.tick();
    frames++;
    if (move.parryOpen()) open.push(frames);
    if (hit === null && target.hp < hp) hit = frames;
  }
  battle.dispose();
  return {frames, hit, parryFrom: open[0], parryTo: open.at(-1), open: open.length};
}

export async function phaseTable(engine = loadEngine([...battleParts, 'fighterProfiles'])) {
  const at = frames => (frames / 60).toFixed(2), rows = [];
  for (const id of LOCAL_FIGHTERS) {
    const [, two, three] = engine.superPhases(engine.fighterKits[id]), m = await measureSuper(engine, id);
    const last = m.frames / 60 - engine.fighterKits[id].super.acts[2].reduce((sum, beat) => sum + beat.for, 0);
    rows.push(`| ${id} | ${engine.fighterProfiles[id].superName} | 0.00 | ${two.toFixed(2)} | ${three.toFixed(2)} | ${at(m.parryFrom)}–${at(m.parryTo)} | ${at(m.hit)} | ${last.toFixed(2)} | ${at(m.frames)} |`);
  }
  return ['| Fighter | Super | Act I | Act II | Act III | Parry window | Hit | Act IV | End |', '| --- | --- | --: | --: | --: | --: | --: | --: | --: |', ...rows].join('\n');
}
export const writtenTable = () => fs.readFileSync(docsFile, 'utf8').replaceAll('\r\n', '\n').split(marks[0])[1].split(marks[1])[0].trim();

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const table = await phaseTable();
  if (process.argv.includes('--write')) {
    const [head, rest] = fs.readFileSync(docsFile, 'utf8').split(marks[0]);
    fs.writeFileSync(docsFile, head + marks[0] + '\n' + table + '\n' + marks[1] + rest.split(marks[1])[1]);
  }
  console.log(table);
}
