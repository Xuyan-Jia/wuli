import test from 'node:test';
import assert from 'node:assert/strict';
import {orbit} from './orbit.js';

test('circular orbit and apsides',()=>{
  const circle=orbit(.125,0,245);
  assert.ok(Math.abs(circle.d-245)<1e-10);
  const near=orbit(0),far=orbit(.5);
  assert.equal(far.d/near.d,4);
  assert.equal(near.p/far.p,4);
});

test('perpendicular foot, angular momentum and drawing bounds over one orbit',()=>{
  for(let i=0;i<=10000;i++){
    const {x,y,ox,hx,hy,p,d,ux,uy}=orbit(i/10000);
    assert.ok(Math.abs((ox-hx)*ux+(330-hy)*uy)<1e-9);
    assert.ok(Math.abs((x-hx)*uy-(y-hy)*ux)<1e-9);
    assert.ok(Math.abs(p*d-256)<1e-9);
    assert.ok(Math.abs(((x-ox)*uy-(y-330)*ux)*p+256)<1e-9);
    for(const [X,Y] of [[hx,hy],[x+100*p*ux,y+100*p*uy]]){
      assert.ok(X>0&&X<850&&Y>0&&Y<680);
    }
  }
});
