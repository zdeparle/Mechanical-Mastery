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
    const slope=(.180-.105)/(250-100)
    near(4000/40/slope,200000)
    near((.105+60*slope)/2,.0675)
    return {1:root(u=>200000*90*u/300-9000,0,1),3:root(r=>r+2400-600,-3000,0),4:area(x=>2500*x/.00016,0,.00016)}
 },
 '02':()=>{
    const x=root(x=>60*x-40*((-20+40*x)/60)-100,0,10)
    near(x,2.6);near(.5*(20*x*x+40*(1.4-x)**2+20*.4**2),98)
    return {1:[20,45,60].reduce((s,k)=>s+k,0),2:root(x=>30*x+20*(x-3)-20,0,5),4:root(r=>50*(.8+.2)-15-r,-100,100)}
 },
 '03':()=>{
   near(area(x=>4*(400-x)/800000,0,400),.4)
   for(const [i,n] of [1,2,4,25].entries())near(area(x=>4*(400-x)/8,0,400/n)/(400/n),[100,150,175,196][i]!)
   return {1:(.040+.020)/240*1e6,3:area(()=>-75000*40/200**2,0,200),4:area(x=>(300+2*(300-x))/500000,0,300)}
 },
 '04':()=>{
    near(area(x=>(600-2*x)/300000+.0004,0,150),.285)
    return {1:area(s=>120*s*(2+3*s),0,1),2:root(s=>s/70000-30*20e-6,0,70),4:area(s=>3*200*4*s*(1-s),0,1)}
 },
 '05':()=>{
   const c=sqrt(.99),u=(120+1600*c)/600,v=(-1.6-c*u)/.1
   near(v,-44.39,.02);assert(hypot(300*c+u,30+v)>300)
   near(600*.4**2/2+1000*(.6*.4-.8*.55)**2/2,68)
   return {1:((.1-.1)*.6+(-.05-.05)*.8),2:(.5*500*((-.6+.8)**2-(-.6-.8)**2))/2,4:root(v=>2*800*v*.8*.8+256,-1,0)}
 },
 '06':()=>{
   const tip=area(x=>-1200*(2-x)**3/(2*240000),0,2)
   near(tip,-.010)
   near(area(x=>-1200*(2-x)**2*(1-x)/(2*240000),0,1),-.0035416667)
   return {1:area(x=>-360*2*((x/2)**3-(x/2)**2),0,2),3:area(x=>-300*(2-x)/150000,0,2),4:1/area(x=>(2-x)**2/100000,0,2)}
 },
 '07':()=>{
   const G=120000/(2*1.2),lam=120000*.2/(1.2*.6)
   const e=[.001,-.0002,.0003]
   const sx=2*G*.001+lam*.0008,sy=2*G*(-.0002)+lam*.0008
   near((sx*.001-sy*.0002+G*.0003**2)*2000,259.67,.01)
   return {1:1e6*(.0008-.0005),2:root(z=>z-.3*(140-40),-100,200),4:area(()=>15*6,0,20)}
 },
 '08':()=>{
   const outer=[[0,0],[60,0],[60,40],[0,40],[0,0]];let fx=0,fy=0,W=0
   for(let i=0;i<4;i++){
     const [x,y]=outer[i]!,[X,Y]=outer[i+1]!
     const bx=(y!-Y!),by=X!-x!
     fx+=120*bx-4*by;fy+=80*by-4*bx
     W+=((X!-x!)*(15-y!)-(Y!-y!)*(24-x!))*.5*(120*.001+80*.0005+.0004)
   }
   near(fx,0);near(fy,0);near(W,384.96)
   return {1:1*3-7*1+7*7-3*3+3*1-1*7,2:((20-5)*(10-4)-5*4)/(20*10),4:1e6*(.006/30+.008/20)}
 },
 '09':()=>{
   near(area(y=>2*2*(3+y),-1,1),24)
   near(.0025*4,.01);near(.0025-2*.00125,0)
   return {1:60/4,2:4*area(s=>s*s,-1,1),4:Math.min(...[-1,1].flatMap(x=>[-1,1].map(y=>6+2*x-3*y)))}
 },
 '10':()=>{
   for(const h of [4,2,1,.5,.25]) {
     const q=.8-.005*h*h
     near(q,[.720,.780,.795,.79875,.7996875][[4,2,1,.5,.25].indexOf(h)]!)
   }
   return {1:root(p=>2**p*.3-.9,0,6),2:root(q=>(q-.960)-4*(q-.996),0,3),4:35*(1-2*cos(PI))}
 },
 '11':()=>{
   near(root(t=>4*(t-40)-12,0,60),43)
   near(root(h=>22+16*(1/h+.75)-45,.1,5),1.455,.0005)
   return {1:1/(.04/(300e-6*200)),3:root(f=>.6*30-f,0,50),4:root(x=>3*x-24,-10,20)}
 },
 '12':()=>{
   for(const [i,[a,b,c]] of [[4/3,1/3,2/3],[2,0,1]].entries()){
      const l=root(l=>(4e6-l*a!)*(2e6-l*c!)-(-2e6-l*b!)**2,0,2e6)
      near(sqrt(l)/2/PI,[128.23,121.81][i]!,.01)
      near((2e6-l*c!)/(2e6+l*b!),sqrt(.5))
   }
   return {1:12*area(x=>x**2,0,1),2:root(f=>(2*PI*f)**2-40000,0,100),4:12*4.5}
 },
 '13':()=>{
   for(const [i,k] of [1800,19800].entries()){
     const u=root(x=>200*x+k*Math.max(0,x-.25)-90,0,1)
     near(k*(u-.25),[36,39.6][i]!)
   }
   return {1:1+(33-12)/14,2:90-150*.30,4:root(k=>100*.405+.005*k-60,0,10000)}
 },
 '14':()=>{
   near(area(t=>10*12*(36000/(120*PI))*cos(t)**2,-PI/2,PI/2),18000,1e-6)
   near(.5*18*.062875,.565875)
   for (const [i,h] of [4,2,1,.5].entries()){
      near(.063-.0005*h*h,[.055,.061,.0625,.062875][i]!)
      near(162-h*h,[146,158,161,161.75][i]!)
   }
   return {1:16000/(2*10*(64/2-12)),2:12000/area(t=>15*8*cos(t)**2,-PI/2,PI/2),4:area(t=>4*.04*t+8*.07*t,0,1)}
 },
}
