import test from 'node:test';
import assert from 'node:assert/strict';
import {crate} from './friction.js';

test('P04: force opposes slip; work equals kinetic energy change',()=>{
  for(const u of [0,4]){
    for(let i=0;i<=100;i++){
      const t=i/100;
      const {force,x,v,relative,work}=crate(t,u);
      assert.ok(force*relative<0 && v>0);
      assert.ok(Math.abs(work-(v*v-4))<1e-10);
      assert.ok(Math.abs(x-(v+2)*t/2)<1e-10);
    }
  }
  assert.equal(crate(1,0).work,-3);
  assert.equal(crate(1,4).work,5);
});
