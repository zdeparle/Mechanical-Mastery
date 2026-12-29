import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {readingId} from '../../src/degree/reading-id'

const near=(a:number,b:number,precision=1e-9)=>assert(Math.abs(a-b)<precision,a+' vs '+b)
const values=(n:number)=>Array.from({length:n},(_,i)=>i)
const signs=[-1,1]
async function check(course:string,number:number,excerpt:string){
  const id=String(number).padStart(2,'0')
  const lesson=await weeks.find(w=>w.course===course&&w.id===id)!.read()
  const index=lesson.sections.findIndex(s=>s.steps.some(st=>st.text.includes(excerpt)))
  assert(index>=0,course+'/'+id+' '+excerpt)
  assert(lesson.sections[index].steps.length>=3)
  assert.match(readingId(course,id,index),/^idea-\d+$/)
}

test('a retaining strap, tilted washer and conical seat obey their actual geometry',async()=>{
  const ray={x:-Math.sqrt(3)/2,y:-.5},force=80
  const moment=(-60*ray.y*force)-100*24
  near(moment,0)
  near(-ray.x*force,69.3,.05)
  near(24-ray.y*force,64)
  await check('graphics',1,'64 N')
  const projected=values(720).map(i=>10*Math.sin(i*Math.PI/360)*Math.cos(Math.PI/4))
  near(Math.max(...projected)-Math.min(...projected),14.14,.005)
  await check('graphics',2,'14.14 mm')
  const straight=10-5/Math.sqrt(3)
  near(2*(3+(10-straight)*Math.tan(Math.PI/3)),16)
  near(straight,7.11,.005)
  await check('graphics',3,'7.11 mm')
})

test('symmetric translations, signed extrapolation and offsets are checked in one reference frame',async()=>{
  const gaps=[],centers=[]
  for(const t of signs)for(const u of signs)for(const v of signs){
    const x=-20-.05*t+.02*u,y=20+.05*t+.02*v
    gaps.push(y-x)
    centers.push((y+x)/2)
  }
  near(Math.min(...gaps),39.86)
  near(Math.max(...centers),.02)
  await check('graphics',4,'39.86 mm')
  const project=(a:number,b:number)=>b+(b-a)*40/80
  near(project(12,4),0)
  near(project(14,4),-1)
  near(project(12,6),3)
  await check('graphics',5,'raise it by 3')
  for(const [D,e,clearance] of [[12.04,.009,.007],[12.06,.024,.002]]){
    const edge=D/2
    const pinTip=e+12.008/2
    near(edge-pinTip,clearance)
  }
  await check('graphics',6,'0.002 mm')
})

test('constrained geometry needs an attainable residual and a common configuration',async()=>{
  const residuals=[4,14,1,31].map((value,i)=>value-(-1+20*(i%2)+7*Math.floor(i/2)))
  assert.deepEqual(residuals,[5,-5,-5,5])
  near(residuals[0]+residuals[3]-residuals[1]-residuals[2],2*(Math.max(...residuals)-Math.min(...residuals)))
  await check('graphics',7,'10 µm')
  const shifts=values(401).map(i=>i-200)
  const left=shifts.filter(x=>Math.abs(x+80)<=40)
  const right=shifts.filter(x=>Math.abs(x-20)<=50)
  assert(!left.some(x=>right.includes(x)))
  near(Math.min(...right)-Math.max(...left),10)
  await check('graphics',8,'0.010 mm')
  near(Math.hypot(30,1)-30,.0167,.00005)
  await check('graphics',9,'0.0167 mm')
  near(7.3-(5+1.5),.8)
  assert(3<5-1.5)
  await check('graphics',10,'7.3 mm')
})

test('the swept envelope, reference transformations and shared zero corrections are independently reconstructed',async()=>{
  const reach=(t:number)=>4+52*(5*Math.cos(t)+12*Math.sin(t))/13
  const sweep=values(9001).map(k=>reach(k*Math.PI/18000))
  near(sweep[0],24)
  near(sweep.at(-1)!,52)
  near(55-Math.max(...sweep),-1,1e-6)
  await check('graphics',11,'signed gap of −1 mm')
  assert.deepEqual([10,58].map(x=>x+8),[18,66])
  near((66+8)-(18+8),48)
  await check('graphics',12,'48 mm pitch')
  const pairs=[]
  for(const b of signs)for(const p of signs)for(const q of signs)pairs.push((6*b+3*p)-(6*b+4*q))
  const variance=pairs.reduce((s,x)=>s+x*x,0)/pairs.length
  near(Math.sqrt(variance),5)
  near(Math.sqrt(variance/4),2.5)
  await check('graphics',13,'2.5 µm')
})

