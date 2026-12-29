import test from 'node:test'
import assert from 'node:assert/strict'
import {bridgeFor} from '../../src/course/bridges'
import {skillFor} from '../../src/course/catalog'

// Compare the actual printed quantities with a second calculation. Keeping the
// selected answer separate from the distractor prevents a wrong choice passing
// simply because it contains one of the numbers in the verification.
type Reading=[quantity:string,reference:number]
const {abs,cos,exp,hypot,PI,sin,sqrt}=Math
function checkText(text:string,id:string) {
  return (...readings:Reading[])=>{
    for(const [quantity,reference] of readings){
      // Match a whole quantity so a 12 W total cannot stand in for a 2 W path.
      const literal=quantity.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
      assert.match(text,new RegExp('(?<![0-9.,−+])'+literal+'(?![0-9]|\\.[0-9])','u'),id+' is missing '+quantity)
      const token=quantity.match(/^[+−]?\d[\d,]*(?:\.\d+)?/)?.[0]
      assert.ok(token,quantity)
      const value=Number(token.replaceAll(',','').replace('−','-'))
      const places=token.split('.')[1]?.length??0
      const rounding=.5*10**(-places)
      assert.ok(abs(value-reference)<=rounding+1e-11,id+' printed '+quantity+' vs '+reference)
    }
  }
}
async function example(id:string,correct:RegExp,givens:string[],changes:string[]){
  const b=await bridgeFor(id)
  assert.match(b.pivot.right,correct,id+' selected result')
  assert.doesNotMatch(b.pivot.other,correct,id+' distractor')
  for(const given of givens)assert.ok(b.scene.includes(given),id+' given '+given)
  for(const change of changes)assert.ok(b.pivot.prompt.includes(change),id+' change '+change)
  const body=[b.estimate,...b.steps,b.check].join(' ')
  return {body:checkText(body,id),next:checkText(b.pivot.right+' '+b.pivot.why,id),miss:checkText(b.pivot.other,id)}
}

// Find the unique crossing of a monotone balance without using the algebraic
// rearrangement in the worked example.
function crossing(f:(x:number)=>number,low:number,high:number){
  assert.ok(f(low)*f(high)<=0)
  for(let i=0;i<64;i++){
    const mid=(low+high)/2
    if(f(mid)*f(low)>0)low=mid
    else high=mid
  }
  return (low+high)/2
}

test('07–12 · each optional case has a real follow-up, a source and an earlier connection if used',async()=>{
  const titles=new Set<string>(),prompts=new Set<string>()
  for(let ch=7;ch<=12;ch++)for(let lesson=1;lesson<=4;lesson++){
    const id=String(ch).padStart(2,'0')+'-0'+lesson
    const b=await bridgeFor(id)
    assert.equal(b.id,id)
    assert.ok(skillFor(b.id))
    if(b.connection)assert.ok(skillFor(b.connection)&&b.connection<id,id)
    const words=[b.scene,b.estimate,...b.steps,b.check].join(' ').split(/\s+/).length
    assert.ok(words>=100&&words<=160,id+' length '+words)
    assert.ok(b.steps.length>=2&&b.check.length>25,id)
    assert.match(b.title,/\?$/)
    assert.notEqual(b.pivot.right,b.pivot.other)
    for(const piece of Object.values(b.pivot))assert.ok(piece.trim(),id)
    assert.equal(new URL(b.source.url).protocol,'https:')
    assert.ok(b.source.label.length>10,id)
    titles.add(b.title)
    prompts.add(b.pivot.prompt)
  }
  assert.equal(titles.size,24)
  assert.equal(prompts.size,24)
})

test('07-01 · instantaneous acceleration resolved in fixed axes',async()=>{
  const {body,next}=await example('07-01',/trips/,['80 mm','20 m/s²','+15 rad/s','−100 rad/s²'],['−150 rad/s²'])
  const theta=.37,x=.080*cos(theta),y=.080*sin(theta),omega=15
  const acceleration=(a:number)=>hypot(-x*omega**2-a*y,-y*omega**2+a*x)
  body(['−8 m/s²',-.08*100],['18 m/s²',omega**2*.08],['19.70 m/s²',acceleration(-100)])
  next(['21.63 m/s²',acceleration(-150)])
  assert.ok(acceleration(-100)<20&&acceleration(-150)>20)
})

