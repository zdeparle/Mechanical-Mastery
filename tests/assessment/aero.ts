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
 C(0,'Only a regular trailing-edge condition selects the circulation of the attached branch.'),
 N(R(ang=>I(t=>ang*rad-.08*cos(t)*(1-cos(t)),0,PI),-10,10)),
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
 C(1,'At the surface the radial speed is zero when the coefficient is speed times squared radius.'),
 N(R(g=>-30+g/(.16*PI)+34,-5,1)),
 C(0,'A finite reference moment divided by vanishing force is not a stable location.'),
 N(R(cl=>cl/(2*PI)+cl/(6*PI)-6*rad,0,2)),N((-1.6+24*.1)/(500*.2*.25)),
 C(2,'Both channels derive from the same pressure observation.'),
 N(1-(1+.25)**2),N(PI/4*(-.01-.06)-.48/4),
 N(100*(1-(1/(.80*1.50**2))/(1/(.90*1.20**2)))),
])
// Change variables x/L=t² so the integrable leading-edge singularity is removed.
const integralLam=(c:number,tEnd:number)=>I(t=>t===0?2*c:2*t*c/t,0,tEnd)
const peak=R(x=>(polar(.02,.05,x+.00001)-polar(.02,.05,x-.00001)),.2,.9)
const center=(I(x=>x*1.2,0,.3)+I(x=>x*.4,.3,1))/(.3*1.2+.7*.4)
verify('aero',c,[
 N(250*.4*.30*2*integralLam(.664/600,1)),
 C(2,'The last two true values can change order within the stated bounds.'),
 N(rhoD(15,.08,20,1.2)+rhoD(18,.12,20,1.2)+6*.08),
 N(R(M=>100*(1+.2*M*M)**3.5-108,0,1)),
 C(0,'A slope of 20 N/rad over half a degree produces about 0.175 N.'),
 N(polar(.02,.05,peak)),N(Math.max(...[1.16,1.24].flatMap(f=>[294,306].map(q=>f/q*10)))),
 C(3,'A positive incidence perturbation produces further nose-up rotation.'),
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
const m=(x:number)=>.04*cos(x)+.02*cos(2*x)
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
 C(2,'The high-speed term in the power derivative gains a factor of three.'),
 N(R(cl=>cl/5.5+atan(.06)-7*rad,0,1)),
 C(0,'A pressure rise is adverse but measured wall gradients remain forward.'),
 N(100*((1.05**3.5-1)-.175)/.175),N(.05-worst),
])
