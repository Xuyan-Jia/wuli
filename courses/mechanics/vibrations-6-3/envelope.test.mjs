import test from 'node:test';
import assert from 'node:assert/strict';
import {natural,signal} from './envelope.js';
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' ≠ '+b);
test('1 s 反向、2 s 同向；4 s 时位移为零而上包络为 A/e',()=>{
  for(const t of [0,1,2,4])near(signal(t).x,0);
  near(signal(1).v/signal(0).v,-Math.exp(-.25));
  near(signal(2).v/signal(0).v,Math.exp(-.5));
  near(signal(4).limit,1/Math.E);
});
test('各挡均满足运动方程，振幅衰减，周期随阻尼增大',()=>{
  let last=2*Math.PI/natural;
  for(let j=5;j<=50;j++){
    const n=j*natural/100,T=signal(0,n).period,h=1e-5;
    assert.ok(T>last);last=T;
    for(let i=0;i<=800;i++){
      const t=i/100,{x,v,limit}=signal(t,n);
      assert.ok(Math.abs(x)<=limit);
      const a=(signal(t+h,n).v-signal(t-h,n).v)/(2*h);
      near(a+2*n*v+natural**2*x,0,1e-7);
      near(signal(t+T,n).x,x*Math.exp(-n*T));
      near(signal(t+T,n).v,v*Math.exp(-n*T));
    }
  }
});
test('上包络切点仍有负速度',()=>{
  const p=signal(.5);
  near(p.x,p.limit);near(p.v,-.25*p.limit);
});
