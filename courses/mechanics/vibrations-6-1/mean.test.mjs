import assert from 'node:assert/strict';
import {meanSamples} from './mean.js';

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-12);
for(let degrees=0;degrees<=360;degrees++){
  const values=meanSamples(degrees);
  near(values[0],values[768]);
  near(values[0],Math.cos(degrees*Math.PI/180)**2);
  // Equal spacing and periodic endpoints make this the trapezoidal mean.
  values.pop();
  near(values.reduce((a,b)=>a+b)/768,.5);
  for(const h of [0,.3,.5,.85,1]){
    let over=0,under=0;
    for(const q of values){
      over+=Math.max(0,q-h);
      under+=Math.max(0,h-q);
    }
    near((over-under)/768,.5-h);
  }
}
for(const i of [96,288,480,672])near(meanSamples(0)[i],.5);
