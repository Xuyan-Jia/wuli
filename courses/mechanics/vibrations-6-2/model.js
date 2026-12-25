export function sample(cycles,deg){
  const a=2*Math.PI*cycles;
  const x=Math.cos(a),y=Math.cos(a+deg*Math.PI/180);
  return [x,y,deg===180?0:x+y];
}
export const amplitude=deg=>deg===180?0:2*Math.abs(Math.cos(deg*Math.PI/360));
