import assert from 'node:assert/strict'
import type {DesignReview} from '../../src/degree/termReview/design'

type Stage=DesignReview['first']
function near(x:number,y:number,tol=2e-10){
  assert(Number.isFinite(x)&&Math.abs(x-y)<=tol, x+' differs from '+y)
}
function number(stage:Stage,i:number,unit:string,value:number,slips:number[],bound:number){
  const q=stage.tasks[i]
  assert(q.kind==='number')
  assert.equal(q.unit,unit)
  near(q.value,value)
  assert.equal(q.slips?.length,slips.length)
  slips.forEach((v,j)=>near(q.slips![j].value,v))
  assert(Math.max(q.abs,Math.abs(q.value)*(q.rel??0))<=bound)
}
function choice(stage:Stage,i:number,claims:boolean[],word:string){
  const q=stage.tasks[i]
  assert(q.kind==='choice')
  assert.equal(claims.length,q.options.length)
  assert.equal(claims.filter(Boolean).length,1)
  assert.equal(q.correct,claims.indexOf(true))
  assert(q.options[q.correct].text.includes(word),word)
}
function mentions(text:string,...anchors:string[]){
  for(const token of anchors)assert(text.includes(token),'Review no longer says '+token)
}

function shutter(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'300 and 600 N/mm','60 N','1.000 mm','40.0 mm/s','0.150 mm','0.750','0.400 kW/K','16.0 K','COP 3.00','1800 h','0.100 kW','0.150 USD/kWh','1500 USD','5.00%','at most 1.000 mm')
  mentions(a.brief,'10.0 ms')
  mentions(b.brief,'20.0 ms','10.0 ms','300 USD','0.985 mm','±0.020 mm')
  // Assemble the constrained stiffness matrix first. The full residual
  // includes the reaction at the support omitted in the free-node solve.
  const K=[[0,0,0],[0,0,0],[0,0,0]]
  for(const [i,k] of [300,600].entries()){
    K[i][i]+=k
    K[i+1][i+1]+=k
    K[i][i+1]-=k
    K[i+1][i]-=k
  }
  const F=60,D=K[1][1]*K[2][2]-K[1][2]**2
  assert(D>0)
  const u=[0,-K[1][2]*F/D,K[1][1]*F/D]
  const applied=K.map(r=>r.reduce((sum,k,j)=>sum+k*u[j],0))
  near(applied[0],-F)
  near(applied[1],0)
  near(applied[2],F)
  number(a,0,'mm',u[2],[u[2]-u[1],F/(300+600)],.0001)
  // Work in micrometres and microseconds to keep the limiting motion
  // exact. The model allows arrival at the plane with no reserve.
  const frame=1000*u[2],brake=150,available=1000,umPerMs=40
  const closure=(ms:number)=>frame+ms*umPerMs+brake
  const room=available-closure(10)
  const age=(available-frame-brake)/umPerMs
  assert.equal(closure(age),available)
  assert(closure(age-.0001)<available&&closure(age+.0001)>available)
  assert.equal(age*1000,13750)
  number(a,1,'mm',room/1000,[(room+brake)/1000,(room+frame)/1000],.0001)
  number(b,0,'ms',age,[(available-frame)/umPerMs,(available-brake)/umPerMs],0)
  // Expense occurs at installation. Bring each annual electricity
  // saving back one year at a time, then deduct the installation price.
  const heat=.75*.400*16,fan=.1,electric=heat/3-fan,unit=.15
  const present=(hours:number,cost:number)=>{
    let pv=0
    for(let year=5;year>=1;year--)pv=(pv+hours*electric*unit)/1.05
    return pv-cost
  }
  const installed=1500,fix=300,savings=electric*unit*1800
  const prior=present(1800,installed),revised=present(1800,installed+fix)
  number(a,2,'kW',electric,[heat-fan,heat/3],.0005)
  number(a,3,'USD',prior,[5*savings-installed,prior+installed],.02)
  number(b,2,'USD',revised,[prior,prior-fix/1.05],.02)
  const trial=(ageMs:number,pw:number)=>closure(ageMs)<=available&&pw>0
  assert(!trial(age,0)&&trial(age,1)&&!trial(age+.0001,1))
  const ready=trial(10,prior),hasIndependentCheck=false
  choice(a,4,[ready&&hasIndependentCheck,ready&&!hasIndependentCheck,!ready],'independent loaded trial')
  const recorded=985,error=20,lower=recorded-error,upper=recorded+error
  const demonstrated=upper<=available,exceeded=lower>available
  choice(b,1,[demonstrated,exceeded,!demonstrated&&!exceeded],'remains open')
  assert(lower>closure(10)&&upper>available)
  const base=trial(20,prior),corrected=trial(10,revised)&&demonstrated
  assert(!base&&!trial(10,revised)&&!demonstrated)
  choice(b,3,[!base&&!corrected,base,corrected],'Retain the original plant')
  mentions(b.review[0].text,((closure(20)-available)/1000).toFixed(3),(upper/1000).toFixed(3))
  const breakeven=(installed+fix)/present(1,0)
  near(present(breakeven,installed+fix),0)
  assert(present(1847,installed+fix)<0&&present(1848,installed+fix)>0)
  mentions(p.extensionNotes[1].math!,breakeven.toFixed(4))
  mentions(p.extensionNotes[2].text,'1848')
}

