import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {Bridge} from '../../src/course/bridges/author'
import motion from '../../src/course/bridges/01'
import calculus from '../../src/course/bridges/02'
import forces from '../../src/course/bridges/03'
import statics from '../../src/course/bridges/04'
import materials from '../../src/course/bridges/05'
import beams from '../../src/course/bridges/06'

const cases:Bridge[]=[...motion,...calculus,...forces,...statics,...materials,...beams]

/** Check numbers as printed to the learner, including signs, precision and units.
 * A distractor containing the correct number must never satisfy the test. */
function readings(id:string){
  const c=cases.find(b=>b.id===id)!
  function inText(name:string,text:string){
    const plain=text.replace(/(?<=\d),(?=\d)/g,'')
    return (n:number,unit='',places=0)=>{
      assert(Number.isFinite(n))
      const suffix=unit && (['°','%'].includes(unit)?unit:' '+unit)
      const expected=n.toFixed(places).replace('-','−')+suffix
      const literal=expected.replaceAll('.','\\.')
      assert.match(plain,new RegExp('(?<![0-9.−])'+literal+'(?![0-9a-zA-Zµ°²³⁴·/]|\\.[0-9])','u'),
        id+' '+name+' should include '+expected)
    }
  }
  return {
    chosen:c.pivot.right,
    given:inText('scene',c.scene),
    worked:inText('analysis',[c.estimate,...c.steps,c.check].join(' ')),
    changed:inText('changed condition',c.pivot.prompt),
    result:inText('changed result',c.pivot.right+' '+c.pivot.why),
  }
}

function near(x:number,y:number,tol=1e-9){
  assert(Math.abs(x-y)<=tol, x+' vs '+y)
}

test('01–06 • each earlier connection exists and each worked comparison fits a short reading',()=>{
  const seen=new Set<string>()
  for(const [i,c] of cases.entries()){
    assert.equal(c.id,'0'+(Math.floor(i/4)+1)+'-0'+(i%4+1))
    if(c.connection)assert(seen.has(c.connection))
    seen.add(c.id)
    const words=[c.scene,c.estimate,...c.steps,c.check].join(' ').trim().split(/\s+/)
    assert(words.length>=100&&words.length<=160,c.id+' has '+words.length+' words')
    assert.equal(new URL(c.source.url).protocol,'https:')
    assert(c.steps.length>=2&&c.check.trim()&&c.source.label.trim())
    assert.match(c.title,/\?$/)
    assert.notEqual(c.pivot.right,c.pivot.other)
    for(const field of Object.values(c.pivot))assert(field.trim())
  }
  assert.equal(seen.size,24)
})

test('01-01 • feed measured over a full minute and one row of a double head',()=>{
  const {given,worked,result}=readings('01-01')
  const feed=66, strokes=1440, allowed=2.60
  given(feed,'mm/s');given(strokes,'strokes');given(allowed,'mm',2)
  const pitch=feed*60/strokes
  assert(pitch>allowed)
  worked(pitch,'mm',2);worked(strokes*allowed,'mm');worked(strokes*allowed/60,'mm/s',1)
  const totalHoles=2*strokes
  result(feed*60/(totalHoles/2),'mm',2)
})

test('01-02 • signed distance to a line over both paths, including the first collision',()=>{
  const {given,worked,result,chosen}=readings('01-02')
  given(3.6,'mm',1);given(9,'mm');given(8,'mm')
  assert.match(chosen,/^No\./)
  const gap=(x:number,y:number)=>(18-4*x-3*y)/Math.hypot(4,3)
  worked(gap(0,0)-gap(9,-8),'mm',1);worked(gap(9,-8),'mm',1)
  for(let k=0;k<=100;k++)assert(gap(9*k/100,-8*k/100)>0)
  const fraction=gap(0,0)/(gap(0,0)-gap(9,0))
  near(gap(fraction*9,0),0);result(fraction*9,'mm',1)
  assert(gap(9,0)<0&&gap(0,-8)>gap(0,0))
})

test('01-03 • interval mean can refute a speed cap even when the end-to-end mean fits',()=>{
  const {given,worked,changed,result,chosen}=readings('01-03')
  given(60,'ms');given(160,'ms');assert.match(chosen,/^No\./)
  const a=-12,b=39,c=16,limit=800
  given(a,'mm');given(b,'mm');given(c,'mm');given(limit,'mm/s')
  worked((c-a)/.16,'mm/s');worked((b-a)/.06,'mm/s');worked(limit*.06,'mm')
  assert((c-a)/.16<limit&&(b-a)/.06>limit)
  const middle=30
  changed(middle,'mm');result((middle-a)/.06);result((c-middle)/.10,'mm/s')
  assert((middle-a)/.06<limit&&(middle-a)/.05>limit)
})

