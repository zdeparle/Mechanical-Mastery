import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import { readSetting } from '../../src/core/measurement'
import type { Rig, Values } from '../../src/rigs/types'
import { heatLoss } from '../../src/rigs/heat'

function near(x:number,y:number,tol=1e-10){
  assert(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' vs '+y)
}
function read(run:ReturnType<Rig['solve']>,key:string){
  return run.metrics.find(m=>m.key===key)!.value
}
function setting(r:Rig,key:string,text:string){
  const x=readSetting(r.controls.find(c=>c.key===key)!,text)
  assert(x.value!==undefined)
  return x.value
}

test('03-04 • a triangular pulse cannot fit either force and stroke window at once',async()=>{
  const r=await loadRig('03-04'),c=r.challenge!
  for(const revised of [false,true]){
    const mass=revised?15:12,limit=revised?90:78,space=revised?.55:.52
    // For v = 2 m/s the symmetric pulses travel T meters. A falling
    // ramp travels 2T/3. Its zero-time force excludes it from the revision.
    assert(4*mass/limit>space)
    for(let tick=10;tick<=150;tick++)for(let profile=0;profile<4;profile++){
      const duration=tick/100
      const crest=[1,2,Math.PI/2,2][profile]*(2*mass/duration)
      const travel=(profile===3?2/3:1)*duration
      const shape=!revised||profile===1||profile===2
      const accepted=shape&&crest<=limit&&travel<=space
      const result=c.check({mass,speed:2,duration,profile},revised)
      assert.equal(result.pass,accepted)
      if(profile===1){
        assert.match(result.reason,/No duration works/)
        assert(result.reason.includes((4*mass)+'/'+limit+' s'))
        assert(result.reason.includes('at most '+space+' s'))
      }
    }
  }
})

test('05-03 • an exact 10 kN engagement appears once, and a larger gap is unreachable',async()=>{
  const r=await loadRig('05-03')
  let exact=0
  for(let areaA=60;areaA<=200;areaA+=5)for(let length=300;length<=800;length+=10){
    // EA × slack / L = 10 kN gives 100 × slack = 5L/A in mm.
    if((5*length)%areaA||5*length>40*areaA)continue
    const v={areaA,length,slack:5*length/areaA/100,load:10}
    const z=r.solve(v),p=z.plots[0]
    assert.equal(read(z,'B'),0)
    assert.equal(read(z,'threshold'),10)
    assert.deepEqual(p.landmark,{index:1,label:'Engagement'})
    assert.deepEqual(p.series[1].points,[[0,0],[10,0]])
    near(read(z,'extension'),v.slack)
    exact++
  }
  assert.equal(exact,154)
  const v={areaA:60,length:300,load:10}
  const loose=r.solve({...v,slack:.25+1e-9}),tight=r.solve({...v,slack:.25-1e-9})
  assert.equal(loose.plots[0].landmark,undefined)
  assert.match(loose.feedback,/10 kN limit/)
  assert(read(tight,'B')>0)
  assert.equal(tight.plots[0].series[0].points.length,3)
  assert.equal(r.solve({...v,slack:0}).plots[0].landmark!.index,0)
})

test('06-04 • a free tip also requires the newly restrained base',async()=>{
  const r=await loadRig('06-04'),c=r.challenge!
  assert.match(c.twist,/replace the base pin with a clamp/)
  assert.match(c.review,/rotate without bending/)
  const square={height:20,load:1,length:2}
  const pinned=read(r.solve({...square,ends:0}),'critical')
  const fixed=read(r.solve({...square,ends:1}),'critical')
  near(pinned,Math.PI**2*200000*(20**4/12)/2000**2/1000)
  near(fixed,pinned/4)
  assert(!c.check({...square,ends:0},true).pass)
  assert(c.check({...square,ends:1},true).pass)
})

test('08-01 • zero drive torque leaves the speed ratio observable with no power to divide',async()=>{
  const r=await loadRig('08-01')
  for(const idler of [0,1]){
    const v={idler,driver:20,driven:40,speed:900,efficiency:.9,torque:5}
    const start=r.solve(v,0),loaded=r.solve(v)
    assert.equal(read(start,'input'),0)
    assert.equal(read(start,'power'),0)
    near(read(start,'speed'),idler?450:-450)
    assert.match(start.feedback,/Both powers are zero/)
    near(read(loaded,'power')/read(loaded,'input'),idler?.81:.9)
  }
})

