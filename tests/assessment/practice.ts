import a from '../../src/degree/assess/practice/mid-a'
import b from '../../src/degree/assess/practice/mid-b'
import c from '../../src/degree/assess/practice/final-a'
import d from '../../src/degree/assess/practice/final-b'
import {C,N,root as R,verify,exp} from './reference'
const pv=(rate:number,...flows:number[])=>flows.reduce((s,c,i)=>s+c/(1+rate)**i,0)
const series=(r:number,n:number)=>pv(r,0,...Array(n).fill(1))
const first=(test:(n:number)=>boolean)=>{
 for(let n=1;n<=1000;n++)if(test(n))return n
 throw Error('No qualifying whole count')
}
verify('practice',a,[
 N(7*1000+1200),C(2,'Two periods of the square root of 1.10 reproduce the annual factor.'),
 N(pv(.08,0,0,0,1800,1800,1800,1800)),N(pv(.1,24000,1800,1800,1800,-2200)/series(.1,4)),
 C(1,'B is worth 800 more in year one after accumulating the extra outlay.'),
 N(R(r=>1.025*(1+r/100)-1.09,0,10)),N((42000-18000)*.75+.25*8000),
 C(0,'Only additional consumables differ at the organizational boundary.'),
 N(R(i=>pv(i/100,-6000,0,7260),1,15)),N(pv(.1,0,1200,1400,1600,1800)),
 C(3,'The final units have different ages and must carry their actual residual credits.'),
 N(pv(.1,-5000,2100,2100,2100)),
])
verify('practice',b,[
 C(3,'Capacity times yield is 825 on A and 945 on B.'),
 N(R(p=>pv(.03,-100,0,0,0,100+p),0,20)),
 N(pv(.08,0,4000,4160,4326.4)),C(0,'A full repeat chain converts either annual charge to the same number of payments.'),
 N(R(i=>pv(i/100,-10000,4000,7700),0,25)),C(2,'General purchasing-power growth is absent from both quantities.'),
 N(11000+.2*(30000-16000-11000)),N(14/.8+840/560-2*(1/.8-1)),
 C(1,'The nominal growth cancels all but the initial discount.'),
 N(pv(.08,9000,0,0,9000,0,-3000)),N(5000*(1.08/1.02)**3*.95**3),
 N(pv(.1,6000,0,0,-6000)),
])
const aValue=Math.min(...[.6*3+.4*9,.6*5+.4*5.5])-(.6*Math.min(3,5)+.4*Math.min(9,5.5))
verify('practice',c,[
 N(18000*.08+5000+2600),C(1,'Even at maximum capacity forming costs 700 more.'),
 N(25000-4000-3000),N((100*(14*.30+1.2)+80*.3*3)/80),
 C(3,'Inspected installed quantity is the common service.'),
 N(Array.from({length:15},(_,b)=>b).filter(b=>Math.max(Math.max(8,b+3)+3,b+3+6)+4===15).at(-1)!),N(R(v=>v*exp(.005*30)-18000,10000,18000)),
 C(
   [
     ['A', 50000, 0],
     ['A', 50000, 0],
     ['A', 41000, 1],
     ['B', 50000, 0],
     ['A', 49000, 0]
   ]
     .filter(([v]) => v === 'A')
     .map(([, n, f]) => (f ? 'F' : Number(n) >= 50000 ? 'P' : 'I'))
     .sort()
     .join('') === 'FIPP'
     ? 0
     : -1,
   'Filter by tested revision before classifying endpoints. A has one observed failure and three intact traces, only two of which reach the endpoint.'
 ),
 N((900*1.06**2+900*1.06-250)/1.06**2),
 C(2,'Yield evidence fails for the pilot and updated equipment is untested.'),
 N(pv(.1,18000,2000,3300-11000)/series(.1,2)),
 C(0,'Reviewing the sequence reveals its actual minimum at the fourth point.'),
 N(pv(.08,-12000,5000,5000,5000)),N(1000*aValue),
 C(3,'Deflating the cash amounts preserves supplier changes in excess of inflation.'),
 N(1+((11-8)-(9.4-7))/(8-7)),N(.7*12000+9000+4000+2000*.7),
 C(
   (() => {
     let out = 0,
       n = 0,
       gross = 0
     while (out < 980) {
       const use = Math.min(320, 980 - out)
       n++
       gross += 20 + use
       out += use
     }
     return gross === 1060 && 200 * n + gross === 1860
   })()
     ? 1
     : -1,
   'Consume cartridges successively until the service target is reached. Input totals 340 + 340 + 340 + 40 L and the burden is 1860 hundredths of a kilogram.'
 ),
 N(R(p=>(1-p/100)**40-.05,0,30)),N(30000/series(.08,5)),
])
const policies=(guessLow:number,guessHigh:number)=>{
 const low=[4000,1000],high=[3000,7000]
 return .5*(.8*low[guessLow]+.2*low[guessHigh]+.8*high[guessHigh]+.2*high[guessLow])
}
const policyValue=Math.max(...[0,1].flatMap(i=>[0,1].map(j=>policies(i,j))))-Math.max(policies(0,0),policies(1,1))
const annualCosts=[9700,7100,5000].map((sale,j)=>{
 const operating=[1300,1600,2700].slice(0,j+1)
 operating[j]-=sale
 return pv(.1,12000,...operating)/series(.1,j+1)
})
verify('practice',d,[
 C(2,'The time-zero difference must equal the net outlay after selling today.'),
 N(policyValue),N((300*9-1900+1100)-(300*5+300)),N(pv(.05,-48000,18000,18000,18000)),
 C(0,'Each has a lower quantity on one dimension and a higher quantity on the other.'),
 N(R(v=>pv(.1,2000,2200,v)-7500,0,9000)),
 N(Math.min(Math.max(3+5,3+5+1),Math.max(5+1,5+3+5))+2),
 C(3,'First payment is at two and factor location is one period before that.'),
 N(first(n=>.98**n<=.05)),C(1,'Changed equipment invalidates direct inference of the witnessed result.'),
 N(21000/series(.06,4)*series(.06,12)),N(Math.min(...annualCosts)),
 C(0,'The polynomial has two positive accumulation-factor roots and positive worth in between.'),
 N(140000-105000-12000),N(pv(.0815,0,0,0,0,12000*1.03**4)),
 C(
   first((t) => t >= 10 && t - 5 >= 7 && t - 5 >= 13) -
     first((t) => t >= 15 && t - 5 >= 7 && t - 5 >= 8) ===
     3
     ? 3
     : -1,
   'Scan integer dates for the first review that permits both prerequisites and the validation duration. The two earliest dates are 15 and 18.'
 ),
 N(12000+2000*.75),C(2,'Preserving the original action supplies a lower bound on expected gross payoff.'),
 N(first(n=>36+.7*n<2.5*n)),N(R(h=>h*3.2*.15-480-1200,0,8760)),
])
