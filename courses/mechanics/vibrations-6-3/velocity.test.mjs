import test from 'node:test';
import assert from 'node:assert/strict';
import {speed,cycle} from './velocity.js';
import {resonance} from './peak.js';
test('Velocity peak at 4 rad/s at every damping including absent displacement peak',()=>{
  for(const n of [.5,1,2,3]){
    assert.equal(speed(4,n),50/n);
    for(let i=0;i<=8000;i++)if(i!==4000)assert.ok(speed(i/1000,n)<speed(4,n));
  }
  assert.equal(resonance(3),null);
});
test('Velocity equals the normalized derivative with the correct phase sign',()=>{
  for(const w of [2,4,6]){
    const lag=Math.atan2(4*w,16-w*w);
    for(let j=0;j<=800;j++){
      const x=cycle(j/800,w);
      assert.ok(Math.abs(x.velocity+Math.sin(2*Math.PI*j/800-lag))<1e-12);
    }
  }
});
test('Power sign and mean energy balance for unit mass and force',()=>{
  for(const w of [2,4,6]){
    const v=speed(w,2)/100;
    const samples=Array.from({length:800},(_,i)=>cycle(i/800,w).power*v);
    assert.equal(samples.some(p=>p<0),w!==4);
    assert.ok(Math.abs(samples.reduce((a,b)=>a+b)/800-2*v*v)<1e-12);
  }
});
