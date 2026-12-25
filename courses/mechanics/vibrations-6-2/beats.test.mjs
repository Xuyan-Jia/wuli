import {test} from 'node:test';
import assert from 'node:assert/strict';
import {envelope,sound} from './beats.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('两秒内的极大间隔与相消时刻',()=>{
  for(const d of [1,2,3]){
    for(let n=0;n<2*d;n++){
      near(envelope(n/d,d),2);
      near(envelope((n+.5)/d,d),0);
      near(sound((n+.5)/d,d),0);
    }
    near(envelope(2,d),2);
  }
});
test('48 kHz 双音采样的频谱和包络',()=>{
  for(const d of [1,2,3]){
    const bins=[440,441,442,443],out=bins.map(()=>0);
    for(let i=0;i<48000;i++){
      const t=i/48000,v=sound(t,d);
      assert.ok(Math.abs(v)<=.065*envelope(t,d)+1e-10);
      bins.forEach((f,j)=>out[j]+=v*Math.cos(2*Math.PI*f*t)/24000);
    }
    out.forEach((v,j)=>near(v,(j===0||j===d) ? .065 : 0));
  }
});
