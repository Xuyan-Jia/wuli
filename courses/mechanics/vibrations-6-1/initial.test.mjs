import assert from 'node:assert/strict';
import {initial} from './initial.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
for(const omega of [1.5,2,5])for(let x=-3;x<=3;x++)for(let v=-8;v<=8;v+=2){
  const {A,phi}=initial(x,v,omega);
  if(!x&&!v){assert.equal(phi,null);assert.equal(A,0);continue}
  assert.ok(phi>-Math.PI&&phi<=Math.PI);
  near(A*Math.cos(phi),x);near(-omega*A*Math.sin(phi),v);
  const other=initial(-x,-v,omega);
  near(A,other.A);near(Math.abs(phi-other.phi),Math.PI);
}
near(initial(3,-8).A,5);near(initial(0,-8).phi,Math.PI/2);near(initial(-3,0).phi,Math.PI);
