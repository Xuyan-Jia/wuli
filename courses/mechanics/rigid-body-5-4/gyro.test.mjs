import test from 'node:test';
import assert from 'node:assert/strict';
import {pose} from './gyro.js';
test('slow regular precession at two spin rates',()=>{
  for(const speed of [1,2]){
    const end=pose(1,speed);
    assert.equal(end.sweep,Math.PI/speed);
    assert.equal(end.spin,32*Math.PI*speed);
    for(let i=0;i<=1000;i++){
      const t=i/1000,h=1e-5,p=pose(t,speed);
      const a=pose(t-h,speed),b=pose(t+h,speed);
      assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-1)<1e-12);
      assert.equal(p.z,pose(0,1).z);
      // L scales with speed. Its change must follow z cross n.
      assert.ok(Math.abs(speed*(b.x-a.x)/(2*h)+Math.PI*p.y)<1e-8);
      assert.ok(Math.abs(speed*(b.y-a.y)/(2*h)-Math.PI*p.x)<1e-8);
    }
  }
});
