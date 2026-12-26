import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contact} from './lift.js';
test('接触阶段各档位机械能守恒，支持力非负且随位移减小',()=>{
  for(let f=10;f<=40;f++){
    let last=Infinity;
    for(let i=0;i<=100;i++){
      const {x,v,normal}=contact(f,i/100);
      assert.ok(Math.abs(50*x*x+v*v/2-f*f/200)<1e-10);
      assert.ok(normal>=0&&normal<=last);
      assert.ok(Math.abs(normal+100*x-30)<1e-10);
      last=normal;
    }
  }
});
test('低于、等于和高于临界压力的终点',()=>{
  for(let f=10;f<=40;f++){
    const {v,normal,x}=contact(f,1);
    assert.ok(Math.abs(normal-Math.max(30-f,0))<1e-10);
    assert.ok(Math.abs(x-Math.min(.3,f/100))<1e-10);
    assert.equal(v>1e-10,f>30);
  }
});
