import a from '../../src/degree/assess/controls/mid-a'
import b from '../../src/degree/assess/controls/mid-b'
import c from '../../src/degree/assess/controls/final-a'
import d from '../../src/degree/assess/controls/final-b'
import {verify,N,C,root as R,sqrt,PI,hypot,exp,atan,sin} from './reference'
import {solve} from './vector'
const deg=PI/180
verify('Control',a,[
 N(solve([1,-4,-1.5],[3,1,6*(3-.2)])[0]),
 C(2,'The derivative of −bω|ω| on the negative branch is 2bω, equal to −6b.'),
 N(R(x=>5/2*(3-x)-x,0,4)),
 N(R(t=>exp(-(t-.08)/.25)-.02,.08,2)),
 C(1,"Removing the exact factor s gives Routh first column 1,2,−5. One sign change and one extracted zero supply the two counts."),
 N(R(k=>(-1)*1+k*4,0,2)),
 N(R(ms=>Math.min(40*deg-8*ms/1000,50*deg-20*ms/1000)-30*deg,0,40)),
 C(3,'A static load of 21 N exceeds 18 N by three and makes equilibrium impossible.'),
 N(R(v=>.080*(v-.08*60)/2-.002*60-.16,0,20)),
 C(0,'A second-coordinate initial condition grows while the first can remain identically zero.'),
 N(.30*2*6/(12*3)),
 N(R(k=>sqrt(8+k)-sqrt(8*k/5),1,100))
])
verify('Control',b,[
 C(1,'At 25 mm the sensor output is ten volts and the comparator residual vanishes.'),
 N((6*.00001-4.8*sin(.00001))/.00001),
 N(R(y=>y+3*.50*(y+.40),-1,1)),
 C(
   ((s) => {
     const g = (12 - 4 * s) / ((s + 1) * (s + 2) * (s + 6))
     return Math.abs(s * g) < 1e-5 && Math.abs(s * s * g + 4) < 1e-5 && 12 / (1 * 2 * 6) === 1
   })(1e8)
     ? 3
     : -1,
   'For a large positive real s, sG tends to zero while s²G tends to −4. The three decaying modes leave unit gain.'
 ),
 N(R(k=>7*14-8-k,0,200)),
 C(2,'The open-loop value at −3 is −2K/9, reaching −1 at K = 4.5.'),
 N(1+1),
 N(R(f=>(f+14)/4-5*(1-.2),0,6)),
 C(0,"Each half-step contributes an oscillatory term −cos(3t)/2 or −cos(3t−π)/2 after the second switch. They cancel exactly."),
 N(R(k=>36-4*(5+k),0,10)),
 N(R(db=>.40*1.60*10**(db/20)-1,0,20)),
 N(1000/((80*.10001+200*.10001**2-80*.09999-200*.09999**2)/.00002))
])
const z=R(z=>atan(15/z)-atan(z/15)-40*deg,.1,15)
const [l1,l2]=solve([1,0,15-3],[3,1,56-4])
if(l1!==12)throw new Error('observer trace')
verify('Control',c,[
 N(z),
 C(1,'The only discontinuous input enters the proportional branch and the integral derivative. The integral state is continuous.'),
 N(R(k=>6+3*k-4*9,0,20)),
 N(l2),
 C(3,'A continuous excursion can cross the error bound and return between consecutive logged samples.'),
 N(R(k=>.8-.4*k,0,8)),
 N(2/((.8*3.01**2-.8*2.99**2)/.02)),
 C(2,"An in-band value above 0.86 would force a nearest sample above 0.76. Values above 0.91 in the tail contradict its independent bound."),
 N(R(n=>2*(3+n)/7-1,0,5)),
 C(0,"Intersect the independent set {Q,R} with the released-configuration set {P,R}. The only shared record is R."),
 N(((t,w)=>100*(.95*(1-exp(-4*t)*(Math.cos(w*t)+4*sin(w*t)/w))-1))(R(t=>sin(sqrt(84)*t),.2,.5),sqrt(84))),
 C(2,'The two limit gains are 10 at DC and 1 at infinity. The lower pole supplies more lag than the zero recovers at crossover.'),
 N([1,2,1,-6,5].filter((s,i,a)=>i>0&&a[i-1]*s<0).length),
 N(1.5+.1*(4*2+6*(Math.min(5,3*2+1.5)-3*2-1.5))),
 C(1,'A real cubic with that pair and trace −10 would have a linear coefficient of 37 rather than the available 24.'),
 N(1/solve([-2,1,0],[-5,-3,-2]).reduce((sum,x)=>sum+x,0)),
 N((PI-126*deg-.012*18)/deg),
 C(3,'A similarity transformation from plant and estimate to plant and error leaves blocks with eigenvalues given by both pole pairs.'),
 N(hypot(...solve([.4,.8,.20],[-.8,.4,0]))+.040*hypot(.60,.80)/sqrt(.8)),
 N(hypot(3*sqrt(.2),-2*sqrt(.3),sqrt(.5)))
])
verify('Control',d,[
 C(1,'The high frequency slope ratio gives eighteen over two and the lower zero provides the leading phase.'),
 N(R(i=>3*(-.4)+i+.50-2.8,0,6)),
 N(solve([-1.6,-1,0],[2,-5,6])[0]),
 C(0,'The uncontrollable second row has only −5 on its diagonal in the open and closed systems.'),
 N(R(e=>-2*e-4*.30-6*e,-1,0)),
 N((.004*25+.12)/(.020*25+.50)),
 N(R(k=>exp(-.5)*(1+2*k/5)-2*k/5,0,20)),
 C(3,"For v₀ in mm/s the coefficient of the slow pole is (v₀+24)/3 mm. Only −24 mm/s makes it vanish."),
 N(hypot(...solve([1,2,-.12],[-2,1,0]))),
 C(2,'A clips. B has no clipping and uses equality at both allowed limits.'),
 N(R(t=>1-exp(-t/120)-.90,0,900)-R(t=>1-exp(-t/120)-.10,0,900)),
 N(R(k=>.08*k*hypot(1,5)/hypot(1,.20)-1,0,20)),
 C(
   [0.12, 0.83, 2.5].every((t) => {
     const y = (u: number) => (u * sin(3 * u)) / 6,
       h = 0.0001
     return Math.abs((y(t - h) - 2 * y(t) + y(t + h)) / (h * h) + 9 * y(t) - Math.cos(3 * t)) < 1e-6
   })
     ? 1
     : -1,
   'Direct substitution gives the cosine forcing. Both initial conditions on y vanish, and its values at successive positive sine crests have no upper bound.'
 ),
 N(R(k=>-1+2*k+6,-10,10)),
 N(7*(1+5)),
 C(3,"Immediate gain exceeds the integrator stability bound of two. For the split hold the Jury quantities are 2.20,0.90,0.45, all positive."),
 N(R(w=>60-w*hypot(8,w),0,20)),
 N([2,-1,1.5].reduce((i,e)=>{const v=2*e+i;return (v>4&&e>0)||(v< -4&&e<0)?i:i+.5*e},1)),
 C(0,"The two eigenvectors (1,−2) and (1,−3) project to 0 and −0.5 at a=0.50 but to 0.50 and 0.25 at a=0.25."),
 N(R(t=>.32+.040+6*t/2000-.45,0,200))
])
