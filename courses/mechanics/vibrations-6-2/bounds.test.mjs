import {synthesis} from './bounds.js';
import test from 'node:test';
import assert from 'node:assert/strict';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('相位差每一挡的合振幅、位移和周期',()=>{
  for(let d=0;d<=360;d++){
    const phi=d*Math.PI/180;
    const {A,x}=synthesis(d);
    near(A,Math.sqrt(20+16*Math.cos(phi)));
    near(A,synthesis(d,true).A);
    if(d===180)near(A,2);
    else if(d===0||d===360)near(A,6);
    else assert.ok(A>2&&A<6);
    for(let j=0;j<=100;j++){
      const t=j/100,w=2*Math.PI*t;
      near(x(t),4*Math.cos(w)+2*Math.cos(w+phi));
      near(x(t),x(t+1));assert.ok(Math.abs(x(t))<=A+1e-10);
    }
  }
});
test('例6.8 和交换振幅的变式',()=>{
  for(let k=0;k<=100;k++){
    const t=k/10,cycles=3*t/(2*Math.PI);
    near(synthesis(180).x(cycles),2*Math.cos(3*t));
    near(synthesis(180,true).x(cycles),-2*Math.cos(3*t));
  }
});
