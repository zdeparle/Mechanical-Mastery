import a from '../../src/degree/assess/heat/mid-a'
import b from '../../src/degree/assess/heat/mid-b'
import c from '../../src/degree/assess/heat/final-a'
import d from '../../src/degree/assess/heat/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,exp} from './reference'
const {cosh,tanh}=Math
const sig=5.67e-8
verify('Thermal',a,[
 N(.06*(900+.80*sig*I(t=>4*t**3,290,360))),
 N(R(r=>48*(.004/.8+.003/.30+r)/.020-42,0,.1)),
 C(0,'Integrated source flux increases linearly from zero at the insulated wall. A negative gradient is required everywhere farther right.'),
 N(100*I(x=>cosh(20*(.05-x))/cosh(1),0,.05)/.05),
 C(3,'The solution lies between the initial and steady temperatures for every strictly positive finite time.'),
 N(R(t=>1-2*(1.2e-5*t/4e-6)*(1+1800*.002/12),0,.2)),
 N((.030*45*1500)/45),
 C(2,'In a vanishingly thin interface with no generation the signed flux entering equals that leaving. Ideal contact gives a common temperature.'),
 N(R(t=>15-2*(t-60)-3*(t-30)-(t-20),20,80)),
 C(1,'At equal overall temperature drop the two paths carry amounts proportional to one and three quarters respectively.'),
 N(I(t=>900/(180-6*(t-25)),25,45)),
 N(I(()=>.30*25*12*2,0,sqrt(.8)))
])
verify('Thermal',b,[
 C(1,'Equal opposing temperature profiles at a mirror cut have an odd normal derivative that must vanish.'),
 N(60/I(r=>1/(2*PI*.055*r*2),.010,.035)),
 N(R(x=>2e6*x*.001/4-((50-30)/.020+2e6*.020/8),0,20)),
 C(2,'At equal mL the temperature profile versus fractional length is invariant. Its base gradient is inversely proportional to length, so heat rate halves while efficiency stays fixed.'),
 N(R(d=>75*(PI*d**3/6)/(PI*d**2)/.60-.05,.0001,.01)*1000),
 C(0,'The rear coordinate is only .4 of the penetration measure. A reflecting boundary can affect a finite wall.'),
 N(.664*sqrt(4*.50/1.6e-5)*Math.cbrt(.729)*.028*.25*40),
 C(3,'The fractional conductance gain at the outside exceeds the extra logarithmic resistance below the specified radius.'),
 N(R(l=>9*tanh(38*l/1000)-8.10,0,1000)),
 N(R(t=>t*.60/1.5**2-40,0,500)),
 N(R(q=>(q/(.75*64))**2-4.5/2,0,150)),
 N((4000-.010*1.2e6)/40)
])
verify('Thermal',c,[
 C(3,'A constant enthalpy gain per length yields a linear bulk trend, and the constant flux requires a constant local overtemperature.'),
 N(R(v=>.10*v*v-9.81*.0032*.60*30,0,10)),
 N(I(x=>40e-6*4e6*(1+x/.2),0,.2)-36),
 N(R(f=>.50*(1-f)-.30*(1-.40),0,1)),
 C(1,'A decrease of the output with temperature raises net heating for a positive perturbation, reinforcing it.'),
 N(R(t=>((t-24*.25)/2+(t-24*.25)/3)-24,0,100)),
 N(I(q=>1/(40+q*(1/1200-1/1600)),0,96000)),
 C(2,'A flux integral across dissimilar layers produces a sum of thickness over conductivity terms with one common rate.'),
 N(.80*.0060+2e-5*120),
 C(0,'The junction is upstream of the thermal path to the measured case. A bound on that path and its heat rate is missing.'),
 N(30*40*((.025-.003)+.75*.060)-30*40*.025),
 C(1,'One third of mass passes through the outer region because its speed is half that in the equal-area core.'),
 N(R(g=>20+40*exp(-90*g/1800)-35,0,100)),
 N(R(g=>g+.75*(sig*340**4-g)-900,0,3000)),
 C(2,'Equal nontrivial temperature fractions require 3/√5=9/√t in this half-space model.'),
 N(.08*(.65*(2200+4.2*15)+.35*4.2*15)),
 C(0,'The antiderivative is proportional to the square root of distance. Both intervals gain one unit in that coordinate, giving equal totals and an inverse length ratio of means.'),
 N(.59*sqrt(sqrt(6.25e8))*.028*.30*20),
 N(R(T=>2*(T-25)-3*(115-T),25,115)),
 N(R(h=>.12*(30*h+.75*sig*(330**4-300**4))-40,0,20))
])
verify('Thermal',d,[
 N(R(l=>25+70*2**(-(l+3.60)/3.60)-40,0,15)),
 C(0,'The buoyancy perturbation is downward because the wall-adjacent density excess is positive. Balancing momentum scales does not enforce a zero thermal gradient.'),
 N((.8/(1-.2*.6)-.5/(1-.5*.6))*.4*sig*(550**4-350**4)),
 C(2,'At the left boundary outward heat points toward decreasing x. Fourier conduction then has a positive slope.'),
 N(R(m=>m*4.18*12-.030*2280-.030*4.2*10,0,30)),
 C(1,'Parallel ends would change their temperature gap from 90 to −15 K, requiring the local hot and cold curves to cross.'),
 N(R(r=>36/6+36/(1.25+r)-18,0,10)),
 N(R(q=>{const j=q/(1000*.050);return 3-j/.010-j*.0004/2e-6},0,5)),
 C(3,'Whole-wall outgoing heat of three leaves a storage imbalance of one half per unit area in kilowatts.'),
 N(I(t=>1200/(120-4*(t-25)),25,65-120*.15)),
 N(R(l=>20+80/cosh(l*25/1000)-60,0,200)),
 C(1,'At doubled height the fractional increase in Nusselt number is smaller than the rise in its definition length.'),
 N(20/.25),
 C(2,'Exchange reciprocity with the small sensor leaves the rest of the enclosure viewing itself.'),
 N(R(t=>t+(23-t)*.711156-38,38,150)),
 N(6*I(u=>4*u*u,0,1.2**.25)/I(u=>4*u*u,0,.4**.25)),
 C(0,'For h proportional to x to the minus one half the local value at the trailing edge is half the integrated average.'),
 N(R(t=>(t-12000/1500-18)*.04*3600-1.2*PI*.025*12000,18,100)),
 N(R(v=>v*.08*(.024-.009)-.025*.001,0,1)),
 N(R(r=>Math.max(...[60,62].flatMap(t=>[28,32].map(p=>t+p*r)))-85,0,4))
])
