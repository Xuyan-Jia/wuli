import assert from 'node:assert/strict';
import {forkState,forkShape} from './fork.js';
const near=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps);
for(const [phi,x0,v0] of [[0,1,0],[1.5*Math.PI,0,.628],[Math.PI,-1,0],[Math.PI/3,.5,-.314*Math.sqrt(3)],[-Math.PI/3,.5,.314*Math.sqrt(3)]]){
  near(forkState(phi,0).x,x0);
  near(forkState(phi,0).v,v0);
  for(let i=0;i<=1200;i++){
    const f=i/1200,{x,v,ms}=forkState(phi,f);
    near(x,Math.cos(.628*ms+phi));
    near(v,-.628*Math.sin(.628*ms+phi));
    const h=.000001,left=forkState(phi,f-h),right=forkState(phi,f+h);
    near((right.x-left.x)/(right.ms-left.ms),v,1e-8);
    const coords=forkShape(x).match(/-?[\d.]+/g).map(Number);
    near(coords[0]+coords.at(-2),350);
    near(coords.at(-2),253+34*x);
    assert.ok(coords.at(-2)>coords[0]);
  }
}
