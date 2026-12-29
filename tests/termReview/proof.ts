/** Independent test references. No course imports, stored keys or production helpers.
 * Integers on choice records use the authored order before the reader's shuffle.
 * Values and the two diagnostic alternatives use the field's native unit.
 */
export type Reference = {unit:string,value:number,slips:[number,number]} | {correct:number}
export type References = Record<number,{first:Reference[],revision:Reference[]}>
const {abs,cos,exp,hypot,log,PI,sqrt}=Math
function quantity(unit:string,value:number,a:number,b:number):Reference {
  return {unit,value,slips:[a,b]}
}
function decision(...claims:boolean[]):Reference {
  if(claims.length!==3||claims.filter(Boolean).length!==1)throw Error('Ambiguous decision in reference model')
  return {correct:claims.indexOf(true)}
}
function close(actual:number,want:number,tol=1e-8) {
  if(!(abs(actual-want)<=tol))throw Error('Reference mismatch '+actual+' vs '+want)
}
function integrate(fn:(x:number)=>number,a:number,b:number,n=256):number {
  if(n%2||n<=0)throw Error('Expected a positive even panel count')
  const h=(b-a)/n
  let sum=fn(a)+fn(b)
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*fn(a+h*i)
  return sum*h/3
}
function zero(fn:(x:number)=>number,a:number,b:number):number {
  const negative=fn(a)<0
  if((fn(b)<0)===negative)throw Error('Unbracketed physical root')
  for(let i=0;i<56;i++){
    const mid=(a+b)/2
    if((fn(mid)<0)===negative)a=mid
    else b=mid
  }
  return (a+b)/2
}
function within(x:number,lo:number,hi:number){return x>=lo&&x<=hi}

function sign(){
  // Reconstruct limiting arc differences, then integrate moment instead of using p sin(theta).
  const arc=[-.5,.5].flatMap(a=>[-.5,.5].map(b=>a-b))
  const da=Math.max(...arc)/50, mid=PI/2, lo=mid-da, hi=mid+da
  function scenario(p:number,f:number){
    const torque=(x:number)=>p*cos(x)-f
    const work=(end:number)=>1000*integrate(torque,0,end)
    const peak=zero(torque,0,lo)
    const turn=zero(work,peak,PI)
    const early=work(lo),late=work(hi)
    if(!(peak<lo&&turn>peak&&early>late))throw Error('Wrong travel branch')
    return {early,late,turn,peak,nominal:work(mid),pass:turn>=hi&&early<=40&&late>=10}
  }
  const a=scenario(.12,.06),b=scenario(.15,.06),c=scenario(.12,.08),d=scenario(.15,.08)
  if(!(c.turn<lo&&d.turn>hi))throw Error('Revised stall check')
  return {
    first:[
      quantity('mrad',da*1e3,.5/50*1e3,(hi-lo)*1e3),
      quantity('mJ',a.late,a.nominal,a.early),
      quantity('mJ',b.early,b.late,b.nominal),
      decision(b.pass,a.pass,!a.pass&&!b.pass),
    ],
    revision:[
      quantity('rad',c.turn,0,c.peak),
      quantity('mJ',d.late,d.early,d.nominal),
      decision(c.pass,!c.pass&&!d.pass,d.pass),
    ],
  }
}

