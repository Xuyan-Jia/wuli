import {tip} from './harmonograph.js';
import test from 'node:test';
import assert from 'node:assert/strict';
function near(a,b){assert.ok(Math.abs(a-b)<1e-10)}
test('one cycle scales both coordinates equally at equal frequencies',()=>{
  for(const n of [0,.2,1.8,41])for(const d of [0,.028])
    tip(n,1,d).forEach((a,i)=>near(tip(n+1,1,d)[i],a*Math.exp(-d)));
});
test('frequency mismatch slips 6.48 degrees per cycle and repeats after 500 undamped cycles',()=>{
  near(tip(1,1.018,0)[1],Math.sin(.28+6.48*Math.PI/180));
  tip(.3,1.018,0).forEach((a,i)=>near(a,tip(500.3,1.018,0)[i]));
});
test('chapter cover endpoint',()=>{
  const [x,y]=tip(42,1.018,.028);
  near(x,0);near(y,Math.exp(-1.176)*Math.sin(.756*2*Math.PI+.28));
});
