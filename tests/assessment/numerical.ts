import a from '../../src/degree/assess/numerical/mid-a'
import b from '../../src/degree/assess/numerical/mid-b'
import c from '../../src/degree/assess/numerical/final-a'
import d from '../../src/degree/assess/numerical/final-b'
import {verify,N,C,root as R,integral as I,sqrt} from './reference'
import {solve,dot,norm,sub,scale} from './vector'
const dominant=[[8,-3,1],[2,5,-1],[-1,1,7]]
const margin=Math.min(...dominant.map((r,i)=>2*Math.abs(r[i])-r.reduce((s,v)=>s+Math.abs(v),0)))
const [a0,a1,a2]=solve([1,0,0,1],[1,1,1,5],[1,3,9,17])
const v=[2,1],Av=[11,5]
const gs=(y:number)=>(9-2*((8+y)/4))/5
const natural=Array.from({length:1000},(_,i)=>i)
verify('Numerical',a,[
 C(0,'The product of conjugate factors is one. The sum is positive throughout the specified domain.'),
 N(Math.max(.012,.006,.002)/margin),
 N(gs(gs(0))),
 N(natural.find(i=>16*.5**i<=2*.015)!),
 C(3,'An admissible midpoint has matching sign with one old endpoint or is itself a root. Replacing that endpoint preserves continuity and the bracket.'),
 N(R(k=>1*(k-9)+4*2*(2*k-22)+3*(3*k-30),9,11)),
 C(1,'Linear interpolation of two distinct ordinates is already a natural spline with nonzero slopes. Natural conditions constrain curvature.'),
 N(Math.max(...[.98,1.02].map(x=>Math.abs(100*(x**3-1))))),
 C(2,'The stored product plus the correction is (3,7)+(4,−4)=(7,3), the required swapped load.'),
 N(norm(sub(Av,scale(v,dot(v,Av)/dot(v,v))))),
 N(R(x=>-4*(3-x)+6*(x-1),1.5,2.5)),
 N(a0+2*a1+4*a2)
])
const slope=(p:number)=>sqrt(p-475)


const spline2=solve([1,1,0,0,0,2],[1,3,-1,0,0,0],[0,6,0,-2,0,0],[0,0,0,2,12,0],[0,0,2,4,8,1])
const lm=solve([3,3,12],[3,5,15])
const signs=[-.04,.04]
verify('Numerical',b,[
 N(480*(slope(480.0001)-slope(479.9999))/.0002/slope(480)),
 N(solve([2,-2,-7],[8,4,12])[0]),
 C(1,'In the diagonal error model each eigencomponent evolves alone. The second multiplier has magnitude 1.02.'),
 N(natural.slice(1).reduce((r,j)=>r+.018*.7**j,0)),
 N(solve([2,1,5],[1,4,9])[0]),
 C(3,'A positive additive perturbation adds its Jacobian action to the old residual, so the right linearized target is minus the residual.'),
 N(2+spline2[2]+spline2[3]+spline2[4]),
 N(100*240*.0015/150),
 C(0,'The explicit range excludes zero. Repeated halving still keeps the switch point in the interval.'),
 C(2,'Orthogonal transforms preserve Euclidean lengths while the Gram matrix would square the spectral conditioning.'),
 N(8-lm[0]-3*lm[1]),
 N(Math.max(...[-.012,.012].flatMap(u=>[-.024,.024].flatMap(v=>[-.036,.036].map(w=>dot([1,2,4],solve([1,0,0,u+.03],[1,1,1,v+.03],[1,3,9,w+.03])))))))
])

