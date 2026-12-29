export const answers:Record<string,()=>number[]>={
 '07':()=>{
   // Build individual weights for the original design. For the changed
   // design express one paired score in independent standard normal factors.
   const weights=Array.from({length:32},(_,i)=>i<18?.72/18:.28/14)
   const mu=weights.reduce((s,w,i)=>s+w*(i<18?1.180:2.050),0)
   const se=Math.hypot(...weights.map((w,i)=>w*(i<18?.160:.390)))
   const common=.72*.160+.28*.390*.65
   const extra=.28*.390*Math.sqrt(1-.65**2)
   return [mu,se,.72*1.160+.28*2.032+1.96*Math.hypot(common,extra)/4]
 },
 '14':()=>{
   const short=[90,92,101,106,86,106,92],medium=[40,32,48,39,36,45,33],long=[36,28,39,40,34,38,32]
   const sum=(v:number[])=>v.reduce((a,b)=>a+b,0)
   const mu=(sum(short)+sum(long)-2*sum(medium))/14
   // Sum squared pairwise differences between contrasts.
   const d=short.map((s,i)=>.5*(s+long[i])-medium[i])
   const ss=sum(d.flatMap(a=>d.map(b=>(a-b)**2)))/14
   const bound=(m:number,k:number)=>m-k*3.75/Math.sqrt(9)
   const endpoints=[2,4].map(d=>bound(30.5-(d+2*d)/2,2.306))
   return [mu,mu-2.447*Math.sqrt(ss/(7*6)),Math.min(...endpoints)]
 }
}
