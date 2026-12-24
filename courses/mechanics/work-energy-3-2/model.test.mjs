import test from 'node:test';
import assert from 'node:assert/strict';
import {compare,track,Y} from './model.js';

test('P01: track elevations and signed gravity work',()=>{
  for(let i=0;i<=15;i++){
    const h=i/10, {down,up,total,back}=compare(h);
    assert.equal(Y(6),190);
    assert.equal(Y(2),510);
    assert.ok(track(h).includes('490 '+Y(h)+'C'));
    assert.ok(Math.abs(down-(120-2*i))<1e-10);
    assert.ok(Math.abs(up-(2*i-40))<1e-10);
    assert.equal(total,80);
    assert.equal(total+back,0);
  }
});
