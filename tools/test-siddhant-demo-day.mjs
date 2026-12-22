import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = rel => readFileSync(new URL("../" + rel, import.meta.url), "utf8");
const source = read("src/engine/runtime/siddhant-demo-day.js");

test("Siddhant uses 5.2s DEMO DAY KEYNOTE with zero star references", () => {
  assert.doesNotMatch(source, /shooting[-_ ]star|siddhantStar/i);
  assert.match(source, /end:\s*5\.2/);
  const profile = read("src/engine/runtime/02-audio-stage-and-character-setup.js");
  assert.match(profile, /superName:"DEMO DAY KEYNOTE"/);
  assert.doesNotMatch(profile, /SHOOTING STAR/);
  const commentary = read("src/engine/runtime/07-commentary-and-effects.js");
  assert.match(commentary, /DEMO DAY KEYNOTE!/);
  assert.doesNotMatch(commentary, /SHOOTING STAR!/);
});

test("Siddhant super duration is 5-6s with parry window and cleanup", () => {
  assert.ok(source.includes("superMoveRegistry.siddhant = SiddhantKeynote"));
  assert.ok(source.includes("parryOpen()"));
  assert.ok(source.includes("disposeSiddhantTree(this.root)"));
  const timingMatch = source.match(/SIDDHANT_KEYNOTE\s*=\s*Object\.freeze\(\{([^}]+)\}\)/);
  assert.ok(timingMatch);
  const end = Number(timingMatch[1].match(/end:\s*([\d.]+)/)[1]);
  const parry = Number(timingMatch[1].match(/parry:\s*([\d.]+)/)[1]);
  const hit = Number(timingMatch[1].match(/hit:\s*([\d.]+)/)[1]);
  assert.ok(end >= 5 && end <= 6, `expected 5-6s super, got ${end}s`);
  assert.ok(parry < hit && hit < end);
});

test("e16683e animation/physics files restored without PR #6 director or motion pack", () => {
  const files = read("src/engine/files.json");
  assert.match(files, /siddhant-demo-day\.js/);
  assert.doesNotMatch(files, /super-director|fighter-kit|fighter-motion|motion-pack|sound-cues|fight-feel|long-supers|siddhant-shooting-star|fighters\//);
  const online = read("src/engine/chunks/rooms.js");
  assert.match(online, /0\.peerjs\.com/);
  assert.match(online, /\/api\/ice/);
});
