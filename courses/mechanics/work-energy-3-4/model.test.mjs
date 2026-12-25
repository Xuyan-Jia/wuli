import {test} from 'node:test';
import assert from 'node:assert/strict';
import {potential} from './model.js';

test('all reference levels give the same gravitational work',()=>{
  for(let i=0;i<=14;i++){
    const {a,b,change,work}=potential(i/2);
    assert.deepEqual([a,b],[60-5*i,20-5*i]);
    assert.equal(work,40);
    assert.equal(change,-40);
  }
});
test('zero potential at either endpoint and signs between',()=>{
  assert.equal(potential(2).b,0);
  assert.equal(potential(6).a,0);
  assert.equal(potential(4).b,-20);
  assert.equal(potential(7).a,-10);
});
