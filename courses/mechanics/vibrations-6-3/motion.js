// SI units. Same k/m for both releases, zero initial speed.
const beta=Math.log(2)/4;
export const omega2=Math.PI**2+beta**2;
export function state(t,damped){
  const b=damped?beta:0,w=Math.sqrt(omega2-b*b),a=.1*Math.exp(-b*t);
  const x=a*(Math.cos(w*t)+b/w*Math.sin(w*t));
  const v=-a*omega2/w*Math.sin(w*t);
  return {x,v,energy:(omega2*x*x+v*v)/(.01*omega2),power:-2*b*v*v};
}