test('07-02 · sum equal-mass annuli, then integrate the constant torque pulse',async()=>{
  const {body,next,miss}=await example('07-02',/Yes.*76\.5 ms/,['80 ms','10 rad/s','0.001 kg·m²','0.80 kg','100 mm','0.80 N·m'],['80 mm'])
  let disk=0
  const n=500
  for(let i=0;i<n;i++){
    const radius=.100*sqrt((i+.5)/n)
    disk+=.80/n*radius**2
  }
  const rim=(r:number)=>.80*r*r
  const time=(wheel:number)=>10/(.80/(.001+wheel))
  body(['0.004 kg·m²',disk],['0.008 kg·m²',rim(.1)],['0.0625 s',time(disk)],['0.1125 s',time(rim(.1))])
  next(['0.00512 kg·m²',rim(.08)],['76.5 ms',time(rim(.08))*1000])
  miss(['92.5 ms',time(.8*rim(.1))*1000])
  assert.ok(time(disk)<.080&&time(rim(.1))>.080&&time(rim(.08))<.080)
})

test('07-03 · recover damping from the observed ratio without taking its logarithm',async()=>{
  const {body}=await example('07-03',/half/,['0.20 kg','0.80 mm','0.20 mm','four periods','80 ms','6.5 N·s/m'],['Double','80 ms'])
  const m=.20,span=.080
  const envelope=(mass:number,c:number)=>exp(-span*c/(2*mass))
  const c=crossing(k=>.80*envelope(m,k)-.20,0,20)
  body(['20 ms',span*1000/4],['50 Hz',4/span],['17.33 s⁻¹',c/(2*m)],['6.93 N·s/m',c])
  assert.ok(c>6.5)
  assert.ok(abs(envelope(2*m,c)-.5)<1e-12)
})

test('07-04 · evaluate harmonic compliance in physical units at all three drive rates',async()=>{
  const {body,next,miss}=await example('07-04',/No.*0\.100 mm/,['four sinusoidal','0.020 mm','100 Hz','0.10','1,200','1,800 rpm','0.048 mm'],['1,500 rpm'])
  const m=.5,k=m*(2*PI*100)**2,c=.2*sqrt(k*m),force=k*.020e-3
  const motion=(rpm:number)=>{
    const w=2*PI*4*rpm/60
    return 1000*force/hypot(k-m*w*w,c*w)
  }
  body(['0.0508',motion(1200)],['0.0399 mm',motion(1800)])
  next(['0.100 mm',motion(1500)])
  miss(['0.045 mm',(motion(1200)+motion(1800))/2])
  assert.ok(motion(1800)<.048&&motion(1200)>.048&&motion(1500)>.048)
})

test('08-01 · calculate speed and torque through each shaft independently',async()=>{
  const {body,next}=await example('08-01',/360 rpm/,['1.00 N·m','+900 rpm','20-tooth','60-tooth','25-tooth','50-tooth','90%','4.5 N·m'],['one simple idler'])
  const rpm=900,middle=-rpm*20/60,out=-middle*25/50
  const middleTorque=.90*60/20,outTorque=middleTorque*.90*50/25
  body(['−300 rpm',middle],['+150 rpm',out],['4.86 N·m',outTorque],['81%',100*outTorque*out/rpm])
  assert.ok(outTorque>4.5)
  const idler=-rpm*20/37
  next(['360 rpm',-idler*37/50])
})

test('08-02 · stepped bolt strains in SI units recover both loads',async()=>{
  const {body,next}=await example('08-02',/No.*10 kN/,['40 mm long','80 mm²','20 mm long','40 mm²','200,000 N/mm²','60 µm','11–14 kN'],['60 µm','10 µm'])
  const extension=(F:number,L:number,A:number)=>F/A/200e9*L
  const preload=(metres:number)=>crossing(F=>extension(F,.040,80e-6)+extension(F,.020,40e-6)-metres,0,25000)
  const first=preload(60e-6),second=preload(50e-6)
  body(['0.0000025 mm/N',1e3*extension(1,.04,80e-6)],['12,000 N',first],['30 µm',extension(first,.020,40e-6)*1e6],['16 kN',200e9*80e-6*60e-6/.060/1000])
  next(['10 kN',second/1000])
  assert.ok(first>=11000&&first<=14000&&second<11000)
})

test('08-03 · displacement compatibility at contact and immediately after opening',async()=>{
  const {body,next}=await example('08-03',/1\.625 kN/,['5.0 kN','80 kN/mm','240 kN/mm','0.030 mm','4.5 kN'],['exactly as much','4.5 kN'])
  const kb=80,km=240,cold=5/kb+5/km,hot=cold-.030
  // With both faces just unloaded, all the residual interference stretches the bolt.
  const warmPreload=crossing(F=>F/kb+F/km-hot,0,5)
  body(['1.8 kN',5-warmPreload],['3.2 kN',warmPreload],['4.27 kN',kb*hot],['6.67 kN',kb*cold])
  assert.ok(kb*hot<4.5&&kb*cold>4.5)
  const compression=crossing(d=>kb*(cold-d)-km*d-4.5,0,cold)
  next(['1.625 kN',compression*km],['3.375 kN',5-compression*km])
})

