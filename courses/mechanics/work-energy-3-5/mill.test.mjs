import {test} from 'node:test';
import assert from 'node:assert/strict';
import {budget} from './mill.js';

test('全部回水与全部磨粮两个极限',()=>{
  assert.deepEqual(budget(0),{load:0,pump:100,fraction:1});
  assert.deepEqual(budget(100),{load:100,pump:0,fraction:0});
});
test('理想水磨的 21 档功分配与等水头回水比例',()=>{
  for(let load=0;load<=100;load+=5){
    const b=budget(load);
    assert.equal(b.load+b.pump,100);
    assert.ok(Math.abs(b.fraction+load/100-1)<1e-12);
    assert.equal(b.fraction===1,load===0);
  }
});
