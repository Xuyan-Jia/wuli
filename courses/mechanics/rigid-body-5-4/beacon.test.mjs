import test from 'node:test';
import assert from 'node:assert/strict';
import {frequency,beam,intensity} from './beacon.js';
test('collapse period, angular speed and pulse visibility',()=>{
  assert.ok(Math.abs(1/frequency-.34992)<1e-10);
  assert.equal((2*Math.PI*frequency).toFixed(1),'18.0');
  let peaks=0;
  for(let i=0;i<1080;i++){
    const a=i*Math.PI/180;
    assert.ok(Math.abs(Math.hypot(...beam(a))-1)<1e-12);
    assert.equal(intensity(a,22),0);
    if(intensity(a,48)>.99999)peaks++;
  }
  assert.equal(peaks,3);
  assert.equal(intensity(Math.PI/2,48),0);
});
