/**
 * Pick the animation/strike key for a button combination.
 * The precedence is grab, crouch, facing-forward special, then normal.
 */
export function chooseAttack(input, crouching, pressingForward) {
  if (input === 'grab') return 'grab';
  const isPunch = input === 'punch';
  if (crouching) return isPunch ? 'lowJab' : 'sweep';
  if (pressingForward) return isPunch ? 'special1' : 'special2';
  return isPunch ? 'jab' : 'kick';
}

/** All three timing fields are measured in seconds by the simulation. */
export function attackDuration({ startup, active, recovery }) {
  return startup + active + recovery;
}