test('08-03 • a preload chosen for separation at the last reading matches the event table',async()=>{
  const r=await loadRig('08-03')
  for(let k=313;k<=500;k++){
    const z=r.solve({preload:32*(1000-k)/1000,fraction:k/1000,load:32}),p=z.plots[0]
    assert.equal(read(z,'threshold'),32)
    assert.equal(read(z,'clamp'),0)
    assert.equal(p.landmark?.index,1)
    assert.deepEqual(p.series[1].points.map(([x])=>x),[0,32])
    assert.deepEqual(p.series.map(line=>line.points[1][1]),[32,0,32])
  }
  const v={fraction:.314,load:32}
  const high=r.solve({...v,preload:21.952+1e-8})
  assert(read(high,'clamp')>0)
  assert.equal(high.plots[0].landmark,undefined)
  assert.match(high.feedback,/retains clamp/)
  const low=r.solve({...v,preload:21.952-1e-8})
  assert.equal(low.plots[0].series[0].points.length,3)
  assert.equal(low.plots[0].landmark?.index,1)
})

test('10-03 • each downstream use of interpolation is identified even at another live flow',async()=>{
  const r=await loadRig('10-03')
  for(const bore of [6,12,25])for(const Re of [0,2300,2300.001,3125,3999.999,4000,11000]){
    const d=bore/1000
    const flow=Re*Math.PI*d*1e-6/4*60000
    const z=r.solve({flow,bore}),p=z.plots[0]
    const [total,major,minor,lift]=p.series
    assert.equal(Boolean(z.warning),Re>2300&&Re<4000)
    assert(total.sampleLabels?.includes('Transition estimate'))
    assert.equal(total.points[p.landmark!.index][0],flow)
    near(total.points[p.landmark!.index][1],read(z,'head'))
    for(const [i,[q,head]] of total.points.entries()){
      const re=4*(q/60000)/(Math.PI*d*1e-6)
      const transitional=re>2300+1e-9&&re<4000-1e-9
      for(const s of [total,major])assert.equal(s.sampleLabels?.[i],transitional?'Transition estimate':'')
      near(major.points[i][1]+minor.points[i][1]+lift.points[i][1],head)
    }
  }
})

test('11-02 • the high-temperature convection estimate is paired with a conditional radiation check',async()=>{
  const r=await loadRig('11-02')
  const v={ambient:45,h:5,power:30,fins:0}
  const z=r.solve(v),T=45+30/(5*.02)
  near(read(z,'source'),T)
  const black=5.670374419e-8*.02*((T+273.15)**4-318.15**4)
  assert(black>5*v.power)
  assert(z.feedback.includes(black.toFixed(2)+' W net'))
  assert.match(z.feedback,/black 200 cm² panel/)
  assert.doesNotMatch(r.solve({...v,h:60}).feedback,/entire input/)
  assert.doesNotMatch(r.solve({...v,fins:25}).feedback,/entire input/)
  assert.match(r.solve(v,0).feedback,/zero input/)
})

test('11-03 and 11-04 • equal absolute temperatures in different scales leave no net exchange',async()=>{
  const r=await loadRig('11-04'),panel=await loadRig('11-03')
  for(const text of ['20 °C','68 °F','293.15 K','527.67 °R']){
    const ambient=setting(r,'ambient',text)
    const exchange=panel.solve({surface:20,surroundings:setting(panel,'surroundings',text)})
    assert.equal(read(exchange,'net'),0)
    assert.equal(read(exchange,'emit'),read(exchange,'absorb'))
    for(const emissivity of [0,.8])for(const t of [0,.27,1]){
      const v={trace:1,start:20,ambient,power:0,emissivity,h:12}
      const z=r.solve(v,t)
      for(const key of ['net','air','radiation','error'])assert.equal(read(z,key),0)
      assert.match(z.feedback,/stays at air temperature for every h/)
      assert.match(z.description,/energy is steady/)
      assert(z.plots[0].series[0].points.every(([,T])=>T===20))
    }
    const powered=r.solve({start:35,ambient,power:15})
    assert.equal(read(powered,'net'),0)
    assert.match(powered.feedback,/powered equilibrium/)
  }
  for(const dT of [1e-10,-1e-10,16*Number.EPSILON,-16*Number.EPSILON]){
    const z=r.solve({start:20+dT,ambient:20,power:0,emissivity:.9},0)
    assert.equal(Math.sign(read(z,'air')),Math.sign(dT))
    assert.equal(Math.sign(read(z,'radiation')),Math.sign(dT))
    assert.equal(Math.sign(read(z,'net')),-Math.sign(dT))
    assert.doesNotMatch(z.feedback,/stays at air temperature/)
    const exchange=panel.solve({surface:20+dT,surroundings:20})
    assert.match(exchange.feedback,dT>0?/case is hotter/:/enclosure is hotter/)
    // The derivative of εσAT⁴ predicts the first-order heat flow for a tiny step.
    const linear=.9*4*5.670374419e-8*.02*293.15**3*((20+dT)-20)
    near(read(exchange,'net')/linear,1)
    near(read(z,'radiation')/linear,1)
  }
  const almostOff=heatLoss({...r.defaults,start:20,power:1e-14},20)
  assert.equal(almostOff.net,1e-14)
  for(const power of [.1,.01]){
    const v={...r.defaults,start:20+power,power}
    assert.deepEqual(heatLoss(v,v.start),{air:power,rays:0,net:0})
    for(const dT of [-1e-12,1e-12])assert.equal(Math.sign(heatLoss(v,v.start+dT).net),-Math.sign(dT))
  }
})

