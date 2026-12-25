import {test} from 'node:test';
import assert from 'node:assert/strict';
import {partition,density} from './beta.js';
test('简化相空间谱的端点与内部',()=>{
  assert.equal(density(0),0);
  assert.equal(density(1),0);
  for(let i=1;i<360;i++)assert.ok(density(i/360)>0);
});
test('电子与反中微子能量之和为 1 MeV（忽略反冲能）',()=>{
  for(let i=5;i<=95;i+=5){
    const {electron,neutrino}=partition(i);
    assert.equal(electron,i);
    assert.equal(electron+neutrino,100);
  }
});
