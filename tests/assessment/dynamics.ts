import a from '../../src/degree/assess/dynamics/mid-a'
import b from '../../src/degree/assess/dynamics/mid-b'
import c from '../../src/degree/assess/dynamics/final-a'
import d from '../../src/degree/assess/dynamics/final-b'
import {verify,N,C,integral as I,root as R,sqrt,cos,sin,hypot} from './reference'
import {add,sub,scale,dot,norm,cross,solve,second} from './vector'
const x=(t:number)=>3+2*t
const yaw=(t:number)=>3*t+2.5*t*t
const bead=(t:number)=>2+4*t-1.5*t*t
const theta=(t:number)=>2+4*t-.75*t*t
verify('Dynamics',a,[
 N(second(t=>2*sqrt(1-x(t)**2/25),0,.002)),
 C(0,'An upward-only track force cannot increase the downward magnitude from 9.81 to 12.'),
 N(R(r=>.5*18*(1.2**2-r*r)+1.5**2-(1.5*1.2/r)**2,.1,.9)),
 N(R(v=>20*(v*v-4)+25*7-600,0,10)),
 C(3,'Zero restitution requires equal outgoing normal speeds, while the only impulse is normal.'),
 N(R(w=>dot([2-.3*w,-1+.4*w],[-2,1]),-10,10)),
 N(second(t=>.6*t*t+(.6-.4*t+.25*t*t)*sin(yaw(t)),0,.003)),
 C(1,'Negative path-length curvature at zero path-length rate leaves a positive length excess.'),
 N(.5*dot([cos(2),sin(2)],[second(t=>(.2+.1*bead(t))*cos(bead(t)),0,.002),second(t=>(.2+.1*bead(t))*sin(bead(t)),0,.002)])),
 C(2,'Substituting the proposed exponential in mv dv/dx yields the resisting force −cv².'),
 N(3+I(m=>2/m,18,24)),
 N(sqrt(solve([-.3,.4,-3.2],[.4,.3,7.6])[0]))
])
const phi=(t:number)=>2*t-1.5*t*t
verify('Dynamics',b,[
 N(second(t=>-sqrt((5-1.2*t+.40*t*t)**2-16),0,.003)),
 N(dot([.8,-.6],sub(scale([.8,-.6],5*16/2.5),[0,-49]))),
 C(2,'At fixed angular momentum, transverse speed versus radius is hyperbolic regardless of explicit time dependence of the radial force.'),
 N(R(x=>I(s=>36-12*s,0,x)+75,0,10)),
 N(R(e=>3*1.4+6*(1.4+4*e)-21,0,1)),
 C(1,'The speed ratio 3 to 1 divides the separation internally, with A on the longer arm. The center is 0.375 m from A.'),
 N(.70-second(t=>(.4+.10*t)*cos(phi(t))-(.2-.6*t)*sin(phi(t)),0,.003)),
 N(R(r=>hypot(64/r,8*.3125)-6.5,1,100)),
 C(0,'Each captured kilogram needs 3 N·s horizontally from the cart. Two kilograms per second impose a 6 N drag on a constant 60 kg inventory.'),
 N(solve([1.2,.6,0],[.6,2.4,.6*.6+.2*2.4])[0]),
 C(3,'The horizontal acceleration of the contact follows by differentiating belt speed. The normal term remains upward.'),
 N(I(v=>8*v/(4+2*v),2,6))
])
const A=[5,4],B=[1,2],n=[.6,.8]
const AP=sub(A,scale(n,7.2/2)),BP=add(B,scale(n,7.2/3))
verify('Dynamics',c,[
 N(I(x=>(2+5*x)*(x-.30)**2,0,1.2)),
 C(2,'A moment transfer from G adds the moment of the resultant force applied through G, leaving centroidal inertia.'),
 N(solve([6,-1,18],[-.60,-.20,-1.20])[1]),
 N(8+2*I(t=>(1.5-60*t)/.60,0,.2)),
 N(second(t=>-.08*theta(t)-.005*theta(t)**2,0,.004)),
 C(0,'In an inertial frame H has constant vertical component and horizontal projection 16 turning at 0.5. Its derivatives are 6 and 8. Spin energy rises at 48 W.'),
 C(3,'The triangle of acceleration demands is a 3-4-5 triangle scaled by 1.5, and 7.5 exceeds the friction limit.'),
 N(R(w=>.06*w*w+4*(.2*w)**2-(2+2000*.01),0,40)),
 N(.5*.8*(.5*2+2*(-.2)*6)),
 C(1,'The change in total stored mechanical energy is zero. Signed work integrates torque over angle, preserving energy returned in negative intervals.'),
 N(I(x=>12+4*x,0,3)/I(x=>1/(2+x),0,3)),
 C(2,'A pure added second moment remains after cancellation of opposite first moments.'),
 N((norm(A)**2-norm(AP)**2)+1.5*(norm(B)**2-norm(BP)**2)),
 N(4*second(t=>.2*cos(5*t-3*t*t)-.1*sin(5*t-3*t*t),0,.002)),
 C(0,'A positive angular speed of four gives precisely the difference of the first candidate and the given A velocity.'),
 N(1.5*(hypot(2,4/3)**2-4)+.2*((3-4*.2/.40)**2-9)),
 N(R(alpha=>3+.5*alpha-4,0,10)),
 C(1,'Positive force at a negative-y radius gives positive torque. Their product with negative slip yields dissipated power.'),
 N(2*2+(-2)*(4*5)-5*(3*(-2))+.20*40),
 N(I(x=>80*(.040*30*sin(x))**2/30,0,2*Math.PI)/(2*Math.PI))
])
const xP=(t:number)=>.80+.9*t-t*t
const m=3,R0=.15
verify('Dynamics',d,[
 C(3,'Opposite rim axes in a thin annulus have equal inertia, disproving direct addition of a positive shift. The common central reference works.'),
 N(6*(9.80+second(t=>.45*sin(4*t+2.5*t*t),0,.002))),
 N(second(t=>sqrt(1-xP(t)**2),0,.003)),
 N(R(f=>f/m+f*R0**2/(.5*m*R0**2)-1.8,0,10)/30),
 C(0,'The support impulse line crosses the fixed pin and so has no moment about it.'),
 N(4.5**2*second(x=>x**3/48,4,.01)/hypot(1,1)**3),
 N(solve([1,1,120],[.25,-.25,cross([0,0,1.20],[0,18,0])[0]])[0]),
 C(2,'The orbit needs a nonzero radial gradient H²/(mr³), excluded by the stated stationary potential.'),
 N(R(a=>.5*(8*.5*2)*2**2+(3+4*.25)*2*a+12*.5*2-10*2,-10,10)),
 C(1,'The pin force acts along the radius and has no moment. The spin balance gives 0.040 times 15, while zero center acceleration requires the shaft to pull left.'),
 N(5*(3**2-1)+I(x=>20+50*(.1+x),0,2)),
 N(I(x=>{const h=.4*(1-x/.6);return 9/.12*(x*x*h+h**3/3)},0,.6)),
 C(0,'Relative flux gives 2(7−4) − 2(−1−4) = 16 N at constant mass.'),
 N(R(t=>3-.2*10*t+.3*(2+(.60-.3*8)*t/.18),0,3)),
 N(dot([-2,1],[1,-1])),
 C(3,'Inertial angular momentum is constant. Body coordinates evolve to compensate for rotation of their basis.'),
 N(solve([-.24,.32,-3.44],[.32,.24,2.92])[1]),
 C(2,'There is zero mass-center acceleration but negative rotational power before the spin reversal.'),
 N(solve([2,0,0,1,12],[0,4,0,-1,0],[0,0,.25,.25,0],[-1,1,-.25,0,3])[3]),
 N((.08*8*12+5*(-.8)*(-1.2)+30*.8*.8)/8)
])
