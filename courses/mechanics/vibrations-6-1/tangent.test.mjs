import assert from 'node:assert/strict';
import {components} from './tangent.js';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9);
for(let i=0;i<=360;i++){
  const [x,v,a]=components(i);
  for(const [p,r] of [[x,171],[v,124],[a,94]]){
    near(Math.hypot(p.dx,p.dy),r);
    near(p.dx/r,p.value);
  }
  near(v.value,-Math.sin(i*Math.PI/180));
  near(x.dx*v.dx+x.dy*v.dy,0);
  near(a.value,-x.value);
  near(a.dy/94,-x.dy/171);
  near(v.value,components(i+90)[0].value);
}
for(const i of [120,240])near(components(i)[0].value,-.5);
near(components(120)[1].value,-Math.sqrt(3)/2);
near(components(240)[1].value,Math.sqrt(3)/2);
