import test from 'node:test';
import assert from 'node:assert/strict';
import {reading,at} from './track.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('圆弧上法向、速度与摩擦方向，端点落差',()=>{
  near(at(0).x,170);
  near(at(90).y-at(0).y,490);
  for(let i=25;i<=65;i++){
    const {x,y,c,s}=at(i);
    near(Math.hypot(x-660,y-150),490);
    const dx=at(i+1).x-at(i-1).x,dy=at(i+1).y-at(i-1).y;
    near(dx*c-dy*s,0);
    assert.ok(-s*dx-c*dy<0);
    assert.ok(dy>0);
  }
});
test('61 个假设读数，检验重力功、摩擦功和速率上限',()=>{
  near(reading(6).delta,-42.4);
  near(reading(10).delta,21.6);
  const bound=Math.sqrt(2*9.8*4);
  near(reading(bound).delta,0);
  for(let i=40;i<=100;i++){
    const v=i/10;
    const {delta}=reading(v);
    near(2*9.8*4+delta,v*v);
    assert.equal(delta>0,v>bound);
  }
});
