import assert from 'node:assert/strict'
const near=(a:number,b:number,error=1e-8)=>assert(Math.abs(a-b)<error, a+' differs from '+b)
const area=(f:(u:number)=>number,a:number,b:number,steps=12000)=>{
 let total=0
 for(let i=0;i<steps;i++) total+=f(a+(i+.5)*(b-a)/steps)
 return total*(b-a)/steps
}
const root=(f:(u:number)=>number,lo:number,hi:number)=>{
 const s=Math.sign(f(lo))
 assert(s*Math.sign(f(hi))<0)
 for(let i=0;i<75;i++){
  const m=(hi+lo)/2
  if(Math.sign(f(m))===s)lo=m
  else hi=m
 }
 return (hi+lo)/2
}
const {sqrt,abs,PI,sin,cos,atan2,log,hypot,exp}=Math
const deg=PI/180
export const oracles:Record<string,()=>Record<number,number>>={
 '01':()=>{
   const x=(u:number)=>3-2*u+u*u-.25*u**3
   const a=(x(3.01)-2*x(3)+x(2.99))/.01**2
   for(const [shift,limit,time] of [[-.06,4.8615,3.95],[0,5.1,4],[.06,5.3415,4.05]]){
     const t=[0,2,5,6,8],v=[0,2.4,-1.2,-1.2,0]
     let pos=.3,d=0,peak=.3,when=0
     for(let i=0;i<t.length-1;i++) for(let j=0;j<12000;j++){
       const f=(j+.5)/12000,dt=(t[i+1]-t[i])/12000,u=shift+v[i]*(1-f)+v[i+1]*f
       pos+=u*dt; d+=Math.abs(u)*dt
       if(pos>peak){peak=pos;when=t[i]+(j+1)*dt}
     }
     near(peak,limit)
     near(when,time)
     if(!shift){near(pos,2.1);near(d,7.8)}
   }
   return {1:a,2:area(u=>abs(-3+2*u),0,4),4:1.5-6+area(u=>(3-u)*(2-.8*u),0,3)}
 },
 '02':()=>{
   const flight=root(t=>1.25-.5*9.81*t*t,0,1)
   near(1.2*flight,.606,.0005)
   for(const [h,d,b] of [[0,2.5,.2],[.5,2.7333,.21867]]){
     const t=root(t=>h+4.9*t*(1-t),.5,2)
     const x=[.8,1.2].map(u=>(u+3)*t-1.5*t)
     near((x[1]+x[0])/2,d,.00005)
     near((x[1]-x[0])/2,b,.000005)
     if(h)near(x[1]-2.7,.252,.0005)
   }
   return {1:atan2(3,-4)/deg,3:3*root(t=>.8-5*t*t,0,1),4:root(v=>v*(v/9.8)-4.9*(v/9.8)**2-2.5,1,10)}
 },
 '03':()=>{
   const g=9.8
   const t=root(x=>(24*g-2*x)/24-x/6,0,80)
   near(t,39.2)
   const feasible=[]
   for(let m=20;m<=23;m++) {
     const T=root(x=>2*(48*g-2*x)/48-(x-m*g)/m,0,500)
     const a=(48*g-2*T)/48
     if(T<=230&&a>0&&a<=.6)feasible.push(m)
     if(m===21)near(sqrt(1.2/a),1.641,.0005)
   }
   assert.deepEqual(feasible,[21,22])
   return {1:(360-45*g)/45,3:4*g-25*sin(atan2(3,4)),4:root(x=>(6*g-x)/6-(x-4*g)/4,0,60)}
 },
 '04':()=>{
   const demand=(t:number,T:number)=>.4*hypot(3/T,(3*t/T)**2)
   near(root(t=>demand(t,1)-3.724,0,1),.9896,.00005)
   near(root(t=>demand(t,t)-3.724,1,2),1.2592,.00005)
   assert(demand(1.26,1.26)<3.724)
   near(area(t=>.5*(1-exp(-4*t)),0,.5),.1419,.00005)
   let time=0,v=0
   while(v<.9){v+=.00001*(1-v)*2;time+=.00001}
   return {2:14**2/(32*9.8),3:50*(9.8-144/20),4:time}
 },
 '05':()=>{
   const p=(t:number)=>{
     const v=4*t-4*t*t/3
     const a=4-8*t/3
     return (12*a+12)*v
   }
   near(p(.75),81)
   near(p(2.5),-100/3)
   near(area(t=>Math.max(p(t),0),0,3),96.6797,.00005)
   near(area(t=>p(t)/(p(t)>0?.8:2),0,3),108.51,.005)
   near(area(t=>p(t),0,3),72,.00001)
   near(root(x=>72-12*x-15*x*x,0,2),1.827,.0005)
   return {1:sqrt(4+2/3*area(x=>9-3*x,0,4)),2:-2*5+3*(-4),4:480+.25*480-350+350*.6}
 },
 '06':()=>{
   const m=.250,g=9.8,r=.4
   const forces=(h:number,D:number)=>{
      const v2=2*g*h-2*D/m
      return Array.from({length:181},(_,a)=>m*((v2-2*g*r*(1-cos(a*deg)))/r+g*cos(a*deg)))
   }
   near(Math.min(...forces(1.07,.16)),.0575)
   near(Math.max(...forces(1.07,.12)),14.9575)
   near(root(h=>Math.min(...forces(h,.16)),1,1.3),1.06531,.000005)
   near(root(h=>Math.max(...forces(h,.12))-15,1,1.3),1.07347,.000005)
   near(60*root(u=>u*u*(3-2*u)-.64,0,1),35.67,.005)
   near(root(x=>x*(150*x+2.94)-3,0,.2),.13196,.000005)
   const pot=(u:number)=>7+2*u-5*u*u+u**3
   return {1:(pot(1.4999)-pot(1.5001))/.0002,3:root(x=>200*x*x/2+.9-(2*g*.25),0,.5),4:root(v=>v*v-4*g-g,0,10)}
 },
 '07':()=>{
   // Time-step the pulse without using the first temporal moment identity.
   let x=0, va=3, vb=-.4
   const h=1e-7
   for(let i=0;i<80000;i++){
     const t=(i+.5)*h, f=325*(t<=.003?t/.003:(.008-t)/.005)
     const a=(-f-4)/.5
     x+=h*(va+.5*h*a);va+=h*a;vb+=h*f/.75
   }
   near(x,.012477,.0000005);near((vb-va)/3.4,.2933,.00005)
   near(.25*(9-va*va)+.375*(.16-vb*vb)-4*x,1.5652)
   const vcm=(1.8*2-.6*2)/(1.8+.6)
   return {1:(5/.02+9.8)*.25*.02,2:2*4/4-4,4:.9*(2-vcm)**2+.3*(-2-vcm)**2,5:area(m=>2/m,4,6)}
 },
 '08':()=>{
   near(area(r=>r**3*2*4.2/(.3**2-.1**2),.1,.3),.21)
   const I=area(r=>r*r*1.8/.45,0,.45)+.4*.35**2
   near(I,.1705);near((9.8*(1.8*.225+.4*.35)/I),31.33,.005)
   near(root(T=>.45*20/T+.24-1.8,5,6),5.769,.0005)
   near(area(t=>1.44*(8+3.2*t),0,6.25),162)
   return {1:-50*.08-20*.12,2:area(t=>720*t/1.5/60,0,1.5),3:area(x=>3*x*x/.6,-.2,.4),5:-area(w=>.16*w,20,-10)}
 },
 '09':()=>{
   const p=10, R=.15,I=.027, M=3
   const f=(h:number)=>root(y=>(p+y)/M+R*(R*y-h*p)/I,-10,10)
   near(f(.09),1.429,.0005);near(f(0),-2.857,.0005);near(f(-.09),-7.143,.0005)
   near(sqrt(2*(10+f(.09))/3*.8),2.469,.0005)
   const a=(10-2.646)/3, alpha=(.09*10-2.646*.15)/I
   assert(a+R*alpha>0)
   near(6/5.88,1.0204,.00005)
   near(area(t=>5.88*(6-5.88*t),0,6/5.88),18)
   return {1:root(v=>.5*v*v+.2*v*v-9.8*.7,0,10),2:-1.8/.6,4:18*(1/1.5-1/2.4),5:root(w=>.3*(w-6)+.2*(w+4),-4,6)}
 },
 '10':()=>{
   for(const [gap,drop] of [[.15,.22727],[.1,.2],[.2,.25455],[.19,.24909]]){
      near(root(x=>10*x+Math.max(12*(x-gap),0)-3.2,0,.4),drop,.000005)
   }
   near(6000*(400/(80*200000)+200/(120*70000)),.2929,.00005)
   return {1:(area(x=>400*x*x/3,0,3)+180*.5)/3,3:.240*(3*1200/8),4:1500*(-18/1500),5:root(A=>5000*600/(200000*A)-.2,10,150)}
 },
 '11':()=>{
   const mu=2.4e12,r=2.4e6
   const peri=(v:number)=>root(x=>.5*(r*v/x)**2-mu/x-.5*v*v+mu/r,1e6,2.2e6)
   assert(peri(875)<1500e3)
   near(peri(875)/1000,1488.61,.005)
   near(peri(900),1633613.445,.0005)
   near(peri(895)/1e3-1500,103.42,.005)
   near(peri(898)/1e3-1500,121.46,.005)
   near(root(v=>peri(v)-1620e3,895,900),897.7584,.00005)
   near(PI*sqrt(((peri(900)+r)/2)**3/mu),5808,.5)
   return {1:9/(1.5**2),3:root(v=>.5*v*v-4.5e12/1e6,0,1e4),4:2*sqrt((.5*(2+6))**3),5:5*3600*(4000/10000)}
 },
 '12':()=>{
   const c=4*log(2)/.4,k=2*(c*c/16+(5*PI)**2)
   const amp=(f:number)=>1e3/hypot(k-2*(2*PI*f)**2,c*2*PI*f)
   const tuned=(damping:number)=>1e3/(damping*5*PI)
   near(tuned(c),9.18448,.000005)
   assert(tuned(c)<9.7)
   near(root(d=>tuned(d)-9.7,6,7),6.5631,.00005)
   near(amp(2.5),9.1705,.00005)
   const fpeak=root(f=>amp(f+1e-6)-amp(f-1e-6),2.4,2.6)
   near(fpeak,2.48474,.000005);near(amp(fpeak),9.1845,.00005)
   near(2*PI*sqrt(.6/9.8),1.555,.0005);near(2*PI*sqrt(.9/9.8),1.904,.0005)
   return {1:2*PI*sqrt(.8/180),2:sqrt(.5**2-.3**2),3:root(c=>8*exp(-c*1.2/1.5)-2,.1,3),5:3e3/hypot(50,120)}
 },
 '13':()=>{
   const c1=6/.12,mu=.02, t=mu*c1*c1
   const c2=root(c=>-.25-((t/c1-t/c)/(t/c1+t/c)),5,80)
   near(c2,30);near(3/c1+4.5/c2,.21)
   const E=(height:number,z:number)=>area(t=>z*(height*PI/.05*sin(2*PI*t/.05))**2,0,.05)
   near(E(.004,1)*1e3,1.5791,.00005)
   near(E(.004,1),E(.001,1)+E(.003,5/3))
   return {1:120/4,2:24*.025,3:.020*(3/.05)**2,4:area(t=>80*.004*2*PI*25/80*.004*2*PI*25*cos(50*PI*t)**2,0,1)}
 },
 '14':()=>{
   const ff=Array.from({length:5},(_,n)=>336*(n+1)/2/1.12)
   for(const [i,f] of [150,300,450,600,750].entries()) near(f,ff[i])
   near((336+4)/(336/450)-450,5.36,.005)
   const period=1/(2*((404+396)/2-396))
   return {1:340/(4*.5/5),3:(350+7)/((350-10)/700),4:area(th=>.005*2*PI*4*sin(th),0,PI),5:period}
 },
}