function mineral(){
  // Fit the two region integrals of basis functions 1 and uv by a determinant solve.
  type Field=(u:number,v:number)=>number
  const over=(field:Field,uMin=0,vMin=0)=>.50*integrate(u=>integrate(v=>field(u,v),vMin,1,8),uMin,1,8)
  const uniform=()=>1,grad:Field=(u,v)=>u*v
  const A=over(uniform),B=over(grad),C=over(uniform,.5),D=over(grad,.5)
  const rank=(a:number,b:number)=>abs(A*b-a*B)>1e-12
  const M=40+12+3*16,total=4
  function loading(half:number){
    const det=A*D-B*C
    const a=(total*D-half*B)/det,b=(A*half-C*total)/det
    if(Math.min(a,a+b)<0)throw Error('Negative concentration')
    const field:Field=(u,v)=>a+b*u*v
    const mass=(u:number,v:number)=>M/1000*field(u,v)
    const weight=over(mass)*9.81
    const moment=over((u,v)=>9.81*mass(u,v)*(u-.5))
    close(over(field),total)
    close(over(field,.5),half)
    const right=moment-.200,left=-moment-.200
    return {
      kg:over(mass),toward:moment/weight*1000,
      lumped:250*(half-(total-half))/total,
      corner:over(field,.5,.5),end:over(field,.75),moment,right,left,
      okR:abs(right)<=.050,okL:abs(left)<=.050,
    }
  }
  const a=loading(2.25),b=loading(1.75)
  close(a.end,1.1875)
  return {
    first:[
      quantity('g',a.kg*1000,total*40,(total+2.25)*M),
      decision(rank(A*M,B*M),rank(A-C,B-D),rank(A,B)),
      quantity('mm',a.toward,a.lumped,500+a.toward),
      decision(a.okL,a.okL&&a.okR,a.okR),
    ],
    revision:[
      quantity('mol',b.corner,1.75/2,total/4),
      quantity('N·m',b.right,b.moment,b.left),
      decision(b.okL,b.okR,!b.okL&&!b.okR),
    ],
  }
}

function tie(){
  const force=20,area=10,length=50,modulus=500,gap=.400
  const k=area*modulus/length,steady=force/k
  const ratio=(x:number)=>gap/(gap-x)
  const target=(r:number)=>zero(x=>ratio(x)-r,0,steady)
  // Solve the extension ODE as a mechanical spring and dashpot with Runge–Kutta steps.
  function lot(eta:number){
    const visc=eta*area/length
    const rates=(x:number)=>(force-k*x)/visc
    function travel(t:number){
      let x=0
      const dt=t/512
      for(let i=0;i<512;i++){
        const a=rates(x),b=rates(x+dt*a/2),c=rates(x+dt*b/2),d=rates(x+dt*c)
        x+=dt*(a+2*b+2*c+d)/6
      }
      return x
    }
    const delay=(r:number)=>zero(t=>ratio(travel(t))-r,0,2)
    const passes=(r:number)=>ratio(travel(.2))<r&&ratio(travel(1))>=r
    return {peak:ratio(travel(.2)),linear:1+travel(.2)/gap,lo:delay(1.25),hi:delay(1.6),
      ramp:target(1.25)/rates(0),half:zero(t=>travel(t)-steady/2,0,2),low:passes(1.25),high:passes(1.6)}
  }
  const a=lot(500),b=lot(125)
  close(a.hi,4*b.hi)
  return {
    first:[
      quantity('mm',steady,force/(area*modulus),0),
      quantity('mm',target(1.6),gap/1.6,gap*.6),
      quantity('s',a.lo,a.ramp,a.half),
      decision(a.low,a.high,!a.low&&!a.high),
    ],
    revision:[
      quantity('ratio',b.peak,a.peak,b.linear),
      quantity('s',b.hi,a.hi,b.lo),
      decision(b.low,b.high,!b.low&&!b.high),
    ],
  }
}

function flywheel(){
  // Integrate the actual pressure force through normalized swept volume. No symbolic work curve.
  const J=.0200,P=100000,z=2.32635,drop=.500*z
  const tail=integrate(t=>exp(-t*t/2)/sqrt(2*PI),z,10,2048)
  close(tail,.01,1e-7)
  function chamber(litres:number){
    const V=litres*1e-3
    const work=(r:number,external=P)=>V*integrate(s=>P*(1-s)**(-1.4)-external,0,1-1/r,512)
    const target=work(2)
    function setting(volts:number){
      const current=volts/1000,emf=volts+current*1000
      const mean=emf/.1,w=mean-drop,K=.5*J*w*w
      const ratio=(speed:number,ext=P)=>zero(r=>work(r,ext)-.5*J*speed**2,1,3)
      const stop=ratio(w)
      if((stop>=2)!==(K>=target))throw Error('Energy and volume ratio gates disagree')
      return {w,mean,stop,central:ratio(mean),gasOnly:ratio(w,0),pass:K>=target}
    }
    return {target,low:setting(1.30),high:setting(1.50),w:sqrt(2*target/J),
      gross:work(2,0),wrongSign:work(2,-P)}
  }
  const a=chamber(.200),b=chamber(.240)
  close(b.target/a.target,1.2)
  return {
    first:[
      quantity('rad/s',a.low.w,1.30/.100-drop,a.low.mean),
      quantity('J',a.target,a.gross,a.wrongSign),
      quantity('ratio',a.low.stop,a.low.central,a.low.gasOnly),
      decision(!a.low.pass&&a.high.pass,!a.low.pass&&!a.high.pass,a.low.pass),
    ],
    revision:[
      quantity('rad/s',b.w,a.w,b.w+drop),
      quantity('ratio',b.high.stop,a.high.stop,b.high.central),
      decision(!b.low.pass&&b.high.pass,b.low.pass,!b.low.pass&&!b.high.pass),
    ],
  }
}