test('08-04 · sample the phased and aligned stress waveforms',async()=>{
  const {body,next}=await example('08-04',/No.*peak together/,['90 MPa','40 sin θ','30 cos θ','0.80','100 MPa','400 MPa'],['30 sin θ'])
  function history(phase:number){
    let lo=Infinity,hi=-Infinity
    for(let i=0;i<36000;i++){
      const a=i*PI/18000,s=90+40*sin(a)+30*sin(a+phase)
      lo=Math.min(lo,s)
      hi=Math.max(hi,s)
    }
    const amp=(hi-lo)/2,mean=(hi+lo)/2
    return {lo,hi,amp,index:amp/100+mean/400}
  }
  const a=history(PI/2),b=history(0)
  body(['40 to',a.lo],['140 MPa',a.hi],['50 MPa',a.amp],['0.725',a.index])
  next(['70 MPa',b.amp],['0.925',b.index])
  assert.ok(a.index<.8&&b.index>.8)
})

test('09-01 · compare the gas inventory in each bag at the requested final state',async()=>{
  const {body,next}=await example('09-01',/No.*1\.20 L/,['0.40 L','300 kPa','360 K','1.10 L','100 kPa','300 K'],['0.20 L'])
  const R=8.31446261815324
  const original=300000*.00040/(R*360),leftover=100000*.00020/(R*300)
  const litres=(n:number)=>n*R*300/100000*1000
  body(['1.00 L',litres(original)],['0.10 L',1.1-litres(original)],['0.333 J/K',original*R])
  next(['1.20 L',litres(original+leftover)])
  assert.ok(litres(original)<1.10&&litres(original+leftover)>1.10)
})

test('09-02 · integrate pressure forces along an arbitrary piston stroke',async()=>{
  const {body,next}=await example('09-02',/20 J/,['1.20','1.60 L','100','150 kPa','15 J'],['75 kPa'])
  const area=.005,stroke=.0004/area,dx=stroke/1000
  function work(room:number){
    let energy=0
    for(let i=0;i<1000;i++){
      const x=(i+.5)*dx
      energy+=(100000+50000*x/stroke-room)*area*dx
    }
    return energy
  }
  body(['50 J',work(0)],['40 J',work(0)-work(100000)],['10 J',work(100000)])
  next(['20 J',work(75000)],['30 J',work(0)-work(75000)])
  assert.ok(work(100000)<15&&work(75000)>15)
})

test('09-03 · integrate wheel work and change the energy boundary',async()=>{
  const {body,next}=await example('09-03',/72 J/,['0.010 kg·m²','120 rad/s','30 J'],['Lock the piston'])
  // A constant retarding torque gives the same released energy as any
  // dissipative spin-down between these endpoints.
  const torque=.3,duration=120/(torque/.010),rotation=120*duration/2
  const release=torque*rotation
  body(['72 J',release],['42 J',release-30])
  next(['72 J',release])
})

test('09-04 · determine both reversible limits by balancing reservoir entropies',async()=>{
  const {body,next}=await example('09-04',/No.*lift/,['200 W','800 W','340 K','280 K'],['400 K','280 K'])
  const balance=(T:number,output:number)=>output/T-(output-200)/280
  const maximum=(T:number)=>crossing(q=>balance(T,q),200,2000)/200
  body(['600 W',800-200],['4.',800/200],['5.67',maximum(340)],['0.21 W/K',balance(340,800)])
  next(['3.33',maximum(400)])
  assert.ok(balance(340,800)>0&&balance(400,800)<0)
})

test('10-01 · integrate the static pressure change between the tap and each diaphragm',async()=>{
  const {body,next}=await example('10-01',/14\.715 kPa/,['0.75 m','24.525 kPa','2 m','1,000 kg/m³','9.81 m/s²'],['0.25 m above'])
  const gradient=1000*9.81
  const tap=24525-gradient*.75
  body(['9,810 Pa',gradient],['2.50 m',24525/gradient],['1.75 m',tap/gradient])
  next(['14.715 kPa',(tap-gradient*.25)/1000],['9.810 kPa',gradient/1000],['17.168 kPa',tap/1000])
})

