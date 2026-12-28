import test from 'node:test';
import assert from 'node:assert/strict';
import {section,flutter,forced} from './flutter.js';
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps);
test('Torsion is antisymmetric and the midpoint stays fixed through one cycle',()=>{
  for(let p=0;p<=360;p++){
    const l=section(.25,p),r=section(.75,p);
    for(const side of [-1,1]){
      near(section(.5,p)(side)[1],276+22*side);
      near(l(side)[1]-l(0)[1],l(0)[1]-l(-side)[1]);
      near(l(side)[1],r(-side)[1]+44*side*(l(side)[0]-480)/(47*side));
      near(section(.25,p,false)(side)[1]-22*side,section(.25,p,false)(0)[1]);
    }
  }
});
test('All three free responses start with the same angular velocity and satisfy the model',()=>{
  const h=1e-4,w=2*Math.PI;
  for(const k of [-1,0,1]){
    const f=t=>flutter(t,k);
    near((f(h)-f(-h))/(2*h),w,1e-6);
    for(let i=0;i<=80;i++){
      const t=i/10;
      near((f(t+h)+f(t-h)-2*f(t))/(h*h)+.28*k*(f(t+h)-f(t-h))/(2*h)+w*w*f(t),0,1e-5);
    }
    const T=w/Math.sqrt(w*w-(.14*k)**2);
    near(f(7.25*T)/f(.25*T),Math.exp(-k*.14*7*T));
  }
});
test('Forced solution starts from rest and approaches bounded steady motion',()=>{
  near(forced(0),0);
  near((forced(.00001)-forced(-.00001))/.00002,0);
  near(forced(40.25),1);
});
