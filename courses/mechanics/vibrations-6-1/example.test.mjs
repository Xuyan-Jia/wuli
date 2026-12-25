import assert from 'node:assert/strict';
import {motion,zero} from './example.js';
const pi=Math.PI,near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
near(motion(0).x,6);near(motion(0,pi/3).x,6);
assert.ok(motion(0).v>0&&motion(0,pi/3).v<0);
near(motion(.5).x,6*Math.sqrt(3));near(motion(.5).v,-6*pi);
near(motion(.5).a,-6*Math.sqrt(3)*pi*pi);
near(motion(zero).x,0);near(motion(zero).v,-12*pi);
for(let j=0;j<=480;j++){
  const t=j/240,h=1e-5,p=motion(t),q=motion(t-zero,pi/2);
  for(const k of ['x','v','a'])near(p[k],q[k]);
  near((motion(t+h).x-motion(t-h).x)/(2*h),p.v);
  near((motion(t+h).v-motion(t-h).v)/(2*h),p.a);
}