// Closed form at each sample. The lab advances between samples, so this
// avoids calling the same integrator or using its simulated data.
function rms(h:number,initial:number,room:number,watts:number,duration:number,A=.02){
  const T=(film:number,s:number)=>{
    const steady=room+watts/(A*film)
    return steady+(initial-steady)*Math.exp(-s*A*film/60)
  }
  let squares=0
  for(let i=0;i<=60;i++){
    const s=duration*i/60
    squares+=(T(h,s)-T(24,s))**2
  }
  return Math.sqrt(squares/61)
}
const short={trace:1,ambient:20,start:21,fins:0,duration:10,power:0,emissivity:0}

test('11-04 • weak heat signals leave every allowed h within the classroom RMS threshold',async()=>{
  const r=await loadRig('11-04')
  for(const [start,power] of [[21,0],[19,0],[20,3],[21,2]]){
    for(let k=10;k<=120;k++){
      const h=k/2,z=r.solve({...short,start,power,h})
      near(read(z,'error'),rms(h,start,20,power,10))
      assert(read(z,'error')<.5)
      assert.match(z.feedback,/Every h from 5 to 60/)
    }
  }
  near(rms(5,21,20,0,10),.035406523)
  near(rms(60,21,20,0,10),.06265121643)
  const cold=r.solve({...short,start:19.9,power:2,h:60})
  assert(read(cold,'T')>20)
  assert.match(cold.feedback,/Both 5 and 60.*cross air temperature/)
  assert.doesNotMatch(cold.feedback,/Every h from/)
  assert.match(r.solve({...short,emissivity:.9}).feedback,/Every h from 5 to 60/)
  const stronger=r.solve({...short,start:80,duration:60,h:24})
  assert.match(stronger.feedback,/full curve fits/i)
  assert.doesNotMatch(stronger.feedback,/Every h from/)
})

test('11-04 • hitting the RMS limit at the far endpoint differs from missing it by a real change',async()=>{
  const r=await loadRig('11-04')
  const boundary=.5/rms(60,21,20,0,10)
  for(const delta of [-1e-8,0,1e-8]){
    const z=r.solve({...short,start:20+boundary+delta,h:24})
    assert.equal(z.feedback.includes('Every h from'),delta<=0)
    const edge=r.solve({...short,start:20+boundary+delta,h:60})
    near(read(edge,'error'),.5+delta*rms(60,21,20,0,10))
  }
})

test('11-04 and 12-04 • equivalent units preserve the fixed design settings, near misses remain distinct',async()=>{
  const r=await loadRig('11-04'),s=await loadRig('12-04')
  const good:Values={...r.challenge!.answer,start:setting(r,'start','635.67 °R'),ambient:setting(r,'ambient','527.67 °R'),fins:setting(r,'fins','37500 mm²')}
  assert(r.challenge!.check(good).pass)
  assert(r.challenge!.check({...good,ambient:19.999999999999968}).pass)
  for(const key of ['start','ambient','fins'])assert(!r.challenge!.check({...good,[key]:good[key]+1e-9}).pass)
  const studio=setting(r,'start','554.67 °R')
  assert(r.challenge!.check({...r.challenge!.alternate,start:studio,ambient:studio},true).pass)
  for(const revised of [false,true]){
    const v=revised?s.challenge!.alternate:s.challenge!.answer
    const hot=setting(s,'hot',revised?'626.67 °R':'599.67 °R')
    assert(s.challenge!.check({...v,hot},revised).pass)
    assert(!s.challenge!.check({...v,hot:hot+1e-9},revised).pass)
    assert.equal(Boolean(s.solve({...v,hot}).warning),revised)
  }
})
