import test from 'node:test';
import assert from 'node:assert/strict';
import {fall,result} from './strike.js';
test('speed at the bottom and monotone swing',()=>{
  const {path,w}=fall();
  assert.ok(Math.abs(w-Math.sqrt(3))<1e-6);
  assert.equal(path.at(-1),Math.PI/2);
  assert.ok(path.every((a,i)=>!i||a>path[i-1]));
});
test('impulse, restitution, rise and height in units of m = g = ℓ = 1',()=>{
  for(const s of [.24,1/3,.75,...Array.from({length:301},(_,i)=>.1875+.5625*i/300)]){
    const {r,rise,angle}=result(s);
    const v=Math.sqrt(s),w=Math.sqrt(3)*r,e=(v-w)/Math.sqrt(3);
    assert.ok(e>=-1e-12&&e<=1+1e-12);
    assert.ok(Math.abs(w/3+v-1/Math.sqrt(3))<1e-12);
    assert.ok(Math.abs(w*w/6-rise)<1e-12);
    assert.ok(Math.abs(1-.5*Math.cos(angle)-(.5+rise))<1e-12);
  }
  assert.equal(result(1/3).r,0);
  assert.equal(result(.75).rise,.125);
});
