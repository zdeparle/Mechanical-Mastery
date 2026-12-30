import a from '../../src/degree/assess/vibrations/mid-a'
import b from '../../src/degree/assess/vibrations/mid-b'
import c from '../../src/degree/assess/vibrations/final-a'
import d from '../../src/degree/assess/vibrations/final-b'
import {verify,N,C,integral as I,root as R,PI,exp,hypot,sqrt,cos,sin} from './reference'
import {solve} from './vector'
const F=(x:number)=>900*x+4e6*x**3
const J=.24
const a6=solve([1,-2,-6],[2,1,-2])
const a9=solve([1,1,5],[-2,-12,-30])
verify('Vibrations',a,[
 N(sqrt((F(.01000001)-F(.00999999))/(2e-8*3))),
 C(2,'The initial derivative fixes the polynomial factor to 4−20t with exactly one positive root.'),
 N(R(m=>m*(6*6+32*32)*.00020-1,0,10)),
 N(I(t=>80*cos(t)*(-50*.004*sin(t-PI/6)),0,2*PI)/(2*PI)),
 C(0,"The two squared gains reduce to 1 and 4/(1+8ζ²). Increasing positive damping changes only the second."),
 N(hypot(...a6)),
 N(1000*R(x=>.5*1000*x*x-.5*1000*.010**2-20*(.020+.010),0,.10)),
 C(1,'With unit speed of the first mass the sum of twice each kinetic energy is m+.75m.'),
 N(a9[0]*exp(-2*.4)+a9[1]*exp(-12*.4)),
 C(3,'A common multiplier cancels in every free-response data fit under the same initial state.'),
 N(.60*hypot(...solve([-3,-.60,4],[.60,-3,0]))),
 N(Math.abs((.16*120-.08*80)*1e-6*400*400))
])
verify('Vibrations',b,[
 C(0,'Gravity has zero derivative with respect to displacement. Its potential is linear in vertical coordinate.'),
 N(R(t=>exp(-3*t)*(12*cos(4*t)+9*sin(4*t)),0,PI/4)),
 N(R(c=>18*exp(-c*.30/10)-12,0,100)),
 C(3,'The free characteristic discriminant is negative with normalized imaginary part 0.60. The derivative of squared dynamic stiffness is 1.12r + 4r³, positive for r above zero.'),
 N(R(z=>.75*hypot(1,2*sqrt(5)*z)-.30*hypot(4,2*sqrt(5)*z),0,1)),
 C(1,'Inertia balances rotating force at leading order, giving MX near U. Damper force relative to inertia is c divided by Mω, which vanishes.'),
 N(sqrt((1600*.006**2+4*(.84/4-.050)**2)/1600)*1000),
 N(sqrt((1500*.20**2+900*.30**2)/.90)),
 C(2,'The fitted and static data imply stiffness 1600 and mass 10. An impulse of 1 would produce a jump .10.'),
 N(R(t=>-800*sin(t)+700*cos(t)*(-1),PI/2,PI)*180/PI),
 N(solve([1,1,80],[0,300,80*120])[1]/40),
 N(1000*I(t=>100*t/(5*10)*sin(10*(.20-t)),0,.20))
])
const c14=solve([1,1,6],[1,-3,-2])
verify('Vibrations',c,[
 N(2*I(t=>12*sin(3*t),0,PI)/PI*.00008*3600),
 C(2,'The second kinetic coordinate product must be minus twice the first.'),
 N(hypot((2+1)-.5*(2-1),(1-2)-.5*(1+2))),
 N(solve([10000+800-5*900,-800,24],[-800,800-.5*900,0])[0]*1000),
 C(1,'Translation leaves the difference of two readings at distinct heights exactly zero on a rigid carriage.'),
 N(R(T=>3*sqrt(T/.050)/(2*1.20)-100,1,1000)),
 N(R(x=>x/7.50-7.50/10,0,10)),
 C(0,'The characteristic roots are 1/2 ± √3 i/2, identifying a phase increment larger than one radian.'),
 N(R(z=>2*z*8000*.0025-12,0,2)),
 C(3,'The equal inputs have no component in the antisymmetric modal coordinate.'),
 N(I(t=>45*(24*PI*.0015*sin(24*PI*t))**2,0,1/12)),
 C(1,'At 200 samples per second a 120 Hz tone can reproduce a real 80 Hz tone at the sample points.'),
 N(hypot(7200*.00080,.00080*90*96)),
 N(c14[0]*cos(PI/2)-3*c14[1]*cos(PI)),
 C(0,"Multiply −2+i by 1+2i. Its contribution is −4−3i, exactly the negative of the current reading."),
 N(R(z=>2*z*3*60-12*(1+.5)**2,0,1)),
 N(1000*hypot(J+.18*cos(2*PI/3),.18*sin(2*PI/3))/(2*30)),
 C(2,'At every positive frequency the imaginary component cΩ of the numerator is nonzero.'),
 N(42*sqrt(6*I(x=>sin(PI*x)**2,0,1)/(6*I(x=>sin(PI*x)**2,0,1)+2))),
 N(R(z=>2*z*4*96*PI*(96*PI*.00040)-18,0,1))
])

const w=R(w=>(520-2*w*w)*(320-w*w)-120**2,16,25)
verify('Vibrations',d,[
 N(sqrt(I(t=>(60*sin(t)+90*sin(3*t+PI/4))**2,0,2*PI)/(2*PI))),
 N(w),
 C(2,'The zero second derivative of the quartic potential removes the harmonic restoring term, but the potential is still a strict minimum.'),
 C(0,'Both sensor and load projections gain a factor three. Their product cancels the factor nine in modal dynamic stiffness.'),
 N(R(w=>(1.1*2500-w*w)*(2500-w*w)-.10*2500**2,0,49)),
 N(1000*.40*I(t=>exp(-20*t)*(1-20*t),0,1/20)),
 C(3,'The quadratic trial has zero value and slope at the fixed end with finite bending energy.'),
 N(solve([1,-(3**2+16**2),1.6*(3**2+16**2)],[1,-(5**2+24**2),0])[1]),
 N(R(mm=>.001*(mm-2*3+2)/.010**2+8*.001*(mm-2)/.020+400*.003-2,0,8)),
 C(1,'The steady solution provides no information about initial free response amplitudes and phases in the ramp.'),
 C(2,'Velocity-dependent damping consumes positive real power. Negative dynamic stiffness real part places the denominator in quadrant two.'),
 N(hypot(I(t=>30*cos(t),0,PI/2),I(t=>30*sin(t),0,PI/2))/PI),
 N(R(mm=>(1-(18*PI)**2*mm*.001/9.81)**2-1,4,12)),
 N(solve([1/20,20,.080],[1/80,80,.050])[1]),
 N(R(m=>m*.001*.020*60**2-hypot(25000-10*60**2,100*60)*.00030,0,500)),
 N(120*((3/1.25)/2)**2),
 C(1,"The homogeneous state about the loaded equilibrium scales by exp(−aD) after one damped cycle. The initial velocity is zero and the initial displacement offset is negative."),
 C(3,'The reduced mass is (m)(3m)/(4m) = 3m/4. The stiffness matrix has a translation null vector and the relative mode has squared frequency 4k/(3m).'),
 N(R(m=>sqrt(3200/m)/(2*PI)-12,.01,10)),
 N(R(c=>c*(1+.40)**2*2*PI*85*.00025-15+20*.40,0,100))
])
