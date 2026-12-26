import test from 'node:test';
import assert from 'node:assert/strict';
import {tuning} from './tuner.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('想想看 6.17：同一拍频对应两种基频',()=>{
  const low=tuning(436),high=tuning(444);
  assert.equal(low.rate,4);assert.equal(high.rate,4);
  for(let i=0;i<=1440;i++)near(low.level(i/1440),high.level(i/1440));
  assert.equal(tuning(443).rate,3);assert.equal(tuning(435).rate,5);
});
test('调弦全过程：校验拍数、相消时刻与 48 kHz 双音',()=>{
  for(let f=434;f<=446;f++){
    const {rate,level,sample}=tuning(f);
    assert.equal(rate,Math.abs(f-440));
    for(let k=0;k<rate;k++){
      near(level(k/rate),1);near(level((k+.5)/rate),0);
    }
    for(let i=0;i<48000;i++){
      const t=i/48000;
      near(sample(t),.065*(Math.cos(2*Math.PI*440*t)+Math.cos(2*Math.PI*f*t)));
      assert.ok(Math.abs(sample(t))<=.13*level(t)+1e-9);
      if(f===440)near(level(t),1);
    }
  }
});
