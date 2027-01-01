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
   const along=(p:number[])=>.6*p[0]+.8*p[2]
   for(const [d,expected] of [[[2,-1,2],346.189],[[-1,2,2],2545.584],[[0,0,3],675],[[2,-.8,2],287.494],[[2,-14/15,2],326.390]] as [number[],number][]){
      const F=d.map(x=>900*x/along(d))
      near(hypot(F[0]-540,F[1],F[2]-720),expected,.001)
   }
   return {1:1560*(-200)/hypot(150,-200,600),2:(-100-100-40)/hypot(2,1,2),4:hypot(600,800)}
 },
 '02':()=>{
   const ry=500/600*4
   near(hypot(4,ry),5.207,.0005);near(hypot(600,500),781.02,.005)
   near(.6*(512.5-312.5),120);near(.8*(512.5+312.5+300),900)
   return {1:root(t=>600-2*t*cos(70*deg),0,2000),2:480*3/4,4:hypot(150+150*cos(60*deg),150*sin(60*deg))}
 },
 '03':()=>{
   const c=3380/20000,x=.0752,y=.0486
   near(100*y+60*c,15);near(80*c-x*100,6);near(100*c+80*x-60*y,20)
   near(c*sqrt(20000),23.9,.005)
   near(hypot(-16,16,16),27.71,.005)
   return {1:.1*(80+50),2:300*.38-300*.5,4:100*.10*cos(atan2(4,3))}
 },
 '04':()=>{
   const moment=(down:number)=>-.4*down-60*.2
   near(root(moment,-60,0),-30);near(moment(30),-24)
   near(.4*30-60*.2,0)
   const R=(x:number,h:number)=>(.96+1.6*x+h)/2.4
   near(R(.4,-.4),.5);near(R(3.2,.4),2.7)
   near(root(x=>R(x,.4)-2.55,2,3.2),2.975)
   near(root(x=>R(x,.4)-2.40,2,3.2),2.750)
   return {1:-600*.5/2,3:.75*180-30,4:900*1.2/720}
 },
 '05':()=>{
   const A=(x:number)=>hypot(210,140,480-160*x),B=(x:number)=>hypot(140,160*x-180)
   near(root(x=>A(x)-450,0,1),.671508,.0000005);near(root(x=>B(x)-210,0,1),.14672,.000005)
   near(A(.68),448.88,.005);near(B(.68),157.07,.005)
   return {1:.3*(-220)-.2*100,3:200*.5/.8,4:600*.6/.8/.6}
 },
 '06':()=>{
   const d=(h:number)=>(z:number)=>9.81*(h-z)*(.8+.4*z)
   const M=(h:number)=>area(z=>z*d(h)(z),0,h,3000)
   near(M(1.5)/area(d(1.5),0,1.5),.55,.00001)
   near(root(h=>M(h)-7,1.5,1.6),1.56669,.000005)
   near(M(1.56)/2,3.4512,.00005)
   return {1:(20000*100-4000*160)/16000,2:area(x=>x**3,0,4)/area(x=>x*x,0,4),4:area(x=>x*x,0,2.4)/area(x=>x,0,2.4)}
 },
 '07':()=>{
   const F=(q:number)=>(12+4*q)/6
   const D=(q:number)=>(q-F(q))/.6,E=(q:number)=>-2*F(q)/1.5
   near(D(4.2),-1);near(D(9.6),2);near(D(6),0);near(E(8.25),-10)
   for(const q of [4.2,6,8.25])near(-.8*D(q)-E(q),(6+q-F(q))/0.75)
   return {1:-4*hypot(3,4)/4,3:-9*4/2,4:2*8-3}
 },
 '08':()=>{
   const K=(h:number)=>hypot(1.2-.3*h,.8+.3*h)
   near(K(-.8),1.5451,.00005);near(K(.8),1.4153,.00005)
   near(root(h=>K(h)-1.5,-.8,0),-.511845,.0000005)
   return {1:60*.09/.015,3:(3*4-2*3)/2,4:-120+40}
 },
 '09':()=>{
   const mount=.5*2.4*1.2+1.5*1.2+.4+.8*2.4-.3
   near(mount,5.26);near(-mount+3.5*1.2-.6*.6,-1.42);near(.3-.8*1.2-.6*.6,-1.02)
   return {1:2.6-1-1.5*2,2:4.5-1.2,4:200-450}
 },
 '10':()=>{
   for(const C of [0,8]){
      const Ay=(18*2+6*4-C)/6,V=(x:number)=>Ay-.5*x*x-(x>2?6:0)
      const p=root(V,2.001,4), M=(x:number)=>Ay*x-x**3/6-6*Math.max(0,x-2)+(x>4?C:0)
      near(M(6),0);near(M(p),C?16.1056:19.5425,.00005)
      near(M(4+1e-8),C?20:17.333333,.000001)
   }
   return {1:4-area(x=>3*x,0,2),2:-2+area(x=>7-10*x/3,0,3),4:root(x=>6-1.5*x*x,0,3)}
 },
 '11':()=>{
   const slip=(mu:number)=>root(p=>mu*(900-.6*p)-.8*p,0,500)
   near(slip(.3),275.51,.005);near(slip(.4),346.15,.005)
   near((.8*.69+.4*.6)*slip(.4)/(900-.6*slip(.4)),.396)
   return {1:110-65,2:root(p=>.4*(520-.6*p)-.8*p,0,400),4:250*500/1000}
 },
 '12':()=>{
   const t=sin(12*deg)/cos(12*deg)
   near(2000*(t+.2)/(1-t*.2)+168,1029.75,.005)
   near(2000*(t-.2)/(1+t*.2)-168,-143.91,.005)
   near(2000*(t-.1)/(1+t*.1)-84,136.43,.005)
   return {1:600/5,2:atan2(6,24*PI)/deg,4:root(x=>log(500/x)-.45*PI,10,500)}
 },
 '13':()=>{
   const it=(u:number)=>2460000*cos(u)**2+615000*sin(u)**2-1800000*cos(u)*sin(u)
   const u=root(x=>it(x+.00001)-it(x-.00001),-PI/4,0)
   near(u/deg,-22.1463,.00005);near(it(u+PI/2),248700,.5)
   return {1:area(y=>60*y*y,-10,10),2:sqrt(180000/800),4:root(z=>(11000-z)*(5000-z)-4000**2,0,5000)}
 },
 '14':()=>{
   const U=(p:number,t:number)=>.5*1200*(.4*sin(t))**2+.8*p*cos(t)
   const delta=1e-4
   near((U(180,delta)-U(180,0))*2/delta**2,48,.00001)
   near(U(180,Math.acos(.75))-U(180,0),6)
   assert(U(240,.01)<U(240,0))
   return {1:300*2/8,2:120*.5*sin(30*deg),4:root(x=>2*800*(2*x)-80,0,.1)*1000}
 },
}
