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
   for(const [i,r] of [.30,.50].entries()) near(root(q=>hypot(.45+.25*cos(q),.25*sin(q))-r,0,PI)/deg,[141.06,93.82][i]!,.01)
   return {1:hypot(350+230*cos(PI),230*sin(PI)),3:atan2(sin(-340*deg),cos(-340*deg))/deg,4:5-2}
 },
 '02':()=>{
    near(hypot(350.6-350,100.8-100),1)
    near(500-40,460);near(100+80+25,205)
    return {1:300+40*cos(PI/2)-30*sin(PI/2),3:-(-40)*sin(PI/2)+30*cos(PI/2),4:hypot(600*(cos(.002)-1),600*sin(.002))}
 },
 '03':()=>{
    const p=(t:number)=>[.2+.3*cos(4*t)-.2*sin(4*t),-.1+.3*sin(4*t)+.2*cos(4*t),.25+.020*t]
    p(.00001).forEach((v,i)=>near((v-p(-.00001)[i]!)/.00002,[-.8,1.2,.02][i]!))
    near(p(PI/8)[0]! ,0);near(p(PI/8)[1]!,.2)
    return {1:root(v=>2*.4+v,-1,1),3:PI*12/(2*PI),4:2*.3-.1}
 },
 '04':()=>{
   for(const [i,[q,r]] of [[0,0],[90,0],[90,-90],[-90,90]].entries()){
     const x=300*cos(q!*deg)+240*cos((q!+r!)*deg)-20*sin((q!+r!)*deg)
     const y=300*sin(q!*deg)+240*sin((q!+r!)*deg)+20*cos((q!+r!)*deg)
     near(x,[540,-20,240,240][i]!);near(y,[20,540,320,-280][i]!)
   }
   return {1:atan2(sin(15*deg),cos(15*deg))/deg,2:.4*sin(PI/2)+.25*sin(0),4:-30*sin(PI/2)}
 },
 '05':()=>{
    for(const [q,r,y] of [[-29.28,109.47,.1],[57.35,-109.47,.1],[14.52,73.04,.4],[75.48,-73.04,.4]]){
      near(.4*cos(q!*deg)+.3*cos((q!+r!)*deg),.4,.0001)
      near(.4*sin(q!*deg)+.3*sin((q!+r!)*deg),y!,.0001)
    }
    near(root(p=>.4*cos(p)+.3-.4,0,PI/2)/deg,75.5225,.0001)
    return {1:root(p=>hypot(.30+.30*cos(p),.30*sin(p))-.30*sqrt(3),0,PI)/deg,3:400-200*cos(PI/3),4:60-25-70}
 },
 '06':()=>{
    for(const [i,k] of [90,30,10,5].entries()){
       const t=k*deg
       const a=.06*cos(t)/(.4*sin(t))
       const b=(-.4*a-.3*cos(t)*a)/(.3*cos(t))
       near(-.3*sin(t)*(a+b),.06)
       near(.06/abs(b),[.30,.09094,.02996,.01497][i]!,.00002)
    }
    const p=70*deg,q=30*deg
    return {1:(-.4*sin(p)-.3*sin(p+q))*.3*cos(p+q)-(-.3*sin(p+q))*(.4*cos(p)+.3*cos(p+q)),3:root(x=>-.2*(.2+x)-.06,-1,1),4:Math.min(1/2,1.5/5)}
 },
 '07':()=>{
    const damp=(s:number,e:number,k:number)=>root(d=>2*s*(s*d-e)+2*k*k*d,-1,1)
    near(damp(.4,.008,.04),.019802,.000001);near(damp(.02,.004,.04),.04)
    return {1:.015/(.5*cos(0)),3:1000*damp(.5,.003,.50),4:root(y=>2*4.5+3*y,-10,1)}
 },
 '08':()=>{
    near(root(m=>25+m/.08-.35*90,0,1),.52)
    return {1:-.30*30,2:40*.1+10*.1,4:root(N=>.05*(.4*N-(60-.4*N))-1,0,300)}
 },
 '09':()=>{
   const ac=2,bc=-1
   const ax1=-.4*ac**2,ay1=-.4*3,ax2=ax1-.3*(-3+4),ay2=ay1-.3*(ac+bc)**2
   near(.4*2*(ay1+9.81)+.4*(ay2+9.81)-.3*ax2+.01*(-3),10.752)
   near(-.3*ax2+.01*4,.610)
   near(7.752*2+2.390,17.894)
   return {1:2*.30**2,2:.2*(1.5*.5*2**2),4:(6+100*.0004*20)/10}
 },
 '10':()=>{
   const peak=(T:number)=>{let v=0,a=0;for(let j=0;j<=10000;j++){const s=j/10000;v=Math.max(v,30*s*s*(1-s)**2/T);a=Math.max(a,abs((60*s-180*s*s+120*s**3)/T**2))}return {v,a}}
   assert(peak(1.52).a*.8<2&&peak(1.51).a*.8>2)
   near(peak(1.52).a,2.499,.001)
   return {1:peak(2).v,2:(2*.54**2+2*.46**2-4*.5**2)/.1**2,4:root(a=>-2*a+4+2,0,6)}
 },
 '11':()=>{
   const d=(x:number,y:number)=>hypot(100-x*100*x/(x*x+y*y),y*100*x/(x*x+y*y))
   near(d(100,60),51.45,.005);near(d(100,45),41.04,.01);near(d(140,55),36.57,.02)
   near(2*hypot(60,55)+80,242.79,.005);assert(d(60,55)>55)
   return {1:12+35+3+2,2:hypot(130-100,40),4:6+hypot(3,4)}
 },
 '12':()=>{
    const force=(k:number,x:number)=>root(f=>f/100+f/k-x,0,500)
    near(force(20,1.4),23.333,.001);near(force(40,1.45),41.4286,.0001)
    near(force(100,.2),10)
    return {1:2*.75*12,2:root(f=>f/80+f/40-.9,0,100),4:4*(1-25*.010)}
 },
 '13':()=>{
    near(area(t=>.3*cos(.2*t),0,1)+.9*cos(.2),1.18006,.00001)
    near(area(t=>.3*sin(.2*t),0,1)+.9*sin(.2),.20870,.00001)
    return {1:root(w=>.5+.4*w-.7,-2,2),3:.15/.25,4:800*sin(.005)}
 },
 '14':()=>{
    for(let j=0;j<=4000;j++){
       const theta=PI*(j/4000-.5)/3
       const X=.112*cos(theta)+.384*sin(theta),Y=-.112*sin(theta)+.384*cos(theta)
       assert(Y>.27655&&.4-X>.111)
    }
    near(.4*cos(2*atan2(.3,.4)),.112);near(.4*sin(2*atan2(.3,.4)),.384)
    for(const [m,T,peak,bound] of [[2,1.2,2.771,1.398],[2,1.5,1.7735,.895],[3,1.5,2.445,1.342],[3,1.9,1.524,.837]]){
        let v=0,a=0
        for(let i=0;i<=1000;i++){
          const t=i/1000
          v=Math.max(v,10*PI*t*t*(1-t)**2/T!)
          a=Math.max(a,abs(20*PI*t*(1-t)*(1-2*t)/(T!*T!)))
        }
        near((.16+.25*m!)*a,peak!,.0005);near(m!*(.09*a+.12*v*v),bound!,.0005)
    }
    return {1:hypot(.6,.25),3:.30*(1*.4*4),4:3.6*(1/1.5)**2}
 },
}
