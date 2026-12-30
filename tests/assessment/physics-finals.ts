import a from '../../src/degree/assess/physics1/final-a'
import b from '../../src/degree/assess/physics1/final-b'
import {N,C,verify,root as solve,integral as I,sin,cos,PI,sqrt,exp,hypot} from './reference'

const Iarm=1.6*I(r=>r**4,0,.5)/I(r=>r*r,0,.5)
const specificOrbit=(r:number)=>.5*sqrt(3.92e14/r)**2-3.92e14/r
const power=(t:number)=>80*100*PI/sqrt(80/.02)*.003*cos(100*PI*t)*100*PI*.003*cos(100*PI*t)

verify('Physics I',a,[
 N(.96/Iarm),
 C(1,'A cable end uplift of 60 + 120 = 180 N and a 120 N upward pin component balance all weight.'),
 N(3+5*4+I(t=>(4-t)*(2*t-4),0,4)),
 C(3,'Specific angular momentum r v is constant at the apsides. The inverse square acceleration grows inward while total energy stays fixed.'),
 N(solve(mu=>9.8*sin(PI/6)-mu*9.8*cos(PI/6)-2*9.8*mu*cos(PI/6),0,1)),
 N(solve(k=>2*PI/sqrt(k/.5-4)-.5,3,200)),
 N(solve(t=>hypot(210/t+2,6)-10,1,200)),
 C(0,'At fixed x the first wave brings in +0.025c while the other contributes −0.040c, for a net −0.015c.'),
 N(solve(a=>a*cos(PI/6)+9.8*sin(PI/6),-15,0)),
 N(solve(L=>7*343/(4*L)-420,.1,3)),
 N(hypot(12*12/24,4.5)/9.8),
 C(2,'Apply a unit impulse to unit mass and radius. Disk speed is 2 and ring speed is 1, so energies are 1 and 0.5 J.'),
 N(I(t=>3*t**2*2+2*(2*t)*2*t,0,1)),
 C(3,'Each bead leaves with its original tangential velocity and retains its original angular momentum about the shaft.'),
 N(20*(specificOrbit(14e6)-specificOrbit(7e6))/1e6),
 N(1e6*I(x=>7800*9.8*(10-x)/200e9,0,10)),
 N(I(power,0,1/50)*50),
 C(2,'A common velocity shift changes initial and final kinetic energies by the same constant plus the same term in total momentum.'),
 C(1,'A sinusoidal displacement in quadrature with the input cancels spring and inertia, leaving c v to match the input.'),
 N(1000*solve(x=>12-.24*exp(-x/.008)/.008,0,.03))
])

const Iann=2*I(r=>r**3,.1,.3)/I(r=>r,.1,.3)
const impactTime=solve(t=>20*t-5*t*t-5*t,.1,5)
const crest=solve(x=>3*x*x-6*x,1,4)
verify('Physics I',b,[
 N(solve(w=>.5*Iann*(w**2-16)-I(theta=>.8*(1-theta/6),0,6),0,20)),
 C(3,'For P = 240 N the combined center of gravity lies directly over the right contact. Any larger load would require a downward restraint.'),
 N(4*cos(sqrt(1.5)*solve(t=>4/sqrt(1.5)*sin(sqrt(1.5)*t)-2,0,1))),
 C(2,'The lighter star has twice the centripetal acceleration from the same force and rotates at the common angular velocity.'),
 N(solve(beta=>.5*3**2*(1+beta)-.7*10,0,1)),
 N(sqrt((128*.03**2+(.84-.2)**2/2)/128)*1e3),
 N(hypot(10*impactTime,20*impactTime-5*impactTime**2)),
 C(1,'At a clamp the only reflected displacement compatible with zero total displacement is minus the incident displacement.'),
 N(solve(T=>T/6-(2*9.8-T)/2,0,20)),
 N(solve(v=>(330-v)/330*720-(330+v)/330*600,0,100)),
 N(solve(F=>(98-.5*F)/(F*sqrt(3)/2)-.4,10,200)),
 C(0,'The instantaneous velocity points upward, so speed loss points down. The inward component remains left.'),
 N(9.8*(20*8+.5*(12*6-4*2))),
 C(1,'With nonzero angular momentum the tangential speed rises as radius falls. Inward speed gives strictly positive radial power.'),
 N(solve(v=>.5*v*v-5.4e12/1.2e6-.5*1500**2,0,5000)),
 N(solve(x=>(50+200*x)/4e6-(450-200*x)/6e6,0,2)),
 N(I(x=>.5*(.01*(.004*50*PI)**2+100*(.004*PI/2)**2)*cos(PI*x/2)**2,0,4)),
 C(3,'Sum all the fragment trajectories weighted by mass. Internal impulses vanish from this sum.'),
 C(0,'A half cycle changes the sign of displacement about the displaced center, and a complete cycle restores the start state.'),
 N(solve(v=>.25*v*v-I(x=>6*x-3*x*x,1,crest),0,10))
])
