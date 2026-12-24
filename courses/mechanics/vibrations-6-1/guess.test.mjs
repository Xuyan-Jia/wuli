import assert from 'node:assert/strict';
import {angle,displacement} from './guess.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
for(const i of [0,1]){
  near(displacement(i,0),i ? .5 : -.5);
  near(displacement(i,0,-1),displacement(i,0));
  for(const sign of [-1,1]){
    const slope=(displacement(i,1e-6,sign)-displacement(i,-1e-6,sign))/2e-6;
    near(slope,-2*Math.PI*Math.sin(sign*angle(i)));
    assert.equal(Math.sign(slope),sign*(i?-1:1));
  }
}
near(angle(1)-angle(0),Math.PI);
for(let j=0;j<=400;j++)near(displacement(0,j/300),-displacement(1,j/300));
