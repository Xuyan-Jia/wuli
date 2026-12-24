import test from 'node:test';
import assert from 'node:assert/strict';
import {position,workFactor} from './orbit.js';

// Unit length R, work in units G₀Mm/R. Integrate the force dotted
// with each chord using its midpoint, independently of the endpoint formula.
test('P02: six paths outside the sphere, including a zero-work excursion',()=>{
  for(const end of [1.5,2,4])for(const bow of [0,1]){
    const point=t=>{
      const [x,y]=position(t,end,bow);
      return [(x-270)/98,(y-433)/98];
    };
    let [x,y]=point(0),sum=0,positive=0,negative=0;
    assert.ok(Math.abs(Math.hypot(x,y)-2)<1e-10);
    for(let i=1;i<=4096;i++){
      const [u,v]=point(i/4096),a=(x+u)/2,b=(y+v)/2,r=Math.hypot(a,b);
      assert.ok(r>1);
      const w=-(a*(u-x)+b*(v-y))/r**3;
      positive+=Math.max(w,0);negative+=Math.min(w,0);
      sum+=w;x=u;y=v;
    }
    assert.ok(Math.abs(Math.hypot(x,y)-end)<1e-10);
    assert.ok(Math.abs(sum-workFactor(end))<1e-7);
    if(end===2 && bow===1){
      assert.ok(Math.abs(positive-1/6)<1e-7);
      assert.ok(Math.abs(negative+1/6)<1e-7);
    }
  }
});
