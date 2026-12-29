import {strict as assert} from 'node:assert'
import {N,C,integral as I,root,verify,sin,cos,tan,atan,exp,log,sqrt,abs,PI,hypot}from './reference'
import pA from '../../src/degree/assess/physics1/mid-a'
import pB from '../../src/degree/assess/physics1/mid-b'
// Integrate absolute speed over monotone legs and use independent force,
// energy and momentum checks rather than copying the worked expressions.
const vz=(t:number)=>.8*PI/3*cos(PI*t/3)
const b=atan(.25)
verify('Physics I',pA,[
  N(I(vz,0,1.5)-I(vz,1.5,4.5)+I(vz,4.5,5)),
  N(atan(sqrt(7.35**2+2*9.80*4.9)/5)*180/PI),
  C(3,'Contact forces of ±11 N give matching accelerations (20−11)/3 and (11−5)/2.'),
  N(root(v=>(v*v/40*cos(b)-9.8*sin(b))/(v*v/40*sin(b)+9.8*cos(b))-.35,10,21)),
  N(sqrt(1+I(x=>16-5*x,0,root(x=>16-5*x,0,4)))),
  C(1,'Complete the square, U/U0=((x/a)²−1)²−1. Both roots of the inner difference minimize U.'),
  N(root(v=>3*(v-2)+2*(-2.5-2)+I(t=>48*t,0,.5),0,8)),
  C(0,'Perpendicular separation and relative velocity require (12−4t)4+(3−3t)3=0.'),
  N(root(t=>2*t/12-4.9-1.2/2,0,50)),
  N(I(t=>4*exp(-2*t),0,root(t=>4*exp(-2*t)-1,0,3))),
  C(2,'The root P/R of the speed derivative has derivative −P/(mv²), which is negative.'),
  N(.5*(2*3/5)*(6**2+4**2)),
])
const turn=root(t=>8*exp(-t/2)-2,0,4)
const settle=root(t=>3+6*exp(-.5*t)-4.5,0,10)
verify('Physics I',pB,[
  N((I(t=>8*exp(-t/2)-2,0,turn)+I(t=>2-8*exp(-t/2),turn,4))/4),
  N(hypot(12-4,8)),
  C(1,'For common a and T, (4g sin30+4a)=(3g sin60−3a), with B descending.'),
  N(I(t=>3+6*exp(-.5*t),0,settle)),
  N(root(v=>2*(v*v-4)+I(t=>8*t-32,0,4),0,10)),
  C(2,'The two zero-speed points are reflections through the equilibrium F/k.'),
  N(root(M=>I(t=>M*sin(10*PI*t)-9.8,0,.1)-5,0,150)),
  C(3,'In the inertial frame v=11−10t. Relative maximum occurs at v=3 before ground-frame v=0.'),
  N(20-3*((20-8)/4)),
  N(sqrt(8/(.4*1.25))*sqrt(1.25**2-(.4*9.8*1.25/8)**2)),
  C(0,'The field curl equals −2k. Its area integral over the disk is −2πkR².'),
  N(.5*(3/4)*((16/3)**2+8**2)),
])
assert.ok(abs(I(x=>x*x,0,1)-1/3)<1e-10)
import './physics-finals'
