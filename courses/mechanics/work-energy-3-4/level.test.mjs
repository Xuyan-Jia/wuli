import test from 'node:test';
import assert from 'node:assert/strict';
import {route} from './level.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
for(const detour of [false,true]){
  test(detour?'径向去返功相抵，外弧累计功不变':'内弧各处累计功为零',()=>{
    const end=detour?120:90;
    for(let n=0;n<=end;n++){
      const p=route(n,detour);
      const r=!detour?2:n<=40?2+n/40:n<=80?3:3-(n-80)/40;
      near(p.radius,r);
      near(Math.hypot(p.x-430,p.y-419),110*r);
      near(p.force*r*r,320);
      near(p.work,-(r-2)/(2*r));
      near(Math.atan2(419-p.y,p.x-430)*180/Math.PI,p.angle);
      near(p.angle,!detour?n:n<=40?0:n>=80?90:90*(n-40)/40);
    }
    near(route(0,detour).x,650);
    near(route(end,detour).y,199);
  });
}
