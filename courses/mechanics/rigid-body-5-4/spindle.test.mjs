import {components} from './spindle.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('sum R cross mv for both sides at each inclination',()=>{
  for(let deg=0;deg<=60;deg++)for(const side of [-1,1]){
    const a=deg*Math.PI/180;
    let X=0,Z=0,J=0;
    for(let i=-100;i<=100;i++){
      const x=side*i*Math.cos(a),z=i*Math.sin(a),vy=x;
      X-=z*vy;Z+=x*vy;J+=i*i;
    }
    const p=components(deg,side);
    assert.ok(Math.abs(X/J-p.x)<1e-12&&Math.abs(Z/J-p.z)<1e-12);
    assert.ok(Math.abs(Math.hypot(X,Z)/J-p.length)<1e-12);
    assert.equal(p.z,components(deg,-side).z);
  }
});
