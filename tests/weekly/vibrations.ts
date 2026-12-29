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
    near(sqrt(6400/9.5)/(2*PI),4.131,.002);near(sqrt(9.5/6)-1,.258,.002)
    const R=(x:number)=>1000*x+5e4*x**3,y=sqrt(.004),d=.00001
    return {1:(R(y+d)-R(y-d))/(2*d),2:area(x=>1.2*x*x,0,1),4:root(f=>12*(2*PI*f)**2-12000,2,10)}
 },
 '02':()=>{
   const f=[(t:number)=>.05*exp(-6*t)*sin(8*t),(t:number)=>.4*t*exp(-10*t),(t:number)=>.4/15*(exp(-5*t)-exp(-20*t))]
   for(const [i,x] of f.entries()){
      const p=root(t=>x(t+.000001)-x(t-.000001),.05,.2)
      near(x(p)*1000,[19.954,14.715,12.599][i],.001)
      near(x(.5)*1000,[-1.884,1.348,2.188][i],.001)
   }
   return {1:(40/5)/(2*sqrt(2000/5)),2:sqrt(15**2-(.6*15)**2),4:10/Math.E}
 },
 '03':()=>{
   const a=(b:number)=>log((8-b)/(1.2032-b))/.94723
   near(a(-.05),1.964,.002);near(a(.05),2.038,.002)
   near(2*3*PI/.94723,19.90,.001)
   return {1:4/.5,2:root(d=>12*exp(-4*d)-3,0,2),4:2*900/(15*15)*1.5}
 },
 '04':()=>{
    const amp=(c:number,w:number)=>12/hypot(3200-2*w*w,c*w)
    const peak=(c:number)=>root(w=>amp(c,w+.001)-amp(c,w-.001),32,48)
    near(amp(8,peak(8))*1000,37.547,.002);near(amp(40,peak(40))*1000,7.746,.001)
    return {1:5/(2000*.2)*1e3,2:atan2(120,-120)/deg,4:area(t=>15*(.8*sin(t))**2,0,2*PI)/(2*PI)}
 },
 '05':()=>{
    const T=(r:number,z:number)=>hypot(1,2*r*z)/hypot(1-r*r,2*r*z)
    near(root(z=>T(1,z)-3,.01,.5),.1768,.0001);near(root(z=>T(3,z)-.2,.01,.5),.2125,.0001)
    return {1:.6/.2,2:T(2,.2),4:180/3}
 },
 '06':()=>{
    const residual=(a:number)=>hypot(30+.5*45*cos(a*deg)+45*sin(a*deg),40+.5*45*sin(a*deg)-45*cos(a*deg))
    near(residual(-60),3.023,.001);near(residual(-75),10.11,.01)
    return {1:50e-6*400**2,2:200/8,4:root(m=>30*m-45,0,4)}
 },
 '07':()=>{
   const omega=40,T=2*PI/omega
   const res=(w:number,D:number)=>hypot(area(t=>2/(5*w*D)*sin(w*(D-t)),0,D),area(t=>2/(5*w*D)*cos(w*(D-t)),0,D))
   near(res(40,T/10)*1000,9.84,.01);near(res(40,T),0);near(res(40*sqrt(1.1),T)*1000,.442,.002)
   return {1:-.2+1.5/3,2:area(t=>20/5000*sin(t),0,PI)*1000,4:area(t=>9/3000*sin(t),0,PI)*1000}
 },
 '08':()=>{
    const k=2*(2*PI*60)**2
    const peaks=[1,3,5].map(n=>{
        const b=2*area(x=>(x<.5?10:-10)*sin(2*PI*n*x),0,1),w=2*PI*20*n
        return b/hypot(k-2*w*w,.08*2*2*PI*60*w)
    })
    near(hypot(...peaks)*1e6/sqrt(2),136.743,.01)
    return {1:1800/20,2:sqrt(area(x=>(3+4*cos(x)+4*sin(2*x))**2,0,2*PI)/(2*PI)),4:20e-6*200**2}
 },
 '09':()=>{
    const det=(l:number)=>(300-l)*(400-2*l)-4e4
    near(root(det,10,180),100);near(root(det,210,720),400)
    near(.5*100*.001**2+.5*200*.002**2+.5*200*.003**2,.00135)
    return {1:-350,2:sqrt(root(l=>(500-l)**2-400**2,520,1200)),4:root(q=>q+(q+1)-5,-3,7)}
 },
 '10':()=>{
    const q1=[-3000/90100,-100/90100],q2=-1.25
    near(hypot(q1[0],q1[1]+q2),1.252,.001);near(hypot(q1[0],q1[1]-.5*q2),.625,.001)
    return {1:3-.5*10,3:(.6/20+.002*20)/2,4:hypot(6-3,2+2)}
 },
 '11':()=>{
   const mags=(w:number,c:number)=>{
      const d=1000-10*w*w,A=100-w*w,B=w*c
      const detR=(d+100)*A-B*B-10000+B*B,detI=B*(d+100+A-200)
      return [2e3*hypot(A,B)/hypot(detR,detI),2e3*w*w/hypot(detR,detI)]
   }
   near(mags(8.584,2)[0],19.142,.001);near(mags(8.646,2)[1],45.799,.001)
   return {1:.5*80**2,2:24/3,4:root(m=>m*50**2*.008-30,0,5)}
 },
 '12':()=>{
   const L=.8,phi=(u:number)=>(3*u*u-u**3)/2,m=area(x=>.6*phi(x/L)**2,0,L),k=area(x=>50*(3*(1-x/L)/L**2)**2,0,L)
   near(sqrt(k/m)/(2*PI),8.099,.001)
   near(sqrt(k/(m+.12*phi(.5)**2))/(2*PI),7.709,.001)
   return {1:sqrt(100/.01)/(2*2),2:18*(2*PI)**2/PI**2,4:.05*.6**2}
 },
 '13':()=>{
   const run=(h:number,c=0,t=.5)=>{
     let prev=5-1000*h*h,x=5
     for(let j=0;j<Math.round(t/h);j++)[prev,x]=[x,((4-800*h*h)*x-(2-c*h/2)*prev)/(2+c*h/2)]
     return x
   }
   near(run(.01,8,.02),4.6118,.0001)
   near(run(.05),-2.5,.00001);near(run(.025),-3.88021,.00001);near(run(.0125),-4.12258,.00001)
   return {1:root(h=>2-(400*h)**2+2,.001,.012),2:1-.01*(-50)+.5*.01**2*(-1200),4:40*.0015*360}
 },
 '14':()=>{
    const peak=(f:number,z:number,Q:number,ord:number)=>{
      const w=2*PI*f
      const a=(rpm:number)=>{const t=rpm*ord*PI/30;return 1000*Q/(10*hypot(w*w-t*t,2*z*w*t))}
      const r=root(n=>a(n+.0001)-a(n-.0001),900,1800)
      return [a(r),r]
    }
    near(peak(20,.02,16,1)[0],2.5335,.0001);near(peak(50,.03,20,2)[0],.33789,.00001)
    near(peak(20,.03,16,1)[1],1198.92,.01);near(peak(50,.05,20,2)[1],1496.25,.01)
    return {1:72*60/3,2:9-7,4:hypot(.3-.3,.6+.6)}
 },
}
