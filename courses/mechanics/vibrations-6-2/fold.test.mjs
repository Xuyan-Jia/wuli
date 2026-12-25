import test from 'node:test';
import assert from 'node:assert/strict';
import {factors} from './fold.js';
import {envelope,sound} from './beats.js';
function near(a,b){assert.ok(Math.abs(a-b)<1e-9)}
test('和差化积与上页双音、包络一致',()=>{
  for(let i=0;i<=48000;i++){
    const t=i/48000,{first,second,slow,sum}=factors(t);
    near(sum,first+second);near(.065*sum,sound(t,2));
    near(Math.abs(slow),envelope(t,2));
    near(factors(t+.5).slow,-slow);
    near(factors(t+1).slow,slow);
  }
});
test('起点、相消、负半波对应的快速余弦相位',()=>{
  for(const [t,b,x] of [[0,2,2],[.25,0,0],[.5,-2,2]]){
    const q=factors(t);
    near(q.slow,b);near(q.sum,x);
  }
  for(let i=0;i<=1300;i++){
    const t=.5+.01*i/1300;
    const {sum,slow}=factors(t);
    near(sum,Math.abs(slow)*Math.cos(2*Math.PI*441*t+Math.PI));
  }
});
