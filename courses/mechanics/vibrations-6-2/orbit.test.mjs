import test from 'node:test';
import assert from 'node:assert/strict';
import {orbit} from './orbit.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' ≠ '+b);
test('九种相位的轨迹方程及旋向（纵轴向上）',()=>{
  for(let k=0;k<=8;k++)for(const r of [.5,.7,1])for(let i=0;i<=1000;i++){
    const {x,y,dx,dy}=orbit(i/1000,k,r);
    const X=x/220,Y=y/(220*r),p=k*Math.PI/4;
    near(X*X+Y*Y-2*X*Y*Math.cos(p),Math.sin(p)**2);
    near(x*dy-y*dx,220**2*r*Math.sin(p));
    if(k%4===0)near(y,(k===4?-1:1)*r*x);
  }
});
test('等幅圆周运动从相反两端向上出发，速率恒定',()=>{
  for(const k of [2,6]){
    near(orbit(0,k,1).x,k===2?220:-220);
    near(orbit(0,k,1).dy,220);
    for(let i=0;i<=1000;i++){
      const {x,y,dx,dy}=orbit(i/1000,k,1);
      near(Math.hypot(x,y),220);
      near(Math.hypot(dx,dy),220);
    }
  }
});
