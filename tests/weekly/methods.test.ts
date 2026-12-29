import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'

const near=(a:number,b:number,tol=1e-8)=>assert(Math.abs(a-b)<tol,a+' vs '+b)
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const center=(a:number,b:number,f:(x:number)=>number,n=10000)=>{
  const h=(b-a)/n
  let s=0
  for(let j=0;j<n;j++)s+=f(a+(j+.5)*h)
  return s*h
}
async function printed(key:string,...results:string[]){
  const [course,id]=key.split('/')
  const lesson=await weeks.find(w=>w.course===course&&w.id===id)!.read()
  const body=lesson.sections.flatMap(s=>s.steps.map(v=>v.text+' '+(v.math??''))).join(' ')
  for(const value of results)assert(body.includes(value),key+' '+value)
}

test('two material lines turn at different rates while their element changes area',async()=>{
  // Move the endpoints and differentiate their angles and determinant.
  const moved=(t:number)=>{
    const [a,b]=[1+2*t,2*t],[c,d]=[6*t,1-t]
    return [Math.atan2(b,a),Math.atan2(d,c),a*d-b*c]
  }
  const h=1e-6
  const [first,second,area]=moved(h).map((p,i)=>(p-moved(-h)[i])/(2*h))
  near((first+second)/2,-2)
  near(first-second,8)
  near(area,1)
  await printed('calc3/12','−2 rad/s','8 rad/s','1 s⁻¹')
})

test('the resonant source is orthogonal to the free mode and both boundary values hold',async()=>{
  const b=1-Math.PI/2
  const projection=(offset:number)=>center(0,Math.PI/2,x=>(x+offset)*Math.cos(x))
  near(projection(b),0)
  near(projection(b+.5),.5)
  for(const C of [-3,0,5]){
    const f=(x:number)=>-x-b+Math.sin(x)+C*Math.cos(x)
    near(f(Math.PI/2),0)
    near((f(.00001)-f(-.00001))/.00002,0)
    const second=(x:number)=>(f(x+.001)-2*f(x)+f(x-.001))/1e-6
    for(const x of [.1,.5,1])near(-second(x)-f(x),x+b,1e-6)
  }
  await printed('diffeq/11','b = 1 − π/2','every C works')
})

test('affine linkage potential includes external work and permits a transverse reaction',async()=>{
  // Compute from the original two coordinates before eliminating the constraint.
  const energy=(z:number)=>{
    const x=1+z,y=2*z
    const kx=4*x+y,ky=x+3*y
    return {stored:(x*kx+y*ky)/2,work:5*x+7*y,virtual:kx-5+2*(ky-7)}
  }
  for(const z of [-1,0,.12,.65,1,2]){
    const {stored,work}=energy(z)
    near(stored-work,-3-13*z+10*z**2)
  }
  const root=-energy(0).virtual/(energy(1).virtual-energy(0).virtual)
  near(root,.65)
  const {stored,work,virtual}=energy(root)
  near(stored,10.125)
  near(work,17.35)
  near(stored-work,-7.225)
  near(virtual,0)
  await printed('linear/12','-3-13','0.65 mm','−7.225 N·mm')
})

test('a field reversal removes a lead drop and successive exchanges approach the feed',async()=>{
  const response=(I:number,B:number)=>.09+2*I+3*I*B
  const difference=(I:number)=>(response(I,1)-response(I,-1))/2
  near(difference(2),6)
  near(difference(-2),-6)
  await printed('physics2/07','resistive lead','field alone reverses')
  for(const initial of [0,3,5])for(const f of [0,.25,.7,1]){
    let moles=initial*10
    for(let i=1;i<=5;i++){
      moles-=(moles/10)*(f*10)
      moles+=3*f*10
      near(moles/10,3+(initial-3)*(1-f)**i)
    }
  }
  await printed('chemistry/08','(1-f)c','Remix before repeating')
})

test('principal inertia and rebound are checked without identifying a body center with the contact',async()=>{
  const axis=(t:number)=>40*Math.cos(t)**2+70*Math.sin(t)**2-40*Math.sin(t)*Math.cos(t)
  const rotated=range(18000).map(i=>axis(i*Math.PI/18000))
  near(Math.min(...rotated),30,1e-6)
  near(Math.max(...rotated),80,1e-6)
  near(Math.sqrt(Math.min(...rotated)/12),1.58,.005)
  await printed('statics/13','1.58','30/12')
  const initial=2.8-.2*4
  const after=1.4-.2*11
  near(-after/initial,.4)
  near(5*(2.8-1.4)*.2,.20*(11-4))
  near(.5*5*1.4**2+.5*.2*11**2,17)
  await printed('dynamics/11','11 rad/s','17.0 J')
})