test('a finite sweep can be certified by intersecting all valid slope bounds',async()=>{
  const lower=(deg:number)=>Math.max(...[.70,.46,.58].map((x,i)=>x-.03-.016*Math.abs(deg-20*i)))
  // Search the upper envelope on each interval without assuming a station
  // is critical. A 0.1 degree grid misses the second minimum at 26.25°.
  function locate(a:number,b:number){
    for(let n=0;n<90;n++){
      const m=(b-a)/3
      if(lower(a+m)<lower(b-m))b-=m
      else a+=m
    }
    return (a+b)/2
  }
  const first=locate(0,20),second=locate(20,40)
  near(first,17.5)
  near(second,26.25)
  near(lower(first),.39)
  near(lower(second),.33)
  near(lower(second)-.30,.03)
  assert(Math.min(...values(401).map(i=>lower(i/10)))>lower(second))
  await check('graphics',14,'0.03 mm to spare')
})

test('batch costs, feeder lifetime and press work agree with discrete counts and force history',async()=>{
  for(const [n,a,b] of [[41,399,460],[48,462,460],[49,471,555]]){
    let cost=80
    for(let i=0;i<n;i+=12)cost+=95
    near(30+9*n,a)
    near(cost,b)
  }
  await check('manufacture',1,'471 and 555')
  assert(8*1.172**2<11&&8*1.173**2>=11)
  await check('manufacture',2,'1.173')
  const area=(f:(x:number)=>number,n:number,h:number)=>values(n).reduce((s,i)=>s+h*f((i+.5)*h),0)
  const force=(x:number)=>x<3?20+(85-20)*x/3:85-45*(x-3)
  near(area(force,400,.01),220)
  near(area(force,300,.01),157.5)
  near(area(force,400,.01)/4,55)
  await check('manufacture',3,'85 kN')
  const pulses=(x:number)=>40*Math.max(0,1-Math.abs(x-2)/2)+30*Math.max(0,1-Math.abs(x-3)/2)
  near(Math.max(...values(501).map(i=>pulses(i/100))),55)
  near(area(pulses,500,.01),140)
  await check('manufacture',4,'55 kN')
})

test('signed channel reconstruction, clipped spindle speed and mixed wear',async()=>{
  near(.6*620+.8*160,500)
  near(.8*620-.6*160,400)
  near(620**2+160**2,410000)
  await check('manufacture',5,'620 N')
  let seconds=0
  for(let j=0;j<4500;j++){
    const r=(j+.5)/100
    const spindle=Math.min(1200,24000/r)
    seconds+=60*.01/(spindle*.15)
    if(j===1999)near(seconds,6.67,.005)
  }
  near(seconds,20.21,.005)
  await check('manufacture',6,'20.21 s')
  let wear=0,count=0,error=3,accepted=0
  while(wear+1.5/30+.8/40<=1){
    wear+=1.5/30+.8/40
    count++
    if(error<=20)accepted++
    error+=1.5
  }
  near(count,14)
  near(wear,.98)
  near(accepted,12)
  await check('manufacture',7,'12 parts')
})

test('local thickness, beam scheduling and segmented seam energy',async()=>{
  near(1.25*32*18,2.4*20*15)
  near(1.50*24*20,2.4*20*15)
  near(1440/(576+480),1.36,.005)
  await check('manufacture',8,'1.36 mm')
  const time=values(240).reduce((s,i)=>s+5+3*(i<160?2:1),0)
  near(time,2400)
  near((240+160)*8-time,800)
  await check('manufacture',9,'800 s')
  let heat=0,distance=0
  for(let j=0;j<12;j++){heat+=j<4?900:600;distance+=j<4?12:4}
  near(heat/distance,105)
  near((4*75+8*150)/12,125)
  await check('manufacture',10,'125 J/mm')
})

test('grouped inspection, mixture spread and the shift boundary preserve the right denominators',async()=>{
  for(const n of [1,4]){
    let variance=0
    for(let i=0;i<12;i++)for(let j=0;j<12;j++){
      if(i===j)variance+=3**2
      if(Math.floor(i/(12/n))===Math.floor(j/(12/n)))variance+=6**2
    }
    near(Math.sqrt(variance)/12,n===1?6.06:3.12,.005)
  }
  await check('manufacture',11,'3.12 µm')
  const centered=[-8,-4,4,8]
  near(centered.reduce((a,x)=>a+x*x,0)/4,40)
  near((12-6)/(3*2),1)
  await check('manufacture',12,'within-process deviation')
  let queue=18,total=0
  for(let i=0;i<16;i++){
    queue+=i<8?15:6
    const out=Math.min(12,queue)
    total+=out
    queue-=out
    if(i===7)near(queue,42)
    if(i===14)near(queue,0)
  }
  near(total,186)
  await check('manufacture',13,'192')
})

test('a simultaneous two-rate claim needs enough clean observations at each marginal error budget',async()=>{
  let n=0,p=1
  while(2*p>.05){p*=.97;n++}
  near(n,122)
  assert(2*p<=.05&&2*p/.97>.05)
  near(100*(1-.025**(1/122)),2.978,.0005)
  near(100*(1-.025**(1/121)),3.003,.0005)
  await check('manufacture',14,'122 items')
})
