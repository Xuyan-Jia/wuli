import assert from 'node:assert/strict';
import {components} from './trio.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
for(let d=0;d<=360;d++){
  const [x,v,a]=components(d);
  near(v,-Math.sin(d*Math.PI/180));near(a,-x);
  near(v,components(d+90)[0]);near(a,components(d+90)[1]);
  for(let i=0;i<2;i++){
    const derivative=(components(d+.001)[i]-components(d-.001)[i])*90e3/Math.PI;
    near(derivative,components(d)[i+1]);
  }
}
[180,270,0].forEach((d,i)=>near(components(d)[2-i],1));
