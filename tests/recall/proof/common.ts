export type Proof={answer:number,slip:number,pick:number,reason:string}
export function integral(f:(x:number)=>number,a:number,b:number,n=2400){
  const h=(b-a)/n
  let total=f(a)+f(b)
  for(let i=1;i<n;i++)total+=(i%2?4:2)*f(a+i*h)
  return total*h/3
}
