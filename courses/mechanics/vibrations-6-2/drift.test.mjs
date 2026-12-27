import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sample,extrema,target} from './drift.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test('短时描迹与两个独立正弦信号一致',()=>{
  for(let i=0;i<=800;i++){
    const t=i/100,u=(i%41)/40;
    const [x,y]=sample(t,u,100.25,100);
    near(x,270*Math.sin(2*Math.PI*100.25*(t+u/100)));
    near(y,-207*Math.sin(2*Math.PI*100*(t+u/100)));
    near(sample(t+4,u,100.25,100)[0],x);
    near(sample(t+2,u,100.25,100)[0],-x);
  }
});
test('调频区间内只有一个挡位保持相位差恒定',()=>{
  for(let n=9975;n<=10025;n+=5){
    const error=Math.max(...[0,1,2,3,4,5,6,7,8].map(t=>{
      const [x,y]=sample(t,0,n/100,target/100,Math.PI/3);
      return Math.abs((x/270)**2+(y/207)**2+x*y/(270*207)-.75);
    }));
    assert.equal(error<1e-9,n===target);
  }
});
test('3∶2 右侧三处切点、上侧两处切点互不重合',()=>{
  const dots=extrema();
  assert.equal(dots.length,5);
  dots.forEach(([x,y],i)=>i<3?near(x,270):near(y,-207));
  for(let i=0;i<5;i++)for(let j=0;j<i;j++)
    assert.ok(Math.hypot(dots[i][0]-dots[j][0],dots[i][1]-dots[j][1])>25);
});
