import test from 'node:test';
import assert from 'node:assert/strict';
import {chainAt} from './chain.js';

test('static threshold separates admissible equilibrium from release',()=>{
  for(let cm=25;cm<=150;cm+=5){
    const {gravity,limit}=chainAt(cm);
    assert.equal(Math.sign(gravity-limit),Math.sign(cm-75));
  }
});
test('work agrees with trapezoid areas and kinetic energy at all stops',()=>{
  for(let cm=100;cm<=200;cm+=5){
    const {gravity,friction,Ag,Af,speed}=chainAt(cm);
    const distance=(cm-100)/100;
    assert.ok(Math.abs(Ag-(10+gravity)*distance/2)<1e-12);
    assert.ok(Math.abs(Af+(4+friction)*distance/2)<1e-12);
    assert.ok(Math.abs(speed**2-(Ag+Af))<1e-12);
  }
  assert.equal(chainAt(100).speed,0);
  assert.equal(chainAt(200).speed,Math.sqrt(13));
});