function pump(){
  // Integrate leakage across the slot. Check the assembly extremes with signed gauge errors.
  const gaps=[99,101].flatMap(y=>[-1,1].map(e=>y-e))
  const largest=Math.max(...gaps),smallest=Math.min(...gaps)
  function slot(kPa:number,um:number){
    const h=um*1e-6,b=.060,L=.010,mu=.010,rho=900
    const flow=b*integrate(y=>kPa*1000*y*(h-y)/(2*mu*L),0,h,12)
    return {loss:flow*60*1000,re:rho*(flow/b/h)*2*h/mu}
  }
  function module(kPa:number,pinion:number){
    const displaced=1500*pinion/30/1000
    const net=(h:number)=>displaced-slot(kPa,h).loss
    const ok=(h:number)=>within(net(h),.660,.740)&&slot(kPa,h).re<50
    return {displaced,net,pass:gaps.every(ok),referenceOnly:ok(100)&&!gaps.every(ok)}
  }
  const a=module(100,20),b=module(100,26),c=module(200,20),d=module(200,26)
  if(!(d.net(97)>.740&&d.net(103)<.660))throw Error('Gauge deterioration screen')
  return {
    first:[
      quantity('μm',largest,101,101+2),
      quantity('L/min',a.displaced,1500*30/20/1000,1500/1000),
      quantity('L/min',a.net(largest),a.net(101),a.net(smallest)),
      decision(b.pass,a.pass,!a.pass&&!b.pass),
    ],
    revision:[
      quantity('L/min',d.net(smallest),d.net(99),d.net(largest)),
      quantity('ratio',slot(200,largest).re,slot(100,largest).re,slot(200,100).re),
      decision(c.pass,d.referenceOnly,d.pass),
    ],
  }
}

function roller(){
  // Solve the two real harmonic balance equations for the sine and cosine amplitudes.
  // Propagate the contact temperature by 256 finite increments with exact exponential decay.
  function run(f:number,sensitivity:number){
    const r=f/6,a=1-r*r,b=2*.100*r
    const inPhase=.5*a/(a*a+b*b),quadrature=.5*b/(a*a+b*b)
    const open=hypot(inPhase,quadrature),x=open*sensitivity
    function exit(fraction:number){
      let T=20
      const loss=1-exp(-fraction/(f*.05*256))
      for(let i=0;i<256;i++)T+=(100-T)*loss
      return T
    }
    const T=exit(.5),margin=(c:number)=>Math.min(c-x-.100,3-(c+x))
    return {open,x,T,full:exit(1),wrongEnd:20+(100-T),margin,pass:(c:number)=>margin(c)>=0&&within(T,82,95)}
  }
  const slow=run(4,.8),mid=run(6,.5),fast=run(8,.9)
  function best(c:number){return fast.pass(c)?8:mid.pass(c)?6:slow.pass(c)?4:0}
  if(!(mid.x>1&&mid.x<1.5&&fast.T<82))throw Error('Contact and heating screens')
  return {
    first:[
      quantity('°C',fast.T,fast.full,fast.wrongEnd),
      quantity('mm',slow.x,slow.open,2*slow.x),
      quantity('mm',mid.x,mid.open,.5*.50),
      decision(best(1)===4,best(1)===6,best(1)===8),
    ],
    revision:[
      quantity('mm',mid.margin(1.5),1.50-mid.x,mid.margin(1)),
      quantity('°C',mid.T,mid.full,mid.wrongEnd),
      decision(best(1.5)===8,best(1.5)===6,best(1.5)===4),
    ],
  }
}

