import test from 'node:test';
import assert from 'node:assert/strict';
import {state,omega2} from './motion.js';
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' ≠ '+b);
test('两次释放的初态一致，无阻尼对照组机械能守恒',()=>{
  for(const d of [true,false]){
    const s=state(0,d);
    near(s.x,.1);near(s.v,0);near(s.energy,1);
  }
  for(let i=0;i<=800;i++)near(state(i/100,false).energy,1);
});
test('转折点的速度与耗散功率为零，四秒后机械能剩四分之一',()=>{
  for(let i=0;i<=8;i++){
    const s=state(i,true);
    near(s.x,.1*(-1)**i*2**(-i/4));near(s.v,0);near(s.power,0);
  }
  near(state(4,true).energy,.25);
  near(state(8,true).energy,.0625);
});
test('逐帧核对速度、机械能单调性与单位质量阻力功率',()=>{
  const h=1e-5;
  for(let i=1;i<=800;i++){
    const t=i/100,s=state(t,true),a=state(t-h,true),b=state(t+h,true);
    near((b.x-a.x)/(2*h),s.v);
    assert.ok(s.energy<=state(t-.01,true).energy);
    near((b.energy-a.energy)/(2*h)*.005*omega2,s.power);
  }
});
