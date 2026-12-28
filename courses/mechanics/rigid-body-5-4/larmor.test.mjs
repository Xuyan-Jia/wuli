import test from 'node:test';
import assert from 'node:assert/strict';
import {vector} from './larmor.js';
test('electron precession conserves length and axial projection, with signed angular velocity',()=>{
  for(const field of [1,2,-1]){
    assert.equal(vector(.25,field).angle,90*field);
    const init=vector(0,field);
    for(let i=0;i<=1000;i++){
      const t=i/1000,p=vector(t,field),h=1e-6,lo=vector(t-h,field),hi=vector(t+h,field);
      assert.equal(p.z,init.z);
      assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-261)<1e-10);
      assert.ok(Math.abs((hi.x-lo.x)/(2*h)+2*Math.PI*field*p.y)<1e-5);
      assert.ok(Math.abs((hi.y-lo.y)/(2*h)-2*Math.PI*field*p.x)<1e-5);
    }
  }
});
