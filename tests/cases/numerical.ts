export const answers:Record<string,()=>number[]>={
 '07':()=>{
   // Orthogonalize the constant, linear and centred square basis columns.
   const z=[-2,-1,0,1,2],y=[8.86,11.83,13.60,13.87,12.34]
   const project=(c:number[])=>c.reduce((s,u,i)=>s+u*y[i],0)/c.reduce((s,u)=>s+u*u,0)
   const m=project(z.map(()=>1)),b=project(z),k=project(z.map(x=>x*x-2))
   const P=(x:number)=>m+b*(x-3)+k*((x-3)**2-2)
   const peak=3-b/(2*k)
   let a=1,d=peak
   for(let n=0;n<60;n++){
     const x=(a+d)/2
     if(P(x)<13.78)a=x
     else d=x
   }
   let f=0,g=1
   for(let n=0;n<60;n++){
     const h=(f+g)/2
     if(Math.min(P(peak+h),P(peak-h))-.15<13.68)g=h
     else f=h
   }
   return [k,(a+d)/2,(f+g)/2]
 },
 '14':()=>{
   // Evaluate RK4 stages on the original affine ODE. Find the changed
   // torque by integrating the time per unit angular speed and bracketing.
   const f=(w:number)=>(-2.16-.48*w)/.24,h=.25
   function step(w:number){
     const a=f(w),b=f(w+h*a/2),c=f(w+h*b/2),d=f(w+h*c)
     return w+h*(a+2*b+2*c+d)/6
   }
   const w=step(step(step(step(30))))
   const next=step(w)
   let l=1.5,r=4
   for(let i=0;i<60;i++){
     const t=(l+r)/2,N=2000
     let time=0
     for(let j=0;j<=N;j++){
       const weight=(j===0||j===N)?1:j%2?4:2
       time+=weight*.24/(t+.46*30*j/N)
     }
     if(time*30/(3*N)>.95)l=t
     else r=t
   }
   return [w,(1.25*w-next)/(w-next),(l+r)/2]
 }
}
