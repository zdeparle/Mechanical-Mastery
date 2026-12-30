import a from '../../src/degree/assess/computing/mid-a'
import b from '../../src/degree/assess/computing/mid-b'
import c from '../../src/degree/assess/computing/final-a'
import d from '../../src/degree/assess/computing/final-b'
import {verify,N,C,integral as I,root as R,PI,hypot} from './reference'
import {solve} from './vector'
import {strict as assert} from 'node:assert'

const count=(a:number,b:number,f:(i:number)=>boolean)=>Array.from({length:b-a+1},(_,i)=>a+i).filter(f).length
const [slope,offset]=solve([4,1,1.4],[9,1,2.9])
const Eknown=I(t=>40,0,.1)+I(t=>-20,0,.05)+I(t=>60,0,.15)
verify('Computing',a,[
 N(Math.floor(500_000/(40*30*1.5*7.8))-1),
 N((-4+6-4-3)/(15+15+20+30)),
 C(0,'Short-circuit evaluation isolates None from numeric finiteness checks. Zero and negative finite data remain legal.'),
 N((()=>{let x=0,n=0;while(Math.abs(98-8*x)>2.25&&n<30){x+=Math.min(2,Math.max(-2,(98-8*x)/16));n++}return n})()),
 C(2,'An actual nonzero conversion, legal zero and both invalid times identify all three target defects.'),
 N((2.3-offset)/slope),
 N(Math.min(...[-30,80].map(p=>Eknown+.2*p))),
 C(3,'Index −1 reads the last value, so the initial increment falsely closes the path.'),
 N(count(0,40,d=>[-3,3].every(e=>[-2,2].every(f=>d+e-f>10&&d+e-f<=30)))),
 C(1,'A residual magnitude of 28 N cannot satisfy the 0.10 N balance tolerance even when the numerical correction is small.'),
 N(R(p=>p*.75-240000*18e-3/60,0,200)),
 N(.75*.30+.25*.30+Math.abs((.75*2*2+.25*6*6-3*3)*.4/2))
])

let pressure=50, steps=0
while(Math.abs(pressure-92)>3&&steps++<20)pressure=Math.min(pressure+12,(pressure+92)/2)
const selected=Array.from({length:61},(_,i)=>i).filter(i=>i>=3&&i<58&&(i-3)%6===0)
verify('Computing',b,[
 C(3,'A 2 mm diameter has radius 0.001 m. One liter per minute is one cubic meter every 60000 seconds.'),
 N((selected.at(-1)!-selected[0])*2.5),
 N([47,48,49,52,68,70,71,72,74].filter(n=>![n-2,n-1,n,n+1,n+2].some(v=>v>=50&&v<=70)).length),
 N(pressure),
 C(1,'The list must exist independently of the raw input. A return outside the loop covers zero-length arrays.'),
 N(60-(66*.75+50*.25)),
 C(2,'The set intersection contains 0,10,40. The two unused observations can still be kept in their original files.'),
 N(.04*(2*PI)**2*(30-20)*(30+20)),
 N(45-4-5),
 C(0,'A zero target and state −16 give successive states +4, −1 and +0.25. The sign alternates while the magnitude decreases.'),
 N(12+(4+1)*2.5),
 N(Math.max(...Array.from({length:41},(_,i)=>i*.25).filter(x=>x-(10-x)===6).map(x=>x+(x-6))))
])
const [m,c0]=solve([21,7,52],[7,4,19])
const seq='1101001101'
const intervalError=(h:number)=>2*.008/(2*h)+3000*h*h/6
const t2=1, h1=4-(4-.5)*.75, h2=4-(4-.5)*.75**2
const exactRoot=(-2+Math.sqrt(544))/6,binWidth=3/8
verify('Computing',c,[
 N(R(x=>Math.abs(x-400)-Math.max(1.5,.005*Math.max(Math.abs(x),400)),400,500)),
 C(2,'The load location lies outside the convex support interval. The active-support algebraic solution is signed rather than compressive.'),
 N(18e-3*850*2.1e3*8/60),
 N(1+(Math.floor((exactRoot-1)/binWidth)+.5)*binWidth),
 C(0,'The secant between 0 and 0.20 for a quadratic is centered at 0.10, exceeding v(0.08) by 4 × 0.02.'),
 N(R(t=>h1+(h2-h1)*(t-t2)-2,1,2)),
 N((seq.match(/01/g)??[]).length),
 C(3,'The validation set selected the polynomial order, so only a separate unseen sweep can assess the frozen model independently.'),
 N(R(q=>Math.min(...[.25,-.25].flatMap(o=>[.5,-.5].map(i=>(q+o)/(50+i))))-.92,30,60)),
 N((1000-3*80-2*25-2*30)/1000*100),
 C(1,'The final allowed move produced a residual equal to the accepted bound. Test this state before classifying it as unresolved.'),
 C(0,'The positive conjugate removes subtraction and gives an exact, dimensionally valid length.'),
 N(-Math.min(16+2,15)*-3),
 N(solve([1,1,2.4],[20,65,2.4*35])[1]),
 C(3,'Every residual is either −2 or +1. There is no zero in the specified range.'),
 N(Math.min(...[.01,.02,.04].map(intervalError))),
 N(R(x=>1.1+.03*(x-40)-2,40,80)-R(x=>1.3+.035*(x-40)-2,40,80)),
 C(2,'Inserting a positive or a negative missing value creates two different total signs with the same observed rows.'),
 N(.1*(1+1.3+1.5)),
 N(7.1-(m*3+c0))
])

