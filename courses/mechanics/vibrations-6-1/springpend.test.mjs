import assert from 'node:assert/strict';
import {oscillator} from './springpend.js';
function near(a,b){assert.ok(Math.abs(a-b)<1e-10)}
near(oscillator(0,0).omega,Math.sqrt(9.8));
near(oscillator(.5,0,{k:0}).omega,Math.sqrt(9.8));
for(const [m,l,g,k] of [[1,1,9.8,9.8],[.4,2,9.81,7]]){
  for(let i=4;i<=16;i++){
    const a=l*i/20,opt={m,l,g,k};
    const {omega}=oscillator(a,0,opt);
    near(oscillator(a,Math.PI/(2*omega),opt).ke,1);
    const A=Math.PI/36;
    const E=.5*m*l*l*omega**2*A*A;
    for(let n=0;n<=600;n++){
      const t=n/100,{theta,ke,gr,el}=oscillator(a,t,opt);
      near(ke+gr+el,1);
      near(gr*E,.5*m*g*l*theta**2);
      near(el*E,k*(a*theta)**2);
      near(ke*E,.5*m*(l*A*omega*Math.sin(omega*t))**2);
    }
  }
}
