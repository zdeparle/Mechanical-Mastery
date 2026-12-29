export const answers:Record<string,()=>number[]>={
 '07':()=>{
   // Interpolate total stream energy directly in unknown vapour mass rate.
   const m=.72,H=m*(442e3+25**2/2)
   const flow=(speed:number,Q:number)=>{
     let a=0,b=m
     for(let j=0;j<70;j++){
       const g=(a+b)/2
       if(g*1180e3+(m-g)*315e3+m*speed**2/2<H+Q)a=g
       else b=g
     }
     return (a+b)/2
   }
   const g=flow(155,0),L=m-g
   return [100*g/m,100/(1+L*.00118/(g*.182)),1000*flow(0,0),1000*(.119-flow(0,4000))]
 },
 '14':()=>{
   // Integrate local entropy production over transferred energy using
   // composite Simpson quadrature in the admissible arrangement.
   const Q=820*(389-285),n=500,step=Q/n
   let S=0
   for(let j=0;j<=n;j++){
     const q=j*step,cold=285+q/820,hot=440-(Q-q)/1370
     const weight=j===0||j===n?1:j%2?4:2
     S+=weight*(1/cold-1/hot)
   }
   const mix=(x:number)=>285*x+(440-12)*(1-x)
   let a=0,b=1
   for(let j=0;j<70;j++){
     const m=(a+b)/2
     if(mix(m)>389)a=m
     else b=m
   }
   return [(440*1370+285*820-389*820)/1370,S*step/3,50*(a+b)]
 }
}
