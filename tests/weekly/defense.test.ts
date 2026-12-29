import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'

const near=(x:number,y:number,tolerance=1e-8)=>assert(Math.abs(x-y)<tolerance,x+' vs '+y)
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
async function passage(course:string,week:number,excerpt:string){
  const row=weeks.find(r=>r.course===course&&Number(r.id)===week)!
  const lesson=await row.read()
  assert(lesson.sections.some(s=>s.steps.some(t=>t.text.includes(excerpt)||t.math?.includes(excerpt))),course+' '+week+' lacks '+excerpt)
}
const costs=(n:number,t:string)=>passage('practice',n,t)
const define=(n:number,t:string)=>passage('capstone1',n,t)
const defend=(n:number,t:string)=>passage('capstone2',n,t)

test('capacity prices, comparison dates and late salvage are checked on explicit cash ledgers',async()=>{
  const hours=[...Array(6).fill(0),...Array(10).fill(18),...Array(4).fill(28)]
  const shop=hours.reduce((a:number,b:number)=>a+b,90)
  assert.equal(390-shop,8)
  assert(shop+18>390)
  await costs(1,'eight-credit')
  near(1050*1.02*1.06-1120,15.26)
  near(1120/1.06/1.02,1035.89,.005)
  await costs(2,'1,035.89')
  const worth=(entries:number[],r=.1)=>entries.reduce((a,b,i)=>a+b/(1+r)**i,0)
  near(worth([0,0,800,800,800]),1808.62,.005)
  await costs(3,'1,808.62')
  near(worth([0,300,300]),worth([560,70,70-194.60]))
  await costs(4,'194.60')
  for(const r of [.1,.2,.3])near(worth([-400,960,-576],r)*(1+r)**2,r===.2?0:-4)
  await costs(5,'ties the base fixture at 20%')
  near(worth([0,100,200],.05),worth([0,104,216.32],.092))
  near(worth([0,104,216.32],.092),276.64,.005)
  await costs(6,'276.64')
  near(worth([0,10,25])-worth([0,0,15]),17.36,.005)
  await costs(7,'17.36')
  near(worth([500,60,85-310])*1.21,446)
  await costs(8,'446 credits')
})

test('value of a forecast or transfer is relative to the decision and its boundary',async()=>{
  const choose=(p:number)=>Math.min(40*(1-p)+90*p,75)
  near((choose(.2)+choose(.6))/2,choose(.4))
  near(choose(.4)-(.6*choose(0)+.4*choose(1)),6)
  await costs(9,'six-credit saving')
  const gains=(fee:number)=>[180-fee,90,fee-210]
  assert.deepEqual(gains(220),[-40,90,10])
  for(const fee of [0,180,220])assert.equal(gains(fee).reduce((a,b)=>a+b),60)
  await costs(10,'down 40')
  // Count complete carrier histories, including retirement at the last use.
  const lives=[.2,.8*.2,.8**2*.2,.8**3]
  const trips=lives.reduce((t,w,i)=>t+w*(i+1),0)
  const total=lives.reduce((t,w,i)=>t+w*(18+.6*(i+1)),0)
  near(trips,2.952)
  near(total/trips,6.70,.005)
  await costs(11,'6.70 kg')
})

test('a merge, incomplete cohort and procurement cap constrain three different decisions',async()=>{
  const start=[4,10].map(x=>Math.max(x,7))
  near((start[0]+start[1])/2,8.5)
  assert.equal(start.filter(x=>x<=8).length,1)
  await costs(12,'8.5')
  const fractions=range(5).map(i=>(i+44)/50)
  assert.deepEqual(fractions,[.88,.90,.92,.94,.96])
  await costs(13,'45 successes')
  const price=range(151).map(n=>120*22-(16*n+320))
  assert.equal(price.findIndex(x=>x===0),145)
  assert.equal(price[144],16)
  assert.equal(price.slice(146).filter(x=>x<0).length,5)
  await costs(14,'146 to 150')
})

