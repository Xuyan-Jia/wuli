import test from 'node:test';
import assert from 'node:assert/strict';
import {couple} from './turbine.js';
test('bearing pair balances forces and supplies the required rotor torque',()=>{
  for(const turn of [-1,0,1])for(const spin of [-1,1]){
    const {front,rear,port}=couple(turn,spin);
    assert.equal(front+rear,0);
    assert.equal(.5*front-.5*rear,turn*spin||0);
    assert.deepEqual(couple(-turn,-spin),{front,rear,port});
  }
});
