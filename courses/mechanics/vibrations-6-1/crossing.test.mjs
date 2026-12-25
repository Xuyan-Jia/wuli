import test from 'node:test';
import assert from 'node:assert/strict';
import {state24} from './crossing.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('6.7 initial data and fixed phase gap',()=>{
  const [a,b]=state24(0);
  near(a.x,225/Math.sqrt(2));near(b.x,-225);
  assert.deepEqual([a.dir,b.dir],[-1,0]);
  for(let t=0;t<=5000;t++){
    const [u,v]=state24(t);
    near(v.angle-u.angle,135);
    for(const p of [u,v])near(Math.hypot(p.x,p.y),225);
    if(t<625)assert.ok(u.x>0);
    if(t<1250)assert.ok(v.x<0);
  }
});
test('first crossings and comparison at equal velocity',()=>{
  for(const [ms,i,d] of [[625,0,-1],[1250,1,1],[3125,0,1]]){
    const p=state24(ms)[i];
    near(p.x,0);assert.equal(p.dir,d);
  }
  near((3125-1250)*360/5000,135);
});