test('an archive bottleneck, pixel centers and trial order are reconstructed from events',async()=>{
  function simulate(gap:number){
    let free=0
    const queue:number[]=[]
    for(let n=1;n<=36;n++){
      const s=Math.max(n*gap,free)
      if(s>36*gap)queue.push(n)
      free=s+70
    }
    return [free,queue.length]
  }
  assert.deepEqual(simulate(40),[2560,15])
  assert.deepEqual(simulate(20),[2540,25])
  await define(1,'2,540 s')
  const centers=range(6000).map(i=>(i+.5)*.1)
  near(centers[0],.05)
  near(centers[5999],599.95)
  near(centers[5999]-centers[0]+.1,600)
  await define(2,'599.950')
  const pair=(oldFirst:boolean)=>oldFirst?100-(92-6):100-6-92
  assert.deepEqual([pair(true),pair(false)],[14,2])
  await define(3,'practice at 6 s')
})

test('a periodic receiver, two views and concept selection are checked under competing limits',async()=>{
  let bytes=0
  const peaks=[]
  for(let ms=0;ms<6000;ms++){
    bytes+=4000-(ms%1000>=150?4600:0)
    if(ms%1000===149)peaks.push(bytes)
  }
  assert.deepEqual(peaks,[600000,690000,780000,870000,960000,1050000])
  await define(4,'overflows in the sixth')
  const steps=(bound:number)=>range(601).filter(s=>s-bound+315>=600&&315-s-bound>=24)
  assert.deepEqual(steps(4),[])
  assert.deepEqual(steps(3),[288])
  await define(5,'288 mm')
  const scores=[[84,58],[76,72]]
  assert.deepEqual(scores.map(x=>Math.max(84-x[0],72-x[1])),[14,8])
  assert.deepEqual(scores.map(([a,b])=>(4*a+b)/5),[78.8,75.2])
  await define(6,'78.8 against 75.2')
  const totals=range(101).map(z=>13-z/100+4+.8*z/100)
  near(Math.max(...totals),17)
  near(Math.min(...totals),16.8)
  await define(7,'recovers 0.8 s')
})

test('probe leverage, absolute count rounding and pulse order have distinct error consequences',async()=>{
  const x=(hMM:number)=>9+180*hMM/1000
  assert.deepEqual([-100,50,100].map(x),[-9,18,27])
  await define(8,'moves +18 µm')
  const targets=range(4).map(i=>6*Math.round(i*100/6))
  assert.deepEqual(targets.map((x,i)=>x-100*i),[0,2,-2,0])
  assert.deepEqual(targets.slice(1).map((x,i)=>x-targets[i]),[102,96,102])
  await define(9,'96 µm interval')
  const peak=(r:number[])=>r.reduce((t,f)=>f*t+1,1)
  near(peak([.5,.8]),2.2)
  near(peak([.8,.5]),1.9)
  await define(10,'1.9 K')
})

test('job identity, pad tolerances, same-side changes and command margin use all admissible cases',async()=>{
  const repeats=(bits:number)=>range(20).some(i=>(3+i+1)%2**bits===3%2**bits)
  assert(repeats(4)&&!repeats(5))
  await define(11,'five bits')
  const gap=(half:number)=>Math.max(...[-half,half].flatMap(a=>[-half,half].map(b=>Math.abs(a-b))))
  assert.deepEqual([10,6].map(gap),[20,12])
  await define(12,'6 µm')
  assert.equal(20+80,70+30)
  assert.equal((70-30)-(20-80),100)
  await define(13,'100')
  const settings=range(100).flatMap(c=>{
    const slack=Math.min(c*.96-46,52-c*1.04)
    return slack>=0?[{c,slack}]:[]
  })
  assert.deepEqual(settings.map(r=>r.c),[48,49,50])
  const best=settings.sort((a,b)=>b.slack-a.slack)[0]
  assert.equal(best.c,49)
  near(best.slack,1.04)
  await define(14,'1.04 mm/s')
})