const ax=(v:number[])=>[3*v[0]+v[1],v[0]+2*v[1]]
const A2=ax(ax([0,1]))
const lumped=[3,5,4]
verify('Numerical',c,[
 N(solve([1,9,6.810],[1,1,6.090])[0]),
 N(2*I(t=>1/(1-1e-9*t)**2,-1,1)/2),
 C(3,'Each linear piece has area given by its own width and the average of its two end ordinates.'),
 N(solve([1,1,0],[1,1.001,.0002])[0]),
 N(3+.25*(-1)+.25**2/2*(2+1)),
 C(1,'The rational characteristic root is negative with magnitude about .818 while the reference exponential is positive and tiny.'),
 N(dot(A2,ax(A2))/dot(A2,A2)-1),
 C(2,'Symmetric continuation at a flat end exchanges the ghost and interior values exactly.'),
 N(1000*(2-R(x=>16*(x-2)+.064+.016,1,2))),
 N(R(h=>Math.min(lumped.reduce((s,g)=>s-g*h/24,1),1-7*h/18-8*h/18),0,3)),
 C(0,'A repeated interior root keeps both endpoint signs positive. At 4 the Newton correction is 5/11. Locally the leading term in f is four times squared error, giving linear convergence with factor one half.'),
 N(Math.min(...natural.map(n=>3+n/333).map(r=>r+4/r))),
 C(1,'The quadratic fit nests the line. Orthogonality accompanies the least-squares solution without implying correct extrapolation.'),
 N(Math.max(...signs.flatMap(u=>signs.flatMap(v=>signs.map(w=>dot([-3,4,-1],[u,v,w])/.04/4))))),
 N(R(h=>.02+4*h*h/8-.1,0,1)),
 N(I(x=>3+2*x**3,-1,3)),
 C(3,'Both discrete estimates act on zero forcing. The true impulse is nonzero, so agreement of the pair cannot certify the step.'),
 N(R(y=>y-.5-.32*y*y,.5,1)),
 N(solve([2,-1,1+2/9],[-1,2,4/9])[1]),
 C(0,'The lowest exact cost among designs with lower margin bound nonnegative is 85.')
])
const jac=(v:number[])=>[(5+v[1])/4,(10+2*v[0])/6]
const jj=jac(jac([0,0]))
const f=(x:number)=>x*x*x+x-4
const step=(x:number)=>x**3-2
const [limit]=solve([1,1/16**2,2.460],[1,1/32**2,2.475])
let lo=1,hi=2
for(let k=0;k<3;k++){
 const x=(lo+hi)/2
 if(f(lo)*f(x)<0)hi=x
 else lo=x
}
verify('Numerical',d,[
 C(2,'The minimizer of Ah²+B/h satisfies B=2Ah³. The second derivative is positive on the positive axis.'),
 N(I(t=>16*t-8*t*t,0,1)),
 C(3,'At 20 kN the permitted errors are 3 and 6 mN respectively. The observed 4 mN lies between them.'),
 N(2*(1+.2+.2**2/2+.2**3/6+.2**4/24)-1.2),
 N(R(ms=>Math.min(1-8*ms/1000,1-160*ms/1000),1,100)),
 C(1,'Only the revised residual tests equilibrium for the revised row.'),
 N(R(s=>2.5*(1-s)+4.75*s-3.5,0,1)),
 N(10-dot([-2,6],jj)),
 C(0,'The face energy debit and credit must be identical. Temperature changes scale inversely with their own storage capacities.'),
 N((lo+hi)/2),
 N(Math.max(0,Math.min(10,8-.5*(2*(9-3)**2-2*(7-3)**2)/2))),
 N([1,.5,.25,.125].map(a=>.5-a*step(.5)/.75).find(x=>x>=.5&&x<=2&&Math.abs(step(x))<Math.abs(step(.5)))!),
 C(1,'Successive changes have opposite signs, inconsistent with one dominant h² contribution over this spacing range.'),
 N(R(a=>(.5+(a-1)/4-.6)/4+(.25+(a-1)*3/16-.4)*3/16,1,2)),
 N(natural.slice(1).find(n=>n%2===0&&2/180*(2/n)**4*90<=.005)!),
 C(0,'Straight segment slopes can jump. Cubic spline derivative continuity is explicit at ordinary knots.'),
 N(solve([1,-.2,1],[5,1.8,0])[1]),
 N(Math.abs(2.475-limit)*1000),
 N(R(T=>30*(T-45)-5*(2*(20-T)+4*(80-T)+20),0,100)),
 C(2,'Any interior convex combination has strictly higher cost than the corresponding endpoint chord under strict concavity.')
])
