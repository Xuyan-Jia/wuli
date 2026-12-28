import {angles} from './procession.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('relative turn and zero angular momentum integrated over the walk',()=>{
  for(const r of [.25,.5,.75,1])for(let phi=0;phi<=360;phi+=3){
    const {disk,person}=angles(phi,60,135,r,1);
    assert.ok(Math.abs(person-disk-phi)<1e-10);
    assert.ok(Math.abs(67.5*disk+60*r*r*person)<1e-10);
    if(r===.75)assert.equal(disk,-phi/3);
  }
});
