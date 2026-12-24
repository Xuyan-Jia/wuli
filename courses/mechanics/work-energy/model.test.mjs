import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {angle, amplitude, period} from './model.js';

assert.equal(angle(0), -amplitude);
assert.equal(angle(.5), 0);
assert.equal(angle(1), amplitude);
assert(period > 2.18 && period < 2.19);
const svg = readFileSync(new URL('./assets/pendulum.svg', import.meta.url), 'utf8');
const samples = [...svg.matchAll(/rotate\(([-.\d]+)\)"><path d="M0 0V470/g)];
assert.equal(samples.length, 15);
for (const [i, match] of samples.entries()) {
  assert(Math.abs(Number(match[1]) + angle(i/14)*180/Math.PI) < .0001);
}
for (let i=1; i<=1000; i++) {
  const p = i/1000;
  assert(angle(p) > angle(p-.001));
  assert(Math.abs(angle(p) + angle(1-p)) < 1e-10);
}
