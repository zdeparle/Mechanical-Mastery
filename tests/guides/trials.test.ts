// Read the same presets, slider steps, time fractions and output channels as
// the guide. Chapter tests cover worked problems and the 02, 03, 08 sweeps.
// The remaining investigations and new boundary checks live here.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getLesson} from '../../src/course/book'
import type {Values} from '../../src/rigs/types'
import {projection} from '../../src/rail/model'
import {trialEvidence} from '../../src/rigs/judgment'

function near(actual:number,expected:number,epsilon=1e-8){
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-expected)<=epsilon,actual+' vs '+expected)
}
async function lab(id:string){
  const {rig,guide}=await getLesson(id)
  assert.ok(guide)
  const directions=[guide.investigate,...guide.explain,guide.example.check].join(' ')
  function preset(name:string){
    const p=rig.presets.find(p=>p.name===name)
    assert.ok(p,id+' missing preset '+name)
    assert.ok(directions.includes(name),id+' no longer directs learner to '+name)
    return p.values
  }
  function read(changes:Values={},time=1){
    const values=rig.normalize({...rig.defaults,...changes})
    for(const [key,x] of Object.entries(changes)){
      const c=rig.controls.find(c=>c.key===key)
      assert.ok(c,id+' '+key)
      near(values[key],x)
      near((x-c.min)/c.step,Math.round((x-c.min)/c.step),1e-6)
    }
    near(time*1000,Math.round(time*1000))
    return Object.fromEntries(rig.solve(values,time).metrics.map(m=>[m.key,m.value]))
  }
  return {read,preset}
}

test('01 • calibration, heading, a reversal and the two arrival times use distinct channels',async()=>{
  const encoder=await lab('01-01')
  for(const speed of [.3,.6,.9]){
    const settings={speed,seconds:3}
    const raw=encoder.read({...settings,sensor:0}),mm=encoder.read({...settings,sensor:2})
    const m=encoder.read({...settings,sensor:1})
    near(raw.display,3000*speed);near(mm.display,raw.display);near(m.display,m.x);near(m.x,3*speed)
    near(encoder.read(settings,0).raw,0)
  }
  const belt=await lab('01-02')
  for(const [angle,vx] of [[30,.6*Math.sqrt(3)],[90,0],[120,-.6]]){
    const z=belt.read({angle,speed:1.2})
    near(z.vx,vx);near(Math.hypot(z.vx,z.vy),1.2)
    assert.ok(z.vy>0)
  }
  near(belt.read({angle:90,speed:1.6,seconds:2}).y,3.2)
  const tray=await lab('01-03')
  const command={reverse:2,seconds:6,out:1,back:.5}
  const before=tray.read(command,.333),after=tray.read(command,.334),end=tray.read(command)
  assert.ok(before.x>0&&after.x>0&&before.velocity>0&&after.velocity<0)
  near(end.x,0);near(end.avgV,0);near(end.avgS,4/6)
  const parcel=await lab('01-04')
  for(const [release,travel] of [[2.25,2.75],[3,3.25]]){
    const settings={height:1.22625,release,out:1,back:.5,reverse:3}
    const z=parcel.read({...settings,sensor:0})
    near(z.arrival,release+.5);near(z.miss,0);near(z.reading,travel)
    near(parcel.read({...settings,sensor:1}).reading,2.75)
  }
})