test('temperature ordering is local and opposite pressure resultants can leave a couple',async()=>{
  const hot=2*(110-50),cold=1.5*(90-10)
  near(hot,cold)
  for(const z of range(101)){
    const th=110-60*z/100
    const tc=90-80*z/100
    assert(th>tc)
  }
  assert(50-90<0)
  await printed('thermo/08','−40 K','120')
  const load=(x:number)=>.60*(10*(.50+.50*x)-8)
  near(center(0,1.20,load),0)
  near(center(0,1.20,x=>load(x)*x),.432)
  near(.432/1.2,.36)
  await printed('fluids/03','0.432','0.360 kN')
})

test('integrating the stepped curvature twice finds an off-center low point',async()=>{
  // Propagate the centerline with a level initial tangent, then rotate
  // the chord back onto the prescribed supports to determine the missing slope.
  const dx=.0001
  let slope=0,deflection=0
  const y=[0]
  for(let i=0;i<15000;i++){
    const next=slope+120*dx/(i<5000?40000:20000)
    deflection+=(slope+next)*dx/2
    slope=next
    y.push(deflection)
  }
  const corrected=y.map((v,i)=>v-deflection*i/15000)
  const low=Math.min(...corrected)
  near(low*1000,-1.505,.0005)
  near(corrected.indexOf(low)*dx,.792,.0005)
  near(-deflection/1.5,-.00325)
  await printed('solids/08','1.505 mm','0.792 m')
})

test('vacancy odds, a combined fit and a cantilevered probe respect their actual coordinates',async()=>{
  const odds=(f:number)=>f/(1-f)
  const a=odds(1/1001),b=odds(1/251)
  const H=8.314*Math.log(b/a)/(1/750-1/1000)
  near(H/1000,34.58,.005)
  const ratio=a*Math.exp(H/8.314*(1/750-(1/750+1/1000)/2))
  near(ratio/(1+ratio),1/501)
  await printed('materials/03','1/501','34.58 kJ/mol')
  const demand=Math.hypot(1800,38.4/.016)
  const limit=(rise:number)=>.125*Math.PI*32*25*(30-.4*rise)
  near(demand,3000)
  assert(limit(51)>demand&&limit(51.2)<demand)
  near(limit(75),0)
  await printed('mechanisms/11','51.1','75 K')
  const probes=[-10,10].flatMap(a=>[-15,15].map(b=>b+80*(b-a)/160))
  near(Math.max(...probes),27.5)
  near(Math.min(...probes),-27.5)
  await printed('machine/08','27.5')
})

test('surface update, boiler pinch point and local friction integration preserve the relevant limit',async()=>{
  const change=5000*(20-90)+2500*(20-90)
  const temperature=(dt:number)=>90+dt*change/2500
  near(temperature(1/3),20)
  near(temperature(.40),6)
  await printed('heat/06','undershoot','jump to 6 °C')
  const ends=(kgPerS:number)=>[520,520-kgPerS*2400/20,520-kgPerS*3000/20]
  assert.deepEqual(ends(2),[520,280,220])
  for(const m of [.2,1,2])assert(ends(m)[0]-500<30)
  await printed('energy/07','530 °C')
  const earlier=center(.3,.7,x=>.0016/Math.sqrt(x))
  const later=center(.3,.7,()=>.0045)
  const added=250*.4*(later-earlier)
  near(added,.08754,.000005)
  near(.110-added,.02246,.000005)
  await printed('aero/08','0.08754','0.02246')
})

