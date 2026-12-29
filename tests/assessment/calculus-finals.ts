import {strict as assert} from 'node:assert'
import {N,C,integral as I,root,verify,sin,cos,tan,atan,exp,log,sqrt,abs,PI,hypot}from './reference'
import a from '../../src/degree/assess/calc2/final-a'
import b from '../../src/degree/assess/calc2/final-b'
const sum=(n:number,f:(k:number)=>number)=>Array.from({length:n},(_,i)=>f(i+1)).reduce((s,x)=>s+x,0)
const first=(f:(i:number)=>boolean)=>Array.from({length:200},(_,i)=>i+1).find(f)!
const fact=(k:number):number=>k<=1?1:k*fact(k-1)
const poly=(x:number)=>sum(5,n=>(-1)**(n-1)*x**(2*n-2)/fact(n-1))
const distance=(u:number)=>sqrt((1+u)**2-4)
verify('Calculus II',a,[
  N(1/sqrt(5-1)-(5-4)/4/(5-1)**1.5), // differentiate y=(x-4)sqrt(x-1)
  C(2,'sqrt(2+u) has derivative no larger than 1/sqrt(8) on [0,2], a contraction toward 2.'),
  N(I(r=>log(r)**2,1,exp(1))/(exp(1)-1)),
  C(0,'Subtract two harmonic terms. The difference is (n²−1)/(n³+n), nonnegative.'),
  N(4*PI-2*(4*PI/3-sqrt(3))), // remove the circle lens as two sectors less triangles
  N(first(n=>(2*n+1)**(-3)<=1e-5)),
  N(I(x=>sin(x)**3*sin(3*x),0,PI)/(PI/2)),
  C(3,'At −1 the series alternates, at 5 it has positive p=1/2 terms.'),
  N(I(t=>sqrt((2+t*t)**2-4)/(2+t*t)*2*t,0,sqrt(2))),
  N(first(n=>n%2===0&&.4**(n+2)/fact(n+2)<1e-6)),
  N(I(x=>(x*x+2*x+2)/(x*(x+2)),1,3)),
  C(1,'Both derivatives vanish and the secant slope from the origin is t, tending to zero.'),
  N(root(p=>1/(p-1)-3,1.001,10)),
  C(0,'The two circles are centered at (1,0) and (0,1), with common points (0,0),(1,1).'),
  N(first(n=>1/(n+4)**3<=.000080)),
  C(3,'The spherical band formula gives area 2πRH=12π; the caps are excluded.'),
  N(sum(120,n=>n*n/3**n)),
  N(I(x=>.5*sin(x)**2,0,PI)/I(x=>sin(x),0,PI)),
  C(1,'The sum of even-odd pairs exceeds the harmonic partial sum on those indices.'),
  N(I(poly,0,.6)),
])
assert.ok(I(x=>poly(x)-exp(-x*x),0,.6)<3e-6)
assert.ok(I(x=>poly(x)-exp(-x*x),0,.6)>1e-6)
verify('Calculus II',b,[
  N(2*atan(.5)*180/PI),
  C(3,'S1 is ln(4/3) and S2 is ln(3/2), excluding all other proposed partial sums.'),
  N(I(x=>x*x*sin(2*x),0,PI)),
  C(2,'For n>16, aₙ<(3/4)^n, so root test agrees with a geometric upper bound.'),
  N(I(t=>hypot(2*cos(t)-2*t*sin(t),2*sin(t)+2*t*cos(t)),0,sqrt(3))),
  N(sum(5,n=>(-1)**(n+1)/n**4)),
  N(I(t=>tan(t)**3/cos(t)**5,0,PI/3)),
  C(0,'At −3 every derivative term is negative. At 1 there is a signed alternating harmonic factor.'),
  N(I(x=>1/(x*x-2*x+2)**2,0,1)),
  N(6*(.2/.8)**4/fact(4)),
  N(I(x=>(2*x**3+3)/(x*x+1),0,1)),
  C(2,'The position is even. Velocity is odd and acceleration even.'),
  N(I(t=>-t*exp(-t/2),0,80,65536)),
  C(1,'x and y have period π, with three successive disjoint petal interiors before the path repeats.'),
  N(sum(60,k=>5/6**5*(.2)**(k-1))),
  C(0,'Applying the semicircle area formula and integrating gives π(9·9−6·81/4+243/5)/8.'),
  N(sum(100,n=>.5**n/(n*(n+1)))),
  N(I(x=>200*x+10000*x**3,.05,.15)),
  C(3,'The even subsequence of partial sums equals that of the alternating odd reciprocals. The unsigned sum diverges.'),
  N(root(h=>(2*h**3+2*h**3)/(2*h)-.0005,.001,.1)),
])
