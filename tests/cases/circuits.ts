export const answers:Record<string,()=>number[]>={
 '07':()=>{
   // Solve KCL for the initial voltage. Integrate C dV / net discharge
   // current between the threshold and initial voltage in each topology.
   const I=(v:number)=>(v-9.6)/2400+(v-5)/8200+v/3300
   let l=0,h=10
   for(let i=0;i<64;i++){
     const m=(l+h)/2
     if(I(m)>0)h=m
     else l=m
   }
   const v=(l+h)/2
   function secondsPerFarad(clamp:boolean){
     const n=5000,step=(v-2)/n
     let s=0
     for(let j=0;j<=n;j++){
       const u=2+j*step,discharge=(u-5)/8200+u/3300+(clamp?u/2400:0)
       s+=(j===0||j===n?1:j%2?4:2)/discharge
     }
     return s*step/3
   }
   return [v,47e-3*secondsPerFarad(false),.200e6/secondsPerFarad(true)]
 },
 '14':()=>{
   // Set physical input phases to cancel the filter phase and project
   // the minimum-amplitude sampled record onto the two 22 Hz quadratures.
   function tone(f:number,n:number,peak:number){
     const k=f/92,x=2*Math.PI*f*n/1000+Math.atan(k)
     return peak*(Math.cos(x)+k*Math.sin(x))/(1+k*k)
   }
   let real=0,imag=0
   for(let i=0;i<1000;i++){
     const v=48*(6+tone(22,i,14)-tone(978,i,95))
     real+=v*Math.cos(2*Math.PI*22*i/1000)/500
     imag+=v*Math.sin(2*Math.PI*22*i/1000)/500
   }
   const low=6-14-95,high=6+14+95
   return [(1650+48*(6+tone(22,0,14)+tone(978,0,95)))/1000,
     Math.hypot(real,imag),Math.min((3200-1650)/high,(100-1650)/low)]
 }
}
