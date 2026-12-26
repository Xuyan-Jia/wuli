import test from 'node:test';
import assert from 'node:assert/strict';
import {pen} from './plotter.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('全周期的矩形边界、轨迹方程与方向',()=>{
  for(const sign of [1,-1]){
    for(let n=0;n<=1000;n++){
      const {x,y,dx,dy}=pen(n/1000,sign);
      const X=x/300,Y=y/210;
      assert.ok(Math.abs(X)<=1&&Math.abs(Y)<=1);
      near(X*X+Y*Y-X*Y,.75);
      assert.equal(Math.sign(x*dy-y*dx),sign);
      const reverse=pen(.5-n/1000,-sign);
      near(x,reverse.x);near(y,reverse.y);
      near(dx,-reverse.dx);near(dy,-reverse.dy);
    }
  }
});
test('初态、四个切点与闭合',()=>{
  for(const sign of [1,-1]){
    const start=pen(0,sign);
    near(start.x,sign*150*Math.sqrt(3));near(start.y,0);
    near(start.dx,150);near(start.dy,210);
    near(pen(.25-sign/6,sign).x,300);near(pen(.75-sign/6,sign).x,-300);
    near(pen(.25,sign).y,210);near(pen(.75,sign).y,-210);
    for(const key of ['x','y','dx','dy'])near(pen(1,sign)[key],start[key]);
  }
});
