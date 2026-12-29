import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'

const {abs,acos,PI,cos,sin,sqrt,exp,log,hypot}=Math
const near=(x:number,y:number,e=1e-8)=>assert(abs(x-y)<e,String(x)+' differs from '+String(y))
async function inClass(course:string,id:string,...fragments:string[]){
  const lesson=await weeks.find(w=>w.course===course&&w.id===id)!.read()
  const text=lesson.sections.flatMap(s=>s.steps).map(s=>s.text).join('\n')
  fragments.forEach(s=>assert(text.includes(s),course+' '+id+' no longer includes '+s))
}
// Separate the measurements used for comparison from the method presented in class.
function mid(f:(x:number)=>number,start=0,end=1,pieces=20_000){
  const dx=(end-start)/pieces
  let sum=0
  for(let i=0;i<pieces;i++)sum+=f(start+dx*(i+0.5))
  return dx*sum
}
test('a fixed point can receive the same horizontal impulse while doing zero work',async()=>{
  await inClass('calc2','01','+3 N·s','0.12 J')
  for(const speed of [0,0.04]){
    near(mid(()=>6,0,.5),3)
    near(mid(()=>6*speed,0,.5),speed?.12:0)
  }
})
test('symmetric quadrature closes for cubics, while a pair of displaced readings can share the same remainder',async()=>{
  await inClass('calc2','05','endpoint readings','cubic term')
  await inClass('calc2','14','Both sensors give h⁴')
  for(const h of [.025,.5,1,1.3]){
    const f=(t:number)=>1+3*t-5*t*t+7*t**3
    const exact=(t:number)=>t+1.5*t*t-5*t**3/3+7*t**4/4
    near(exact(h)-exact(-h),h*(f(-h)+4*f(0)+f(h))/3)
    const observable=(x:number)=>x**4
    const avg=(observable(-h)+observable(h))/2
    near(avg-observable(0),24*h**4/24)
    assert(avg>observable(0))
  }
})
test('sum the slant areas of small conical frusta and check two geometric inferences',async()=>{
  await inClass('calc2','06','22% more')
  for(const a of [0.057,1,4.8]){
    const n=10_000
    let area=0
    const profile=(r:number)=>.5*r*r/a
    for(let i=0;i<n;i++){
      const r1=a*i/n,r2=a*(i+1)/n
      area+=PI*(r1+r2)*hypot(r2-r1,profile(r2)-profile(r1))
    }
    near(area/(PI*a*a),2*(2*sqrt(2)-1)/3)
    near(100*(area/(PI*a*a)-1),22,.5)
  }
  await inClass('calc2','08','smaller angle between the lines is 75°')
  near(acos(abs(1-sqrt(3))/(sqrt(2)*2))*180/PI,75)
  await inClass('calc2','09','directrix is x = 6')
  for(const [x,y] of [[2,0],[-6,0],[0,3]])near(hypot(x,y)/abs(x-6),.5)
})
test('check the differentiated sum by accumulating terms in their original order',async()=>{
  await inClass('calc2','13','0.375 + 0.25 = 1.625')
  for(const z of [-.64,.05,.5,.86]){
    let weighted=0
    for(let j=1;j<=300;j++){
      weighted+=j*z**j
      if(j===4&&z===.5)near(weighted,1.625)
    }
    near(weighted,z/(1-z)**2)
  }
})
test('find a closest approach by direct search and accumulate the cable from moving slices',async()=>{
  await inClass('physics1','02','10 and 6.25 m²','√5 m')
  const d=(t:number)=>hypot(3-2*t,1+t)
  near(d(0)**2,10)
  near(d(1.5)**2,6.25)
  let at=0
  for(let i=1;i<=1500;i++)if(d(i/1000)<d(at))at=i/1000
  near(at,1)
  near(d(at),sqrt(5))
  await inClass('physics1','03','23.6 N','30.68 N','7.08 N')
  let tension=2*9.8+2*2
  near(tension,23.6)
  for(let i=0;i<120;i++)tension+=.005*9.8+.005*2
  near(tension,30.68)
  near((30.68-23.6)/.6-9.8,2)
})
test('resolve contact along the normal and tangent, then recover both inertial components',async()=>{
  await inClass('physics1','04','Slower travel needs friction up the bank')
  for(const theta of [.11,.47,.68]){
    const m=8,g=9.8,R=30
    const neutral=sqrt(R*g*Math.tan(theta))
    for(const scale of [.7,1,1.3]){
      const inward=m*(neutral*scale)**2/R
      const normal=inward*sin(theta)+m*g*cos(theta)
      const down=inward*cos(theta)-m*g*sin(theta)
      assert(normal>0)
      near(normal*sin(theta)+down*cos(theta),inward)
      near(normal*cos(theta)-down*sin(theta),m*g)
      if(scale===1)near(down,0)
      else assert((scale-1)*down>0)
    }
  }
})
test('estimate travel time over successive half intervals by direct quadrature',async()=>{
  await inClass('physics1','06','halving of the remaining distance')
  const m=1.5,C=2
  for(const x of [1,.1,1e-5,1e-8]){
    const dt=mid(r=>1/sqrt(2*C*r*r/m),x/2,x)
    near(dt,log(2)*sqrt(m/(2*C)))
  }
})
test('glancing impact closes normal restitution, tangential momentum and energy loss independently',async()=>{
  await inClass('physics1','07','(7.6, −3.2)','(2.4, 3.2)','50 to 42 J')
  const normal=(x:number,y:number)=>.6*x+.8*y
  const tangent=(x:number,y:number)=>-.8*x+.6*y
  near(7.6+2.4,10)
  near(-3.2+3.2,0)
  near(normal(2.4-7.6,3.2+3.2),normal(10,0)/3)
  near(tangent(7.6,-3.2),tangent(10,0))
  near(tangent(2.4,3.2),0)
  near(hypot(2.4,3.2),4)
  const after=.5*(7.6**2+2.4**2+2*3.2**2)
  near(after,42)
  near(50-after,.5*.5*(1-1/9)*6**2)
})
test('a tapered bar, an elliptic orbit and two oscillators satisfy their governing equations',async()=>{
  await inClass('physics1','10','about 0.693')
  near(mid(x=>1/(1+x)),log(2))
  await inClass('physics1','11','minor-axis tip')
  const a=5,c=3,b=4,mu=100
  const momentum=(a-c)*sqrt(mu*(2/(a-c)-1/a))
  near((a+c)*(a-c),b*b)
  near(PI*a*b/(momentum/2),2*PI*sqrt(a**3/mu))
  for(const t of [.2,1,2.1]){
    near(hypot(a*cos(t)-c,b*sin(t))+hypot(a*cos(t)+c,b*sin(t)),2*a)
  }
  await inClass('physics1','12','At critical damping y″ = 0')
  const h=1e-4,m=2,k=50
  for(const c of [12,20]){
    const x=c===12?(t:number)=>exp(-3*t)*cos(4*t):(t:number)=>(1+2*t)*exp(-5*t)
    for(const t of [.02,.131,.236,.8]){
      const v=(x(t+h)-x(t-h))/(2*h)
      const acc=(x(t+h)-2*x(t)+x(t-h))/h**2
      near(m*acc+c*v+k*x(t),0,5e-6)
    }
  }
})
test('a traveling wave carries the integrated energy in one wavelength and pressure averages stay distinct',async()=>{
  await inClass('physics1','13','energy occupying one wavelength')
  const density=.08,tension=50,L=.6,A=.003
  const speed=sqrt(tension/density),period=L/speed
  const gradient=(x:number,t:number)=>A*2*PI/L*cos(2*PI*(x/L-t/period))
  const flow=mid(t=>tension*speed*gradient(0,t)**2,0,period)
  const energy=mid(x=>.5*(density*speed**2+tension)*gradient(x,0)**2,0,L)
  near(flow,energy)
  await inClass('physics1','14','2 Pa RMS','4 Pa²','−6.02 dB')
  const p=(t:number)=>2*sqrt(2)*sin(2*PI*t)
  near(mid(p),0)
  near(mid(t=>p(t)**2),4)
  near(10*Math.log10((1/(4*PI*8**2))/(1/(4*PI*4**2))),-6.02,.005)
})
