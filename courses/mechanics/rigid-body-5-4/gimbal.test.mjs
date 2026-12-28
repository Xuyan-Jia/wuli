import {point,restoring} from './gimbal.js';
import assert from 'node:assert/strict';
import test from 'node:test';
test('outer frame remains circular with a common fixed pivot',()=>{
  for(let a=-35;a<=35;a++){
    assert.deepEqual(point(266,0,0,a),point(266,0,0));
    for(let i=0;i<360;i++){
      const t=i*Math.PI/180;
      assert.ok(Math.abs(Math.hypot(...point(266*Math.cos(t),0,266*Math.sin(t),a))-266)<1e-9);
    }
    assert.ok(a*restoring(a*Math.PI/180)<=0);
  }
});
