import assert from 'node:assert/strict';
import {rates,rig} from './springs.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
for(const [a,b,m] of [[1,1,1],[5,23,2],[12,8,.3]]){
  const [s,p]=rates(a,b,m);
  near((2*Math.PI*s)**2*m,1/(1/a+1/b));
  near((2*Math.PI*p)**2*m,a+b);
  near(p/s,(a+b)/Math.sqrt(a*b));
}
for(let j=0;j<=400;j++){
  const t=j/400,{serial,parallel,joint}=rig(t);
  near(joint,serial-joint);
  near(rig(t+.5).parallel,parallel);
  near(rig(t+.5).serial+serial,760);
  assert.ok(joint>120&&parallel>120);
}
near(rig(.5).serial,349);near(rig(.5).parallel,186);
near(rig(.25).parallel,124);near(rig(1).serial,411);