test('01-04 • absolute trajectories intersect at the quoted times regardless of launch speed',()=>{
  const {given,worked,result}=readings('01-04')
  const h=.54,g=9.81,a=3.06,t=.36
  given(h,'m',2);given(g,'m/s²',2);given(a,'m/s²',2)
  for(const speed of [0,3.7,81]){
    const bead=(s:number)=>speed*s+g*s*s/2
    const sensor=(s:number,acc:number)=>h+speed*s+acc*s*s/2
    const hit=(acc:number)=>Math.sqrt(2*h/(g-acc))
    near(bead(hit(a)),sensor(hit(a),a));near(bead(hit(0)),sensor(hit(0),0))
    assert(bead(t)<sensor(t,a)&&bead(t)>sensor(t,0))
    worked(hit(a),'s',2);worked(h+bead(t)-sensor(t,a),'m',3)
    result(hit(0),'s',3)
  }
})

test('02-01 • account separately for elapsed time and completed parts',()=>{
  const {given,worked,result,chosen}=readings('02-01')
  given(9,'µm');given(200,'parts');assert.match(chosen,/^A /)
  for(const [loss,parts,time] of [[8.4,168,12],[11.4,285,9.5]]){
    given(loss,'µm',1);given(parts);given(time,'min',Number.isInteger(time)?0:1)
    const perMinute=loss/time
    const batchMinutes=200/(parts/time)
    worked(loss/parts,'µm',3);worked(perMinute,'µm/min',2)
    worked(perMinute*batchMinutes,'µm');result(perMinute*8,'µm',1)
    assert.notEqual(perMinute*batchMinutes<=9,perMinute*8<=9)
  }
})

test('02-02 • recompute the sampled press slope directly, including halved intervals',()=>{
  const {given,worked,result,chosen}=readings('02-02')
  given(51.5,'mm/s',1);given(.25,'s',2)
  assert.match(chosen,/quarter/)
  const x=(t:number)=>6+17*t**3
  const secant=(h:number)=>(x(1+h)-x(1-h))/(2*h)
  const exact=3*17
  worked(secant(.25),'mm/s',4);worked(exact,'mm/s')
  result(secant(.125),'mm/s',2)
  assert(exact<51.5&&secant(.25)>51.5&&secant(.125)<51.5)
  near((secant(.125)-exact)/(secant(.25)-exact),.25)
})

test('02-03 • Simpson integration of the curved vent versus one and two tapers',()=>{
  const {given,worked,result}=readings('02-03')
  given(260,'mm²');given(24,'mm')
  const w=(x:number)=>6+x*x/48
  const curved=24*(w(0)+4*w(12)+w(24))/6
  const taper=(x:number,y:number)=>(y-x)*(w(x)+w(y))/2
  const two=taper(0,12)+taper(12,24)
  worked(curved,'mm²');worked(260-curved,'mm²');worked(taper(0,24),'mm²')
  result(taper(0,12),'mm²');result(taper(12,24),'mm²');result(two,'mm²')
  assert(curved<two&&two<260&&taper(0,24)>260)
})

test('02-04 • enumerate locks and all 0.01 mm settings with worst-case screw drift',()=>{
  const {given,worked,changed,result}=readings('02-04')
  given(19.2,'mm',1);given(.5,'mm',1);changed(.2,'mm',1)
  const clear=(x:number)=>Math.min(2+x,19.2-3*x)
  const best=(step:number,drift:number)=>{
    const scores=Array.from({length:1+Math.round(6/step)},(_,k)=>
      Math.min(clear(Math.max(0,k*step-drift)),clear(Math.min(6,k*step+drift))))
    return step*scores.indexOf(Math.max(...scores))
  }
  near(best(.50,0),4);near(best(.01,0),4.3);near(best(.01,.2),4.2)
  worked(best(.50,0),'mm',1);worked(clear(4),'mm',1);worked(clear(4.5),'mm',1)
  result(best(.01,.2),'mm',1);result(clear(4.2+.2),'mm',1);result(clear(4.3+.2),'mm',1)
})

