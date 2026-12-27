import {vectors} from './axis.js';
import test from 'node:test';
import assert from 'node:assert/strict';

test('signed angular momentum equals the determinant in the motion plane',()=>{
  for(let a=-180;a<=180;a++){
    const {r,p,z}=vectors(a);
    assert.ok(Math.abs(r[0]*p[1]-r[1]*p[0]-z)<1e-12);
    assert.equal(z===0,a%180===0);
  }
  assert.equal(vectors(90).z,6);
  assert.equal(vectors(-90).z,-6);
  assert.ok(Math.abs(vectors(60).z+vectors(-120).z)<1e-12);
});
test('one revolution about the center',()=>{
  for(let i=0;i<=1000;i++){
    const {r,p,z}=vectors(90,i/1000);
    assert.ok(Math.abs(r[0]*p[0]+r[1]*p[1])<1e-12);
    assert.ok(Math.abs(r[0]*p[1]-r[1]*p[0]-6)<1e-12);
    assert.equal(z,6);
  }
});
