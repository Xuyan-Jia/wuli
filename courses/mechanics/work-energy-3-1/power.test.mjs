import test from 'node:test';
import assert from 'node:assert/strict';
import {power} from './power.js';

test('P07: slope on each interval and instantaneous power',()=>{
  assert.equal(power(1,1),1200);
  assert.equal(power(1,.5),650);
  assert.equal(power(1.5,.5),1750);
  let previous=Infinity;
  for(const h of [.5,.2,.05,.01,0]){
    const p=power(1.5,h);
    assert.ok(Math.abs(p-(1080+1080*h+480*h*h+80*h**3))<1e-8);
    assert.ok(p<previous);
    previous=p;
  }
  for(let i=100;i<=200;i++){
    const t=i/100;
    assert.ok(Math.abs(power(t)-320*t**3)<1e-9);
  }
});