test('03-01 • separate bodies give the net scale reading and the detached ram load',()=>{
  const {given,worked,result}=readings('03-01')
  const fixture=62,tile=13,push=225
  given(fixture,'N');given(tile,'N');given(push,'N')
  const onBed=tile+push
  const scale=fixture+onBed-push
  worked(onBed,'N');worked(scale,'N');result(fixture+onBed,'N')
  near(scale,fixture+tile)
})

test('03-02 • contact force must be nonnegative during commanded braking',()=>{
  const {given,worked,changed,result}=readings('03-02')
  const m=7.5,v=1.4,t=.20,brake=3.6
  given(m,'kg',1);given(v,'m/s',2);given(brake,'m/s²',1)
  const force=(drag:number)=>drag-m*brake
  const travel=(decel:number)=>t*(v+(v-decel*t))/2
  assert(force(18)<0&&force(36)>0&&v-brake*t>0)
  worked(force(18),'N');worked(travel(18/m)-travel(brake),'m',3)
  changed(36,'N');result(force(36),'N')
})

test('03-03 • sum powers in a moving frame and in the lab frame',()=>{
  const {given,worked,result}=readings('03-03')
  given(1.4,'m/s',2);given(.55,'m/s',2);given(32,'N')
  const power=(vPad:number,vStrip:number)=>-32*vPad+32*vStrip
  worked(-32*1.4,'W',1);worked(32*.55,'W',1)
  for(const frame of [-2,.55,0,1.4]){
    worked(-power(1.4-frame,.55-frame),'W',1)
    result(-power(1.4-frame,-.55-frame),'W',1)
  }
})

test('03-04 • integrate two possible contact histories with the same stopping impulse',()=>{
  const {given,worked,changed,result,chosen}=readings('03-04')
  given(2.52,'m/s',2);given(.21,'s',2);given(80,'N');changed(.42,'s',2)
  assert.match(chosen,/^No\./)
  const m=4,g=9.81,v=2.52
  const mean=(t:number)=>m*(v+g*t)/t
  worked(mean(.21),'N',2);result(mean(.42),'N',2)
  const peak=2*mean(.42)-m*g
  near(((peak+m*g)/2-m*g)*.42,m*v)
  assert(mean(.21)>80&&mean(.42)<80&&peak>80)
})

test('04-01 • line of action crosses the pivot as the anchor is lowered',()=>{
  const {given,worked,changed,result,chosen}=readings('04-01')
  given(48,'mm');given(36,'mm');given(125,'N');given(30,'mm');given(40,'mm')
  assert.match(chosen,/^Clockwise/)
  const length=Math.hypot(48,36)
  const radiusAngle=Math.atan2(36,48)
  const moment=(dx:number,dy:number)=>
    125*length*Math.sin(Math.atan2(dy,dx)-radiusAngle)
  const a=moment(30,40),b=moment(40,30)
  worked(a,'N·mm');worked(a/1000,'N·m',2);near(b,0);worked(b,'N·mm')
  changed(4,'mm');result(30-4,'mm')
  assert(a>0&&moment(40,26)<0&&moment(40,34)>0)
})

test('04-02 • resolve the two normal forces in the roller frame',()=>{
  const {given,worked,changed,result,chosen}=readings('04-02')
  given(420,'N');given(45,'°');given(126,'N');given(350,'N')
  assert.match(chosen,/left contact opens/)
  const k=Math.SQRT1_2
  // The two reaction directions are orthogonal. Project the required
  // balancing force (−push, weight) onto each direction.
  const left=(push:number)=>-push*k+420*k
  const right=(push:number)=>push*k+420*k
  worked(left(126)*k,'N');worked(right(126)*k,'N');worked(right(126),'N')
  assert(right(126)>350&&right(126)*k<350)
  changed(462,'N');result(left(462)*k,'N')
  near(left(420),0);assert(left(462)<0)
})

test('04-03 • right post reaction from whole-rack moment balance fixes the diagonal',()=>{
  const {given,worked,changed,result,chosen}=readings('04-03')
  given(384,'N');given(400,'N');given(.5,'m',2);given(1.2,'m',2);changed(192,'N')
  assert.match(chosen,/slack/)
  const rise=.5,run=1.2
  const reaction=(side:number)=>side*rise/run
  const force=(side:number)=>Math.hypot(reaction(side),side)
  worked(Math.hypot(rise,run),'m',2);worked(reaction(384),'N');worked(force(384),'N')
  assert(force(384)>400)
  // A leftward sway shortens the installed diagonal and lengthens a mirror cable.
  assert(Math.hypot(rise,run-.01)<1.3&&Math.hypot(rise,run+.01)>1.3)
  result(force(-192),'N')
})

