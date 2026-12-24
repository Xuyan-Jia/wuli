import assert from 'node:assert/strict';
import {readPair} from './readout.js';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10);
for(const [b,t1,t2,sign] of [[0,1.25,1,1],[1,.5,.75,-1]]){
  near(readPair(b,t1)[0],1);
  near(readPair(b,t2)[1],1);
  near((t1-t2)*2*Math.PI,sign*Math.PI/2);
  for(let j=0;j<=360;j++){
    const t=j/240,[x,y]=readPair(b,t);
    near(y,readPair(b,t+sign/4)[0]);
    near(readPair(b,t,1)[1],x);
    near(readPair(b,t,.5)[1],readPair(b,t-sign/8)[1]);
  }
}
