import assert from 'node:assert/strict';
import test from 'node:test';
import {sled} from './snow.js';

test('P06: sum of works matches the resultant on the same displacement',()=>{
  for(const f of [20,40,50]){
    const forces=[[40,30],[-f,0],[0,70],[0,-100]];
    const [x,y]=forces.reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]);
    assert.equal(y,0);
    assert.deepEqual(sled(f),{pull:160,drag:-4*f,net:4*x});
  }
});