test('04-04 • first contact limit under oblique versus horizontal pulls',()=>{
  const {given,worked,result,chosen}=readings('04-04')
  given(660,'N');given(.9,'m',2);given(.42,'m',2);given(.50,'',2)
  assert.match(chosen,/left edge lifts/)
  const W=660,lever=.42,mu=.5
  const slip=(x:number,y:number)=>mu*W/(x+mu*y)
  const lift=(x:number)=>W*lever/x
  const onset=slip(.8,.6)
  worked(onset,'N');worked(lift(.8),'N',1)
  worked(onset*.8,'N·m');worked(W*lever,'N·m',1)
  const N=W-onset*.6
  const leftReaction=(W*lever-onset*.8)/.90
  assert(onset<lift(.8)&&leftReaction>0&&leftReaction<N)
  near(onset*.8,mu*N)
  result(slip(1,0),'N');result(lift(1),'N',1)
  assert(lift(1)<slip(1,0))
})

test('05-01 • combine local strains using reference lengths in both specimens',()=>{
  const {given,worked,result}=readings('05-01')
  const L=63,S=21,extension=.1008
  given(L+S,'mm');given(extension,'mm',4)
  const first=900,last=(extension*1e6-L*first)/S
  const mean=(length:number)=>(length*first+S*last)/(length+S)
  worked(L*first/1e6,'mm',4);worked(S*last/1e6,'mm',4)
  worked(mean(L),'microstrain');worked(last,'microstrain')
  assert(mean(L)<1900&&last>1900)
  result(mean(2*L),'microstrain')
  near(mean(L)*(L+S)/1e6,extension)
})

test('05-02 • increment a perfectly plastic strip through both reloading histories',()=>{
  const {given,worked,changed,result}=readings('05-02')
  given(.42,'%',2);given(.35,'%',2);given(120,'GPa');given(264,'MPa');changed(.35,'%',2)
  const E=120e3,Y=264
  const cycle=(second:number)=>{
    let permanent=0,firstSet=0,stress=0
    // Drive strain up and then reduce applied force to zero, twice.
    for(const target of [.0042,second]){
      stress=Math.min(Y,(target-permanent)*E)
      permanent=target-stress/E
      if(!firstSet)firstSet=permanent
    }
    return {firstSet,permanent,stress}
  }
  const a=cycle(.0035),b=cycle(a.firstSet+.0035)
  worked(100*Y/E,'%',2);worked(a.firstSet*100,'%',2);worked(a.stress,'MPa')
  near(a.firstSet,a.permanent);near(b.stress,Y)
  result(100*(a.firstSet+.0035),'%',2);result(100*b.permanent,'%',2)
  assert(b.permanent>a.permanent)
})

test('05-03 • both force balance and stored energy select the plate position',()=>{
  const {given,worked,result}=readings('05-03')
  given(.153,'mm',3);given(.045,'mm',3);given(11,'kN/mm');given(22,'kN/mm')
  const freeA=.153,freeB=.045
  const energy=(x:number,loose:boolean)=>
    (11*(x-freeA)**2+22*(loose?Math.min(0,x-freeB):x-freeB)**2)/2
  const equilibrium=(loose:boolean)=>{
    const trial=Array.from({length:201},(_,m)=>energy(m/1000,loose))
    return trial.indexOf(Math.min(...trial))/1000
  }
  const paired=equilibrium(false),single=equilibrium(true)
  worked(paired,'mm',3);worked(freeA-paired,'mm',3)
  worked(paired-freeB,'mm',3);worked(22*(paired-freeB),'kN',3)
  near(11*(paired-freeA)+22*(paired-freeB),0)
  result(single,'mm',3);result(single-freeB,'mm',3)
  near(energy(single,true),0)
})