function route(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'60 m','80 m','20.0 rad/s','0.100 m','6.00 N','1.20 kg/m³','0.500 m²','41.0 s','2.60 N·m','1000 loaded passages','99.00%','1600 km','0.50 N·m','1000 km','1.50 N·m','500 km')
  mentions(a.brief,'6.00 m/s')
  mentions(b.brief,'10.0 m/s')
  const v=.100*20,r=.100,R=6
  const drag=(speed:number)=>.5*1.2*.5*speed**2
  const torque=(speed:number)=>(R+drag(speed))*r/2
  const scale=(T:number)=>T<=.50?1600:T<=1.50?1000:T<=2.60?500:0
  for(const [edge,at,above] of [[.5,1600,1000],[1.5,1000,500],[2.6,500,0]]){
    assert.equal(scale(edge),at)
    assert.equal(scale(edge+1e-6),above)
  }
  const single=(distance:number,T:number)=>Math.exp(-((distance/scale(T))**2))
  function test(length:number,wind:number){
    const t=length/v,T=torque(v+wind)
    near(2*T*20,(drag(v+wind)+R)*v)
    const d=length*1000/1000,one=single(d,T),both=100*one*one
    const meets=t<=41&&T<=2.60&&both>=99
    return {t,T,one:100*one,both,twice:100*single(2*d,T),meets}
  }
  const old=test(60,6),fresh=test(60,10),still=test(80,0)
  number(a,0,'s',still.t,[still.t/2,old.t],.01)
  number(a,1,'N·m',old.T,[torque(6),2*old.T],.0005)
  number(a,2,'%',old.both,[old.one,old.twice],.005)
  const best=(direct:typeof old)=>direct.meets&&(!still.meets||direct.t<still.t)
  choice(a,3,[still.meets&&!best(old),best(old),!still.meets&&!old.meets],'exposed passage')
  // Timing and torque are reported quantities here. Disclosed rounding
  // cannot cross a speed deadline or place either drive in another band.
  assert(still.t+.01<41&&old.both-.005>=99&&fresh.both+.005<99&&still.both-.005>=99)
  for(const T of [old.T,fresh.T]){
    assert.equal(scale(T-.0005),scale(T))
    assert.equal(scale(T+.0005),scale(T))
  }
  number(b,0,'N·m',fresh.T,[torque(10),drag(v+10)*r/2],.0005)
  number(b,1,'%',fresh.both,[old.both,fresh.one],.005)
  number(b,2,'%',still.both,[still.one,100*single(60,still.T)**2],.005)
  const loaded=still.meets&&!best(fresh),emptyAppliesPanelLoad=false
  choice(b,3,[best(fresh),loaded&&emptyAppliesPanelLoad,loaded&&!emptyAppliesPanelLoad],'loaded bypass')
  assert(fresh.T<2.60&&!fresh.meets)
  // A hidden torque split can keep total power unchanged even when one
  // wheel enters a different lifetime band. Both drives stay below 2.60.
  near(1.51+1.01,2*old.T)
  const split=100*single(60,1.51)*single(60,1.01)
  assert(split<99)
  if(a.review[1].math)mentions(a.review[1].math,split.toFixed(2))
  const common=1-99/still.both
  const overall=(percent:number)=>(1-percent/100)*still.both
  near(overall(100*common),99)
  assert(overall(.50376)>99&&overall(.50377)<99)
  mentions(p.extensionNotes[1].text,(100*common).toFixed(5)+'%')
}

export function prove(p:DesignReview){
  switch(p.term){
    case 7:return shutter(p)
    case 8:return route(p)
    default:throw Error('Expected a design review in terms 7–8')
  }
}
