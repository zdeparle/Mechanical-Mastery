import a from '../../src/degree/assess/circuits/mid-a'
import b from '../../src/degree/assess/circuits/mid-b'
import c from '../../src/degree/assess/circuits/final-a'
import d from '../../src/degree/assess/circuits/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,exp,atan,hypot} from './reference'
import {solve} from './vector'
const [v,r]=solve([1,-1,9],[1,-3,5])
const [u,w]=solve([6,-4,2],[-4,10,12])
verify('Circuits',a,[
 N(I(t=>6*(-.4+.6*t/30),0,30)),
 N(R(r=>4.5*(1/6+1/r)-(12-4.5)/6,1,50)),
 C(0,'At A = 2 V, the 5 mA feed splits into a 1.5 mA sink and 3.5 mA through the floating source to B. B sits 1.5 V above A.'),
 N(v/(r+r)*v/2),
 C(1,'Initial capacitor power is −3 W. With 2 W dissipated, the inductor absorbs 1 W at 1 A. Its slope is +2 A/s, and the capacitor slope is +10 V/s.'),
 N(R(t=>2+6*exp(-t/6)-3,1,20)),
 C(3,'Storage energy decrease is the only source of dissipation in a source-free series loop.'),
 C(2,'The common upper wire and ground define just two electrical nodes.'),
 N(u-w),
 N(2/(.5-.20)),
 N(1000*.08*I(i=>i,.5,1.5)),
 N(R(c=>10/(2*.025)/sqrt(1/(.025*c*1e-6))-.4,1,1000))
])
const b2=solve([1/2+1/6+1,-1,15/2],[-1,1.5,0])
verify('Circuits',b,[
 C(3,'Potential of b is eight volts above a, and conventional current enters b.'),
 N(b2[1]),
 N(R(vb=>(10-((vb/4+1)*2+vb))/5-((vb/4+1)*2+vb)/10-vb/4-1,-5,5)),
 C(0,'The net branch voltage is +2 V. Product with 1 mA gives 2 mW.'),
 N(R(c=>-1.5+3*4/c-2/c-2.5,1,20)),
 N(R(t=>1.3*exp(-12*t/60)-.50,0,20)),
 N(R(c=>1/(.020*c*1e-6)-300**2-400**2,20,500)),
 N(I(t=>30*(.6*t/20)**2,0,20)),
 C(1,'The incidence-matrix transpose annihilates a common offset on a connected ungrounded network.'),
 C(2,'The initial energy state implies a retained two volts and positive increase under a five-volt drive.'),
 N(R(r=>1+4*exp(-.008/(r*1e-5))-2,100,1500)),
 N(R(f=>4*f*(f*f-1)+8*.3**2*f,.01,1.5)*1000)
])
const resp=(f:number)=>(1/3000)/hypot(1/3000+2/6000,2*PI*f*2*.20e-6)
verify('Circuits',c,[
 N(I(t=>12*(2*Math.cos(t))**2,0,2*PI)/(2*PI)),
 C(2,'The average of vi depends on their covariance. A resistor current can have zero mean but positive mean square.'),
 N(R(f=>resp(f)-resp(0)/sqrt(2),0,1000)),
 N(R(m=>m+.25*m/2-12,0,20)),
 C(0,'A clamped operating point would require forbidden negative diode current.'),
 N(R(y=>(1.35-1.20)/10-(1.20-y)/40,-2,2)),
 N(solve([1,0,2,12],[1,-1,0,4],[0,.5,-1,1])[2]),
 C(1,'The value of each midpoint is homogeneous of degree zero in the corresponding pair of resistances.'),
 N((3/(1/4+1/8))**2/8),
 N(Math.floor(2.7316*4096/4.096)),
 C(3,'The lead average of 4.5 exceeds the specified upper common-mode voltage by 0.9 V.'),
 N(R(v=>4*(8-v)+6*(-2-v),-2,8)),
 C(1,'The imaginary part of the sum vanishes while the positive real parts sum to fifty.'),
 N(10*(exp(-1)-exp(-2))),
 C(3,'At the single-pole corner the buffered cascade transfer is the square of (1−j)/2.'),
 N(R(f=>f**2-(.5*f)**2-600**2,600,1000)),
 N(1000*I(t=>.060*(1+5*t)**2,0,.4)+18*5),
 C(0,'Half the output span allows 2.3 V peak, but 2 V times 8000π per second exceeds the slew limit.'),
 N(Math.min(...[0,1,2,3].map(k=>Math.abs(3650-1600*k)))),
 N(R(f=>1.860+f/800*.0015*4*200-1.260,-800,800))
])
verify('Circuits',d,[
 C(3,'The voltage angle is 45 degrees behind current, ruling out positive reactive power under passive references.'),
 N(R(c=>atan(2*PI*40*2200*c*1e-6)-PI/6,0,10)),
 N(R(v=>I(i=>.024/(6*i+v),0,1.2)-.004,.1,100)),
 N(I(t=>9*(.60-4*t),0,.2)/.20),
 N(R(v=>.03-.02*v-v/4000,1,2)),
 C(0,'Each resistor still sees half the supply. Dissipation at fixed voltage varies inversely with its own resistance.'),
 N(R(e=>4*(.5-1/(2+2*e*1e-6))-.008,0,10000)),
 N(R(v=>{const i=solve([8,-3,14],[-3,12,v]);return i[0]-i[1]},-100,100)),
 C(1,'The high margin less the disturbance is 0.15 V, whereas the disturbed low margin is negative.'),
 C(2,'The two data points both satisfy i = −0.004 v in SI units. The corresponding resistance is −250 Ω for the connected controlled source.'),
 N(R(f=>300*f/200*.001+.012/5-.012/4,-10,10)),
 N(.60+I(()=>-8,0,.002)/.040+I(()=>3,0,.004)/.040),
 N(R(l=>hypot(10*sqrt(3),2*PI*200*l*.001)-20,0,30)),
 C(3,'A factor of two in R and one half in C preserves both the time constant and the capacitor voltage history at fixed endpoints.'),
 N(R(f=>-20*Math.log10(hypot(1,900/f))+20,1,1000)),
 C(0,'Normalized charge-equation stiffness drops by four and the damping coefficient by four. Their frequency and damping ratios halve.'),
 N(R(i=>6-.470*(i+2.7)-2.7,0,50)),
 N(1.8/(1+450/4050)),
 C(1,'The high tone has absolute reduced increments, in cycles per sample, of 3/10, 7/24, 3/14 and zero. Only 7/24 differs from the lower tone and avoids both endpoints.'),
 N(R(f=>.7+(f+200)*2/800-1.465,-200,600)-R(f=>.7+(f+200)*2/800-1.435,-200,600))
])
