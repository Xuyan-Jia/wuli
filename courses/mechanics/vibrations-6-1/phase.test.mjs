import assert from 'node:assert/strict';
import {phase} from './phase.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
for(const [t,x,v] of [[0,1,0],[.25,0,-1],[.5,-1,0],[.75,0,1],[1,1,0]]){
  near(phase(t,0).x,x);near(phase(t,0).v,v);
}
for(let i=0;i<=400;i++){
  const t=i/400,p=phase(t,1.5),q=phase(t,-.5);
  near(p.x,q.x);near(p.v,q.v);near(p.theta-q.theta,2);
  near(p.x,phase(t+.75,0).x);
  near((phase(t+1e-6,1.5).x-phase(t-1e-6,1.5).x)/(4e-6*Math.PI),p.v);
}
