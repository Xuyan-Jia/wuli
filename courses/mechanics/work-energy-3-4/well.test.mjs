import test from 'node:test';
import assert from 'node:assert/strict';
import {forceAt,potentialAt,turns} from './well.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test('平衡点、参考数据和两转折点',()=>{
  near(potentialAt(.2),15);
  near(potentialAt(.5),0);
  near(potentialAt(1),-1);
  near(forceAt(1),0);
  near(Math.sqrt(2*(-.5-potentialAt(1))),1);
  const [a,b]=turns(-.5);
  near(a,2-Math.SQRT2);
  near(b,2+Math.SQRT2);
  assert.deepEqual(turns(-1),[1,1]);
  assert.throws(()=>turns(0),RangeError);
});
test('全部 56 档的交点、恢复力方向、区间宽度和可达性',()=>{
  let [l,r]=turns(-1);
  for(let n=-95;n<=-40;n++){
    const E=n/100,[a,b]=turns(E);
    near(potentialAt(a),E);
    near(potentialAt(b),E);
    assert.ok(.45<a&&a<l&&r<b&&b<4.5&&b-r>l-a);
    assert.ok(forceAt(a)>0&&forceAt(b)<0);
    assert.ok(potentialAt(a-.01)>E&&potentialAt(b+.01)>E);
    for(let j=1;j<100;j++)assert.ok(potentialAt(a+(b-a)*j/100)<E);
    l=a;r=b;
  }
});
