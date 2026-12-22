// The combat loop advances at 60 Hz. Velocities are arena units per second.
function approachFightSpeed(current, desired, acceleration, dt) {
  const step = acceleration * dt;
  return current + Math.max(-step, Math.min(step, desired - current));
}

// Redistribute the original startup travel from wind-up to extension.
// The cosine samples sum to zero over startup + the first active frame.
function strikeDrive(frame, startup) {
  if (startup <= 0 || frame > startup + 1) return 1;
  return 1 - .38 * Math.cos(Math.PI * (frame - .5) / (startup + 1));
}

function integrateFightBody(f, dt, limit) {
  const airborne = f.y > 0 || f.vy !== 0;
  const falling = f.state === "knockdown" || f.state === "ko";
  if (airborne) {
    const gravity = 24;
    f.y += (f.vy - gravity * dt * .5) * dt;
    f.vy -= gravity * dt;
    // While rebounding, the body slides and wakes up exactly as if it had stayed down.
    if (f.rebound) {
      f.vx *= f.state === "ko" ? .85 : .8;
      f.downFrames++;
    } else if (falling) f.vx *= .996;
  }
  const previous = f.x;
  f.x = Math.max(-limit, Math.min(limit, previous + f.vx * dt));
  if (f.state === "walk") f.walkDistance += Math.abs(f.x - previous);
  if (Math.abs(f.x) === limit && f.x * f.vx > 0) {
    // Only a hard airborne impact bounces. Walking at the edge never stores speed.
    f.vx = falling && f.y > .06 && Math.abs(f.vx) > 1.2 ? -f.vx * .24 : 0;
  }
  if (airborne && f.y <= 0 && f.vy <= 0) {
    f.y = 0;
    if (falling && !f.rebound) {
      f.vx *= Math.max(.48, .88 + f.vy * .045);
      if (f.vy < -3) {
        f.rebound = true;
        f.vy = Math.min(2.2, -f.vy * .34);
        return;
      }
    }
    f.rebound = false;
    f.vy = 0;
    f.onLand();
  }
}

// Gradually narrow the horizontal collision width during a jump-over.
// Resolve the pair together so a fighter pinned at an edge never clips out.
function separateFighters(a, b, width, limit) {
  const clearance = Math.max(0, Math.min(1, (Math.abs(a.y - b.y) - .55) / .45));
  const gap = width * (1 - clearance * clearance * (3 - 2 * clearance));
  if (Math.abs(a.x - b.x) >= gap) return;
  const aLeft = a.x < b.x || (a.x === b.x && a.facing > 0);
  const left = aLeft ? a : b, right = aLeft ? b : a;
  const overlap = gap - (right.x - left.x);
  const compliance = f => !f.grounded ? 1.8 : f.holdingBack || f.state === "crouch" ? .65 : 1;
  const weight = compliance(left);
  const x = left.x - overlap * weight / (weight + compliance(right));
  left.x = Math.min(limit - gap, Math.max(-limit, x));
  right.x = left.x + gap;
  // A grounded walk cannot keep accelerating through a blocked lane.
  if (left.state === "walk" && left.vx > 0 && right.x >= limit - .0001) left.vx = 0;
  if (right.state === "walk" && right.vx < 0 && left.x <= -limit + .0001) right.vx = 0;
}
