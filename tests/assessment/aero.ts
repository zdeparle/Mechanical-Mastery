import a from '../../src/degree/assess/aero/mid-a'
import b from '../../src/degree/assess/aero/mid-b'
import c from '../../src/degree/assess/aero/final-a'
import d from '../../src/degree/assess/aero/final-b'
import {C,N,root as R,integral as I,verify,PI,sin,cos,atan} from './reference'
import {solve} from './vector'
const rad=PI/180
const rhoD=(u:number,w:number,U:number,rho:number)=>rho*w*u*(U-u)
const polar=(a:number,b:number,x:number)=>x/(a+b*x*x)
const cant=6*rad
verify('aero',a,[
 N([.95,8.4].reduce((s,v,j)=>s+v*cos(j*PI/2-cant),0)),
 C(2,'With half the chord and 0.80 of sound speed, the common Mach condition fixes the speed ratio at 0.80 and the Reynolds condition fixes the viscosity ratio at 0.40.'),
 N(I(x=>(.25-x)*1.8*(1-x),0,1)),N(Math.hypot(4*.5+2,-4*.75)),
 C(
   [1, -1].every((s) => 1 + 0.5 + (s * (1 - 2 * 0.5)) / 1e-6 === 1.5) ? 0 : -1,
   'Subtract the lower velocity from the upper. The divergent coefficient 2 + 4g has one root, and the mean velocity at that root tends to 1.5U.'
 ),
 N(R(a=>I(t=>a*rad-(.060*cos(t)+.012+.036*cos(2*t))*(1-cos(t)),0,PI),-10,10)),
 N(400*1.6*(160/(400*1.6))**2/(PI*.8*1.6)),
 C(3,'The force scale doubles and the moment scale is unchanged.'),
 N(R(b=>.04*1.0125/(1+b/100)**2-.0375,0,20)),N((.15*540-(-.65*540))*.12),
 C(1,'The integral of symmetric pressure times the antisymmetric x-normal cancels.'),
 N(R(g=>-25*g-.64*.5*25**2*.45,-10,0)),
])
const cuts=[[0,.20,.4,1.2],[.20,.70,1.2,.6],[.70,1,.6,0]]
verify('aero',b,[
 C(3,'The axial direction has negative vertical projection at positive incidence.'),
 N(R(u=>u*.25/1e-5-18*.80/1.6e-5,0,100)),
 N(cuts.reduce((s,[x,X,y,Y])=>s+I(t=>y+(Y-y)*(t-x)/(X-x),x,X),0)),
 C(
   Math.abs(R((b) => (1.00001 + b / 1.00001 - (0.99999 + b / 0.99999)) / 0.00002 - 0.3, 0, 2) - 0.7) <
     1e-8
     ? 1
     : -1,
   'Set U and a to one. Matching the centered numerical radial derivative on the positive x-axis to the prescribed coefficient gives B = 0.70 in scaled units.'
 ),
 N(R(g=>-30+g/(.16*PI)+34,-5,1)),
 C(0,'A finite reference moment divided by vanishing force is not a stable location.'),
 N(R(cl=>cl/(2*PI)+cl/(6*PI)-6*rad,0,2)),N((-1.6+24*.1)/(500*.2*.25)),
 C(
   [1.01, 1.25, 2].every((k) => Math.abs(6 / k / (4 / k) - 1.5) < 1e-12 && 6 / k - 4 / k < 2) ? 2 : -1,
   'The logarithmic sensitivity of each coefficient to density is −1. It cancels in the quotient, while the positive difference also has sensitivity −1.'
 ),
 N(1-(1+.25)**2),N(PI/4*(-.01-.06)-.48/4),
 N(100*(1-(1/(.80*1.50**2))/(1/(.90*1.20**2)))),
])
// Change variables x/L=t² so the integrable leading-edge singularity is removed.
const integralLam=(c:number,tEnd:number)=>I(t=>t===0?2*c:2*t*c/t,0,tEnd)
const peak=R(x=>(polar(.02,.05,x+.00001)-polar(.02,.05,x-.00001)),.2,.9)
const center=(I(x=>x*1.2,0,.3)+I(x=>x*.4,.3,1))/(.3*1.2+.7*.4)
verify('aero',c,[
 N(250*.4*.30*2*integralLam(.664/600,1)),
 C(
   (() => {
     const winners = new Set<number>()
     for (let i = 0; i < 32; i++) {
       const s = (j: number) => (i & (1 << j) ? 1 : -1),
         v = [90 - 8 * s(0) - s(2), 102 - 8 * s(1) - s(3), 98 - 8 * s(1) - s(4)]
       v.forEach((w, j) => {
         if (w === Math.max(...v)) winners.add(j)
       })
     }
     return [...winners].sort().join('') === '01'
   })()
     ? 2
     : -1,
   'At all 32 offset and error corners the 11° value exceeds the 13° value by at least two hundredths. Each of the first two settings leads at some corners.'
 ),
 N(rhoD(15,.08,20,1.2)+rhoD(18,.12,20,1.2)+6*.08),
 N(R(M=>100*(1+.2*M*M)**3.5-108,0,1)),
 C(0,'A slope of 20 N/rad over half a degree produces about 0.175 N.'),
 N(polar(.02,.05,peak)),N(Math.max(...[1.16,1.24].flatMap(f=>[294,306].map(q=>f/q*10)))),
 C(
   ((x) => 0.29 < x && x < 0.33)(R((x) => -0.3 + 4 * (x - 0.23), 0.23, 0.4)) ? 3 : -1,
   'The neutral reference lies at 0.305 chord. The derivative rises with h, so the two allowed endpoints fall on opposite sides of neutral with the aft end destabilizing.'
 ),
 N(center),C(1,'No intersample assumptions have been supplied.'),
 N(R(t=>180*((1-4*sin(rad*t)**2)-1)+288,0,90)),C(2,'The newly tripped interval adds a positive integrated shear difference.'),
 N(I(t=>.20*(-1.2-8*sin(t)+.6*cos(2*t)),0,2*PI)),N(1.25*(32+28)/2*(32-28)/.08),
 C(3,'The validation interval ends before the reversed surface-flow observation.'),
 N(10*I(y=>(.80+4*y)*(.20-4*y),0,.05)),
 N(R(e=>.024+.60**2/(PI*e*6)-.048,.1,1)),
 C(1,'Isentropic pressure recovery gives a positive finite-Mach correction.'),
 N(R(h=>-.54+(h-.20)*4.50,0,1)),N((1.45-(2*.08+.20)/3)/35),
])
const [C0,k]=solve([1,.3**2,.0245],[1,.7**2,.0445])
const m=(x:number)=>.04*cos(x)+.02*cos(3*x)
if(Math.abs(I(t=>.5*m(t)*sin(t),0,PI))>1e-11)throw Error('The active camber line must close at the chord.')
const worst=Math.max(...[-1,1].flatMap(i=>[-1,1].flatMap(j=>[-1,1].map(l=>(1.44+.03*i+.24*.05*j)/((300+4*l)*.1)))))
verify('aero',d,[
 C(3,'In the coordinate equal to the square root of x/L, force per unit coordinate is constant. The strip runs from 0.4 to 0.7.'),
 N(6*I(y=>(2*y-y*y)*(1-2*y+y*y),0,1)),N(-.03*50*.40-.25*.40*.50*50),
 N(rhoD(20,.03,25,1.2)+rhoD(23,.05,25,1.2)),
 C(1,'Steady adiabatic total enthalpy conservation uses cp for the two static temperatures.'),
 N(R(c=>c/1000*340*.15/1.5e-5-600000,50,400)),N(C0+k*.25),
 C(0,'The pressure difference times projected width gives normal load only.'),
 N(R(a=>.042-.70*a*rad,0,8)),
 C(3,'Interleaved paired runs can separate surface state from time and drift.'),
 N(4+6),N(200*(integralLam(.002,.5)+.006*.75)),
 C(1,'Every circular path has the same nonzero integral but exterior curl vanishes.'),
 N(R(d=>8.6+.15*d-9.8,-10,20)),N(2*PI*.05+2*I(x=>m(x)*(cos(x)-1),0,PI)),
 C(
   (() => {
     const D = (u: number) => 0.008 * u * u + 1215 / u ** 2,
       grid = Array.from({ length: 1201 }, (_, i) => 10 + i / 100).filter((u) => u <= 13 || u >= 17),
       best = (n: number) => grid.reduce((x, y) => (D(x) * x ** n < D(y) * y ** n ? x : y))
     return best(1) === 17 && Math.abs(best(0) - 19.74) < 0.001
   })()
     ? 2
     : -1,
   'A 0.01 m/s independent search in both closed bands selects 17 for power and 19.74 for drag. Strict convexity of each function at positive speeds excludes additional internal minima.'
 ),
 N(R(cl=>cl/5.5+atan(.06)-7*rad,0,1)),
 C(0,'A pressure rise is adverse but measured wall gradients remain forward.'),
 N(R(a=>{const q=70000*.62**2,indication=1.04*q,pt=100000+indication*(1+a/100);return Math.sqrt(5*((pt/100000)**(2/7)-1))-.62},0,20)),N(.05-worst),
])
