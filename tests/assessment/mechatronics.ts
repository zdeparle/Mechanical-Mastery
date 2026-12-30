import a from '../../src/degree/assess/mechatronics/mid-a'
import b from '../../src/degree/assess/mechatronics/mid-b'
import c from '../../src/degree/assess/mechatronics/final-a'
import d from '../../src/degree/assess/mechatronics/final-b'
import {C,N,root as R,verify,PI,exp} from './reference'
import {solve} from './vector'

const change=(start:number,end:number,mod:number)=>(end-start+1.5*mod)%mod-.5*mod
const cycle=['00','01','11','10']
const codes='00 01 11 01 00 10 11 01'.split(' ').map(q=>cycle.indexOf(q))
let count=0
for(let i=1;i<codes.length;i++)count+=change(codes[i-1],codes[i],4)
const top=Array.from({length:2000},(_,i)=>i).find(n=>48e6/12/(n+1)===2500)!
verify('mechatronics',a,[
 N(23-(21100-18400)/(2400*15)*360),N(top),
 C(
   [-1, 1]
     .flatMap((d) =>
       [1, 2].flatMap((a) =>
         [1, 2].flatMap((b) =>
           [1, 2]
             .filter((c) =>
               [a, a + b, a + b + c].every(
                 (n, i) => ['00', '10', '11', '01'][(10 + d * n) % 4] === ['10', '01', '11'][i]
               )
             )
             .map((c) => d * (a + b + c))
         )
       )
     )
     .join(',') === '-4'
     ? 3
     : -1,
   'Enumerate both directions and one or two actual edges per interval. The only feasible history takes one, two and one negative counts.'
 ),
 N(R(t=>2.4*exp(-t*1e-6/(15000*40e-12))-.0012,0,20)),
 C(1,'The time interval must include waiting both before and after transmission.'),
 N((3**2*1.2+.004*3*500+.08*100*3)/3),N(R(p=>24*p/100-24*(1-p/100)-9-1.5*2,0,100)),
 C(2,'A motor reference can agree with target despite downstream rotational play.'),
 N(change(27,4071,4096)/2600*2400),N(R(t=>240/(250*t)-.6,.1,10)),
 C(0,'The +6 V resistive drop implies +3 A. The shaft delivers 33 W to the machine, covering 18 W loss plus 15 W electrical export.'),
 N(12/.0015*.6/20000),
])
let time=45
while(time!==45+8*Math.ceil(time/25))time=45+8*Math.ceil(time/25)
verify('mechatronics',b,[
 C(1,'A synchronized datum reading spans the needed coordinate at exposure time.'),N(time),
 N(count*360/(4*150)),C(0,'Sampling folds 830 Hz to 1000-830 and 1200-830 Hz.'),
 N(Math.max(...[2,3].map(x=>818-806.5-x))),
 N(R(t=>1.6*(t+.03)/.06+240*.06-20,-.03,5*.06-.03)),
 C(
   [
     [36, -16],
     [10, 10]
   ]
     .map((p) => {
       let v = 256
       return Math.sqrt(Math.max(v, ...p.map((w) => (v += (2 * 0.05 * w) / 0.025)))).toFixed(2)
     })
     .join(',') === '20.00,18.33'
     ? 2
     : -1,
   'Integrate both histories in squared volts. A visits 256, 400, 336 while B visits 256, 296, 336.'
 ),
 N(R(t=>9+12+(50+30)*t-65,0,2)),
 C(3,'First three adjacent high readings begin at index four and end at six.'),
 N(Math.min(...[[-.2,.1],[.35,3.15]].map(([v,b])=>(b-1.4)/v))),
 N(.5*50-.04*50-.004*50*45),
 N(R(v=>.006*(v*v-400)+.4-1.6,20,30)),
])
const clip=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v))
const raw=1.5*3+2
const applied=clip(clip(raw,-4,4),1-1,1+1)
const retained=Array.from({length:8},(_,i)=>i).slice(-3)
verify('mechatronics',c,[
 N(.00006*(2/.02*4)+3*2*.02/4),
 C(2,'The even part of opposite records isolates the offset.'),
 N(2+.2*3+.4*(applied-raw)),N(R(t=>400*(t-2*.5)+.5*.5*400*2-280,1,2)),
 C(3,'Maximum record is the budget less both hard errors.'),
 N(-2+80*(.006+.5*80/2000)),N(change(4294967120,224,2**32)/4),
 C(1,'An invalid frame and an equality both reset. The final run therefore starts at five.'),
 N((1/900+1/900+1/900)*60/(.003+.004+.005)),
 C(0,'The lowest possible peak of 0.16 is already excessive.'),
 N(R(v=>Math.log(v/1750)+3,1,1750)),
 C(1,'The integral of loss fixes mean heating. Its time distribution affects the maximum.'),
 N(8.2-retained[0]),N(solve([82,1,.95],[-38,1,.35])[0]),
 C(3,'Positive headroom divided by larger resistance gives smaller current.'),
 N(R(i=>i+2*(-.3)+.4-1.8,-4,4)),N(R(p=>(18*(1-p/100)-9)/.9-2,0,100)),
 C(2,'The commanded finite acceleration jump calls for an unavailable jump in current.'),
 N(45.3-110*.002-45),N(R(di=>Math.max(6*1.4+1.5*18/6,6*2+1.5*6/6)+.004*di+1-18,0,2000)),
])
let state=1,output=0,peak=0
for(const e of [2,.5,-1]){
 const r=2*e+state
 output=clip(r,-3,3)
 if((r-output)*e<=0)state+=.5*e
}
for(let i=0;i<150;i++)peak=.6*(peak*.5)+24
verify('mechatronics',d,[
 C(3,'Input torque times input speed times efficiency equals output power.'),
 N(solve([1,1,.56-.006*30],[1,-1,-.28+.006*30])[1]),
 N(2*PI*120000/(2*8*4096)),N(output),C(1,'An interior extremum of a differentiable polynomial has zero slope.'),
 N((4*500+140)/1000),N(12+.03*change(4090,18,4096)),
 C(0,'Use timestamps for sparse events and a timeout for lack of new information.'),
 N(Math.max(...[1,-1].flatMap(i=>[1,-1].flatMap(j=>[1,-1].map(k=>20*i+12*j+75*.4*k))))),
 C(2,'At sample B the position bound is exceeded, despite permissible age.'),
 N(-4+10*(1.8755-.6)/2),N(peak),
 C(
   [
     [101, 109, 1],
     [105, 108, 1],
     [108, 109.5, 0]
   ].filter(([s, a, ok]) => ok && a <= 110 && [-0.4, 0.4].every((d) => 110 - (s + d) <= 5.2))
     .length === 0
     ? 2
     : -1,
   'Evaluate both endpoint offsets for each valid record. The oldest possible ages are 9.4 and 5.4 ms. The only younger record fails validation.'
 ),
 N(.12*(Math.round(12.487/.04)-311)),N(7.6*(7.6-.12*90)/.8),
 C(
   ['timeout+7', 'reset', 'start8', 'index7'].reduce(
     (s, e) =>
       e.startsWith('timeout')
         ? 'fault'
         : s === 'fault' && e === 'reset'
           ? 'idle'
           : s === 'idle' && e.startsWith('start')
             ? e.slice(5)
             : e === 'index' + s
               ? 'referenced'
               : s,
     '7'
   ) === '8'
     ? 1
     : -1,
   'The four updates give Fault, Idle, Armed 8, Armed 8. Neither the stale edge nor reset supplies a valid reference.'
 ),
 N(1.60+.5*(8+16)/.002*.25/25000),
 C(0,'Matched angular and torque histories test whether the relative displacement changes with load.'),
 N(R(i=>.09*i/.045*(.6/2)**2-.72,0,10)),
 N(Math.min(...[40,-50,67,-62,55].map(v=>80-12-Math.abs(v)))),
])
