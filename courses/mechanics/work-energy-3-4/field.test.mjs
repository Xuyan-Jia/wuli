import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fieldAt} from './field.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12);
test('the craft and energy graph share a radial scale',()=>{
  for(let n=10;n<=50;n++){
    const r=n/10,s=fieldAt(r);
    close((s.x-160)/120,r);
    close((462-s.y)/288,s.energy);
    close(s.pull*r*r,1);
    close(s.energy*r,-1);
    close(s.gain,(r-1)/r);
    if(n>10){
      const prev=fieldAt((n-1)/10);
      assert.ok(s.energy>prev.energy && s.pull<prev.pull && s.energy<0);
    }
  }
});
test('near surface approximation and potential reference',()=>{
  close(fieldAt(1).gain,0);
  close(.01/fieldAt(1.01).gain-1,.01);
  close(fieldAt(2).energy,-.5);
  close(fieldAt(5).pull,.04);
});
