import {rotor,travel} from './iris.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('orbital plus platform angular momentum during inward and outward travel',()=>{
  for(const [from,to] of [[1,.5],[.5,1]])for(let i=0;i<=200;i++){
    const t=i/100,r=travel(from,to,t),p=rotor(r);
    const a=.73*t,c=Math.cos(a),s=Math.sin(a);
    const dr=(to-from)*1.5*t*(1-t/2);
    const vx=dr*c-r*s*p.w,vy=dr*s+r*c*p.w;
    assert.ok(Math.abs(p.w+2*r*(c*vy-s*vx)-3)<1e-12);
    assert.ok(Math.abs(p.E-4.5/p.J)<1e-12);
    assert.ok(r>=.5&&r<=1);
  }
  assert.deepEqual([rotor(1).w,rotor(.5).w],[1,2]);
  assert.deepEqual([rotor(1).E,rotor(.5).E],[1.5,3]);
});
