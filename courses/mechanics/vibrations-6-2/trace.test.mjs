import {test} from 'node:test';
import assert from 'node:assert/strict';
import {state} from './trace.js';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test('2∶1 半程回到原点，仅纵向速度反向',()=>{
  const a=state(0,2),b=state(.5,2);
  near(a.x,b.x);near(a.y,b.y);near(a.dx,b.dx);near(a.dy,-b.dy);
  assert.ok(a.dy<0 && b.dy>0);
});
test('最小公共周期后位置、速度一同恢复',()=>{
  for(const [m,n] of [[2,1],[3,2]])for(const phi of [0,Math.PI/8,Math.PI/4]){
    for(let i=0;i<=120;i++){
      const a=state(i/120,m/n,phi),b=state(n+i/120,m/n,phi);
      for(const key of Object.keys(a))near(a[key],b[key]);
    }
  }
});
test('3∶2 折返点和无理比的有限次纵向回归',()=>{
  const p=state(.75,1.5,Math.PI/4);
  near(p.dx,0);near(p.dy,0);
  for(let i=1;i<=12;i++)assert.ok(Math.abs(state(i,Math.SQRT2).x)>1);
});
