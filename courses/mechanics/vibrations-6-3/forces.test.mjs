import test from 'node:test';
import {strict as assert} from 'node:assert';
import {forces} from './forces.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('同位反速：弹力相同，阻力反向，合力均向左',()=>{
  const a=forces(.1,.3),b=forces(.1,-.3);
  near(a[0],b[0]);near(a[1],-b[1]);near(a[2],-1.6);near(b[2],-.4);
});
test('原点和转折点分别只有阻力、弹力提供水平加速度',()=>{
  const a=forces(0,-.3),b=forces(-.1,0);
  near(a[0],0);near(a[2],.6);near(b[1],0);near(b[2],1);
});
test('力的方向、耗散功率和标准化方程',()=>{
  for(const x of [-.1,0,.1])for(const v of [-.3,0,.3]){
    const [elastic,drag,total]=forces(x,v);
    assert.ok(x*elastic<=0);near(drag*v,-2*v*v);
    near(total+2*v+10*x,0);
  }
});
