import test from 'node:test';
import assert from 'node:assert/strict';
import {state,position,exposures} from './motion.js';

test('fixed radius, drop, and work at all slider positions',()=>{
  for(let i=0;i<=50;i++){
    const {theta,work,speed}=state(i/100);
    const [x,y]=position(theta);
    assert.ok(Math.abs(Math.hypot(x-665,y-100)-575)<1e-9);
    assert.ok(Math.abs((y-387.5)/575-i/100)<1e-10);
    assert.ok(Math.abs(work-speed**2/2)<1e-10);
  }
});
test('exposures are increasingly far apart on descent',()=>{
  const frames=exposures();
  assert.equal(frames.length,8);
  let previous=0;
  for(let i=1;i<frames.length;i++){
    const gap=frames[i-1]-frames[i];
    assert.ok(gap>previous && frames[i]>0);
    previous=gap;
  }
});
