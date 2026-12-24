import test from 'node:test';
import assert from 'node:assert/strict';
import {springAt} from './spring.js';

test('P03: signed work equals the sum of 1 cm trapezoids',()=>{
  let sum=0;
  for(let cm=-10;cm<=10;cm++){
    const {force,work,positive,negative}=springAt(cm);
    assert.ok(Math.abs(force+2*cm)<1e-10);
    if(cm>-10)sum+=.005*(springAt(cm-1).force+force);
    assert.ok(Math.abs(sum-work)<1e-10);
    assert.ok(positive>=0&&negative<=0);
  }
  assert.equal(springAt(10).work,0);
});
