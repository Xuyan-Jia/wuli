import assert from 'node:assert/strict';
import {samples} from './twice.js';
function close(a,b){assert.ok(Math.abs(a-b)<1e-9)}
for(let i=0;i<=1200;i++){
  const t=i/1200,[x,y,p,k]=samples(t),[u,v,q,h]=samples(t+.5);
  close(u-x,400);close(v+y,272);
  close(p,q);close(k,h);close(p+k,776);
  close((478-k)/180,Math.sin(2*Math.PI*t)**2);
  close(samples(t+.25)[2],k);
}
assert.deepEqual(samples(0),[100,46,298,478]);
assert.deepEqual(samples(.5),[500,226,298,478]);
assert.deepEqual(samples(1),[900,46,298,478]);
