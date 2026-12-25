import test from 'node:test';
import assert from 'node:assert/strict';
import {sample} from './curve.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test('41 个位置的能量、可达范围与图上竖直距离',()=>{
  for(let i=-20;i<=20;i++){
    const {u,k,Y,X}=sample(i/10);
    near(k+u,4);
    near(Y-276,k*65);
    near(X,450+14*i);
    assert.equal(k===0,Math.abs(i)===20);
    assert.ok(k>=0);
  }
  for(const x of [-2.1,2.1])assert.ok(sample(x).k<0);
});
test('弹力是势能的负导数，屏幕切线计入两轴比例和纵轴反向',()=>{
  for(let i=-20;i<=20;i++){
    const x=i/10,h=.001,a=sample(x-h),b=sample(x+h);
    near(sample(x).f,(a.u-b.u)/(2*h));
    near(sample(x).slope,(b.Y-a.Y)/(b.X-a.X));
  }
});
