import test from 'node:test';
import assert from 'node:assert/strict';
import {braking} from './brake.js';
test('torque, speed, angle and work for both braking schedules',()=>{
  for(const j of [0,1]){
    let impulse=0,work=0;
    for(let i=0;i<=1000;i++){
      const u=i/1000,h=1e-5,p=braking(u)[j],lo=braking(u-h)[j],hi=braking(u+h)[j];
      assert.ok(Math.abs((hi.angle-lo.angle)/(2*h)-540*p.w)<1e-6);
      assert.ok(Math.abs((hi.w-lo.w)/(2*h)+2*p.moment)<1e-8);
      assert.equal(p.energy,p.w**2);
      const weight=(i===0||i===1000?1:i%2?4:2)/3000;
      impulse-=2*p.moment*weight;work-=4*p.moment*p.w*weight;
    }
    assert.ok(Math.abs(impulse+1)<1e-10&&Math.abs(work+1)<1e-10);
    assert.equal(braking(1)[j].angle,(j+1)*180);
  }
});
