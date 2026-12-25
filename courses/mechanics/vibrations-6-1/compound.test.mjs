import assert from 'node:assert/strict';
import {angles,periodRatio} from './compound.js';

const near=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps);
near(periodRatio,2/Math.sqrt(3));
near(angles(1)[0],5);
near(angles(periodRatio)[1],5);
assert.ok(angles(1)[1]<4&&angles(1)[1]>3);
assert.ok(angles(3)[1]<-4);
for(let i=0;i<=3000;i++){
  const t=i/1000,h=.0001;
  const x=angles(t),l=angles(t-h),r=angles(t+h);
  // τ=t/T1. From Jθ'' = -mgRθ, the two dimensionless
  // squared frequencies are 4π² and 3π².
  for(let j=0;j<2;j++){
    assert.ok(Math.abs(x[j])<=5);
    near((r[j]-2*x[j]+l[j])/(h*h),-(4-j)*Math.PI**2*x[j],.00002);
  }
}
