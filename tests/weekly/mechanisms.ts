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
    near(sqrt(120**2-82.5**2),87.14,.02)
    near(root(x=>hypot(60,x)-210,100,210),201.246,.001)
    return {1:3*(4-1)-2*4,2:4-1,4:root(x=>x+70-95,0,120)}
 },
 '02':()=>{
    const d=(m:number)=>sqrt(16400-16000*cos(m*deg))
    near(120-d(55),35.013,.002); near(d(125)-120,39.93,.1)
    return {1:hypot(110+35,0),3:root(f=>.08*f*cos(60*deg)-24,0,1000),4:hypot(30,40)}
 },
 '03':()=>{
    const slider=(r:number,l:number,theta:number)=>r*cos(theta)+sqrt(l*l-(r*sin(theta))**2)
    const h=.0001, a=(r:number,l:number,t:number)=>(slider(r,l,t-h)-2*slider(r,l,t)+slider(r,l,t+h))/h**2
    near(a(.04,.12,PI/2)*900,12.728,.001)
    near(a(.04,.2,PI/2)*900,7.348,.001)
    return {1:slider(32,128,0)-slider(32,128,PI),2:(slider(.05,.25,PI/2+h)-slider(.05,.25,PI/2-h))/(2*h)*30,4:a(.025,.1,0)*400}
 },
 '04':()=>{
    const B=2*PI/3,h=.015, s=(u:number)=>h*(u-sin(2*PI*u)/(2*PI)),f=(u:number)=>1-cos(2*PI*u)
    const peak=(r:number)=>{const u=root(t=>2*PI*sin(2*PI*t)*(r+s(t))-h*f(t)**2,.1,.7);return atan2(h*f(u),B*(r+s(u)))/deg}
    near(peak(.025),24.257,.001); near(peak(.030),21.22,.005); near(B*sqrt(10/(.6*2*PI*h)),27.85,.003)
    const rise=(t:number)=>.02*(10*t-sin(20*PI*t)/(2*PI)),p=.00001
    return {1:(rise(.05+p)-rise(.05-p))/(2*p),2:atan2(20,40)/deg,4:root(m=>30-40*m,0,2)}
 },
 '05':()=>{
    const b=30*cos(20*deg),eps=(a:number)=>(sqrt(33**2-b*b)+sqrt(63**2-4*b*b)-sqrt(a*a-9*b*b))/(PI*b/10)
    near(eps(90),1.635,.001);near(eps(90.5),1.473,.001);near(eps(91),1.318,.001)
    near(sqrt((36000/b)**2-(108000/91)**2),471.4,.1)
    return {1:(20+50)*3/2,2:sqrt((1000/cos(20*deg))**2-1e6),4:10.80/7.20}
 },
 '06':()=>{
    const c=root(w=>24*(1800-w)+72*(-200-w),0,1800)
    near(c,300);near(8*1800+24*(-200)-32*c,0)
    const fits=Array.from({length:65},(_,i)=>i+1).filter(p=>18+p===66-p)
    assert.equal(fits.length,1)
    return {1:(1500*(-24)/37)*(-37/60),2:fits[0],4:root(s=>30*s+90*300,-1500,0)}
 },
 '07':()=>{
    const width=1800/cos(20*deg)*115000/(PI*8*650**2)
    near(width,20.75,.02); near(650*sqrt(width/19.2),675.6,.1)
    const w=25*PI,a=sqrt(4*w*10/(PI*100000))
    return {1:root(v=>v*20*2*.3-1200,0,200),2:10*15/(10+15),4:2*w/(PI*a)}
 },
 '08':()=>{
    const angle=atan2(.006,2*PI*.009),phi=atan2(.14,1),up=1800*.009*Math.tan(angle+phi)
    near(up,4.047,.001);near(1800*.009*Math.tan(phi-angle),.541,.001)
    near(up/.045*(exp(.25*PI)+1)/(2*(exp(.25*PI)-1)),120.33,.01)
    return {1:9/.06,2:root(s=>2.5*s-s-120,0,150),4:2000*.006/(2*PI)}
 },
 '09':()=>{
    const p=1500,a=180,b=270,L=a+b, D=2e5*PI*30**4/64
    const M=(x:number)=>Math.min(p*b*x/L,p*a*(L-x)/L)
    const slope=-area(x=>M(x)*(L-x)/D,0,L)/L
    near(-a*slope-area(x=>(a-x)*M(x)/D,0,a),.33002369,.000001)
    return {1:hypot(300,-400),2:50e3*10/(PI*20**4/64),4:root(d=>.48828125*(24/d)**4-.2,20,40)}
 },
 '10':()=>{
    const life=(d:number,k=1.6)=>1/(k*125e3*32/PI/d**3/160+sqrt(3)*1.5*90e3*16/PI/d**3/560)
    near(root(d=>life(d)-1.5,28,30),28.14,.01);near(life(28,1.4),1.65,.01)
    return {1:(105+65)/2,2:.25*1+.75*1.8,4:root(n=>n*96/160+n*100/500-1,.5,2)}
 },
 '11':()=>{
    const need=hypot(6000,1300)
    near(need,6139,1);near(need/(PI*30*40*.08),20.36,.01)
    return {1:100/.0125,2:root(x=>60*x*3-5400,0,55),4:area(()=>.10*20*40*10*10,0,2*PI)/1e3}
 },
 '12':()=>{
    const by=(1800*120-400*450)/360,bz=(-900*120+600*450)/360
    const a=hypot(1400-by,-300-bz)
    near(a,1500.83,.01);near(.55*a+1.5*900,2175.46,.01)
    near((12*50-23*40)*.00036-.02,-.1352)
    return {1:hypot(-1.5,2),3:2*.55+1.50,4:.180-.252}
 },
 '13':()=>{
    const dmg=(C:number)=>108000/1e6*((3/C)**3+(1.5/C)**3)
    near(8/dmg(18),14222.22,.01)
    near(root(c=>1500*dmg(c)-1,10,22),17.009,.001)
    return {1:125e6/25e3,2:100*48000/(48000+48000),4:root(h=>h*36000*(5/30)**(10/3)-1e6,100,15e3)}
 },
 '14':()=>{
    const n=60/.03/cos(20*deg),R=n/2,M=R*120
    const J=PI*35**4/32,B=2*M*17.5/J,T=18e4*17.5/J
    near(1.1*n*240**3/(48*2e5*J/2),.04577,.00001)
    near(1/(1.1*(1.6*B/170+sqrt(3)*1.4*T/570)),2.414,.001)
    const req=root(c=>5e3*48e3*((R/c)**3+(R/2/c)**3)-1e6,5000,1e4)
    near(req,6878,.2)
    near(sqrt(1.1*1.25*n*115e3/30/(PI*7.7)),681,.5)
    return {1:32/(25/75),2:.24/4*hypot(1400,1050),4:2e4*.8**3}
 },
}
