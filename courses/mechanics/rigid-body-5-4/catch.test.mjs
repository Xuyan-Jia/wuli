import test from 'node:test';
import assert from 'node:assert/strict';
import {infer,swing} from './catch.js';
test('capture, loss of energy and independent swing integration',()=>{
  let previous=Infinity;
  for(let i=40;i<=100;i++){
    const a=i/100,{omega,v,J}=infer(a),path=swing(a);
    assert.ok(v<previous);
    previous=v;
    assert.ok(Math.abs(.1*v*a-J*omega)<1e-12);
    assert.ok(.05*v*v>.5*J*omega*omega);
    assert.ok(Math.abs(.5*J*omega*omega-9.8*(.3+.1*a)*(1-Math.sqrt(3)/2))<1e-12);
    assert.ok(path.length<3000&&Math.abs(path.at(-1)-Math.PI/6)<0.00001);
    assert.ok(path.every((q,k)=>!k||q>=path[k-1]));
  }
});
