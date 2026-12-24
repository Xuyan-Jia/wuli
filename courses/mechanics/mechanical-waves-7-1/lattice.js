// Transverse motion of equal beads on a long, taut, massless string.
// Choose time unit sqrt(m*a/T) with spacing a and static tension T.
// u''[j] = u[j-1] - 2u[j] + u[j+1]. Fixed far end outside the displayed interval.
export const frames=960;
export const source=n=>n<360 ? Math.sin(Math.PI*n/360)**2 : 0;
export function solve(){
  const history=[];
  const dt=1/60;
  let prev=new Float64Array(80), now=new Float64Array(80);
  for(let n=0;n<=frames;n++){
    now[0]=source(n);
    history.push(now.slice(0,19));
    const next=new Float64Array(now.length);
    for(let j=1;j<now.length-1;j++){
      const curvature=now[j-1]-2*now[j]+now[j+1];
      next[j]=2*now[j]-prev[j]+dt*dt*curvature;
    }
    prev=now;
    now=next;
  }
  return history;
}
