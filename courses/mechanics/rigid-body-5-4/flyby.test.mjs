import test from 'node:test';
import assert from 'node:assert/strict';
import {atTime,orbitAt} from './flyby.js';

test('asymptote, periapsis, clock and conserved quantities for each slider setting',()=>{
  for(let i=150;i<=300;i++){
    const B=i/100,s=Math.hypot(1,B)-1,h=1e-5;
    assert.ok(Math.abs(orbitAt(B,-30).y-B)<1e-10);
    for(let j=-24;j<=22;j++){
      const t=j/10,p=atTime(B,t),a=atTime(B,t-h),b=atTime(B,t+h);
      const vx=(b.x-a.x)/(2*h),vy=(b.y-a.y)/(2*h);
      const r=Math.hypot(p.x,p.y),v=Math.hypot(vx,vy);
      assert.ok(Math.abs(p.time-t)<1e-10);
      assert.ok(Math.abs(p.x*vy-p.y*vx+B)<1e-8);
      assert.ok(Math.abs(v*v/2-1/r-.5)<1e-8);
      assert.ok(r>=s-1e-9 && v<=B/s+1e-8);
      if(!j)assert.ok(Math.abs(r-s)<1e-9 && Math.abs(v-B/s)<1e-8);
      assert.ok(416+106*p.x>11&&416+106*p.x<819&&395-106*p.y>11&&395-106*p.y<639);
    }
  }
});
