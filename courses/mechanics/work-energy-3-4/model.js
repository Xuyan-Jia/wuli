// Heights are measured from the pool, independent of the potential reference.
export function potential(zero){
  const at=h=>10*(h-zero);
  const a=at(6),b=at(2);
  return {a,b,change:b-a,work:a-b};
}
