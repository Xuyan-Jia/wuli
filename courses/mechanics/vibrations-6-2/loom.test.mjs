import test from 'node:test';
import assert from 'node:assert/strict';
import {geometry} from './loom.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('合矢量投影、长度、角速度和周期',()=>{
  // SVG y increases downward, so physical counterclockwise motion uses -a.
  const {w:[c,s]}=geometry(0,0);
  for(let n=0;n<=1000;n++){
    const t=n/1000,a=t*2*Math.PI;
    const {u,v,w}=geometry(t,0);
    near(w[0],u[0]+v[0]);
    near(w[0],c*Math.cos(a)+s*Math.sin(a));
    near(w[1],s*Math.cos(a)-c*Math.sin(a));
    near(Math.hypot(...w),Math.sqrt(220**2+166**2-220*166));
  }
});
test('等幅 120° 与 180°',()=>{
  const {w}=geometry(0,120);
  near(Math.hypot(...w),213);near(Math.atan2(-w[1],w[0]),Math.PI/3);
  const {u,v,w:z}=geometry(0,180);
  for(let i=0;i<2;i++){near(u[i]+v[i],0);near(z[i],0)}
});
