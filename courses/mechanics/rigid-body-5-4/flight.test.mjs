import {flight} from './flight.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('ground-frame wheel spin, pitch momentum and common ballistic motion',()=>{
 for(const drive of [-1,0,1])for(let i=0;i<=140;i++){
   const t=i/100,h=.001,p=flight(t,drive),a=flight(t-h,drive),b=flight(t+h,drive),ref=flight(t,0);
   const rate=k=>(b[k]-a[k])/(2*h);
   assert.equal(p.x,ref.x);assert.equal(p.y,ref.y);
   assert.ok(Math.abs((a.y+b.y-2*p.y)/(64*h*h)-9.8)<1e-6);
   assert.ok(rate('rear')<0&&Math.abs(rate('front')+36)<1e-8);
   assert.ok(Math.abs(55*rate('pitch')+rate('rear')+36)<1e-8);
   if(t>0)assert.equal(Math.sign(p.pitch),drive);
 }
});
