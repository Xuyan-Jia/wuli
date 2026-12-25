import test from 'node:test';
import assert from 'node:assert/strict';
import {account} from './haul.js';
test('两种系统选取在 51 个位置给出一致的动能和机械能',()=>{
  for(let i=0;i<=50;i++){
    const s=i/10,a=account(s);
    const near=(v,w)=>assert.ok(Math.abs(v-w)<1e-10);
    near(a.pull+a.gravity+a.friction,a.kinetic);
    near(a.potential,20*s*3/5);
    near(a.mechanical,a.pull+a.friction);
    near(a.mechanical,a.kinetic+a.potential);
    near(a.kinetic,2*(18-12-2)/2*s);
  }
});
