import assert from 'node:assert/strict';
import {energyAt} from './energy.js';
function close(a,b){assert.ok(Math.abs(a-b)<1e-12)}
for(let i=0;i<=1200;i++){
  const t=i/1200,{x,k,p}=energyAt(t);
  close(p+k,1);
  close(p,x*x);
  close(k,Math.sin(2*Math.PI*t)**2);
  close(p,energyAt(t+.5).p);
  close(x,-energyAt(t+.5).x);
}
close(energyAt(1/6).p,.25);
close(energyAt(3/8).k,.5);
close(energyAt(1/4).k,1);
close(energyAt(0).p,1);
