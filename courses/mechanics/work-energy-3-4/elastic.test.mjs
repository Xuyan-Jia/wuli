import test from 'node:test';
import assert from 'node:assert/strict';
import {sample} from './elastic.js';

test('spring potential and signed force at each centimetre',()=>{
  for(let cm=-20;cm<=20;cm++){
    const {force,energy}=sample(cm);
    assert.equal(force+sample(-cm).force,0);
    assert.equal(energy,sample(-cm).energy);
    assert.ok(Math.abs(energy-.5*200*(cm/100)**2)<1e-12);
    assert.ok(Math.abs(energy-force*(-cm/100)/2)<1e-12);
  }
});
test('work equals minus change in potential even across the origin',()=>{
  for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++){
    const start=sample(a),end=sample(b);
    const work=(start.force+end.force)/2*(b-a)/100;
    assert.ok(Math.abs(work-(start.energy-end.energy))<1e-12);
  }
  assert.equal(sample(20).energy-sample(10).energy,3);
});
