import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inputs} from './heat.js';

test('同一份水升温 1 K，改变输入比例不改变内能增量',()=>{
  assert.deepEqual(inputs(0),{work:0,heat:4200});
  assert.deepEqual(inputs(100),{work:4200,heat:0});
  for(let percent=0;percent<=100;percent+=5){
    const {work,heat}=inputs(percent);
    assert.equal(work+heat,4200);
    assert.equal(work,4200*percent/100);
  }
});