test('03 and 04 • zero horizontal acceleration, lever arms, support signs, truss geometry and simultaneous onset',async()=>{
  const sled=await lab('03-01')
  near(sled.read({mass:14,pull:32,angle:60,drag:16}).mount,0)
  const wrench=await lab('04-01')
  for(const angle of [30,150,-30]){
    const z=wrench.read({angle,length:.3,force:100,couple:0})
    near(z.arm,.15);near(z.M,Math.sign(angle)*15)
  }
  near(wrench.read({angle:-30,length:.3,force:100,couple:-5}).M,-20)
  near(wrench.read({angle:180,length:.25,force:80,couple:-3}).M,-3)
  const lamp=await lab('04-02')
  for(const [position,left] of [[3,150],[4,0],[5,-150]]){
    const z=lamp.read({span:4,load:600,position})
    near(z.left,left);near(z.left+z.right,600)
  }
  const truss=await lab('04-03')
  for(const height of [1,2]){
    const z=truss.read({height,span:4,load:600})
    near(z.support,300);near(z.chord*height,600)
    near(z.rafter,-Math.hypot(300,z.chord))
  }
  const stage=await lab('04-04'),equal=stage.preset('Equal limits')
  for(const [mu,force,left] of [[.3,240,40],[.4,320,0],[.5,320,0]]){
    const z=stage.read({...equal,mu})
    near(z.force,force);near(z.left,left);near(z.tip,320);near(z.slide,800*mu)
    near(z.left*4+z.force*2,2*200+.4*600)
  }
  // The worked stand uses a different lamp position, so its crossover
  // lies between dial ticks. Compute that boundary without moving the dial.
  near(stage.read({position:3.8,load:600,height:2}).tip/800,.325)
})

test('05 • apparent stiffness, first yield, slack and hollow shafts',async()=>{
  const tensile=await lab('05-01'),long=tensile.preset('Longer gauge')
  const z=tensile.read(long),short=tensile.read({...long,gauge:100})
  const wide=tensile.read({...long,gauge:100,area:100})
  near(short.stress,z.stress);near(short.strain,2*z.strain)
  near(wide.stress,z.stress/2);near(wide.strain,short.strain)
  const yieldLab=await lab('05-02'),first=yieldLab.preset('First yield')
  near(yieldLab.read(first,.5).stress,250);near(yieldLab.read(first).strain,0)
  near(yieldLab.read({...first,peak:.25}).strain,.125)
  const ties=await lab('05-03'),slotted=ties.preset('Below engagement')
  for(const load of [1,1.6,2,6]){
    const result=ties.read({...slotted,load})
    near(result.A+result.B,load)
    near(result.B,Math.max(0,load-1.6)*22.4/(32+22.4))
  }
  const tight=ties.read(ties.preset('Tight clevis'))
  near(tight.extension,6/(32+22.4));near(tight.B/tight.A,22.4/32)
  const shaft=await lab('05-04'),standard={outer:20,bore:0,length:.8,torque:100,modulus:80}
  const full=shaft.read(standard),half=shaft.read({...standard,length:.4})
  near(full.stress,half.stress);near(full.twist,2*half.twist)
  const hollow=shaft.read({...standard,outer:25,bore:60})
  near(hollow.mass,full.mass);near(full.twist/hollow.twist,(25**4-15**4)/20**4)
  const closed=shaft.read({outer:25,bore:0,length:.95,modulus:75,torque:120})
  near(closed.twist,2.271,.0005)
})

test('06 • right-hand shear, moment slopes, equal areas, projected image motion and mast restraint',async()=>{
  const rail=await lab('06-01'),wheel={position:.4,load:100}
  const [a,b,c]=[.39,.4,.41].map(cut=>rail.read({...wheel,cut}))
  near(a.V,60);near(b.V,-40);near(c.V,b.V)
  near(a.M,23.4);near(b.M,24);near(c.M,23.6)
  near((b.M-a.M)/.01,a.V);near((c.M-b.M)/.01,b.V)
  const section=await lab('06-02')
  for(const flange of [20,40,60]){
    const {Af,Aw,If,Iw,I,y}=section.read({flange,thickness:5,web:4,depth:50})
    near(Af,flange*5);near(Aw,200);near(Af*(52.5-y),Aw*(y-25));near(If+Iw,I)
    if(flange===40)near(y,38.75)
  }
  const bar=section.read({web:10,flange:10,depth:30,thickness:4})
  near(bar.y,17);near(bar.I,10*34**3/12)
  const camera=await lab('06-03')
  for(const edge of [0,1]){
    const z=camera.read({edge,position:.5})
    near(z.left,50);near(z.right,50);near(z.sag,3.125/(edge?16:1))
    near(z.stress,37.5/(edge?4:1))
    if(edge)near(.5-z.sag,.3046875)
    const shift=projection(z.sag,1000,100,300)
    assert.ok(shift<0,'A falling level lens puts the near roof higher in the picture')
    near(shift,100*projection(z.sag,1000,100,30000))
  }
  const mast=await lab('06-04')
  const rectangular=mast.read({height:10,length:2,load:3,ends:0})
  for(const [height,ends,ratio] of [[20,0,4],[40,0,1],[20,1,1]]){
    const z=mast.read({height,length:2,load:3,ends})
    near(height*z.width,400);near(z.critical,ratio*rectangular.critical)
  }
})

