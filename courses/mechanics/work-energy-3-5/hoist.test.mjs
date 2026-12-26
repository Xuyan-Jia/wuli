import {test} from 'node:test';
import assert from 'node:assert/strict';
import {descent} from './hoist.js';

test('从匀速下降到第一转折点，机械能守恒，张力单调增加',()=>{
  for(let i=5;i<=20;i++){
    const speed=i/10;
    let last=0;
    for(let j=0;j<=100;j++){
      const {y,v,tension}=descent(speed,j/100);
      const E=500*v*v+50000*(.1+y)**2-10000*y;
      assert.ok(Math.abs(E-(500*speed**2+500))<1e-8);
      assert.ok(tension>last);
      last=tension;
    }
    assert.equal(descent(speed,0).tension,10000);
    assert.ok(Math.abs(last-(10000+1000*i))<1e-8);
  }
});
test('附加伸长与重力加速度无关，峰值拉力包含静载',()=>{
  const a=descent(2,1,25,100,9.8);
  assert.equal(a.h,1);
  assert.equal(a.y,a.h);
  assert.ok(Math.abs(a.v)<1e-12);
  assert.equal(a.tension,345);
  assert.equal(descent(2,1,25,100,1.6).h,a.h);
});