test('05-04 • sum signed angular increments across the drive and both cams',()=>{
  const {given,worked,changed,result,chosen}=readings('05-04')
  given(72,'N·m');given(48,'N·m');given(.4,'m',2);given(.6,'m',2);given(2000,'N·m²')
  changed(12,'N·m');assert.match(chosen,/left cam/)
  const GJ=2000
  const rotation=(left:number)=>{
    const rise=left*.4/GJ,fall=(120-left)*.6/GJ
    return {rise,fall,end:rise-fall}
  }
  const match=rotation(72),shift=rotation(84)
  near(match.end,0);worked(match.rise,'rad',4)
  const degrees=match.rise*180/Math.PI
  worked(degrees,'°',3);assert(degrees>.70)
  result(shift.rise,'rad',4);result(shift.fall,'rad',4);result(shift.end,'rad',3)
  assert(shift.end>0)
})

test('06-01 • integrate distributed load on both sides of the cut independently',()=>{
  const {given,worked,result}=readings('06-01')
  given(2.4,'m',2);given(300,'N/m')
  const L=2.4,n=12000,dx=L/n
  let load=0,first=0,leftLoad=0,leftMoment=0
  const strips=Array.from({length:n},(_,i)=>{
    const x=(i+.5)*dx,force=300*x/L*dx
    load+=force;first+=force*x
    if(x<L/2){leftLoad+=force;leftMoment+=force*(L/2-x)}
    return force
  })
  const A=load-first/L
  let shear=A,k=0
  while(shear>0)shear-=strips[k++]
  worked(load,'N');worked(A,'N');worked(leftLoad,'N');worked(leftMoment,'N·m')
  worked(A*L/2,'N·m');worked(A*L/2-leftMoment,'N·m')
  result(k*dx,'m',2);result(first/load,'m',2)
  assert(k*dx>L/2&&k*dx<first/load)
})

test('06-02 • integrate the remaining square millimeters of each extrusion',()=>{
  const {given,worked,result}=readings('06-02')
  given(18,'mm');given(36,'mm');given(12,'mm');given(24,'mm')
  function section(holeY:number){
    const cells:number[]=[]
    for(let x=.5;x<18;x++)for(let y=.5;y<36;y++){
      if(Math.abs(x-9)>=6||Math.abs(y-holeY)>=9)cells.push(y)
    }
    const center=cells.reduce((s,y)=>s+y,0)/cells.length
    const I=cells.reduce((s,y)=>s+(y-center)**2+1/12,0)
    return {center,I,base:I+cells.length*center**2}
  }
  const centered=section(18),raised=section(24),flipped=section(12)
  worked(raised.center,'mm');worked(centered.I,'mm⁴');worked(raised.I,'mm⁴')
  worked(centered.I-raised.I,'mm⁴')
  worked((1-raised.I/centered.I)*100,'%',1);result(flipped.center,'mm')
  near(flipped.I,raised.I);assert(flipped.base>raised.base)
})

test('06-03 • virtual work at the midpoint recovers both drops and the reset reading',()=>{
  const {given,worked,changed,result}=readings('06-03')
  given(.75,'mm',2);given(192,'N');given(1.2,'m',2);given(7200,'N·m²');changed(96,'N')
  const L=1.2,EI=7200
  // Integrate M(x) times the moment due to a unit midspan force.
  // The integrand on each half is at most cubic, so Simpson is exact.
  function sag(point:number,spread:number){
    const A=(point+spread)/2
    const f=(x:number)=>(A*x-spread*x*x/(2*L))*x/(2*EI)
    return 1000*L/6*(f(0)+4*f(L/4)+f(L/2))
  }
  const a=sag(192,0),b=sag(0,192)
  worked(a/1000,'m',5);worked(a,'mm',2);worked(b,'mm',2)
  near(b/a,5/8);assert(b<.75&&a>.75)
  result(sag(96,192),'mm',2);result(sag(96,192)-b,'mm',2)
})

test('06-04 • compare every permitted elastic half-wave in each principal plane',()=>{
  const {given,worked,result}=readings('06-04')
  given(1.2,'kN·m²',2);given(2.88,'kN·m²',2);given(2.4,'m',2)
  const critical=(EI:number,n:number)=>EI*(n*Math.PI/2.4)**2
  const modes=(EI:number,braced:boolean)=>
    [1,2,3,4,5,6].filter(n=>!braced||Math.abs(Math.sin(n*Math.PI/2))<1e-10)
      .map(n=>critical(EI,n))
  const sideways=Math.min(...modes(1.20,true))
  const forward=Math.min(...modes(2.88,false))
  worked(sideways,'kN',2);worked(forward,'kN',2)
  assert(forward<sideways)
  const swapped=Math.min(...modes(1.20,false),...modes(2.88,true))
  result(swapped,'kN',2);near(swapped*4,sideways)
})