test('a nonlinear iteration, nonuniform time stencil and variance interval have independent references',async()=>{
  const force=(x:number)=>x*(x+4)
  const next=12/10
  near(12-force(next),5.76)
  near(force(next+.8),12)
  await printed('computing/04','5.76 N','0.8 mm')
  const x=(t:number)=>10*t*t+6*t
  near((x(0)-x(-.2))/.2,4)
  near((x(.1)-x(0))/.1,7)
  near((x(.1)-x(-.2))/.3,5)
  near((x(.01)-x(-.01))/.02,6)
  await printed('numerical/08','gives 6 m/s','−0.05 s')
  // The chi-squared distribution with two degrees of freedom reduces to an exponential.
  near(1-Math.exp(-1/.4343),.9,.0001)
  near(1-Math.exp(-1/9.4913),.1,.0001)
  near(Math.sqrt(9.4913),3.081,.0005)
  await printed('statistics/07','0.4343','9.4913','3.081 mm')
})

test('heat loads honor both shape functions and the censored life contributes only exposure',async()=>{
  const flux=(s:number)=>6*(90-60*s-20)
  near(center(0,1,x=>(1-x)*flux(x)),150,.00001)
  near(center(0,1,x=>x*flux(x)),90,.00001)
  near(center(0,1,flux),240)
  await printed('fea/11','150','90 W')
  const likelihood=(scale:number)=>{
    const survival=(hours:number)=>Math.exp(-((hours/scale)**2))
    const density=(hours:number)=>2*hours/scale**2*survival(hours)
    return density(300)*density(400)*survival(500)
  }
  const values=range(801).map(i=>likelihood(100+i))
  assert.equal(100+values.indexOf(Math.max(...values)),500)
  await printed('fracture/11','500','300^2+400^2+500^2')
})

test('the same tone must satisfy both sample clocks, and the window mixes adjacent bins',async()=>{
  const folded=(f:number,rate:number)=>Math.min(f%rate,rate-f%rate)
  const candidates=range(1301).map(i=>i+1300).filter(f=>folded(f,800)===110&&folded(f,1050)===390)
  assert.deepEqual(candidates,[1710])
  near(folded(candidates[0],900),90)
  await printed('circuits/13','Only 1710 Hz')
  function component(k:number,window:boolean){
    let real=0,imag=0
    for(const n of range(64)){
      const t=2*Math.PI*n/64
      const x=(2*Math.cos(6*t)+Math.cos(7*t))*(window?(.5-.5*Math.cos(t)):1)
      real+=x*Math.cos(k*t)
      imag-=x*Math.sin(k*t)
    }
    near(imag,0)
    return real
  }
  near(component(6,false),64)
  near(component(7,false),32)
  near(component(6,true),24)
  near(component(7,true),0)
  await printed('measure/07','24','Y_7=16-16=0')
})

test('braking torque, bending energy and the gap between samples require separate checks',async()=>{
  const current=-1.5,slew=-2400
  const voltage=2*current+.003*slew+.15*60
  near(current*voltage,1.80)
  near(.15*current*60,-13.5)
  near(current*voltage-.15*current*60,2*current**2+.003*current*slew)
  await printed('mechatronics/06','1.80','13.50')
  // A rectangular section and a unit-amplitude parabola w=4(x/L)(1-x/L).
  const E=2e11,L=2,h=.012,b=.03
  const strainEnergy=center(-h/2,h/2,y=>.5*E*(8*y/L**2)**2*b*L)
  near(strainEnergy,.5*E*(b*h**3/12)*64/L**3,.0001)
  await printed('vibrations/12','I=','w_{xx}')
  const possible=range(41).map(ms=>.08+.015+2*Math.min(ms,40-ms)/1000)
  near(Math.max(...possible),.135)
  await printed('controls/01','0.135 mm')
})

test('the constrained arm and the redundant arm choose different optima for different costs',async()=>{
  const scores=range(21).flatMap(i=>range(101).map(j=>{
    const a=(i-10)/10,b=(j-50)/10
    return {a,b,cost:Math.hypot(6-(a+b),4-b)**2}
  }))
  const min=scores.sort((x,y)=>x.cost-y.cost)[0]
  near(min.a,1)
  near(min.b,4.5)
  near(min.cost,.5)
  const minimize=(weight:number)=>range(201).map(i=>{
    const b=(i-100)/10,a=12-3*b
    return {a,b,cost:a*a+weight*b*b}
  }).sort((x,y)=>x.cost-y.cost)[0]
  near(minimize(9).a,6)
  near(minimize(9).b,2)
  near(minimize(1).a,1.2)
  near(minimize(1).b,3.6)
  await printed('robotics/07','a = 1, b = 4.5','a = 1.2 mm and b = 3.6 mm')
})
