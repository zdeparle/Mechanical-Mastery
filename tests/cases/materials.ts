export const answers:Record<string,()=>number[]>={
 '07':()=>{
   // Use a unit volume to recover chemistry, invert for each fraction.
   const composition=(v:number)=>(4*7.6*(1-v)+24*5.2*v)/(7.6*(1-v)+5.2*v)
   function fraction(x:number){
     let lo=0,hi=1
     for(let i=0;i<80;i++){
       const mid=(lo+hi)/2
       if(composition(mid)<x)lo=mid
       else hi=mid
     }
     return (lo+hi)/2
   }
   const grain=(310-268)/(1/Math.sqrt(16e-6)-1/Math.sqrt(64e-6))
   const intercept=268-grain/Math.sqrt(64e-6)-150*fraction(8)
   return [100*fraction(10),grain,intercept+grain/Math.sqrt(36e-6)+150*fraction(10),composition(.315)]
 },
 '14':()=>{
   // Integrate the internal dashpot strain directly. Enforce force balance
   // at each evaluation in the second run and recover matrix stress.
   const vf=.18,Ef=48000,Em=3000,eta=10800000,e0=.840/350
   const E=vf*Ef+(1-vf)*Em,S=E*e0
   function state(x:number,hold:boolean){
     const strain=hold?e0:(S+(1-vf)*Em*x)/E
     const m=Em*(strain-x)
     return {slope:m/eta,m,pull:45*(vf*Ef*strain+(1-vf)*m),extension:350*strain}
   }
   function run(hold:boolean,t:number){
     const dt=t/600
     let x=0
     for(let n=0;n<600;n++){
       const a=state(x,hold).slope,b=state(x+dt*a/2,hold).slope,c=state(x+dt*b/2,hold).slope,d=state(x+dt*c,hold).slope
       x+=dt*(a+2*b+2*c+d)/6
     }
     return state(x,hold)
   }
   function firstCross(high:(s:number)=>boolean){
     let a=0,b=7200
     for(let n=0;n<53;n++){const s=(a+b)/2;if(high(s))a=s;else b=s}
     return (a+b)/120
   }
   return [state(0,true).pull,firstCross(t=>run(true,t).pull>1000),firstCross(t=>run(false,t).m>Em*e0/Math.E),run(false,5400).extension]
 }
}
