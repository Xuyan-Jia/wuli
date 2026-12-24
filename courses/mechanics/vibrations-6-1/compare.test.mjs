import assert from 'node:assert/strict';
import {pair} from './compare.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' vs '+b);
for(const [t,x,y] of [[0,4,4],[1,2,1],[1.5,0,0],[2,-2,-1],[3,-4,-4],[4,-2,-1],[4.5,0,0],[5,2,1],[6,4,4]]){
  const [a,b]=pair(t);
  close(a,x);close(b,y);
}
for(let i=0;i<=600;i++){
  const t=i/100,[a,b]=pair(t);
  assert(Math.abs(a)<=4 && Math.abs(b)<=4);
  // Independent check using the first and third harmonics.
  close(b,(10*Math.cos(Math.PI*t/3)+2*Math.cos(Math.PI*t))/3);
  pair(t+6).forEach((u,j)=>close(u,[a,b][j]));
}
