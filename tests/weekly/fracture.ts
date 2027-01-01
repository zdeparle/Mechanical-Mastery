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
    const bounds=(t:number,ds:number[],es:number[])=>ds.flatMap(d=>es.map(e=>t-d-e))
    const t=bounds(3245,[9,18],[2,4]);near(Math.min(...t),3223);near(Math.max(...t),3234)
    return {1:Math.min(...bounds(250,[12,18],[3,5])),3:8*3600*.5*2,4:(35-10-99)-(0-6-99)}
 },
 '02':()=>{
    const s=[16,19].flatMap(p=>[18,21].map(w=>1000*p/(5*(30-w))))
    near(Math.max(...s),422.22,.01);near(Math.min(...s),266.67,.01)
    const p=50+hypot(50,100),q=50-hypot(50,100)
    return {1:120-120*.65,3:Math.max(...[7,8].flatMap(p=>[20,25].map(a=>p*1000/a))),4:sqrt((p*p+q*q+(p-q)**2)/2)}
 },
 '03':()=>{
    near(1.22*155*sqrt(PI*.0066),27.23,.01)
    near(root(a=>1.22*155*sqrt(PI*a/1000)-28,6,8),6.979,.001)
    return {1:180*sqrt(PI*6/2000),3:root(a=>1.2*160*sqrt(PI*a*.001)-30,0,20),4:root(a=>160*sqrt(a)-120*sqrt(8),0,10)}
 },
 '04':()=>{
    const c=(a:number)=>.012e-6+(a-.01)*2e-6
    near((.096e-3/c(.011))**2/(.04)*2e-6,2351,.5)
    return {1:(20e6)**2/(200e9),2:(20e6)**2/(200e9/.91),4:root(r=>25/sqrt(2*PI*r*.001)-500,.0001,2)}
 },
 '05':()=>{
    const S=(n:number)=>400*exp(log(.5)*log(n/1e4)/log(100))
    near(root(n=>S(n)-240,1e4,1e6),297804,1)
    near(root(n=>S(n)-225,1e4,1e6),457246,1)
    return {1:240-(240-90)/2,2:(1-.6)+.6*2.5,4:root(s=>120*1.5/s+120/600-1,120,400)}
 },
 '06':()=>{
   const n=(e:number)=>root(n=>.005*(2*n)**-.1+.30*(2*n)**-.5-e,50,1e7)
   near(n(.00499054),5000,.5);near(n(.00155594),500000,60)
   near(1/(12/n(.00499054)+10000/n(.00155594)),44.64,.01)
   return {1:50*(.010-800/200000),2:root(n=>.20/sqrt(2*n)-.0025,10,1e5),4:(100*50000+500*4000)/(4000*50000)}
 },
 '07':()=>{
    const cycles=(a:number,b:number,s:number,y:number)=>area(x=>1/(1e-11*(s*y*sqrt(PI*x))**3),a*.001,b*.001)
    near(cycles(2,8,110,1.2),174598,1);near(cycles(3,8,110,1.2),110519,5)
    return {1:1e6*1e-11*20**3,2:(120-20)*sqrt(PI*.004),4:cycles(1,4,100,1)}
 },
 '08':()=>{
   const miss=(delay:number)=>.04+.96*[.7,.85,.95].reduce((p,q,i)=>p*((i+1)*30000+delay<105000?1-q:1),1)
   near(miss(18000),.0832);near(miss(10000),.04216)
   return {1:150-150*.92,3:100*(1-.8)*(1-.9),4:100*95/(95+95)}
 },
 '09':()=>{
   near(1.2e-5*(250/1500)*3000000,6)
   near(100*400*3e-7+6/500,.024)
   return {1:1e9*1e-5*400*1000/1e9,2:root(s=>25*(5-1)*s-16000,0,300),4:120**3/100**3}
 },
 '10':()=>{
    near([100,300,300,600,200,300,500,700].reduce((a,b)=>a+b),3000)
    near(7/8*4/6*1/2,.2917,.0001)
    return {1:100*.8*(1-1/(10-2-4)),3:root(k=>4/k-1600,.00001,1),4:60/.8}
 },
 '11':()=>{
   for(const [i,b] of [1.5,2,2.5].entries()){
      const s=(t:number)=>exp(-((t/2000)**b))
      near(root(t=>s(t)-.95,.1,2000),[276.1,452.96,609.61][i]!,.01)
      near(s(2000)/s(1000),[.5239,.4724,.4390][i]!,.0001)
   }
   return {1:100*(1-exp(-1)),2:root(t=>exp(-((t/1000)**2))-.90,0,2000),4:log(.8/.1)/log(2)}
 },
 '12':()=>{
   const success=(n:number,q:number)=>.99*q*Array.from({length:n},(_,i)=>.04**i*.96).reduce((a,b)=>a+b)
   near(success(2,.995),.98347392);near(success(3,.995),.9849869568);near(success(2,.998),.986439168)
   return {1:100-5-.95,3:100*(1-.99*(.9+.1*.9)),4:100*exp(-.1)*exp(-.2)}
 },
 '13':()=>{
    near([-12,-8,-5,-7,-9,-4,-6,2].reduce((s,x)=>s+x)/8,-6.125)
    const favorable=Array.from({length:256},(_,i)=>i.toString(2).split('1').length-1).filter(n=>n>=7).length
    near(favorable/256,.03515625)
    return {2:100*(.02*.1+.02*.9*.2),3:1/32,4:Math.ceil(log(.05)/log(.95))}
 },
 '14':()=>{
    const grow=(a:number)=>area(x=>1/(1e-11*(1.25*120*sqrt(PI*x))**3),a/1000,.0045)
    near(grow(1.5),116136,1);near(grow(2),79322,1)
    near(1.25*160*sqrt(PI*.0048),24.56,.005);near(1.25*160*sqrt(PI*.0052),25.56,.005)
    near(root(a=>1.25*160*sqrt(PI*a*.001)-25,1,8),4.974,.001)
    return {1:12000/(4*12),3:root(p=>24*p/16-30,0,30),4:area(x=>(1.25*sqrt(x))**-3,1,2)/area(x=>x**-1.5,1,2)}
 },
}
