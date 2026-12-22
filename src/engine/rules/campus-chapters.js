// Campus story mode: chapter content and progress rules. No DOM or engine
// state in here, so the whole campaign can be tested in Node.
const fight = (id, level, line) => Object.freeze({id, level, line});
const chapter = entry => Object.freeze({...entry, fights: Object.freeze(entry.fights)});

// `standIn` takes a slot when the player has picked that slot's fighter.
// It must not be one of the chapter's own fighters.
export const CHAPTERS = Object.freeze([
  chapter({
    id: 'first-bell', title: 'FIRST BELL', stage: 'pcce', standIn: 'nikhil',
    intro: 'New semester, new rivalries. Three classmates have claimed the courtyard before the first lecture. Take it back.',
    outro: 'The courtyard is yours, and word is already spreading to the canteen.',
    fights: [
      fight('deepam_schoolboy', 'easy', 'He brought every textbook on the list, and he throws them.'),
      fight('ayush', 'easy', 'His assignment is due today. He would rather fight.'),
      fight('hrushikesh', 'easy', 'A complaint about you is already in the system.'),
    ],
  }),
  chapter({
    id: 'canteen-rush', title: 'CANTEEN RUSH', stage: 'pcce', standIn: 'deepam_schoolboy',
    intro: 'One plate left, four hungry fighters. The lunch queue is about to be settled outside.',
    outro: 'Lunch is served. The sports crowd wants to see you at the pool next.',
    fights: [
      fight('nikhil', 'easy', 'Finish your chai first. He certainly will.'),
      fight('rishi', 'normal', 'Extra ghee, and no mercy.'),
      fight('sarthak', 'normal', 'Keep an ear out for a teal Maruti 800.'),
    ],
  }),
  chapter({
    id: 'pool-party', title: 'POOL PARTY', stage: 'pool', standIn: 'sarthak',
    intro: 'Sports week moves to the swimming pool. The deck is wet, the stands are full and the athletes are warmed up.',
    outro: 'You made a splash. The fest committee has put your name on the main stage.',
    fights: [
      fight('akash', 'normal', 'Bowled out this morning, and still holding the bat.'),
      fight('taksh', 'normal', 'He has found a way to dunk at a swimming pool.'),
      fight('shishir', 'normal', 'Fifty kilos of dumbbell. Stay clear of the deep end.'),
      fight('siddhant', 'normal', 'The newest name on the roster. Watch for the shooting star.'),
    ],
  }),
  chapter({
    id: 'fest-week', title: 'FEST WEEK', stage: 'pcce', standIn: 'taksh',
    intro: 'The fest is on, and the headline slot is still open. Three acts want it as much as you do.',
    outro: 'The crowd wants an encore. The tech club wants a rematch on its own terms.',
    fights: [
      fight('abhishek', 'normal', 'Greeting first. Goodies next. Then the fight.'),
      fight('kenneth', 'normal', 'Look up. Those drones are not part of the light show.'),
      fight('dhruv_singer', 'hard', 'Sound check is over. Mind the high note.'),
    ],
  }),
  chapter({
    id: 'tech-wars', title: 'TECH WARS', stage: 'devfest', standIn: 'kenneth',
    intro: 'DevFest day, and the Wi-Fi is down. Everyone blames someone else, so the tech club settles it in front of a full hall.',
    outro: 'The network is back up. One last invitation arrives, and it says to meet at the pool.',
    fights: [
      fight('tushar', 'normal', 'He is on a call. It is about you.'),
      fight('hetav', 'hard', 'Breaking news: you are the headline.'),
      fight('dwayne', 'hard', 'Do not trust any alert he sends you.'),
    ],
  }),
  chapter({
    id: 'deep-end', title: 'THE DEEP END', stage: 'pool', standIn: 'hetav',
    intro: 'Final showdown at the swimming pool. Three of the toughest fighters on campus stand between you and the title.',
    outro: 'Campus champion! Every chapter is cleared, and the whole pool deck is chanting your name.',
    fights: [
      fight('shaurya', 'hard', 'One prompt is all he needs.'),
      fight('aryan', 'hard', 'His offer letter is bigger than yours.'),
      fight('shade', 'hard', 'The last fight. Watch for the afterimages.'),
    ],
  }),
]);

export const CHAPTER_STORAGE_KEY = 'pcce-showdown:chapters-v1';

// Progress is the number of fights won in order, by chapter id. Saved data can
// be missing, old or edited, so everything read back is clamped.
export function readChapterProgress(text) {
  let saved = null;
  try { saved = JSON.parse(text ?? 'null'); } catch {}
  return Object.fromEntries(CHAPTERS.map(({id, fights}) => {
    const wins = Math.floor(Number(saved?.[id]));
    return [id, Number.isFinite(wins) ? Math.min(fights.length, Math.max(0, wins)) : 0];
  }));
}

export const isChapterDone = (progress, index) =>
  progress[CHAPTERS[index].id] >= CHAPTERS[index].fights.length;

export const isChapterOpen = (progress, index) =>
  index === 0 || isChapterDone(progress, index - 1) || progress[CHAPTERS[index].id] > 0;

// Continue an unfinished chapter; replay a finished one from its first fight.
export const nextChapterFight = (progress, index) =>
  isChapterDone(progress, index) ? 0 : progress[CHAPTERS[index].id];

export function recordChapterWin(progress, index, fightIndex) {
  const {id} = CHAPTERS[index];
  return {...progress, [id]: Math.max(progress[id], fightIndex + 1)};
}

export function chapterOpponent(index, fightIndex, player) {
  const {fights, standIn} = CHAPTERS[index];
  const {id} = fights[fightIndex];
  return id === player ? standIn : id;
}
