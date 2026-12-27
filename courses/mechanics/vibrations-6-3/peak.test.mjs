import test from 'node:test';
import assert from 'node:assert/strict';
import {amplitude,resonance} from './peak.js';
import {phasor} from './phasor.js';

test('Two limiting points and all 401 P07 frequencies agree',()=>{
  assert.equal(amplitude(0,.5),6.25);
  assert.equal(amplitude(4,.5),25);
  for(let i=200;i<=600;i++){
    const w=i/100;
    assert.ok(Math.abs(amplitude(w,.5)-100*phasor(w).A)<1e-12);
  }
});
test('Analytic peak bounds every slider sample at each damping setting',()=>{
  for(const n of [.5,1,2,3]){
    const r=resonance(n),peak=amplitude(r??0,n);
    for(let i=0;i<=8000;i++)assert.ok(amplitude(i/1000,n)<=peak+1e-12);
    if(r!==null)assert.ok(Math.abs(peak-50/n/Math.sqrt(16-n*n))<1e-12);
  }
});
test('Threshold is distinct from critical damping',()=>{
  assert.equal(resonance(4/Math.SQRT2),null);
  assert.equal(resonance(3),null);
  assert.ok(resonance(2.82)>0);
  assert.equal(resonance(.5).toFixed(3),'3.937');
  assert.equal(amplitude(resonance(.5),.5).toFixed(2),'25.20');
});