test('10-02 · add signed contributions over four equal area samples',async()=>{
  const {body,next}=await example('10-02',/increases.*0\.090/,['0.040 m²','Three quarters','3 m/s','1 m/s','0.090 m³/s'],['inward patch'])
  const flows=[3,3,3,-1].map(v=>v*.040/4)
  const sum=(a:number[])=>a.reduce((x,y)=>x+y,0)
  const net=sum(flows),out=sum(flows.filter(q=>q>0))
  body(['+0.090 m³/s',out],['−0.010 m³/s',flows[3]],['0.080 m³/s',net],['2 m/s',net/.040],['0.100 m³/s',sum(flows.map(abs))])
  next(['0.090 m³/s',out],['0.060 m³/s',.030*net/.040])
  assert.ok(net<.090&&out===.090)
})

test('10-03 · reconstruct station speeds and compare total head including elevation',async()=>{
  const {body,next}=await example('10-03',/No.*gain/,['120 and 122 kPa','108 and 120 kPa','1,000 kg/m³','3 kPa'],['0.50 m higher','9.81 m/s²'])
  const rho=1000,g=9.81
  const head=(p:number,p0:number,z:number)=>{
    const speed=sqrt(2*(p0-p)*1000/rho)
    return p*1000/(rho*g)+speed**2/(2*g)+z
  }
  const loss=(dz:number)=>rho*g*(head(120,122,0)-head(108,120,dz))/1000
  body(['12 kPa',120-108],['10 kPa',120-108-loss(0)],['2 kPa',loss(0)])
  next(['4.905 kPa',loss(0)-loss(.5)],['2.905 kPa',-loss(.5)])
  assert.ok(loss(0)>0&&loss(0)<3&&loss(.5)<0)
})

test('10-04 · locate intersections on both sides of the static lift change',async()=>{
  const {body,next}=await example('10-04',/75%/,['20s² − 0.05Q²','8 + 0.07Q²','75%','6 L/min'],['same elevation','75%'])
  const pump=(s:number,q:number)=>20*s*s-.05*q*q
  const line=(lift:number,q:number)=>lift+.07*q*q
  const flow=(s:number,lift:number)=>crossing(q=>pump(s,q)-line(lift,q),0,20)
  body(['10 L/min',flow(1,8)],['5.20 L/min',flow(.75,8)],['9.45 m',pump(.75,6)],['10.52 m',line(8,6)])
  next(['75%',100*flow(.75,0)/flow(1,0)],['52%',100*flow(.75,8)/flow(1,8)])
  assert.ok(flow(.75,8)<6)
})

test('11-01 · find the temperature that closes each heat balance',async()=>{
  const {body,next}=await example('11-01',/38 °C/,['12 W','2 K/W','30 °C','1 K/W','60 °C','56 °C'],['30 °C'])
  const temperature=(housing:number)=>crossing(t=>(t-30)/2+(t-housing)-12,20,90)
  const warm=temperature(60),cold=temperature(30)
  body(['54 °C',30+2*12],['58 °C',warm],['14 W',(warm-30)/2],['2 W',60-warm])
  next(['38 °C',cold],['8 K',cold-30],['42 °C',30+12*1])
  assert.ok(warm>56&&cold<56)
})

test('11-02 · follow the air stream in both directions',async()=>{
  const {body}=await example('11-02',/front module/,['24 W','2 W per kelvin','22 °C','0.004 kg/s','1,000 J/(kg·K)','38 °C'],['Reverse'])
  function bases(order:string[]){
    let inlet=22
    const base:Record<string,number>={}
    for(const name of order){
      base[name]=inlet+24/2
      inlet+=24/(.004*1000)
    }
    return {base,out:inlet}
  }
  const a=bases(['front','rear']),b=bases(['rear','front'])
  body(['4 W/K',.004*1000],['34 °C',a.base.front],['6 K',a.base.rear-a.base.front],['40 °C',a.base.rear],['34 °C',a.out])
  assert.ok(a.base.front<38&&a.base.rear>38&&b.base.front>38&&b.base.rear<38)
})

test('11-03 · add two black-surface exchanges before inferring an equivalent wall',async()=>{
  const {body,next}=await example('11-03',/No.*reverses/,['350 K','0.040 m²','450 K','25%','290 K'],['290 K','10%'])
  const sigma=5.670374419e-8,area=.040
  const exchange=(T:number,f:number)=>f*area*sigma*(350**4-T**4)
  const net=(share:number)=>exchange(450,share)+exchange(290,1-share)
  const wall=(share:number)=>crossing(t=>exchange(t,1)-net(share),290,450)
  body(['330 K',.25*450+.75*290],['353.16 K',wall(.25)],['−1.25 W',net(.25)])
  next(['320 K',wall(.10)],['23.4%',100*crossing(net,0,1)])
  assert.ok(net(.25)<0&&net(.1)>0)
})