test('07 • signed reversal, optimal radius, release fitting and separate drive and corner predictions',async()=>{
  const pulley=await lab('07-01'),ramp={radius:12,speed:180,rate:-600,duration:.4}
  const turn=pulley.read(ramp,.75),end=pulley.read(ramp)
  near(turn.speed,0);near(turn.travel-end.travel,.05*24*Math.PI)
  assert.ok(end.speed<0&&end.travel>0)
  near(pulley.read({...ramp,duration:.6}).travel,0)
  const torque=await lab('07-02')
  const acceleration=(radius:number)=>torque.read({mass:.16,rotor:24,torque:.11,drag:.02,duration:15,radius}).a
  const max=acceleration(12)
  near(max,acceleration(12.5))
  for(const r of [6,11.5,13,24])assert.ok(acceleration(r)<max)
  near(torque.read(torque.preset('Balanced torques')).a,0)
  const release=await lab('07-03')
  const unit={trace:1,mass:.2,amplitude:.4,stiffness:60,damping:.04}
  const first=release.read(unit),stiff=release.read({...unit,stiffness:80})
  const fit=release.read({...unit,stiffness:80,damping:.02})
  assert.ok(first.fit>stiff.fit&&stiff.fit>fit.fit);near(fit.fit,0)
  near(release.read({...unit,mass:.4,stiffness:120}).period,first.period)
  const shape=await lab('07-04')
  const params={mass:.32,stiffness:72,damping:.035,frequency:75,force:1.5,delay:6.63}
  const base=shape.read({...params,profile:0})
  near(base.steady,.29445,.000005)
  for(const [profile,ratio] of [[1,.00864],[2,.05565]]){
    const z=shape.read({...params,profile})
    near(z.steady/base.steady,ratio,.000005)
    const phase=2*Math.PI*75*.00663,weight=z.first/100
    const gain=Math.sqrt(1-4*weight*(1-weight)*Math.sin(phase/2)**2)
    near(gain*base.steady,z.steady)
    assert.ok(z.steady<.020&&z.duration<=87)
    assert.equal(z.residual<.001,profile===2)
  }
})

test('08 • opening the interface changes the next bolt tension increment',async()=>{
  const joint=await lab('08-03')
  const [before,at,after]=[15,16,17].map(load=>joint.read({load,preload:12,fraction:.25}))
  near(before.clamp,.75);near(at.clamp,0);near(after.clamp,0)
  near(at.bolt-before.bolt,.25);near(after.bolt-at.bolt,1)
})

