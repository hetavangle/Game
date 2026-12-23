export const LOCAL_FIGHTERS = Object.freeze([
  'hetav', 'kenneth', 'shade', 'abhishek',
  'aryan', 'tushar', 'dwayne', 'dhruv_singer', 'sarthak', 'nikhil', 'ayush', 'deepam_schoolboy', 'rishi', 'akash', 'taksh', 'shishir', 'hrushikesh', 'shaurya', 'siddhant', 'dhiraj',
]);
// Fixed sprite-sheet cell order inside /faces/roster-thumbs.webp (6×2 grid).
export const ROSTER_THUMB_INDEX = Object.freeze({
  deepam_schoolboy: 0,
  shade: 1,
  hetav: 2,
  kenneth: 3,
  abhishek: 4,
  aryan: 5,
  tushar: 6,
  dwayne: 7,
  dhruv_singer: 8,
  sarthak: 9,
  nikhil: 10,
  ayush: 11,
});
export const LOCAL_STAGE = 'pcce';
export const LOCAL_STAGES = Object.freeze([LOCAL_STAGE, 'pool', 'devfest']);
export const isLocalFighter = id => LOCAL_FIGHTERS.includes(id);
export function nextLocalFighter(id) {
  return LOCAL_FIGHTERS[(LOCAL_FIGHTERS.indexOf(id) + 1) % LOCAL_FIGHTERS.length];
}
