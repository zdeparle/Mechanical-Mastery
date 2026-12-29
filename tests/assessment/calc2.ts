import {strict as assert} from 'node:assert'
import {N,C,integral as I,root,verify,sin,cos,tan,atan,exp,log,sqrt,abs,PI,hypot}from './reference'
import mA from '../../src/degree/assess/calc2/mid-a'
import mB from '../../src/degree/assess/calc2/mid-b'
const minimum=(test:(n:number)=>boolean)=>Array.from({length:100},(_,i)=>i+1).find(test)!
verify('Calculus II',mA,[
  N(I(t=>4*(t/3)*cos(PI*t/6),0,3)),
  N(I(t=>64*sin(t)**4*cos(t)**2,0,2*PI)/(2*PI)),
  N(I(x=>x*x/sqrt(9-x*x),0,1.5)),
  C(2,'The quotient tends to one. Both orders at the pole 1 and two coefficients at the conjugate pair are required.'),
  N(minimum(n=>2*(2/n)**2/12<=.001)),
  N(I(y=>2*PI*(3-y)*(y-y*y),0,1)),
  N(9.81*(2*3+2*(2+4/3))), // rectangular and triangular first moments
  C(0,'A1=2/3 and A2=8/15. Only the coefficient 2n/(2n+1) fits both consecutive ratios.'),
  N(I(x=>(3*x+5)/((x+1)**2*(x+2)),0,1)),
  C(3,'Independent cutoffs give log(epsilon/delta), dependent on the limiting path.'),
  N(I(x=>hypot(1,.5*x*x-.5/x**2),1,2)),
  C(1,'Equal masses centered at 3 and 4 m balance at 3.5 m.'),
])
verify('Calculus II',mB,[
  N(I(x=>2*x*atan(x),0,1)),
  N(I(t=>sin(5*t)*cos(2*t),0,PI/2)/(PI/2)),
  N(I(x=>(x-1)**2/(9+(x-1)**2)**1.5,1,5)),
  C(1,'Differentiating the arctangent with factor 1/2 gives 1/Q.'),
  N(minimum(n=>n%2===0&&2*(2/n)**4*exp(1)/16/180<=5e-6)),
  N(I(y=>PI*((2+sqrt(1-y*y))**2-(2-sqrt(1-y*y))**2)*2*y,0,1,524288)),
  N(9.81*PI/3*(4*4*(5-3)-2*(5-1.5))), // subtract two cones by first moments
  C(3,'x(sin(log x)-cos(log x))/2 is an antiderivative. Its endpoint difference is (b+1)/2.'),
  N(I(x=>(x+2)/((x+1)*(x*x+1)),0,1)),
  C(0,'The substitution x=t² gives twice the arctangent, tending to pi.'),
  N(I(t=>1/cos(t),0,PI/3)),
  C(2,'The centroid depths of the uniform triangular areas have ratio two.'),
])

import './calculus-finals'
