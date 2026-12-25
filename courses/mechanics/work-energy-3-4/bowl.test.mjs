import test from 'node:test';
import assert from 'node:assert/strict';
import {state,position,duration,rise,turn} from './bowl.js';
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);
test('全弧 181 个位置的高度、速率与机械能',()=>{
  for(let i=-90;i<=90;i++){
    const p=state(i*Math.PI/180);
    near(Math.hypot(p.x-450,p.y-175),345);
    near((520-p.y)*4/345,p.h);
    near(p.v**2+19.6*p.h,78.4);
    near(p.U+p.K,78.4);
  }
  near(state(0).v,Math.sqrt(78.4));
  near(state(Math.PI/2).v,0,1e-6);
});
test('动画从静止出发并对称回升；用轨迹差分独立核对速率',()=>{
  near(position(0),-Math.PI/2);
  near(position(duration/2),0);
  near(position(duration),Math.PI/2);
  for(let i=1;i<100;i++){
    const t=i*duration/100,h=.005;
    near(position(t),-position(duration-t));
    near(4*(position(t+h)-position(t-h))/(2*h),state(position(t)).v,.001);
  }
});
test('只在左侧耗散，B 至转折点守恒',()=>{
  near(state(0,36).v,6);
  near(state(turn,36).h,rise);
  near(state(turn,36).U,36);
  near(78.4-19.6*rise,42.4);
});
