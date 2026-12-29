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
   for(const [d,net,tear] of [[10,76.14,58.37],[12,84.75,63.29],[14,95.54,69.12]]){
      near(1500/(30-d-.3),net,.005);near(750/(18-(d+.3)/2),tear,.005)
   }
   near(2*PI*36*55,12441,.5)
   return {1:12e3/(25*6),2:12500/(PI*25),4:120*cos(60*deg)**2}
 },
 '02':()=>{
   near(8000/(80*.065/50),76923.076923,.00001)
   near(12e3/320000,.0375)
   near(area(u=>u*320,0,.025)+area(u=>8+4*(u-.025)/.075,.025,.1),.85)
   return {1:.045e6/75,2:210/750,4:(.003-240/200e3)*100}
 },
 '03':()=>{
   const u=(P:number)=>400*(12e-6*40-P/200/2e5)+600*(23e-6*30-P/300/7e4)
   near(root(P=>u(P)-.25,0,12e3),9229.63,.005)
   near(u(9e3),.258857,.0000005);near(area(x=>10000/2e5/(50+.1*x),0,500),.34657,.000005)
   return {1:1200*30*12e-6,2:-2e5*25*12e-6,4:50*(.28-.2)}
 },
 '04':()=>{
   const d=root(v=>200*v+80*(v+.02)-36,0,.2)
   near(100*(d-.036),8.6857,.00005);near(80*(d+.02),11.4286,.00005)
   near(root(x=>100*d+.036*x-16,0,500),103.1746,.00005)
   return {1:18*60/90,2:.06*50,4:root(x=>.42+.06*x-.06,-10,0)}
 },
 '05':()=>{
    const polar=(ro:number,ri=0)=>area(r=>2*PI*r**3,ri,ro)
    const cap=polar(14,9)*78000*(1.3*deg)/750/1000
    near(cap,118.1,.1)
    near(polar(14,9)*42/14/1000,150.1,.1)
    return {1:80000*10/polar(10),3:48*12/16,4:area(x=>(x<.4?100:-60)/1600,0,.8)}
 },
 '06':()=>{
    const D=area(y=>30*(y<10?70000:210000)*(y-12.5)**2,0,20)
    near(D/1e9,2.275,.000001)
    near(210000*7.5*130000/D,90,.0001)
    return {1:root(s=>-s/20*120000+180000,0,80),2:root(a=>area(y=>(y-a)*(y<6?1:3),0,12),0,12),3:210000*14/70000}
 },
 '07':()=>{
    const width=(y:number)=>abs(y)<40?10:60
    const I=area(y=>width(y)*y*y,-50,50), Q=area(y=>width(y)*y,0,50)
    near(9e3*Q/I/10,10.99,.01)
    near(4000*I/9e3/27000,47.19,.01)
    return {1:7500*480*35/21e5,2:84/6,3:root(s=>72*s-3600,0,100)}
 },
 '08':()=>{
    const v=(x:number)=>area(t=>(x-t)*Math.min(800*t,400*(1.2-t))/25000,0,x)-.004266666666666667*x
    near(v(.4)*1000,-1.3653,.0001); near(v(.546802735)*1000,-1.4864,.0001)
    near(area(x=>200*(1-x)**2/(x<.5?1e4:4e4),0,1)*1000,6.042,.001)
    const m=(x:number)=>Math.min(1.5*x,.5*(2-x)), slope0=-area(t=>m(t)*(2-t),0,2)/2
    return {1:area(()=>120/6e4,0,2),3:area(x=>-150*(.8-x)**2/2e4,0,.8)*1000,4:root(x=>slope0+area(m,0,x),.5,2)}
 },
 '09':()=>{
    const f=area(x=>(2-x)**2/4e4,0,2)*1e3, d=area(x=>300*(2-x)**3/4e4,0,2)*1e3
    near((d-6)/(f+1/30),240,.0001);near((d-12)/(6*f),45,.0001)
    return {1:area(s=>3000*s/.0012,0,.0012),2:area(x=>(.9-x)**2/54e3,0,.9)*1e6,4:root(p=>8-3*p-(2+p),0,3)}
 },
 '10':()=>{
    const transform=(sx:number,sy:number,t:number,a:number)=>{
      const u=sx*cos(a)+t*sin(a),v=t*cos(a)+sy*sin(a)
      return [u*cos(a)+v*sin(a),-u*sin(a)+v*cos(a)]
    }
    near(transform(110,50,40,8*deg)[1],30.18,.02)
    near(transform(110,50,40,12*deg)[0],123.68,.02)
    return {1:transform(100,0,0,120*deg)[0],2:transform(90,20,15,45*deg)[1],4:abs(transform(110,0,0,45*deg)[1])}
 },
 '11':()=>{
    const rosette=(x:number,y:number,g:number,a:number)=>x*cos(a)**2+y*sin(a)**2+g*sin(a)*cos(a)
    near(rosette(620,20,800,-45*deg),-80);near(200000*24e-6/.7,6.86,.01)
    const errors=[-8,8]
    return {1:root(g=>rosette(300,100,g,45*deg)-20,-1000,1000),2:root(p=>(350-p)*(50-p)-200**2,350,700),4:Math.max(...errors.flatMap(x=>errors.flatMap(y=>errors.map(b=>2*b-x-y))))}
 },
 '12':()=>{
    const A=2*PI*100*2,I=area(t=>2*100*(100*sin(t))**2,0,2*PI)
    near(1.2*100/4-4000*PI/A-400000*PI*100/I,0)
    near(800000*PI*100/(2*I),20)
    return {1:(.9-.1)*240/6,3:25+5-45,4:100000*PI/(2*PI*2500*2)}
 },
 '13':()=>{
    const k=(s:number,a:number)=>1.12*s*sqrt(PI*a/1e3)
    near(k(200,2),17.76,.02);near(k(220,2.3),20.95,.02)
    const r=hypot(30,20*sqrt(3)), A=90+r,B=90-r
    return {1:sqrt(((A-B)**2+A*A+B*B)/2),2:root(a=>k(200,a)-35,0,10),4:80/160+120/600}
 },
 '14':()=>{
    const weak=PI**2*200000*area(y=>30*y*y,-6,6)/1200**2
    near(weak,5921.76,.01)
    near(4500*(1/360+6/4320/(1-4500/weak)),38.53,.02)
    return {1:root(p=>sin(2000*sqrt(p*1000/(2e5*8000))),1,6),3:root(d=>d-.75*(.6+d),0,10),4:PI**2/(PI*.5)**2}
 },
}
