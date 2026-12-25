import test from 'node:test';
import assert from 'node:assert/strict';
import {sample,amplitude} from './model.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('同相和反相的整周期记录',()=>{
  for(let n=0;n<=2000;n++){
    const t=n/1000;
    near(sample(t,0)[2],2*Math.cos(2*Math.PI*t));
    near(sample(t,180)[2],0);
  }
});
test('各挡位移叠加、峰值、周期及挑战唯一解',()=>{
  const hits=[];
  for(let deg=0;deg<=180;deg+=5){
    const peak=1-deg/720;
    near(sample(peak,deg)[2],amplitude(deg));
    if(Math.abs(amplitude(deg)-1)<1e-10)hits.push(deg);
    for(let k=0;k<=100;k++){
      const [a,b,x]=sample(k/100,deg);
      near(a+b,x);near(x,sample(1+k/100,deg)[2]);
    }
  }
  assert.deepEqual(hits,[120]);
});