test('09 • changing the pressure reference, no stroke, path order and a cyclic heat store',async()=>{
  const tank=await lab('09-01')
  const sealed=tank.read({valve:0,volume:2.4,temperature:300,surroundings:100})
  const regulated=tank.read({valve:1,volume:2.4,temperature:300,surroundings:100})
  const raised=tank.read({valve:1,volume:2.4,temperature:300,surroundings:110})
  near(regulated.n,2*sealed.n);near(regulated.p,2*sealed.p)
  near(raised.p,regulated.p);near(raised.gauge-regulated.gauge,-10)
  const stroke=await lab('09-02')
  for(const process of [0,1,2]){
    const full=stroke.read({ratio:2,process}),rest=stroke.read({ratio:1,process})
    near(full.temperature,[300,600,300*2**(-.4)][process])
    near(full.heat-full.work,full.stored)
    near(rest.work,0);near(rest.stored,0);near(rest.heat,0)
  }
  assert.ok(stroke.read(stroke.preset('Insulated compression')).work<0)
  const path=await lab('09-03')
  for(const temperature of [300,450]){
    const settings={ratio:1.5,temperature}
    const hot=path.read({...settings,order:0}),cold=path.read({...settings,order:1})
    near(path.read({...settings,order:0},.5).work,0)
    near(path.read({...settings,order:1},.5).work,cold.work)
    near(hot.work/cold.work,temperature/300)
    near(hot.stored,cold.stored);near(hot.heat-cold.heat,hot.work-cold.work)
  }
  const engine=await lab('09-04'),initial=engine.read({recovery:0,hot:600,cold:300,ratio:2})
  const partial=engine.read(engine.preset('Partial recovery')),perfect=engine.read(engine.preset('Perfect recovery'))
  for(const z of [initial,partial,perfect]){
    near(z.heatIn-z.heatOut,z.cycle);near(z.cycle,perfect.cycle);near(z.store,0)
    near(z.entropy,z.heatOut/300-z.heatIn/600)
  }
  near(perfect.entropy,0);near(perfect.efficiency,50)
  assert.ok(initial.entropy>partial.entropy&&partial.entropy>perfect.entropy)
})

test('10 • vent response, equal speed dial, dead head, high flow and a shut bypass',async()=>{
  const tank=await lab('10-01')
  const fluid={density:930,depth:1.65}
  const open=tank.read({...fluid,cover:0}),sealed=tank.read({...fluid,cover:-5.5})
  near(open.column,sealed.column);near(open.gauge-sealed.gauge,5.5);near(open.head,1.65)
  const hoses=await lab('10-02')
  for(const share of [30,31,37,100]){
    const z=hoses.read({boreA:12,boreB:18,flow:15.5,share})
    near(z.A+z.B,15.5)
    assert.equal(z.a>z.b,share>400/13)
    if(share===100)near(z.B,0)
  }
  const pipe=await lab('10-03'),line={bore:18,length:9,lift:.8,roughness:35,fittings:5}
  const noFlow=pipe.read({...line,flow:0}),low=pipe.read({...line,flow:1.5}),high=pipe.read({...line,flow:12})
  near(noFlow.head,.8);near(noFlow.power,0);near(noFlow.major+noFlow.minor,0)
  assert.ok(low.Re<2300&&high.Re>4000);near(low.Re*low.f,64)
  near(1/Math.sqrt(high.f),-2*Math.log10(35e-6/(3.7*.018)+2.51/(high.Re*Math.sqrt(high.f))),1e-6)
  const loop=await lab('10-04')
  const [closed,part,full]=[0,25,100].map(bypass=>loop.read({lossA:.16,lossB:.36,speed:90,bypass}))
  near(closed.flow,9.504,.0005);near(closed.A,5.703,.0005);near(closed.B,3.802,.0005)
  assert.ok(closed.flow<part.flow&&part.flow<full.flow)
  assert.ok(closed.A>part.A&&part.A>full.A)
  for(const z of [closed,part,full])near(z.A/z.B,1.5)
})

