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
   near(5+(12000-9020)*6/6000,7.98);near((8-7.945)*1000,55)
   near(20+5+20+2+60*.25,62);near((80-15-10-20-5)/100,.3)
   return {1:1600/1600/4*10,3:area(()=>80,0,.45),4:root(e=>e+13+18+7+10-60,0,50)}
 },
 '02':()=>{
  near(24e6/12*.0005-1,999);near(170+45+2*30,275)
  near(4*.45+.275,2.075);near(4*.5+.275,2.275)
  return {1:16e6*.001/16-1,2:(50-65500+2**16)%2**16,4:90+17+18*2}
 },
 '03':()=>{
  const motion=[100,100,101,101,102,102]
  assert.deepEqual(motion.slice(1).map((v,i)=>(v-motion[i])/2),[0,.5,0,.5,0])
  near((9-4090+4096)*2,30);near(1/(7.1-3.1),.25)
  return {1:8000/(4*800*4),3:(480-510)*.002/.005,4:1600*1800/60/1e3}
 },
 '04':()=>{
  near(.40*log(3*8192/3.3),3.57,.005)
  near(1/log(271/37),.502,.001);near(1/log(135/18),.496,.001)
  near(.5*log(4000),4.147,.001);near(.5*log(8192),4.505,.001)
  return {1:root(i=>1.6+.02*20*i-1,-10,10),2:2048/2**12,4:root(t=>exp(-t/.25)-1/2048,0,3)}
 },
 '05':()=>{
   near(12*10/115200*1e3,1.041667,.001);near(115200/120,960)
   near((2050-1000+40)*120/1e6,.1308);near((1090-120)*120/1e6,.1164)
   return {1:1e3*16*(1+8+1)/200000,2:204-.7-201,4:15+25e-6*2*1e6}
 },
 '06':()=>{
  const need=(w:number,tau:number,di:number)=>.08*w+1.2*tau/.08+.003*di
  near(need(80,.32,0),11.2);near(need(200,.32,0),20.8);near(need(150,.24,2000),21.6)
  near(root(di=>need(150,.24,di)-20,0,2000),1467,1)
  near(-2*(8-2),4-.08*2*100)
  return {1:root(i=>i*2+.06*150-15,0,7),2:4*1.5+.002*1000+8,4:root(a=>.005*a+.04+.10-.34,0,90)}
 },
 '07':()=>{
  const one=(f:number)=>{
    let i=0,hi=0
    for(let n=0;n<2000;n++){
      hi=14+(i-14)*exp(-.4/f/.0005)
      i=-6+(hi+6)*exp(-.6/f/.0005)
    }
    return [i,hi]
  }
  const [a,b]=one(1e4),[c,d]=one(2e4)
  near(a,1.524,.001);near(b,2.483,.001);near(c,1.761,.001);near(d,2.241,.001)
  near(sqrt(24**2+1.6/.004),31.24,.01);near(.5*.004*(30**2-24**2),.648)
  return {1:.4*24-.6*24,2:(16-16*.25)*(.25/10000)/.001,4:root(v=>.005*(v*v-400)/2-.96,20,60)}
 },
 '08':()=>{
   const req=[2,4,8].map(g=>{
     const w=.4*g/.02
     const power=(5*2+20)*.4/.9+.00002*(2*g/.02)*w
     const i=power/w/.1
     return [.1*w+2*i,i]
   })
   near(req[0][1],3.373,.001);near(req[1][0],11.49,.005);near(req[2][0],17.99,.005)
   const hi=48*(1-exp(-.2))/(1-exp(-.5))
   near(hi,22.11,.005);near(hi*exp(-.3),16.38,.005)
   return {1:.6/.02*4,2:40*.4/.8/50,4:sqrt((4**2+2*(-2)**2)/6)}
 },
 '09':()=>{
    const torque=(w:number,a:number)=>.001*a+.001*w+.05*Math.sign(w)+.02
    ;[20,-20,60,-60].forEach((w,i)=>near(torque(w,0),[.09,-.05,.13,-.09][i]))
    near(torque(40,80),.19);near(torque(40,-80),.03);near(.16-torque(40,30),.02)
    return {1:root(d=>.19-d+(-.13-d),-1,1),2:root(F=>(.09-F)/20-(.17-F)/60,0,.1),4:root(j=>.31-j*70-(.11+j*30),0,.02)}
 },
 '10':()=>{
   const trace=(round:boolean)=>{
     let z=.4
     return [2,2,1,.5,0,-.5,-.5,0].map(e=>{
      const q=1.2*e+z,u=Math.max(-2,Math.min(2,q)),d=round?Math.round(.4*e*2)/2:.4*e
      if(!((q-u)*d>0)) z+=d
      return [u,z]
     })
   }
   const [a,b]=[trace(false),trace(true)]
   ;[2,2,1.6,1.4,1,.4,.2,.6].forEach((i,k)=>near(a[k][0],i))
   near(b[3][0],1.5);near(b[7][1],.9)
   return {1:1000*area(()=>30*.2,0,.002),2:Math.min(2,2.8,1+50*.005),4:root(z=>.2+2.5*.2+z-.3,-1,1)}
 },
 '11':()=>{
    const duration=(d:number,v:number,a:number)=>{const w=Math.min(v,sqrt(a*d));return 2*w/a+(d-w*w/a)/w}
    near(duration(.12,.6,2),.49,.001);near(duration(.3,.6,2),.8);near(duration(.24,.6,2),.7)
    near(.25/.6-.15,.26667,.00001)
    return {1:root(w=>2*.5*w*w/2-.08,0,.6),2:root(t=>.5*(t+.5)-.5,0,2),4:150*(.10+.40)}
 },
 '12':()=>{
  near(-1+(4080-4000)*.002,-.84);near(40*.001+40**2/16000,.14)
  near((.16-.14)/40,.0005)
  return {1:2-.005*(560-500),3:100*.004+area(t=>100-2500*t,0,.04),4:Math.max(...[8004,7999,8006,8001].map(c=>2*c))-7999*2}
 },
 '13':()=>{
    const samples=[6,33,37,35,null,41,45,40],skews=[.05,.2,.25,.20,0,.05,.05,.05]
    assert.deepEqual(samples.map((x,j)=>x==null?-1:Number(x>15+100*skews[j])),[0,0,0,0,-1,1,1,1])
    const res=[20,21,20,22,24,23]
    return {1:5+7+10+.25*80,3:2*res.findIndex((_,j)=>j>=2&&res.slice(j-2,j+1).every(x=>x>20)),4:82-25-.3*150}
 },
 '14':()=>{
   near((6*4+6)/12,2.5);near(15-(2*2.5+12*.6+.003*1000),-.2)
   near(.6*.18,.108);near(.1/.6,.16667,.00001)
   const measured=[12,22,26,20,16]
   const hard=3,rate=8,step=2
   near(Math.max(...measured)+hard+rate*step/2,37)
   // For a continuous error e, each endpoint bounds |e| by a line
   // of slope ±rate. Bound every time in each interval, not just the grid.
   const upper=measured.map(n=>Math.abs(n)+hard)
   const peaks=upper.slice(1).map((right,i)=>{
     const left=upper[i]
     const t=root(t=>left+rate*t-(right+rate*(step-t)),0,step)
     return Math.round((left+rate*t)*1e6)/1e6
   })
   assert.deepEqual(peaks,[28,35,34,29])
   // A piecewise-linear trace reaches the limit without exceeding
   // the speed bound or any of the five measurement intervals.
   const path=[[0,12],[2,25],[3.25,35],[4,29],[6,20],[8,16]]
   for(let i=1;i<path.length;i++){
     const [t,e]=path[i],[t0,e0]=path[i-1]
     assert(Math.abs(e-e0)<=rate*(t-t0))
   }
   measured.forEach((value,i)=>assert(Math.abs(path.find(([t])=>t===step*i)![1]-value)<=hard))
   near(Math.max(...path.map(([,e])=>e)),35)
   return {1:root(t=>42+120*t-90,0,1),3:20+4+12*2/2,4:18-(10+4*1.8+.002*1000)}
 },
}
