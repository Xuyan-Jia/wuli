import assert from 'node:assert/strict';
import {sample, point, tangent} from './traces.js';
const close=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);
const T=2*Math.PI/5;
for(const [j,values] of [[0,[.2,0,-5]],[1,[0,-1,0]],[2,[-.2,0,5]],[3,[0,1,0]],[4,[.2,0,-5]]]){
  values.forEach((v,i)=>close(sample(j/4)[i],v));
}
for(let j=0;j<=1000;j++){
  const f=j/1000,h=1e-6,[x,v,a]=sample(f);
  close(a,-25*x);
  close(x*x/.04+v*v,1);
  for(let i=0;i<3;i++){
    const [col,y]=point(i,f);
    close(col,100+800*f);
    assert(Math.abs(y-86-186*i)<=62.00001);
    if(i===2)continue;
    close((sample(f+h)[i]-sample(f-h)[i])/(2*h*T),sample(f)[i+1]);
    const [x1,y1,x2,y2]=tangent(i,f).slice(1).split(/[ L]/).map(Number);
    close((y2-y1)/(x2-x1),(point(i,f+h)[1]-point(i,f-h)[1])/(1600*h),1e-7);
  }
}
