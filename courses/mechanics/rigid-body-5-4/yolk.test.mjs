import {egg} from './yolk.js';
import assert from 'node:assert/strict';
import test from 'node:test';
test('braking, release, angular momentum exchange and dissipation',()=>{
  for(let i=1;i<=40;i++){
    const h=i/10,L=.8*Math.exp(-h);
    assert.equal(egg(0,h).shell,0);
    assert.equal(egg(h,h).core,L);
    assert.ok(egg(h,h).core<egg(0,h).core);
    let E=Infinity;
    for(let j=0;j<=200;j++){
      const t=h+j/100,s=egg(t,h);
      assert.ok(Math.abs(s.core+s.shell-L)<1e-12);
      const e=s.shell**2/.2+s.core**2/.8;
      assert.ok(e<=E+1e-12);
      E=e;
      if(j){
        const a=egg(t-1e-5,h),b=egg(t+1e-5,h);
        assert.ok(Math.abs(.2*(b.a-a.a)/6e-5-s.shell)<1e-8);
        assert.ok(Math.abs(.8*(b.b-a.b)/6e-5-s.core)<1e-8);
      }
    }
  }
});
