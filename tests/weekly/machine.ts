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
    const v=(t:number)=>Math.min(7.5*t,.75,7.5*(.5-t))
    near(area(v,0,.5),.3);near(root(w=>.50+.35*w-.90+.30*w,0,1),.6154,.0001)
    return {1:root(v=>v*.5+2*.5*.2*v-.42,0,2),3:root(f=>f-13-12*4.5,0,90),4:12*60*8*250}
 },
 '02':()=>{
    near(root(f=>1950+1.05*f-90*60,0,5000),3286,.5)
    near(root(f=>1650-1.05*f-300,0,5000),1286,.5)
    return {1:root(k=>40+48*k-160,0,10),2:Math.max(...[5500,6000].flatMap(f=>[48,52].map(a=>f/a))),4:hypot(.04*.5,.04*sqrt(.75))}
 },
 '03':()=>{
    const U=(f:number,d:number,D:number,n:number)=>((f*D/2)**2)*(PI*D*n)/(2*80000*PI*d**4/32)
    const K=(n:number)=>.5/U(1,4,28,n)
    near(160/K(8),10.976)
    near(11*K(7),183.3,.05)
    return {1:.5/U(1,3,30,8),2:(31/28+.615/8)*400/(PI*2**4/32),4:root(n=>U(5,3,30,n)-2.5,.5,14)}
 },
 '04':()=>{
    const u=(x:number,s:number)=>((x+s)*20-x*20)/400+((x+s)*20+x*20)/640
    near(u(4.3,8),.91875);near(u(5.3,8),.98125)
    near(root(x=>u(x+.5,8)-1,0,15),5.1);near(root(s=>u(6.5,s)-1,0,10),7.308,.001)
    // Use the exact intercept for the decimal field, checked by bisection.
    const mean=(200-80)*400/200
    near(root(m=>80/200+m/400-1,0,400),mean)
    return {1:(140*2+40*2)/2,3:mean,4:root(x=>18-(x+.5+8)-3,0,18)}
 },
 '05':()=>{
    const F=(kb:number,km:number,a:number)=>root(f=>a-f/kb-f/km,-1,100)
    near(F(150,450,.01),1.125);near(19*.96/(.21*8)-1.125,9.732,.001)
    return {1:1/(24/60+16/40)*200,2:F(150,600,1.5/12),4:F(200,800,16*(1/200+1/800)-.020)}
 },
 '06':()=>{
    const q=(f:number,p:number,c:number)=>Math.max(0,f-p*(1-c))
    near(root(f=>.5*q(f,8,.2)-1.5,0,15),9.4)
    near(root(f=>q(f,8,.2)+8-15,0,15),13.4)
    return {1:15-root(s=>300*s+700*s-12,0,.5)*700,2:((q(10,16,.25)+16)-10)*500/60,3:4*q(6,2,.25)*.2}
 },
 '07':()=>{
    const group=(e:number)=>[40,-40].flatMap(x=>[30,-30].map(y=>({x,y,a:.6*e*y,b:-1500-.6*e*x})))
    for(const e of [30,60]) near(group(e).reduce((v,f)=>v+f.x*f.b-f.y*f.a,0),-6000*e)
    near(root(e=>hypot(group(e)[0]!.a,group(e)[0]!.b)-2500,0,100),37.7,.1)
    return {1:(80*(-900)-20*600)/1000,2:hypot(60000*40/(2*40**2),2000/2),4:64000*40/area(y=>3*y*y,-40,40)}
 },
 '08':()=>{
    for(const [i,k] of [2,4,8].entries()){
      near(.12*(1/25+1/k),[.0648,.0348,.0198][i]!)
      near(root(f=>f/25+f/k-.1,0,1),[.185,.345,.606][i]!,.0005)
    }
    return {1:1000*Math.min(...[24.998,25.01].flatMap(h=>[24.99,25.004].map(s=>h-s))),3:1000*root(f=>f/20+f/30-.020,0,2),4:Math.asin(.03/150)}
 },
 '09':()=>{
   near(root(t=>4-40*(1-exp(-t/100)),1,30),10.536,.001)
   for(const [i,t] of [8,12,20].entries()) {let T=0;for(let k=0;k<500;k++)T=T*exp(-t/100)+4;near(T,[52.03,35.37,22.07][i]!,.005)}
   // Integrate the wear model independently, then submit the exact N·mm balance.
   const force=30000/(3*.25*((20+60)/2))
   near(30/area(r=>3*.25*r/.04,.02,.06),force)
   return {1:force,2:area(t=>16*(100-12*t/.12),0,1),4:root(t=>t*.75+3-t,0,40)}
 },
 '10':()=>{
    for(const [i,g] of [2,4,8].entries()){
       const J=.0008+.04/g**2, speed=25*g
       const k=.5*J*speed**2
       near(k-.8*25*.25/2,[11,14,26][i]!)
       near(sqrt(area(t=>t>.75?0:(.8/g+J*g*(t<.25?100:t<.5?0:-100))**2,0,1)),[1.566,.949,.811][i]!,.0005)
    }
    return {1:2*(.5*10*.4**2)/100**2,2:(.001+.040/16)*-400+2/4,4:sqrt(area(t=>t<.2?9:t<.65?1:0,0,1))}
 },
 '11':()=>{
    for(const [i,d] of [22,25,28].entries()){
      const I=PI*d**4/64
      near(area(x=>2*800*x*x*.5/(200000*I),0,120),[.20036,.12016,.07636][i]!,.00001)
      near(1.6*96000*d/2/I/180+sqrt(3)*1.3*28000*d/2/(2*I)/600,[.867,.591,.420][i]!,.0006)
    }
    return {1:hypot(-300,400),3:root(t=>(60*400*t/1e6)**(1/3)*1.5-9,0,20000),4:root(y=>y*25**4-.2*20**4,0,1)}
 },
 '12':()=>{
    const costs=[0,1,2,3,4,5,6,7].map(k=>({cost:(k&1?2:0)+(k&2?1:0)+(k&4?2:0),width:(k&1?.030:.060)+(k&2?.010:.035)+(k&4?.005:.025)})).filter(k=>k.width<=.080&&k.cost<=3)
    assert.equal(costs.length,2)
    near(Math.max(...costs.map(k=>k.width)),.075)
    return {1:Math.max(...[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(c=>a*.03-2*b*.025+c*.025)))),2:hypot(5,12),4:root(t=>.3-.05-2*t-.18,0,.1)}
 },
 '13':()=>{
   near(.1**(1/40),.9441,.00005)
   assert(.98**113>.1&&.98**114<.1)
   let n=0;while(.9**n>.05)n++
   return {2:n,3:root(z=>Math.max(abs(z-8),abs(z+8))-80,0,100),4:100*(1-12/800)}
 },
 '14':()=>{
   const rate=(m:number,g:number,t:number)=>{
     const a=t<.1?5:t<.2?0:t<.3?-5:0
     const x=(m*a+(t<.3?12:0))*.025
     return .0004*g*a/.025+(x+.001*a/.025)/g
   }
   for (const [i,g] of [2,4,6].entries()) {
     near(sqrt(area(t=>rate(10,g,t)**2,0,.4)/.4),[.639,.487,.512][i]!,.0006)
     near(rate(10,g,0),[1.035,.7575,.7717][i]!,.0001)
   }
   near(sqrt(area(t=>rate(12,4,t)**2,0,.4)/.4),.531,.0005)
   near(rate(12,4,0),.82)
   near(.2*3000000/(2*PI*.025*1e6),3.82,.005)
   return {1:root(x=>420-2*x-110,0,420),2:root(w=>w*.020/3-.60,0,200),4:2*2*200000}
 },
}
