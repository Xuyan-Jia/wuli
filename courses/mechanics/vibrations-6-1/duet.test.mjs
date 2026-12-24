import assert from 'node:assert/strict';
import {pair,peak} from './duet.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
for(let q=-4;q<=4;q++){
  near(pair(q,peak(q))[1],.7);
  near(pair(q,1)[0],1);
  near(2*Math.PI*(1-peak(q)),q*Math.PI/4);
  for(let i=0;i<=400;i++){
    const t=i/400,[x,y]=pair(q,t);
    near(y,.7*pair(0,t+q/8)[0]);
    near(y,pair(q+8,t)[1]);
    if(q===0)near(y,.7*x);
    if(Math.abs(q)===4)near(y,-.7*x);
  }
}
