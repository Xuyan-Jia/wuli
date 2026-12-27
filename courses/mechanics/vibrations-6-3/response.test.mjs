import test from 'node:test';
import assert from 'node:assert/strict';
import {response} from './response.js';
import {record} from './driver.js';
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' ≠ '+b);
test('甲组与 P05 持续驱动的 1201 个采样点一致',()=>{
  for(let i=0;i<=1200;i++)near(response(i/100).total,record(i/100,'on').x);
});
test('初态与运动方程，驱动力相减后只剩齐次响应',()=>{
  const h=.0002;
  for(const T of [2,3])for(const side of [1,-1]){
    const get=t=>response(t,side,T);
    near(get(0).total,.08*side);near((get(h).total-get(-h).total)/(2*h),0,1e-6);
    for(let i=0;i<=1200;i++){
      const t=i/100,p=get(t),l=get(t-h),r=get(t+h);
      for(const key of ['transient','steady','total'])
        near((r[key]+l[key]-2*p[key])/(h*h)+(r[key]-l[key])/(2*h)+16*p[key],key==='transient'?0:p.force,1e-6);
      near(p.steady,response(t,-side,T).steady);
    }
  }
});
test('稳态与驱动力同周期，位移峰值滞后',()=>{
  for(const T of [2,3]){
    const {A,delay}=response(0,1,T);
    assert.ok(delay>0 && delay<T/2);
    for(let j=0;j<4;j++){
      near(response(T*j,1,T).force,1);near(response(T*j+delay,1,T).steady,A);
    }
  }
});