test('11-04 · compare conduction resistance to convection resistance per cooled face',async()=>{
  const {body,next}=await example('11-04',/More defensible/,['8 mm','4 W/(m·K)','60 W/(m²·K)','0.10'],['30 W/(m²·K)'])
  const area=.12*.25
  const bi=(faces:number,h:number)=>{
    const internal=(.008/faces)/(4*area),outside=1/(h*area)
    return internal/outside
  }
  body(['0.004 m',.008/2],['0.008 m',.008],['0.060',bi(2,60)],['0.120',bi(1,60)])
  next(['0.060',bi(1,30)])
  assert.ok(bi(2,60)<.10&&bi(1,60)>.10&&bi(1,30)<.10)
})

test('12-01 · subtract expanded diameters at four points in the thermal history',async()=>{
  const {body,next}=await example('12-01',/Yes.*18 µm/,['20 °C','50.00 mm','49.97 mm','24 and 12','15 µm','60 °C'],['30 °C','60 °C'])
  const gap=(bore:number,shaft:number)=>1e3*(50*(1+24e-6*(bore-20))-49.97*(1+12e-6*(shaft-20)))
  body(['30 µm',gap(20,20)],['23.99 µm',gap(20,20)-gap(20,60)],['6.01 µm',gap(20,60)],['48 µm',gap(60,60)-gap(20,60)],['54.01 µm',gap(60,60)])
  next(['18 µm',gap(30,60)],['12 µm',gap(30,60)-gap(20,60)])
  assert.ok(gap(20,60)<15&&gap(20,60)>0&&gap(30,60)>15)
})

test('12-02 · propagate all sixteen covariance terms into the mean',async()=>{
  const {body,next}=await example('12-02',/Yes.*4\.27 µm/,['4.5 µm','8 µm','four','3 µm'],['statistically independent'])
  function uncertainty(shared:boolean,calibration=3){
    let variance=0
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const independent=i===j?8**2:0
      const zero=shared||i===j?calibration**2:0
      variance+=(independent+zero)/16
    }
    return sqrt(variance)
  }
  body(['4 µm',uncertainty(true,0)],['5 µm',uncertainty(true)])
  next(['4.27 µm',uncertainty(false)])
  assert.ok(uncertainty(true)>4.5&&uncertainty(false)<4.5)
})

test('12-03 · enumerate both finished pieces at every material, path and kerf extreme',async()=>{
  const {body,next}=await example('12-03',/No.*too little/,['45.00 ± 0.03 mm','22.400 ± 0.040 mm','0.20 ± 0.02 mm','0.015 mm'],['45.00 mm','0.22 mm'])
  function cut(stock:number,path:number,kerf:number){
    const center=stock/2+path
    return [center-kerf/2,stock-(center+kerf/2)]
  }
  const widths:number[]=[]
  for(const stock of [44.97,45.03])for(const shift of [-.015,.015])for(const removed of [.18,.22]){
    const [a,b]=cut(stock,shift,removed)
    widths.push(a,b)
    assert.ok(abs(a+b+removed-stock)<1e-11)
  }
  body(['22.360 mm',Math.min(...widths)],['22.440 mm',Math.max(...widths)])
  const [a,b]=cut(45,0,.22)
  next(['44.78 mm',a+b],['44.80 mm',2*22.4],['22.39 mm',a])
  assert.ok(a+b<2*22.4)
})

test('12-04 · fit pressure to squared spacing and check the fourth observation',async()=>{
  const {body,next}=await example('12-04',/No.*direction/,['9.60, 10.20 and 10.35 kPa','10.00 ± 0.10 kPa'],['10.31 kPa'])
  const y=[9.60,10.20,10.35],x=[1,.5,.25].map(h=>h*h)
  const total=(a:number[])=>a.reduce((s,v)=>s+v,0)
  const mx=total(x)/3,my=total(y)/3
  const b=total(y.map((v,i)=>(v-my)*(x[i]-mx)))/total(x.map(z=>(z-mx)**2))
  const intercept=my-b*mx
  body(['+0.60',y[1]-y[0]],['+0.15 kPa',y[2]-y[1]],['0.05 kPa',intercept-y[2]],['10.40 kPa',intercept],['10.10 kPa',10+.10])
  const expected=intercept+b*.125**2
  next(['0.0375 kPa',expected-y[2]],['0.04 kPa',y[2]-10.31])
  assert.ok(intercept>10.10&&expected>y[2]&&10.31<y[2])
})
