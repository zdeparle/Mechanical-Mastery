import a from '../../src/degree/assess/statistics/mid-a'
import b from '../../src/degree/assess/statistics/mid-b'
import c from '../../src/degree/assess/statistics/final-a'
import d from '../../src/degree/assess/statistics/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,exp,sin} from './reference'
import {solve} from './vector'
const sum=(x:number[])=>x.reduce((s,v)=>s+v,0)
const normal=(x:number)=>I(t=>exp(-t*t/2)/sqrt(2*PI),-12,x)
const rounded=(x:number,n:number)=>Number(x.toFixed(n))
const counts=Array.from({length:1000},(_,i)=>i+1)
const first=(test:(k:number)=>boolean)=>counts.find(test)!
const facts=(n:number):number=>n<2?1:n*facts(n-1)
const choose=(n:number,k:number)=>facts(n)/(facts(n-k)*facts(k))
verify('Statistics',a,[
 N(sqrt(.7*(400+4)+.3*(900+9)-23**2)),
 C(2,'P(A | B) = (.60+.30-.72)/.30 = .60. Both events occur on .18 of orders.'),
 N(100*(9400*.10*.15+600*.40*.50)/10000),
 N(100*I(x=>6*x*(1-x),0,.25)),
 N(sqrt(.36*16+.16*36-.48*12)),
 C(0,'The independent unit is the casting. Equal weighting applies to the per-draw means, including repeated draws of a casting.'),
 N(100*R(p=>60*(p-.05)**2-1.96**2*p*(1-p),.05,.9)),
 N(100*3*(4/12)*(3/11)*(8/10)),
 C(3,'The constant-hazard model makes survival over the next interval independent of time already survived.'),
 N(I(y=>y,0,1.5)/I(()=>1,0,1.5)),
 N(sqrt((36*144-36*35*144/99)/36**2)),
 C(1,'Two independent fixed-sample procedures both cover on a proportion 0.95 × 0.95 of repetitions.')
])
const pos=[-3,1,1,5]
const T=PI/6
verify('Statistics',b,[
 C(3,'Corrected results must be 20 and 80 at both endpoints. Only subtracting 2 from A and dividing B by 1.10 satisfies all four values.'),
 N(100*380/(380+576)),
 N(sum([3,4,5,6].map(k=>(k-2)*choose(6,k)*.15**k*.85**(6-k)))),
 N(100*I(t=>2*t/250000*exp(-t*t/250000),400,500)/exp(-.25)),
 C(1,'Integrating u³ on [−1,1] gives zero. The corresponding second integral contains 4u² and is strictly positive.'),
 N(sqrt((30*9+6*5*4*.4*9)/900)),
 N(R(s=>9*.18**2/s**2-2.70,.05,2)),
 N(sqrt((sum(pos.map(x=>x*x))-sum(pos)**2/4)/3)),
 C(0,'At least one trial occurs. For a success probability approaching one, the mean index must tend to one.'),
 N(1000*Math.hypot(.004*sin(T),(.0015/.0002)*(2*sin(T+.0001)-2*sin(T-.0001)))),
 C(2,'With zero-count mass above .8, discreteness is material and the complete binomial model is known.'),
 // Enumerate four independent ±0.80 errors. Their mean-square error uses only their first two moments.
 N(sqrt((.6-2*.4)**2*.0625+(.6-.4)**2*.25+.6**2*.375+(.6+.4)**2*.25+(.6+2*.4)**2*.0625))
])
const [intercept,slope]=solve([12,60,1],[60,390,8])
verify('Statistics',c,[
 N(100*rounded(normal(18-1.645-16),4)),
 C(0,'The target is the mean of 18 independent contrasts. The two means from each motor can covary, and different repeat counts preclude pooling as an equal-motor estimator.'),
 N(2.34+.35*(2.34-2.10)/.40),
 N((.20-.075)**2/(.15*.85*(1/120+1/80))),
 N(21+2.228*.60*sqrt(1+intercept+8*slope)),
 C(1,'Taking the covariance of the two group-dependent rates yields a positive multiple of the product of their increases.'),
 N(solve([10/4,4/2,25/2],[4/2,5,7])[0]),
 N(100*sum(counts.slice(1,18).map(k=>exp(-.6)*.6**k/facts(k)))),
 C(3,'Variances of pair differences are 2 within a batch and 10 across batches of a supplier. Each reading has variance 14, hence covariances 13 and 9.'),
 N((24+20-16-18)/2),
 N(I(v=>12/v,2,5)/3),
 C(2,'A size-.05 null is not rejected. Values above the positive assembly tolerance remain in the interval.'),
 N(R(rho=>36+64+2*rho*6*8-10.8**2,-1,1)),
 N(R(lo=>(4.2-lo)*3/3-2.306,-2,5)),
 C(0,'The mean variance uses the double sum of autocovariances. Clustered measurements are not independent draws.'),
 C(1,'Six grouped probabilities have dimension five before fitting and four residual dimensions after one fit.'),
 N(R(lo=>(4.50-lo)*sqrt(12)/.36-1.796,3,5)),
 N(sqrt((36/16)/144)),
 C(2,'Selecting the lowest observed validation error optimizes on validation noise as well. Fresh cases break the link.'),
 N(first(k=>2*sqrt(9/(4*k))<=.8))
])
const X2=sum([94,54,32,20].map((x,i)=>{const model=[100,60,30,10][i]; return (x-model)**2/model}))
verify('Statistics',d,[
 C(3,'The union-bound guarantee is twelve times the individual size under arbitrary dependence.'),
 N(R(upper=>(upper-42+38)/Math.hypot(8/4,5/5)-2.07,4,20)),
 N(100*10/X2),
 C(1,'Changing outcomes for unreturned units leaves all sampled records unchanged but alters the population target.'),
 N(17.2-(14-6*1.5+9*1.5)),
 N(100/(5*4)),
 C(2,'Only (10,30) violates the schedule. Its separate temperature contrast gives three independent columns.'),
 N((5*(60**2+64**2+68**2)-15*64**2)/2/(96/12)),
 N(first(k=>1-.80**k>=.95)),
 C(0,'Balanced within-batch allocation cancels the nuisance shift before averaging.'),
 N(100*(1-rounded(normal(1.5),5)+rounded(normal(-2),5))),
 N(first(n=>1.20-1.645*sqrt(7/n)>=1.282*sqrt(7/n))),
 C(3,'The error difference is independent of the common offset even if its spread is not known.'),
 N(sqrt(sum([18,132,10,240].map((x,i)=>{const expected=[10.5,139.5,17.5,232.5][i];return (x-expected)**2/expected})))),
 N(100*(1-rounded(normal(1.5),4))),
 C(1,'Equal conditioned group sizes leave only two allocations of a single event. Each has probability half.'),
 N(first(n=>.15+1.96*3/sqrt(n)<=.75)),
 N(R(f=>50+2*f*50/25-86,0,20)),
 N(R(s=>.10+4*s*s-.82,0,1)),
 C(2,'The intrinsic reversals are −4 and +4 seconds. Low A at high B is the observed best and needs confirmation.')
])
