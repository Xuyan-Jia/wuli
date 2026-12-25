import test from 'node:test';
import assert from 'node:assert/strict';
import {split,bob} from './balance.js';

test('每档能量和两个分支的总宽度保持不变',()=>{
  for(let j=0;j<=784;j++){
    const {kinetic,internal,kWidth,uWidth}=split(j);
    assert.equal(kinetic+internal,784);
    assert.equal(internal,j);
    assert.ok(Math.abs(kWidth+uWidth-260)<1e-9);
    assert.ok(Math.abs(kWidth-260*(784-j)/784)<1e-9);
  }
  assert.equal(split(424).kinetic,360);
  assert.equal(split(0).uWidth,0);
  assert.equal(split(784).kWidth,0);
});
test('单摆两转折点与中间位置均保持绳长，右侧回升高度较小',()=>{
  for(let i=-39;i<=26;i++){
    const {x,y}=bob(i);
    assert.ok(Math.abs(Math.hypot(x-450,y-116)-564)<1e-9);
  }
  assert.ok(bob(-39).y<bob(26).y);
  assert.equal(bob(0).y,680);
});
