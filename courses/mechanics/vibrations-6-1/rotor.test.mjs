import assert from 'node:assert/strict';
import {rotorAt} from './rotor.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
for(const phi of [-Math.PI/3,Math.PI/3]){
  for(let i=0;i<=1200;i++){
    const t=i/1200,{mx,my,gx,gy,value}=rotorAt(t,phi);
    near(Math.hypot(mx-351,my-278),210);
    near(mx-351,278-gy);
    near((gx-90)/620,t);
    near(value,Math.cos(phi)*Math.cos(2*Math.PI*t)-Math.sin(phi)*Math.sin(2*Math.PI*t));
    near(value,rotorAt(1+t,phi).value);
    near(value,-rotorAt(t+.5,phi).value);
  }
  near(rotorAt(0,phi).value,.5);
  assert.ok(phi*(rotorAt(.001,phi).value-.5)<0);
}
