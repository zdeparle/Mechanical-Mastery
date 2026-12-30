import a from '../../src/degree/assess/energy/mid-a'
import b from '../../src/degree/assess/energy/mid-b'
import c from '../../src/degree/assess/energy/final-a'
import d from '../../src/degree/assess/energy/final-b'
import {C,N,root as R,integral as I,verify} from './reference'

const bins=(loads:number[],hours:number[],cap:number)=>loads.reduce((s,q,j)=>s+hours[j]*Math.max(0,q-cap),0)
const oxygen=(carbon:number,hydrogen:number)=>carbon+hydrogen/4
const rank=(mdot:number)=>Math.min(480-mdot*1900/20-235,480-mdot*2600/20-175)
verify('energy',a,[
 N(100*(3*390+5*180-8*20-2*4)/(400*10)),
 N(70/(2+.7+(oxygen(2,6)+.7)*3.76)),C(3,'The pointwise integral falls below a constant upper-end factor.'),
 N(5*.16*95+5*.10*15),N(1.05*((1250-610)-(836-310))),
 C(1,'Both boiler and reheat sections supply energy from outside the cycle.'),N(R(rank,0,10)),
 C(0,'A permutation does not change the sorted values but can place a peak before charging.'),
 N(100-100*(5.1-4.2)/5.1),N(295*(4.56-(1.8+2.6))),
 C(
   ((w) => w(1.8) < w(1.5) && 1 - 1 / 1.8 > 1 - 1 / 1.5)((x: number) => (900 - 400 * x) * (1 - 1 / x))
     ? 2
     : -1,
   'Using the ideal-cycle thermal efficiency, multiply the heating interval by 1 − 1/x. The two net temperature equivalents are 100 and 80 K.'
 ),
 N(R(b=>(6.5*260+b*2810)/(6.5+b)-860,0,10)),
])
verify('energy',b,[
 C(3,'Only common cooling demand and a common purchase boundary permit ranking the alternatives.'),
 N(100*.25*3/oxygen(3,8)),N(I(t=>8*(1-300/t),330,420)),
 C(1,'A flow below the measured limit cannot be certified by interpolation.'),
 N((26*485-26*310-150)*.00095-.180),N(100*(1-(2420-160)/3890)),
 C(2,'Internal transfers cancel when summing energy balances.'),
 N(90*(1-300/600)-90*(1-300/450)),
 N(R(q=>q*Math.sqrt(363/300)/.88-12,0,20)),
 C(
   [
     [680, 720],
     [660, 750],
     [680, 700],
     [640, 780]
   ]
     .filter(([h, c]) => 3 * h + 2 * c === 3 * 760 + 2 * 600 && Math.min(760 - c, h - 600) >= 20)
     .flat()
     .join(',') === '680,720'
     ? 0
     : -1,
   'Only one candidate conserves the capacity-weighted temperature sum while maintaining both counterflow terminal differences at or above 20 K.'
 ),
 N(R(w=>(3300-w-180)/2350-.9,0,1500)),N(100*(41+21-3.5)/130),
])
const q=R(q=>36-.12*q*q-14-.1*q*q,5,14)
verify('energy',c,[
 N(R(df=>((df+1000)-320/.4)*.90-270,-100,500)),
 C(3,'The throttle holds enthalpy at 245, one quarter above the liquid boundary.'),
 N((9*2+18)/(2*2.5+5+6)),N(2*(63-39-.005*50)),
 C(1,'Chronology and temperatures constrain any actual heat recovery.'),
 N(.8*.96*Math.min(150,2*90)),N(10+24+24/48*(52-48)),
 C(2,'Half the flow and half the head yield a quarter of the original power.'),
 N(100*(70-300*70/350)/70),C(0,'No passive thermal path can raise 58 degree supply to 70.'),
 N(q*(14+.10*q*q)*9.81/.60/1000),C(2,'353 kW avoided at a boiler less 150 kW added for electricity gives 203 saved.'),
 N((30*288*145*.96)/320-80),N(160*(45/160-45/180)),
 C(1,'All flow traverses the first stage but the bleed never reaches the second impeller.'),
 N(24+(18-3-10)),N((15*(540-235-20)-2.5*1800)/15),
 C(3,'If the all-vapor result is supersaturated, the mixture needs a liquid-water ledger.'),
 N(R(p=>(p*.75/180)*1000*4*16-40-760,0,10)),N(300*(1/.8-1/(3*.4))),
])
verify('energy',d,[
 C(1,'Credited output includes 240 net electricity plus 150 useful heat only.'),
 N(.90*(410-260)/(450-410)),N(bins([40,85,120,175],[9,6,5,4],100)),
 N(R(t=>16+.4*t-(12-.6*t),-15,10)),
 C(3,'Each total mass equals dry mass multiplied by one plus its humidity ratio.'),
 N(1.05*(oxygen(1,4)*.60+oxygen(2,6)*.40)/.21),N(R(m=>m*.90*4*30/3600-240,0,1e5)),
 C(0,'The steady outgoing work carries the fluid availability drop and entropy generation is zero.'),
 N(100*(4+3)/32),C(2,'The ranking boundary requires seasonal heat and complete electricity on matched loads.'),
 N(R(v=>(v/100)**2*(45-.08*(1000/v)**2)-19,20,100)),
 N(bins([100,300,160],[2,2,2],240)/.8),C(1,'The outlet is the ideal state plus the 15 percent shortfall in enthalpy drop.'),
 N(720/(50*4+10*3+720-50*12+10*3)),N(430-12+.75*(720-4)),
 C(0,'The energy inventory permits continuous 90 kW but a 60 kW deficit remains.'),
 N(R(r=>51+(150-51)*r/100*.28-4-66.8,0,100)),C(3,'A control volume at the evaporator excludes subsequent outside warming.'),
 N(R(m=>100*(m/108+.008)/(.622+m/108+.008)-2,0,1)),
 N(R(r=>180*r+120-600,0,5)),
])
