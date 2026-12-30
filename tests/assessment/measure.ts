import a from '../../src/degree/assess/measure/mid-a'
import b from '../../src/degree/assess/measure/mid-b'
import c from '../../src/degree/assess/measure/final-a'
import d from '../../src/degree/assess/measure/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,hypot,cos,sin,atan,exp} from './reference'
import {solve} from './vector'
const alias=(f:number,fs:number)=>Math.abs(f-fs*Math.round(f/fs))
const f0=Array.from({length:999},(_,i)=>1001+i).filter(f=>alias(f,1000)===180&&alias(f,1600)===220)
if(f0.length!==1)throw new Error('ambiguous dual clock')
const pool=(a:number[])=>{const m=a.reduce((s,t)=>s+t,0)/a.length;return sqrt(a.reduce((s,t)=>s+(t-m)**2,0)/(a.length-1))}
verify('Measurements',a,[
 C(2,'A plateau from .25 to .75 seconds can straddle a fixed boundary, while a moving window captures the complete plateau.'),
 N(R(x=>2.20+(3.82-2.20)*(x-8)/6-3.28,8,14)),
 N(hypot(4-1.5*.5,1.5*sqrt(.75))),
 C(1,'Phase correction multiplies by a complex number of unit magnitude. The more distant low-pass rolloff preserves more signal.'),
 N(R(r=>3*r/(2.5+r)-2.985,0,1000)),
 N(f0[0]),
 C(3,'In the transform the appended time terms are identically zero for every frequency.'),
 N(250.003+solve([1,1,16],[-1,1,-8])[0]/1000),
 C(0,'The between-direction effect remains even with zero scatter on either branch.'),
 N(2*hypot(.8/4,.3,sqrt(I(x=>x**2/1.2,-.6,.6)))),
 N(R(f=>.8*hypot(1,.75)-.95*hypot(1,f*.75/15),0,15)),
 N(hypot(...[.2,.35,.15,.10].map(d=>sqrt(d*1.8))))
])
verify('Measurements',b,[
 N(R(c=>502.4+c-501+.6,-5,5)),
 C(3,'The slope inferred from the first two points predicts the third increment of .080 with the intercept .020.'),
 N(R(d=>2*sqrt(9+I(t=>(t*d)**2,-.5,.5))-8,0,20)),
 N(R(t=>80-60*exp(-(1.40-.2)/t)-65,.1,5)),
 C(1,'At 86 dB the output is 0.802 mV RMS, just over the limit. At 87 dB it falls to 0.715 mV.'),
 N(-2048+(1638+.5)*4096/2**12),
 N(sqrt(2*(480**2+640**2)/1600**2)),
 C(2,'Without the transfer comparison a metrological link from the working reading back to the standard cannot be followed.'),
 N(R(f=>2*.040*f+11.51-11.75,0,10)),
 C(0,'The ratio at r=1 is the magnitude of 1/(0.2i), which is five.'),
 N(R(t=>cos(2*PI*125*t*1e-6)-cos(3*PI/180),0,500)),
 N(R(f=>1.5*f/hypot(1800,f)-.030,0,200))
])
const [offset,gain]=solve([1,0,4.20],[1,200,19.80])
const emf=(t:number)=>.040*t+.0001*t**2
const th=(v:number)=>v*PI*.024**2/4*1000
const u=R(v=>.5*800*(v*v-(v*.36)**2)-18000,0,100)
verify('Measurements',c,[
 N(R(e=>2.500-5/(2+2*e/1e6)-.002,0,2000)),
 C(1,'The high excitation raises resistance nine times as much. Eight rises sum to 1.60 Ω, leaving a 0.20 Ω correction at low current. The sense points span the element alone.'),
 N(R(e=>78/(1+e/100)*20/60000*998.4-24.96,-50,50)),
 N((990-180)/(.12*360*4*5/8)),
 C(3,'Spatial location, axis, band, operating state and velocity averaging method define the requested quantity.'),
 N(sqrt(solve([1,0,0,2],[1,2,0,8],[1,2,12,26])[2])),
 N((15.9-offset)/gain),
 C(0,'For the four matched boxes the total B loss is 76 W versus 80 W under A. The signed difference per matched gearbox is −1 W. The experimental unit is the gearbox.'),
 N(80*hypot(.015-.6*.005,.8*.005)),
 C(2,'The selected predictor is a function of A and B. Only the independent C observations played no role in fitting or choosing it.'),
 N(-I(t=>4*exp(-t/.15),0,.30)),
 C(3,'A common strain of 180 με plus or minus half of 240 με reproduces +600 and −240 μV with the two signed sensitivities.'),
 N(R(c=>1/hypot(1+4000/16000,4000*2*PI*2000*c*1e-9)-.8/sqrt(2),0,200)),
 N(R(t=>emf(t)-emf(20)-3.75,0,200)),
 C(1,'An arbitrary nonzero amplitude in quadrature at the sampling instant and zero amplitude can give identical records.'),
 N(.96*th(u)),
 N(Math.ceil(2500/(2.5/4))),
 C(0,'The acceleration Fourier coefficient is the displacement coefficient multiplied by the square of iω.'),
 N(11-2.132*pool([8,11,13,9,14])/sqrt(5)),
 N(100*((1.80/2.40)-2*hypot(.012*1.8/2.4,.016*1.8/2.4)))
])
verify('Measurements',d,[
 N(R(t=>.20+.004*t/.245-1.640,0,200)),
 N(solve([1,4,41.80],[1,16,42.70])[0]),
 C(0,'The unknown warm bar temperature affects the conversion back to its reference geometry.'),
 C(3,'Differentiation of the two-channel difference with respect to the common offset yields zero and to gain yields the pressure difference.'),
 N(R(n=>500*n*.020/60+1-26,0,300)),
 N(R(f=>.44+1.95*f-9.8,0,8)-R(f=>.20+2*f-9.8,0,8)),
 C(2,'An exceedance of the check limit of 20.006 concerns reference stability, independent of product tolerances.'),
 N(2*hypot(.20,.15,.50-.50)),
 N(([41,52,36,58].reduce((t,x)=>t+x,0)-[34,48,39,50].reduce((t,x)=>t+x,0))/4),
 C(1,'Hydraulic output and electrical input identify the combined electromechanical conversion ratio only.'),
 N(R(t=>atan(2*PI*5*t/1000)-PI/6,0,100)),
 C(2,'The support force sum is invariant with position while the reaction difference responds to the first moment.'),
 N(R(p=>20*Math.log10(.60/(40e-6*p))-90,.001,10)),
 N(1.6*(1-.5)),
 C(0,'The first and fifth conversion occur on the same channel with a spacing of 100 µs.'),
 N(sqrt((4*3+16*5+9*2)/(4+6+3-3))),
 C(3,'The two real DFT endpoints are self-conjugate. Each is counted once in Parseval power.'),
 N(R(s=>.30+.025*(22-76)+.15*(s-76),0,120)),
 N(sqrt(I(t=>(.0004/(2*cos(PI/6))*(70*PI)**2*sin(2*PI*t))**2,0,1))),
 N(100*(30*1.8*(1.20/1.8)+90*.90*(.45/.90))/(30*1.8+90*.90))
])
