import {test} from 'node:test';
import assert from 'node:assert/strict';
import {passage,turningPoint} from './arc.js';
test('最低点和两端瞬时功率相同，累计功不同',()=>{
  assert.deepEqual(passage(0),{work:5,power:0});
  for(const a of [-60,60])assert.deepEqual(passage(a),{work:0,power:0});
});
test('摆角每一档的累计功和重力瞬时功率',()=>{
  for(let a=0;a<=60;a++){
    const L=passage(-a),R=passage(a);
    assert.equal(L.work,R.work);
    assert.ok(L.power>=0&&R.power<=0&&L.power+R.power===0);
    assert.ok(Math.abs(L.work+10*(1-Math.cos(a*Math.PI/180))-5)<1e-10);
  }
});
test('回升到转折点时，重力势能与内能增量之和等于初始机械能',()=>{
  for(let p=0;p<=80;p+=5){
    const {height,angle,internal}=turningPoint(p);
    assert.ok(Math.abs(1-Math.cos(angle)-height)<1e-12);
    assert.ok(Math.abs(height*10+internal-5)<1e-12);
  }
});
