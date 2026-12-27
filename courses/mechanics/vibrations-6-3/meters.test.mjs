import test from 'node:test';
import assert from 'node:assert/strict';
import {position,threshold} from './meters.js';
const near=(x,y,eps=1e-9)=>assert.ok(Math.abs(x-y)<eps,x+' ≠ '+y);
test('三只表的静止初态和运动方程',()=>{
  for(const z of [.2,1,2]){
    const h=.0002;
    near(position(0,z),1);
    near((position(h,z)-position(-h,z))/(2*h),0,1e-7);
    for(let i=0;i<=1200;i++){
      const t=i/100,m=position(t-h,z),x=position(t,z),p=position(t+h,z);
      near((p-2*x+m)/(h*h)+z*(p-m)/h+x,0,1e-6);
    }
  }
});
test('欠阻尼过零，静止释放的临界及过阻尼单调回零',()=>{
  assert.ok(position(3.2,.2)<0 && position(6.4,.2)>0);
  for(let i=1;i<=1200;i++){
    const t=i/100;
    for(const z of [1,2])assert.ok(position(t,z)>0 && position(t,z)<position(t-.01,z));
    assert.ok(position(t,1)<position(t,2));
  }
});
test('5% 阈值由解析曲线求得，校验按键显示精度',()=>{
  for(const z of [1,2]){
    const t=threshold(z);
    near(position(t,z),.05);
    near(position(Math.round(t*100)/100,z),.05,.0005);
  }
  assert.ok(threshold(1)<threshold(2) && threshold(2)<12);
});
