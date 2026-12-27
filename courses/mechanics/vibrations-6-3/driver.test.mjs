import test from 'node:test';
import assert from 'node:assert/strict';
import {record} from './driver.js';
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' ≠ '+b);
test('三组实验静止释放、驱动力方向与过零',()=>{
  for(const m of ['on','free','cut']){
    near(record(0,m).x,.08);near(record(0,m).v,0);
  }
  for(const [i,f] of [1,0,-1,0,1].entries())near(record(i/2,'on').force,f);
});
test('撤力时位移与速度连续，加速度跃变 −1 m/s²',()=>{
  const a=record(6,'on'),b=record(6,'cut');
  near(a.x,b.x);near(a.v,b.v);near(b.a-a.a,-1);
  assert.ok(Math.abs(b.v)>.01);
  near(record(6.1,'cut').force,0);
});
test('三组轨迹的数值微分满足牛顿方程，撤力后能量递减',()=>{
  for(const mode of ['on','free','cut']){
    const h=.00001;
    for(let i=0;i<=1200;i++){
      const t=i/100,s=record(t,mode),l=record(t-h,mode),r=record(t+h,mode);
      assert.ok(Math.abs(s.x)<.17);
      if(mode==='cut'&&i===600)continue;
      near((r.x-l.x)/(2*h),s.v,1e-7);
      near((r.v-l.v)/(2*h)+s.v+16*s.x,s.force,1e-7);
      if(mode==='cut'&&i>600)assert.ok(r.v**2+16*r.x**2<=l.v**2+16*l.x**2+1e-12);
    }
  }
});
