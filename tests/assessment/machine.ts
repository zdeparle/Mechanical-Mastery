import {strict as assert} from 'node:assert'
import {evaluate} from '../../src/degree/mark'
import a from '../../src/degree/assess/machine/mid-a'
import b from '../../src/degree/assess/machine/mid-b'
import c from '../../src/degree/assess/machine/final-a'
import d from '../../src/degree/assess/machine/final-b'
import {verify,N,C,integral as I,root as R,PI,sqrt,hypot} from './reference'
import {solve} from './vector'
const force=(group:number[][],x:number,y:number,load:number,arm:number)=>{
 const a=-load*arm/group.reduce((j,[x,y])=>j+x*x+y*y,0)
 return [-a*y,-load/group.length+a*x]
}
const counts=Array.from({length:1000},(_,i)=>i+1)
verify('Machine',a,[
 N(R(a=>a*.15*(.20/2+.35+.15/2)-.42,0,20)),
 C(3,'The largest squared vector magnitude is 850000 at the first simultaneous pair.'),
 N((5.40*8*19.5**3*9/2.5**4)*2.80**4/(8*19.2**3*8)),
 N(R(k=>k*(160-40)/240+k*(160+40)/640-1,0,2)),
 C(0,'Equal preload causes the two compliant displacement contributions to add, putting stiffnesses in series.'),
 N(R(f=>.30*f-.20*(18+.25*f-f),0,24)),
 N((g=>{const w=2.60*45/g.reduce((a,[x,y])=>a+x*x+y*y,0);return Math.max(...g.map(([x,y])=>Math.hypot(2.60/4-y*w,x*w)))})([[45,0],[-45,0],[0,30],[0,-30]])),
 C(2,'A minus B varies from −0.6 to +1.2 over the preference interval.'),
 N(R(x=>2+3*x-8,0,5)),
 C(
   (180 - 60) * 5 + (180 + 60) * 3 === (190 - 100) * 5 + (190 + 100) * 3 && 190 > 185 ? 1 : -1,
   'Scale U by 1800. Five times the range plus three times the endpoint sum gives 1320 in both cases. The 190 MPa endpoint exceeds 185.'
 ),
 N(R(angle=>(1.50*angle/360-.025)/(1/180+1/360)-15,0,360)),
 N(R(tau=>tau*4*2*PI*50**2-1500000,0,100))
])
verify('Machine',b,[
 C(0,'The displacement condition is mandatory. Positive reserve in a different unit does not offset an 8 µm exceedance.'),
 N(Math.max(...[-.08,.08].flatMap(b=>[-.03,.03].flatMap(a=>[-.05,.05].map(d=>2.50-b-a-(1.20-b-d)))))),
 N(R(f=>1.16*f*18*2/(PI*4**4/32)-520,0,1000)),
 C(3,'Endpoints F and F+D become F and F+2D. The midpoint rises by D/2 and amplitude doubles.'),
 N(R(t=>Math.min(...[.16,.20].flatMap(k=>[.95,1.05].map(s=>s*t/(k*.010))))-8000,0,50)),
 C(2,'At 18 kN continuation of the closed branch predicts −2.4 kN contact force, which is inadmissible.'),
 N(720000*hypot(40,60)/(2*I(y=>3*(40**2+y**2),-60,60))),
 N(3*220*2*(7.5*.80)*60*18*2),
 C(1,'The demand is two thirds of the reference allowable while its proportional growth to that boundary is 50 percent.'),
 N(R(t=>Math.max(t*1.10**3/300/1.10**4-1,t*1.10**3/300/1.25-1),100,600)),
 N(R(t=>Math.min(61-t-14-39-4,(75-61-t)*6-60),0,9)),
 N(((15+.30*14)-(15+.30*2))*1000/(2*60))
])
verify('Machine',c,[
 N(800*solve([800,-1200,0],[1,1,.30])[0]),
 C(1,'Conservation of angular momentum leaves no energy loss only when there was no original speed difference.'),
 N((.0015*40**2+.0030*10**2+15*.60**2)/40**2),
 N(solve([1,1,900],[0,320,900*400])[0]),
 C(2,'The periodic trace closes after two one-way moves at a mean equal to the midpoint of symmetric extrema.'),
 N(Math.max(...counts.filter(b=>[49950,50050].every(a=>[25610,25670].every(c=>[12000-b,12000+b].every(t=>{const g=a-2*t-c;return g>=250&&g<=550})))))),
 N(220/(9400/(4.80*11.7))),
 C(0,'One repeated assembly supplies only one first-use outcome, whereas all first trials on separate units provide independent exposure when sampled correctly.'),
 N(12+12/(1.20**3)),
 C(3,'At constant translational speed and force, load torque scales with radius and speed inversely with radius.'),
 N(R(x=>{const lo=25*x,hi=25*(x+6);return(hi-lo)/360+(hi+lo)/1080-1},0,50)),
 C(
   Math.atan2(0.08, 200.2) > 0 && Math.abs((50000 * 0.08) / hypot(0.08, 200.2) - 20) < 0.03 ? 0 : -1,
   'The actual pin direction normalized by its length has positive y-component. The probe’s unit direction is its positive quarter turn, with x-component −0.080/r.'
 ),
 N(R(f=>f*(30/80+20/50)/200-(1-f)/600,0,1)),
 N(R(b=>Math.hypot(4*Math.sqrt(2),b*Math.sqrt(1.5),2*Math.sqrt(2.5))/Math.sqrt(8)-3,0,8)),
 C(2,'The minimum and maximum clamp bounds are monotone in retained preload, with opposite implications for slip and bolt margin.'),
 N(hypot(45000*12/(PI*24**4/64),sqrt(3)*60000*12/(PI*24**4/32))),
 N(R(e=>Math.max(...[-60,60].map(y=>Math.abs(1.8+3.6*e*y/(2*60**2))))-3,0,80)),
 C(1,'Uniform pressure gives the larger positive mean radius because its elemental normal force rises with radius.'),
 N(100*720/(720+14+8+10+4)),
 N(7.5-(32*.05**2+.0060)*(2.5/.05)-48*.05)
])
verify('Machine',d,[
 C(1,'Axial relief at one lateral support is compatible with the permitted differential thermal growth.'),
 N(R(n=>3*.24*I(r=>r*n/(.085-.045),.045,.085)-63,0,5000)),
 N(R(t=>4.8*t*t/4-.30,0,5)),
 N(.75*(I(w=>.080*w,30,90)-24)),
 C(
   Math.abs(40 * solve([1, 1, 15], [40, -120, 0])[0] - 450) < 1e-8 ? 3 : -1,
   'The two displacements sum to 15 μm and balance under the stiffness-weighted force equation. Solving gives equal 450 N force magnitudes.'
 ),
 N(R(l=>Math.max(Math.abs(45+80*l),Math.abs(45-80*l))-165,0,5)),
 N(hypot(6-.75*6,6*sqrt(1-.75**2),4)),
 C(2,'The force is fixed so the torsional load per coil is fixed. Elastic displacement adds over the active coils.'),
 N(R(p=>(1-p/100)**36-.10,0,100)),
 C(0,'The relevant temperature location, statistic and exposure history all differ from the pilot housing reading.'),
 N(R(a=>90/a+180/540-.7,1,1000)),
 N(1000*(40*(1+23e-6*35)-39.94*(1+80e-6*35))),
 C(1,'Lowering the axial stiffness in the numerator reduces the bolt increment fraction while increasing its complement.'),
 N(counts.find(i=>36/(.90*i)<=4.5&&160*i<=1800)!),
 C(3,'A pressure-only contact cannot sustain negative clamp, leaving the bolt to carry all external tension after opening.'),
 N(R(d=>30+30+2*(30-d)-100,0,30)),
 N(force([[-40,-20],[40,-20],[0,40]],40,-20,3,60)[1]),
 C(2,'The shorter interval leaves more residual thermal energy. The ratio equals one plus a number strictly between zero and one.'),
 N(R(c=>1e6*(c/2.8)**3-12000*30*900,0,100)),
 N(R(x=>{const f=25*x+50;return(520+f)/(520-f)-2.25},0,16))
])

{
  // Preserve the earlier 35 µm proof in the historical amendment test.
  // This off-center drawing has its own hard boundary on the active paper.
  const q=c.questions[5].task
  assert(q.kind==='number'&&q.context==='length limit'&&q.abs===0&&q.unit==='μm')
  const permitted=(nm:number)=>
    360_000-(50_000+2*nm+30_000)>=250_000&&
    360_000+(50_000+2*nm+30_000)<=550_000
  assert(permitted(15_000)&&!permitted(15_001)&&!permitted(15_020))
  assert.equal(q.value,15)
  for(const answer of ['15','15 μm','15 µm','15000 nm','0.015 mm','1.5e-5 m']){
    assert.equal(evaluate(q,answer).state,'correct',answer)
  }
  for(const other of ['15.02 μm','15001 nm','14999 nm','15000.00000000000001 nm','35 μm']){
    assert.equal(evaluate(q,other).state,'miss',other)
  }
  assert.equal(evaluate(q,'15000 Hz').state,'invalid')
}