function shutter(){
  // Independent series compliance and a direct cash-flow ledger.
  const k=[300,600],load=60,tip=k.reduce((u,x)=>u+load/x,0)
  const v=40/1000,brake=.15,available=1
  const gap=(age:number)=>available-tip-v*age-brake
  const electric=.400*16*.75/3,net=electric-.100
  const annual=net*1800*.15,basePrice=1500,extra=300
  let discounted=0
  for(let t=1;t<=5;t++)discounted+=annual/Math.pow(1.05,t)
  const worth=discounted-basePrice
  const initialTrial=gap(10)>=0&&worth>0,priorIndependentEvidence=false
  const reading=.985,error=.020,lower=reading-error,upper=reading+error
  if(!(lower>available-gap(10)))throw Error('The measured interval should challenge the modeled closure')
  const trialOldLink=gap(20)>=0&&worth>0,buyFixed=gap(10)>=0&&worth>extra&&upper<=available
  const age=(room:number)=>room/v
  return {
    first:[
      quantity('mm',tip,load/k[1],load/(k[0]+k[1])),
      quantity('mm',gap(10),gap(10)+brake,gap(10)+tip),
      quantity('kW',net,electric*3-.100,electric),
      quantity('USD',worth,annual*5-basePrice,discounted),
      decision(initialTrial&&priorIndependentEvidence,initialTrial&&!priorIndependentEvidence,!initialTrial),
    ],
    revision:[
      quantity('ms',age(available-tip-brake),age(available-tip),age(available-brake)),
      decision(upper<=available,lower>available,lower<=available&&upper>available),
      quantity('USD',worth-extra,worth,worth-extra/1.05),
      decision(!trialOldLink&&!buyFixed,trialOldLink,buyFixed),
    ],
  }
}

function panels(){
  // Derive torque by power balance. Form pair survival from hazards integrated over loaded distance.
  const rad=.1,omega=20,v=omega*rad,rho=1.2,area=.5
  const drag=(relative:number)=>.5*rho*area*relative**2
  const powerTorque=(force:number)=>force*v/(2*omega)
  const wrongFrame=(wind:number)=>powerTorque(drag(wind)+6)
  const survival=(d:number,eta:number,count:number)=>{
    const H=integrate(x=>2*x/(eta*eta),0,d,10)
    return 100*exp(-count*H)
  }
  function run(wind:number,length:number){
    const t=length/v,D=drag(v+wind),T=powerTorque(D+6),km=length*1000/1000
    const scale=T<=.50?1600:T<=1.50?1000:500
    const pair=survival(km,scale,2)
    return {t,T,D,single:survival(km,scale,1),combinedDistance:survival(2*km,scale,1),pair,
      pass:t<=41&&T<=2.60&&pair>=99}
  }
  const a=run(6,60),b=run(10,60),c=run(0,80)
  const direct=a.pass&&(!c.pass||a.t<c.t)
  const revised=b.pass&&(!c.pass||b.t<c.t)
  const bypass=c.pass&&!revised
  const emptyExercisesPanelDrag=false
  return {
    first:[
      quantity('s',c.t,c.t/2,a.t),
      quantity('N·m',a.T,wrongFrame(6),2*a.T),
      quantity('%',a.pair,a.single,a.combinedDistance),
      decision(c.pass&&!direct,direct,!a.pass&&!c.pass),
    ],
    revision:[
      quantity('N·m',b.T,wrongFrame(10),powerTorque(b.D)),
      quantity('%',b.pair,a.pair,b.single),
      quantity('%',c.pair,c.single,survival(60,1600,2)),
      decision(revised,bypass&&emptyExercisesPanelDrag,bypass&&!emptyExercisesPanelDrag),
    ],
  }
}

export function benchmarks():References {
  return {1:sign(),2:mineral(),3:tie(),4:flywheel(),5:pump(),6:roller(),7:shutter(),8:panels()}
}