const times=[0,2,5,6,10], pos=[0,6,15,11,21]
const speeds=times.slice(1).map((t,i)=>Math.abs((pos[i+1]-pos[i])/(t-times[i])))
const peak=speeds.indexOf(Math.max(...speeds))
const floatTerms=[10**16,1,1,1,-(10**16),2]
const exactTerms=floatTerms.map(a=>BigInt(a))
const observed=[52,51,50,55,null,54,52,53,47]
const b0=R(b=>(3-b)+2*(3-2*b)+3*(6-3*b),0,5)
verify('Computing',d,[
 N(floatTerms.reduce((a,b)=>a+b,0)-Number(exactTerms.reduce((a,b)=>a+b,0n))),
 C(1,'Increasing the second reading by 0.020 N and decreasing the first by the same amount increases the inferred Y by 40 N.'),
 N(.12*(1500-600)*PI/30/.75+2),
 N(Math.ceil(Math.log2(96*.25/(2*.05)))),
 C(0,'A fourfold error ratio under two successive halvings gives an observed convergence exponent of two.'),
 N(12*(-.5)**3),
 N((times[peak]+times[peak+1])/2),
 C(3,'The repeated pattern contains an even curvature-like component. Direction dependence would require a difference between sweeps.'),
 N(observed.findIndex((_,i)=>i>=2&&observed.slice(i-2,i+1).every(v=>v!==null&&v>50))),
 N(I(t=>100+40*t,0,2)+I(t=>180-40*t/3,0,3)-620),
 C(2,'The maximum norm bound is equivalent to both independent per-axis comparisons. A sum or mean changes the pass set.'),
 C(1,'The length allowance rescales with units but the ratio is invariant.'),
 N(R(x=>x*.8*.9-540,0,1000)),
 N(R(f=>f*.8-.3*500-30,0,500)),
 C(0,'The first midpoint is 3 with the same sign as at zero. The double root at 2 is lost after the first update.'),
 N(I(x=>10+1000*x,0,.02)+I(x=>30+20*(x-.02)/.03,.02,.05)+I(x=>50+30*(x-.05)/.04,.05,.01)),
 N(R(x=>18+4*(x-2)-26,2,5)),
 C(3,'Endpoint selection among conflicting duplicate readings changes the two adjacent interval areas. The file needs a justified conflict resolution.'),
 N(solve([1,1,1.84],[1,.5,1.93])[0]),
 N(hypot(5-2*b0,7-4*b0)/Math.sqrt(2))
])
const python=[a,b,c,d].flatMap(p=>p.questions.flatMap(r=>r.task.solution)).filter(s=>'program' in s)
assert.equal(python.length,36)
console.log('Computing',python.length,'authored Python examples')
