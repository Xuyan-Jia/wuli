import test from 'node:test';
import assert from 'node:assert/strict';
import {motion} from './reel.js';
test('kinematics, taut string and work for a 1 kg puck',()=>{
  const h=.0001;
  let work=0;
  for(let i=0;i<=400;i++){
    const t=i/100,a=motion(t-h),p=motion(t),b=motion(t+h);
    const w=(b.theta-a.theta)/(2*h),dr=(b.r-a.r)/(2*h);
    const tension=p.r*w*w-(b.r-2*p.r+a.r)/h**2;
    assert.ok(tension>0&&dr<1e-8);
    assert.ok(Math.abs(w*p.r**2-1.6)<1e-7);
    assert.ok(Math.abs(p.v-w*p.r)<1e-7);
    work-=tension*dr/100;
  }
  assert.equal(motion(4).v,2*motion(0).v);
  assert.ok(Math.abs(work-3.84)<.0001);
});
