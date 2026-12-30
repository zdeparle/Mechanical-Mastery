import a from '../../src/degree/assess/capstone1/mid-a'
import b from '../../src/degree/assess/capstone1/mid-b'
import c from '../../src/degree/assess/capstone1/final-a'
import d from '../../src/degree/assess/capstone1/final-b'
import {C,N,verify,root as R,integral as I,PI,exp} from './reference'
const maxInt=(f:(x:number)=>boolean,limit=1000)=>Math.max(...Array.from({length:limit+1},(_,i)=>i).filter(f))
const first=(f:(x:number)=>boolean)=>Math.min(...Array.from({length:1000},(_,i)=>i+1).filter(f))
const calcSE=(d:number[])=>{
  const avg=d.reduce((a,v)=>a+v)/d.length
  return Math.sqrt(d.reduce((a,v)=>a+(v-avg)**2,0)/(d.length*(d.length-1)))
}
verify('capstone1',a,[
 N(R(t=>180+50*t-40*60,0,100)),C(1,'Every observed overlay distance must be bounded individually at the reseated positions.'),
 N(calcSE([8,10,14,16])),N(90/.25*(18+12/6)*10),C(3,'Envelope violation differs from a pending test.'),
 N(R(t=>t*88+(100-t)*55-t*64-(100-t)*91,0,100)),N(12-(560/55+1.58)),
 C(0,'Interview the operator and the recipients to capture both distinct outcomes.'),
 N(R(m=>m-.06-.8,.8,1)),N((3*26+52)/4),C(2,'The complete measurement already contains a seating term.'),
 N(Math.min(450*.2,96)-R(v=>720/v+2.5-11.5,10,110)),
])
verify('capstone1',b,[
 N(R(t=>24*(t+10)-32*60,0,200)),N(R(d=>150*d*PI/180-.75,0,2)),
 C(0,'The unit is a session, not a single brightness sample.'),
 N(18*8*500*4/60),N(first(n=>46*n-6*(n-1)>=270)),
 C(3,'A fixed function assigns the same score when candidate time does not change.'),
 N(1200-170-160-45000/50),C(2,'The service counts visitors who see the correct mask for an adequate duration.'),
 N([6,-2,4,8,9].reduce((s,v)=>s+v-.40,0)/5),C(1,'Manual permits two signal types under either index. A motor permits three.'),
 N(Math.min(...[.55,.8].map(w=>(92*w+55*(1-w))-(76*w+85*(1-w))))),N(.42-(.17+.09+.06)),
])
verify('capstone1',c,[
 N(R(i=>12*600**3/(48*70e3*i)-.10,500,50000)),
 C(2,'Velocity changes sign between strokes, so the position correction must change sign.'),
 N(5+(.003*18+(.0125-.003)*1)/.0125),
 N(R(x=>x+I(t=>120+400*t,0,.025)+I(()=>130,.025,.048)+I(t=>130-1200*t,0,130/1200)-39.5,0,39.5)),
 C(0,'The observed outcome is a completed, accepted map and station reset.'),
 N((15.92-15.60-.23-.12)*1000),N(R(t=>.05+.16+.08*t-.45,0,20)),
 C(3,'Held-out boards and independent placement test the transfer of the fixed map.'),
 N(((30*36+10*80)-(30*26+10*68))/60),
 C(
   [3, -4].some((a) => Math.abs(a) > 1.6 / 0.5) && [3, -4].every((a) => Math.abs(a) <= 56 / (20 * 0.5))
     ? 1
     : -1,
   'Convert the two old bounds into acceleration thresholds. The largest required magnitude is 4 m/s², between 3.2 and 5.6 m/s².'
 ),
 N((.06-.10)-.002*70),C(0,'Vertical sag reaches the measured horizontal direction through a physical sensitivity.'),
 N(R(v=>500+2*.5*v*v/350-528,1,160)),N((1.8*.012**2/.90+.00024)*2.5/.012+.012*3/.90),
 C(3,'The gap between concepts can be 75-77 or 81-71.'),
 N(I(t=>.24/3*exp(-.12*(12-t)/3),0,12)),N(24*3.2*.85-32-14-12/.8),
 C(1,'Different algorithms can still share defective measurements.'),
 N(5*Array.from({length:50},(_,k)=>k).find(k=>.97**(61+4*k)<=.05)!),N(maxInt(v=>v*.0025<=.21&&v<=90&&480/v+1.2<=7.2)),
])
let rise=0
for(let i=0;i<200;i++)rise=.75*rise+.35
verify('capstone1',d,[
 C(3,'Central shaft readings can miss relative movement at the rim.'),
 N(R(T=>80*(T-80/240)-60,.7,2)),N(4*(Math.floor(24*60/(65+12+3))-1)),N(rise),
 C(0,'Inject stale completion with no new event and observe request acceptance directly.'),
 N(1.50-.18-Math.hypot(.84,.63)),N(.18+.04+.03+2*.02),C(1,'Only the variable endpoint delay remains in the time difference.'),
 N(12+4*36),C(2,'Absorbed power depends on coating and illumination as well as supply.'),
 N((180*12*45+48*45+240)/1000),N(180000*.0005-40),
 C(
   [
     [31, 70],
     [36, 84],
     [33, 78],
     [37, 86]
   ]
     .map(([a, p]) =>
       Number([a - 1, a + 1].every((t) => [p - 2, p + 2].every((w) => t >= 32 && w <= 80)))
     )
     .join('') === '0010'
     ? 3
     : -1,
   'Enumerate all error corners in degrees and tenths of a watt. Only B at 33° and 78 tenths of a watt survives every corner.'
 ),
 N(800*.004*1.6*.30),N(88*.65+(.35*(100-10*(7-4)))),
 C(1,'The service datums set the installed state to measure.'),
 N(.5-.05-.24-.08-.14),C(0,'The ramp travel determines whether the commanded speed is ever achievable.'),
 N(100*(1-.96*(1-.08*.10))),N(Array.from({length:101},(_,i)=>i).filter(i=>12*i>=420&&1+.20*i<=9).length),
])
