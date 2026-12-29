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
   const x=(t:number)=>sqrt((1-.2*t)**2-.36),h=.0001
   near((x(1.25+h)+x(1.25-h)-2*x(1.25))/h**2,-.1580,.0001)
   const y=(t:number)=>sqrt(1-(.8-.45*t)**2), X=(t:number)=>sqrt(.8**2-(1.2*t)**2)
   return {1:root(v=>2*v+.8,-2,2),2:(y(h)-y(-h))/(2*h),4:(X(h)+X(-h)-2*X(0))/h**2}
 },
 '02':()=>{
    const h=hypot(1,.4)
    near(13.05/h,12.12,.01);near(-.4*13.05/h,-4.85,.01)
    const v=(s:number)=>sqrt(100-6*s),eps=1e-5
    return {1:6**2/8,2:v(4)*(v(4+eps)-v(4-eps))/(2*eps),4:root(N=>N-98.1-10*4,0,200)}
 },
 '03':()=>{
    const m=2,H=2*.6**2*4
    near(area(t=>-2.4*(.6-.15*t),0,2),-2.16)
    near(area(r=>-(H**2)/m/r**3,.6,.3),17.28,.0001)
    const h=.0001, x=(t:number)=>(.5+1.5*t*t)*cos(-6*t), y=(t:number)=>(.4-.2*t)*sin(3*t+2.25*t*t)
    return {1:(x(h)-2*x(0)+x(-h))/h**2,2:(y(h)+y(-h))/h**2,4:root(w=>w*.16-8*.36,0,30)}
 },
 '04':()=>{
    const t=2.5*log(2.5), V=(s:number)=>10*(1-exp(-s/2.5))
    near(area(V,0,t),7.90727,.001);near(area(s=>20*V(s)**2,0,t),681.45,.01)
    return {1:area(x=>30-8*x,0,3),2:(120-75)*4+75*4,4:area(v=>8/(40-4*v),0,7.5)}
 },
 '05':()=>{
    near(area(t=>(320-8*t)/(80+8*t),0,5),15.273,.001)
    const J=root(j=>(2+j/3)-(7-j)-.6*5,0,10)
    return {1:area(t=>Math.min(t/.002,(.006-t)/.004)*1500,0,.006),2:J,4:(12*5-12*2)+6}
 },
 '06':()=>{
   const w=8*-.060/.300
   near(w*(.36-.21)*-1,.24)
   near(w*(.48-.13),-.56)
   return {1:3*(.9/3-.2),3:root(k=>.6+.12*k,-10,10),4:1.8+.30*1.8/.30}
 },
 '07':()=>{
    const x=(t:number)=>{const a=atan2(.08,.06)+8*t;return .10*cos(a)+sqrt(.0964-.01*sin(a)**2)}
    for (const h of [.001,.0005])near((x(h)+x(-h)-2*x(0))/h**2,-3.29728,.0001)
    const r=(s:number)=>(.4-.3*s)*sin(6*s),h=.0001
    return {1:(.8*cos(4*h)-.8)/h**2,2:(r(h)+r(-h))/h**2,4:root(a=>-.6+.3*a-9*.2,0,15)}
 },
 '08':()=>{
    const hole=area(r=>2*PI*r*(r*r+.12*.12)*8/(PI*.2*.2),0,.05)
    near((.16-hole+.4*.15**2)*40,6.447,.0001)
    return {1:area(x=>x*x*2/.6,0,.6),2:root(r=>.5*8*(r*50)**2-225,.001,.5),4:.2-.005-.2*.2}
 },
 '09':()=>{
    const x=.3*cos(30*deg),Y=.15,rx=6*(2-4*Y-9*x),ry=6*(4*x-9*Y+9.81)
    near(.18*4+x*ry-Y*rx,16.372,.001)
    return {1:(6-1.5)/.75,2:5*.4*8,4:(.3-4*.25**2)*7-.25*4*(3-7*.25)}
 },
 '10':()=>{
    const m=10,R=.2,I=.16,f=-.15*9.81*m,alpha=(R*f+.08*40)/I
    near((40+f)/m+R*alpha,2.84975,.00001)
    near(root(F=>.2*m*9.81-F*.8/1.4,20,50),34.335)
    return {1:root(f=>30+f+f/.5,-30,30),2:24/192,4:2+.2*(-10)-1}
 },
 '11':()=>{
   const paddle=(a:number)=>root(j=>a*a*j/.81-(4-j)-2,0,10)
   for(const a of [.30,.60]){
     const j=paddle(a),w=a*j/.81
     near(3*.45*w-j,a<.4?-2.7:0);near(.5*(4-j)**2+.5*.81*w*w,8-j)
   }
   return {1:.5*(4*9+.14*10**2),2:-5*.3/.3,4:root(j=>3-j-j*.09/.36,0,3)}
 },
 '12':()=>{
    near(root(a=>.2*(a-(98.1-a))-30,0,200),124.05)
    near(98.1*.2/(.05*300),1.308)
    return {1:.5*(2*2+2*4+4*10),2:-3*(4*4)-4*(-3*3),4:root(F=>2*.125*F-30,0,200)}
 },
 '13':()=>{
    const h=.0001,V=(a:number)=>13.2435*(1-cos(a))+5.4*sin(a)**2
    near((V(h)+V(-h))/h**2,24.0435,.0001)
    near((V(PI+h)+V(PI-h)-2*V(PI))/h**2,-2.4435,.001)
    near(sqrt(24.0435/.81)/(2*PI),.867,.001)
    return {1:120*.1*(cos(30*deg+h)-cos(30*deg-h))/(2*h),2:2*.5*3*2**2,4:root(w=>.25*w*w-9,0,10)}
 },
 '14':()=>{
    const torque=(a:number,v=10)=>-.1*sin(a)*((600-3*v*v)*.1*cos(a)-2*v*sin(a))
    near(area(a=>torque(a),0,2*PI),2*PI)
    near(sqrt(area(a=>torque(a)**2,0,2*PI)/(2*PI)),1.620,.001)
    near(sqrt(area(a=>torque(a,sqrt(200))**2,0,2*PI)/(2*PI)),1.732,.001)
    return {1:.1*(320-2*10**2),2:-.06*40*sin(PI/6),4:sqrt(area(a=>(1+3*sin(2*a))**2,0,2*PI)/(2*PI))}
 },
}
