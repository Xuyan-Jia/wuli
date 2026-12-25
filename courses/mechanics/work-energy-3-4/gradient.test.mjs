import {fieldAt} from './gradient.js';
import test from 'node:test';
import assert from 'node:assert/strict';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
const energy=(x,y)=>-1/Math.hypot(x,y);
test('每个方位角的分力与势能负偏导一致，沿切向不做功',()=>{
  const h=1e-5;
  for(let i=0;i<=360;i++){
    const {x,y,fx,fy}=fieldAt(i,4/3);
    near(fx,(energy(x-h,y)-energy(x+h,y))/(2*h));
    near(fy,(energy(x,y-h)-energy(x,y+h))/(2*h));
    near(fx*y-fy*x,0);
    assert.ok(fx*x+fy*y<0);
  }
});
test('距离滑块保持径向，力满足平方反比',()=>{
  for(let i=10;i<=20;i++){
    const {x,y,fx,fy,relative}=fieldAt(Math.atan2(3,4)*180/Math.PI,i/10);
    near(Math.hypot(x,y),i/10);
    near(Math.hypot(fx,fy),relative);
    near(relative*(x*x+y*y),1);
    near(fx/ fy,4/3);
  }
  near(fieldAt(0,2).relative,.25);
});
