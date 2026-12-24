export function state(h){
  // SI units, L = 1, g = 10, m = 1, release angle 60 degrees.
  return {theta:Math.acos(.5+h),work:10*h,speed:Math.sqrt(20*h)};
}
export function position(theta){
  return [665-575*Math.sin(theta),100+575*Math.cos(theta)];
}
// Velocity Verlet with 0.1 ms steps. Exposures at intervals of 70 ms.
export function exposures(){
  const dt=.0001,frames=[];
  let theta=Math.PI/3,w=0;
  for(let i=0;theta>=0;i++){
    if(i%700===0)frames.push(theta);
    w-=5*Math.sin(theta)*dt;
    theta+=w*dt;
    w-=5*Math.sin(theta)*dt;
  }
  return frames;
}
