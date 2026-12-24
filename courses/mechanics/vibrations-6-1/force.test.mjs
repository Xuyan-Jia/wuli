import assert from 'node:assert/strict';
import {state} from './force.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' vs '+b);
for(let i=0;i<=360;i++){
  const phi=i*Math.PI/180;
  const {x,v,a,F}=state(phi),other=state(2*Math.PI-phi);
  close(x,other.x);close(v,-other.v);close(F,other.F);
  close(.4*a,F);close(F,-10*x);
  close(.2*v*v+5*x*x,.2);
  assert(Math.abs(x)<=.2 && Math.abs(F)<=2);
}
close(state(Math.PI/3).F,-1);
close(state(Math.PI/3).a,-2.5);
close(state(Math.PI/2).F,0);
close(state(Math.PI/2).v,-1);
close(state(Math.PI).v,0);
