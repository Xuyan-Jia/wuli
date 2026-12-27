import test from 'node:test';
import assert from 'node:assert/strict';
import {sector} from './sail.js';
import {orbit} from './orbit.js';

test('both sectors including perihelion crossings and opposite ends',()=>{
  for(let i=0;i<=800;i++)for(let n=1;n<=10;n++){
    const dt=n/40;
    for(const t of [i/800,i/800+.5]){
      const {fraction,delta}=sector(t,dt);
      assert.ok(Math.abs(fraction-dt)<1e-12);
      assert.ok(delta>0&&delta<Math.PI);
    }
  }
});
test('area from independent triangular summation about focus',()=>{
  for(const t of [0,.125,.375,.875,.9375]){
    let a=orbit(t),area=0;
    for(let i=1;i<=4096;i++){
      const b=orbit(t+i/32768);
      area+=((a.x-612)*(330-b.y)-(b.x-612)*(330-a.y))/2;
      a=b;
    }
    assert.ok(Math.abs(area/(Math.PI*320*256)-sector(t,.125).fraction)<1e-7);
  }
});
