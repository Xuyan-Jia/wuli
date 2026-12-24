import assert from 'node:assert/strict';
import {model,trace} from './measure.js';
for(const [i,A,T] of [[0,4,2],[1,2,2],[2,4,4]]){
  const m=model(i);
  assert.deepEqual([m.A,m.T,m.nu],[A,T,1/T]);
  assert.equal(m.x(T/2),-A);
  assert.equal(m.x(4),A);
  assert.ok(Math.abs(m.x(T/4))<1e-10);
  for(let j=0;j<=400;j++)assert.ok(Math.abs(m.x(j/100+T)-m.x(j/100))<1e-10);
  assert.equal(trace(m).split('L').length,401);
  assert.ok(trace(m).endsWith('1332 '+(206-32*A)));
}
