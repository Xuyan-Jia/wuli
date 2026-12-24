// Solve d²θ/dτ² = −sin θ, τ = t√(g/L). Reflect the first quarter-cycle.
export const amplitude = 66 * Math.PI / 180;
const angles = [amplitude], dt = .001;
let theta = amplitude, omega = 0;
while (theta > 0) {
  omega -= Math.sin(theta) * dt / 2;
  theta += omega * dt;
  omega -= Math.sin(theta) * dt / 2;
  angles.push(theta);
}
const end = angles.length - 1;
const quarter = end - theta / (theta - angles[end - 1]);
export const period = 4 * quarter * dt * Math.sqrt(1 / 9.81);
export function angle(progress) {
  if (progress === .5) return 0;
  const t = (1 - Math.abs(2 * progress - 1)) * quarter;
  const i = Math.floor(t);
  return Math.sign(progress - .5) * (angles[i] + (angles[i+1] - angles[i]) * (t-i));
}