test('11 • perfect contact, a bare case, ideal reflection, zero power and complete record lengths',async()=>{
  const pad=await lab('11-01')
  const perfect=pad.read({contact:0,thickness:1.8,k:1.5,area:80,power:28,sink:39})
  near(perfect.joint,0);near(perfect.source,43.2)
  const fins=await lab('11-02')
  const bare=fins.read({power:26,ambient:31,h:28,efficiency:.65,fins:0})
  near(bare.rise,26/(28*.02));near(bare.fins,0)
  const hood=await lab('11-03')
  for(const emissivity of [0,.30]){
    const [cold,same,hot]=[25,45,92].map(surroundings=>hood.read({surface:45,area:350,surroundings,emissivity}))
    near(same.net,0);near(same.emit,same.absorb)
    if(emissivity===0){
      near(hot.emit,0);near(hot.absorb,0);near(cold.net,0)
    }else{
      assert.ok(same.emit>0&&cold.net>0&&hot.net<0)
    }
  }
  const cooldown=await lab('11-04')
  for(const power of [0,12]){
    const equilibrium=24+power/1.5
    for(const duration of [40,80,120]){
      const z=cooldown.read({h:25,emissivity:0,power,ambient:24,start:72,duration,fins:500})
      near(z.time,duration)
      near((z.T-equilibrium)/(72-equilibrium),Math.exp(-duration/40))
      near(z.net,power-z.air)
    }
  }
})

test('12 • close fits, gauge and drawing bounds, four whole paths and fixture-compatible coefficients',async()=>{
  const fit=await lab('12-01'),hot=fit.preset('Hot carriage')
  const tight=fit.read({...hot,width:39.81}),clear=fit.read({...hot,width:39.80})
  assert.ok(tight.min<0&&clear.min>0&&clear.max>tight.max)
  const caseA={slot:40.05,slotTol:.025,width:39.86,tolerance:.09}
  const cool=fit.read({...caseA,temperature:52}),warm=fit.read({...caseA,temperature:53})
  near(52+cool.min/(cool.min-warm.min),52.96,.005)
  const gap=await lab('12-02'),original=gap.read()
  const precise=gap.read(gap.preset('Finer gauge'))
  const wide=gap.read({...gap.preset('Wide production spread'),uncertainty:.005})
  near(original.min,precise.min);near(original.max,precise.max)
  near(precise.lower,wide.lower);near(precise.upper,wide.upper)
  assert.ok(original.lower<.1&&precise.lower>.1&&wide.min<.1&&wide.max>.45)
  const wall=await lab('12-03'),first=wall.read()
  const narrow=wall.read(wall.preset('Narrower paths')),wider=wall.read(wall.preset('Wider CAD body'))
  near(first.min,narrow.min);near(first.max,narrow.max)
  assert.ok(first.margin<0&&narrow.margin>0&&wider.margin>0&&wider.min<.1)
  const pitches={cad:39.94,shrink:.60,tolerance:.06,pocket:36.10,paths:4}
  assert.ok(wall.read({...pitches,bead:.44}).margin>0&&wall.read({...pitches,bead:.45}).margin<0)
  const design=await lab('12-04')
  const common=design.read(),separate=design.read({model:1})
  const changed=design.read({model:1,cad:39.9})
  near(changed.error,separate.error)
  assert.ok(common.error>.005&&separate.error<.005&&changed.min>separate.min)
  const fit78=trialEvidence({model:1,alpha:78})
  const intervals=[[68.44,93.61],[74.74,87.32],[76.83,85.22],[77.25,83.54]]
  for(const [i,row] of fit78.rows.entries()){
    const [low,high]=intervals[i]
    near(row.lower*1e6,low,.005);near(row.upper*1e6,high,.005)
    // Independent forward check at each admissible endpoint, in mm.
    for(const rate of [row.lower,row.upper]){
      const tempRise=row.T-20
      const gap=40*(1+tempRise*23e-6)-39.74*(1+tempRise*rate)
      near(Math.abs(gap-.26-row.reading*1000),.005)
    }
  }
  near(1e6*fit78.lower,77.25,.005);near(1e6*fit78.upper,83.54,.005)
  assert.ok(fit78.consistent)
})
