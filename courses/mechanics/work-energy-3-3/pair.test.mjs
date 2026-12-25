import test from 'node:test';
import assert from 'node:assert/strict';
import {release} from './pair.js';

test('two equal gliders: work equals the loss of elastic potential energy',()=>{
  for(let i=0;i<=10;i++){
    const s=i/100, {force,work,total}=release(s);
    assert.ok(Math.abs(force-(40-4*i))<1e-10);
    assert.ok(Math.abs(total-(4-100*(.2-2*s)**2))<1e-10);
    assert.equal(total,2*work);
    if(i>0)assert.ok(work>0);
  }
});
test('compressed, midway and natural length',()=>{
  assert.deepEqual([0,.05,.1].map(release),[
    {force:40,work:0,total:0},
    {force:20,work:1.5,total:3},
    {force:0,work:2,total:4}
  ]);
});
