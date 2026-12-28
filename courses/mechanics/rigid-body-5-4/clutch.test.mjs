import {pair} from './clutch.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('angular momentum, friction work and integrated phases',()=>{
  for(const fast of [false,true]){
    const T=fast?1:2,tau=400*Math.PI/(3*T);
    for(let i=0;i<=200;i++){
      const t=i/100,p=pair(t,fast);
      assert.equal(p.a+2*p.b,600);
      assert.ok(Math.abs(p.loss-tau*(p.A-p.B)*Math.PI/180000)<1e-10);
      assert.equal(p.a===p.b,t>=T);
      for(const k of ['A','B']){
        const h=.00001;
        const rate=(pair(t+h,fast)[k]-pair(t-h,fast)[k])/(12*h);
        assert.ok(Math.abs(rate-p[k.toLowerCase()])<.002);
      }
    }
    assert.equal(pair(T,fast).loss.toFixed(2),'13.16');
  }
});
