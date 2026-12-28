import test from 'node:test';
import assert from 'node:assert/strict';
import {corner} from './bend.js';
test('force balance, roll equilibrium and traction threshold',()=>{
  for(let v=6;v<=13;v+=.5){
    const {theta,ratio,limit}=corner(v);
    assert.ok(Math.abs(10*ratio-v*v/20)<1e-12);
    assert.ok(Math.abs(Math.sin(theta)-ratio*Math.cos(theta))<1e-12);
    assert.equal(ratio>.5,v>limit);
    assert.equal(limit,10);
  }
  assert.equal(corner(10).ratio,.5);
  assert.equal(corner(10,40).ratio,.25);
});
