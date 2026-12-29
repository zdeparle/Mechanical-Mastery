import a from '../../src/degree/assess/physics2/mid-a'
import b from '../../src/degree/assess/physics2/mid-b'
import c from '../../src/degree/assess/physics2/final-a'
import d from '../../src/degree/assess/physics2/final-b'
import {verify,N,C,integral as I,root as R,cos,sin,PI,hypot,exp,sqrt} from './reference'
import {dot,cross,solve} from './vector'
const eps=8.85e-12
const ddt=(f:(x:number)=>number,h=1e-5)=>(f(-2*h)-8*f(-h)+8*f(h)-f(2*h))/(12*h)
const V=(x:number,y:number)=>4*x*x-2*x*y+5*y
verify('Physics II',a,[
 N(I(x=>-9e9*2e-9/x**2,.1,.4)),
 C(2,'Zero exterior flux requires metal plus cavity charges to vanish. The two cavity charges sum to +1 nC, so metal charge must rise from −3 to −1 nC.'),
 N(-3*(V(0,2)-V(3,-1))),
 N(R(v=>4*(12-v)+2*(-6-v),-10,20)),
 N(-1e3*1.6/(.0002*.005*5e28*1.60e-19)),
 C(0,'KCL gives C dVnode/dt = (V − 2Vnode)/R. The fixed point and decay time are half the unloaded values.'),
 N(-4*cross([3,-2,1],[.2,.1,-.30])[2]),
 C(1,'Only the gradient term contributes to the signed sum q(E₀+ka) − q(E₀−ka). Both lever arms lie along the forces.'),
 N(.4*.5*I(x=>40*x-3,0,.3)),
 C(3,'Potential energy has positive x curvature and negative y curvature, giving one unstable direction.'),
 N(12*(1+.4*(5-1))),
 N(R(t=>4-6*exp(-t/40)-2,0,100))
])
const charge=(z:number)=>I(r=>(1-r)*4*PI*r*r,0,z)
const [va,vb]=solve([1.5,-.5,5],[-.5,1.75,2.5])
verify('Physics II',b,[
 C(3,'At x=2d the physical distances 2d and d give equal magnitudes in opposite directions.'),
 N(4*charge(.5)/charge(1)),
 N(sqrt(3*3+2*16*2/4)),
 C(1,'Source work is V times CV. The energy increase from CV²/2 to CV² leaves half of source work for the mechanical system.'),
 N(I(x=>4*4*1.8e-8*(1+(x/2)**2)/(.50e-6),0,2)),
 N((va-vb)/2),
 C(0,'The magnetic force on negative carriers points toward −y. The compensating electric force is +y and the electrostatic potential increases along +y.'),
 N(R(q=>8*(-.30)/.5**3+q*.2/.2**3,0,2)),
 N(6-I(u=>dot([6*u+3,4*u-1],[2,3]),0,1)),
 C(2,'A fixed voltage magnitude of six yields energies 36 × 4/6 and 36 × 5/9. Current must fall with increasing resistance.'),
 N(I(s=>10*exp(-.5-(1-s)),0,1)),
 N(cross([0,.6,.8],[.4,0,0])[2]*25*.003*2)
])
const arc=(r:number)=>I(t=>1e-7*3*cross([-r*sin(t),r*cos(t),0],[-r*cos(t),-r*sin(t),0])[2]/r**3,0,PI/2)
const flux=(a:number)=>I(u=>2*PI*u*(1-u*u),0,a)
const V2=(x:number,y:number)=>10+3*x*x-4*x*y+2*y*y
verify('Physics II',c,[
 N((arc(.12)-arc(.04))*1e6),
 N(-1e3*ddt(t=>PI*(.2-.03*t)**2*(.5+.1*t))),
 C(3,'The measured source is 30−40i RMS volts relative to the current. The current therefore leads and voltage magnitude is 50.'),
 N(.8*flux(.4)/flux(1)),
 C(1,'For positive axial displacement the nearer positive charge pushes left. Along positive y both repel upward.'),
 N(R(f=>1/f-1/300-1/600,10,400)),
 N(R(q=>(q+6-4)*1e-9/eps+200,-10,10)),
 C(0,'The two projections multiply amplitude by cos²(30°). The intensity has the fourth power of that cosine.'),
 N(-ddt(t=>V2(1+.6*t,2+.8*t))),
 C(2,'The quotient 20/4 only fixes nominal increment. Detector contrast and accumulated calibration error are independent requirements.'),
 N(ddt(s=>.5*20**2*(40-3000*s+4e5*s*s)*1e-12,1e-6)*1e6),
 C(1,'Signed crossings +I and −I cancel. The field can approach the isolated-wire value near one wire despite zero net circulation.'),
 N(I(t=>4*(-2+2*t)**2,0,3)),
 N((.144+12*(.144/48))/(60*.004)),
 C(3,'The open voltage is 8 V. A 0.5 mA test current lowers this by 2 V. Four kilohms times five microfarads gives 20 ms.'),
 N(R(L=>exp(-2*8*15/L)-.25,10,1000)),
 N(6*(2*PI*(4e-8*8/(2e-6*.50)))/8),
 C(0,'The normalized cross product has negative x direction. Vacuum plane-wave speed equals the electric-to-magnetic amplitude quotient.'),
 N(R(n=>2*12e-3*n/600e-9-18,0,1)),
 N(R(v=>4*v/32e-6+30000-180000,0,3))
])
verify('Physics II',d,[
 C(1,'On the positive half axis near zero the first term grows while the term subtracted decreases. The derivative has two positive contributions.'),
 N(-ddt(t=>200*.002*(.30+.50*t)*cos(PI/3+4*t))),
 // In units of 10⁻²⁰ C, each transferred electron reduces the
 // charge difference by twice 16. Solve the integer balance directly.
 N((640_000_000_000+160_000_000_000)/(2*16)),
 N(R(C=>hypot(30,40-1e6/(500*C))-50,10,40)),
 C(3,'For equal incident power, absorbed momentum per unit time is P/c. The reflected momentum changes direction and transfers twice that amount.'),
 N(I(r=>6e-6*r/.040*2*PI*r,0,.020)/(eps*2*PI*.020)),
 N(R(f=>-f/(300-f)-1/3,-400,-1)),
 C(0,'The curl is nonzero. A unit square traversed counterclockwise has circulation of −3 V.'),
 N(R(t=>2*1.60*t/640-1,100,300)),
 C(2,'The least common multiple is 1800 nm, within the 2000 nm grating period. The next multiple is beyond that bound.'),
 N(.5*(20*6)**2*(1/12-1/20)*1e-3),
 N(1e6*2e-7*(9-I(r=>9*2*PI*r/(PI*(49-25)),5,6))/.006),
 C(0,'Area doubles at fixed R and material. Uniform power density has a quadratic dependence on current density, which halves.'),
 N(-.018*ddt(t=>2*(1-exp(-(.020+t)/.04)))),
 N(R(v=>(15-v)/2.5-v/10-v/5,0,15)),
 C(2,'At 1.30 only the lower setting permits transmission. At 1.20 or 1.40 one angle becomes critical, excluded by the observations.'),
 N(hypot(900/.030,40000)),
 C(1,'The surface flux is unchanged. Opposite sides cancel their motional terms pairwise.'),
 N(R(e=>e*e/377*.020*cos(PI/3)*.75-.150,0,120)),
 N(R(D=>1.22*520e-9/(D/1e3)-.0008/4,.5,20))
])
