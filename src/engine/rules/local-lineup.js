export const LOCAL_FIGHTERS = Object.freeze([
  'deepam_schoolboy', 'shade', 'hetav', 'kenneth', 'abhishek',
  'aryan', 'tushar', 'dwayne', 'dhruv_singer', 'sarthak', 'nikhil', 'ayush',
]);
export const LOCAL_STAGE = 'pcce';
export const isLocalFighter = id => LOCAL_FIGHTERS.includes(id);
export function nextLocalFighter(id) {
  return LOCAL_FIGHTERS[(LOCAL_FIGHTERS.indexOf(id) + 1) % LOCAL_FIGHTERS.length];
}
