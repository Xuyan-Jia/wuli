import assert from 'node:assert/strict';
import {state,natural,rest,release} from './vertical.js';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-6);
const A=(rest-natural)-(release-natural);
near(state(0).y,release);near(state(.25).y,rest);
near(state(.5).y,rest+A);near(state(1).y,release);
for(let j=0;j<=400;j++){
  const t=j/400,h=.0001,p=state(t),q=state(t,-1);
  near(p.y,q.y);near(p.x,-q.x);near(p.x,p.y-rest);
  near(p.x,A*Math.cos(2*Math.PI*t+Math.PI));near(q.x,A*Math.cos(2*Math.PI*t));
  near((rest-natural)-(p.y-natural),-p.x);
  const a=(state(t+h).x-2*p.x+state(t-h).x)/(h*h);
  near(a/(4*Math.PI*Math.PI*A),-p.ratio);
}
