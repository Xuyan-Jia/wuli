// Uniform gravity, SI. Each endpoint has the same height on both paths.
export function compare(h){
  const weight=2*10;
  const down=weight*(6-h),up=weight*(h-2);
  return {down,up,total:down+up,back:weight*(2-6)};
}
export const Y=h=>670-80*h;
export function track(h){
  const low=Y(h);
  return 'M150 190C208 436 302 '+low+' 490 '+low+'C600 '+low+' 660 510 740 510';
}