test('replay semantics, relative height and clock ambiguity survive explicit counterexamples',async()=>{
  const decode=(columns:number)=>[5999%columns,Math.floor(5999/columns)]
  assert.deepEqual(decode(6000),[5999,0])
  assert.deepEqual(decode(4000),[1999,1])
  await defend(1,'1999')
  const possible=[]
  for(const z of [-4,4])for(const a of [-1,1])for(const b of [-1,1]){
    const first=7-z-a
    const second=-3-z-b
    possible.push({first,delta:first-second})
  }
  near(Math.max(...possible.map(x=>x.first)),12)
  near(Math.min(...possible.map(x=>x.delta)),8)
  near(Math.max(...possible.map(x=>x.delta)),12)
  await defend(2,'8 to 12 µm')
  const times=range(2000).filter(k=>(1018+k)%1024===7)
  assert.deepEqual(times,[13,1037])
  await defend(3,'1,037 ms')
})

test('the exact inverse box, peak offset, message order and between-sample envelope are independently bounded',async()=>{
  const errors=[]
  for(const a of [.01,.02])for(const b of [1.0001,1.0002])for(const y of [500.09,500.1])errors.push(1000*((y-a)/b-500))
  assert.equal(Math.floor(Math.min(...errors)),-30)
  assert.equal(Math.ceil(Math.max(...errors)),40)
  await defend(4,'−30 to +40 µm')
  assert.deepEqual(range(4).map(i=>34+56*.5**i),[90,62,48,41])
  await defend(5,'41 µm')
  const orders=['CFV','CVF','VFC','VCF','FCV','FVC'].filter(s=>s.indexOf('C')<s.indexOf('V'))
  assert.equal(orders.length,3)
  assert.deepEqual(orders.filter(s=>s.indexOf('V')<s.indexOf('F')),['CVF'])
  await defend(6,'In CVF')
  const feasible=range(401).map(ms=>Math.min(1700+ms,1800+(400-ms)))
  assert.equal(feasible.indexOf(Math.max(...feasible)),250)
  assert.equal(Math.max(...feasible)+60,2010)
  await defend(7,'2.01 K')
})

test('a bowed residual, an exposure reversal, drift and a sign change are reconstructed from raw inputs',async()=>{
  for(const [left,middle,right] of [[-18,14,22],[-3,24,27]]){
    assert.equal((middle-left)-(right-middle),24)
  }
  await defend(8,'12 µm')
  let position=0,travel=0,farthest=0
  for(let k=0;k<100;k++){
    const step=(60-(k+.5)*1.2)*.01 // mm/s times ms gives micrometres
    position+=step
    farthest=Math.max(position,farthest)
    travel+=Math.abs(step)
  }
  near(position,0)
  near(farthest,15)
  near(travel,30)
  await defend(9,'30 µm')
  const dwell=(t:number)=>t<.4?60-150*t:t<=.6?0:-150*(t-.6)
  const samples=range(1000).map(i=>dwell((i+.5)*.001))
  near(samples.reduce((s,v)=>s+v*.001,0),0)
  near(samples.reduce((s,v)=>s+Math.abs(v)*.001,0),24)
  near(dwell(.4),0)
  near(60-120*.4,12)
  await defend(9,'24 µm')
  await defend(9,'+12 mm/s')
  assert.deepEqual([34,57,60,43].map((x,i)=>x-3*i),[34,54,54,34])
  await defend(10,'23 µm')
  assert.deepEqual([1,-1,1].map(sign=>19+12*sign),[31,7,31])
  await defend(11,'19 µm')
})

test('repair, recovery and release respect the original decision boundary',async()=>{
  const sheet=range(36)
  const links=[1,0,...sheet.slice(2)]
  const good=()=>links.filter((x,i)=>x===i).length
  assert.equal(good(),34)
  links[0]=0
  assert.equal(good(),35)
  assert.equal(new Set(links).size,35)
  await defend(12,'35 are correct')
  let backlog=0
  for(let minute=1;minute<=32;minute++){
    backlog+=50-(minute<=12?0:80)
    if(minute===12)assert.equal(backlog,600)
    if(minute<32)assert(backlog>0)
  }
  assert.equal(backlog,0)
  await defend(13,'32 min')
  assert.equal(80-(74+5),1)
  const pass=(missed:number)=>1840+50+missed<=2000
  assert(pass(100)&&pass(110)&&!pass(111)&&!pass(140))
  await defend(14,'0.11')
})
