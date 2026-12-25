import assert from 'node:assert/strict';
import {periodRatio,trajectory} from './pendulum.js';

for(const d of [5,35,60]){
  const a=d*Math.PI/180, track=trajectory(d),ratio=periodRatio(d);
  assert.equal(track.length,3001);
  assert.equal(track[0],a);
  // Independent quadrature of the pendulum period integral.
  let integral=0;
  for(let i=0;i<10000;i++){
    const u=(i+.5)*Math.PI/20000;
    integral+=1/Math.sqrt(1-(Math.sin(a/2)*Math.sin(u))**2);
  }
  assert.ok(Math.abs(integral/10000-ratio)<1e-12);
  const h=Math.PI/500;
  for(let i=1;i<3000;i++){
    const v=(track[i+1]-track[i-1])/(2*h);
    assert.ok(Math.abs(v*v/2-Math.cos(track[i])+Math.cos(a))<1e-5);
    assert.ok(Math.abs(track[i])<=a+1e-10);
  }
  const i=track.findIndex(x=>x<0);
  const crossing=(i-1+track[i-1]/(track[i-1]-track[i]))/1000;
  assert.ok(Math.abs(crossing-ratio/4)<1e-8);
}
assert.ok(trajectory(60)[2250]>.8);
assert.ok(Math.abs(trajectory(5)[2250])<.001);
