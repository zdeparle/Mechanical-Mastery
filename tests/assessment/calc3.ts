import a from '../../src/degree/assess/calc3/mid-a'
import b from '../../src/degree/assess/calc3/mid-b'
import c from '../../src/degree/assess/calc3/final-a'
import d from '../../src/degree/assess/calc3/final-b'
import {verify,N,C,integral as I,root as R,PI,exp,log,sqrt,hypot,sin,cos} from './reference'
import {unit,cross,dot,norm,sub,scale,solve,second} from './vector'

const derivative=(f:(t:number)=>number,t:number,h=.00001)=>(f(t+h)-f(t-h))/(2*h)
const area=(f:(x:number,y:number)=>number,a:number,b:number,y0:(x:number)=>number,y1:(x:number)=>number)=>
 I(x=>I(y=>f(x,y),y0(x),y1(x),240),a,b,400)
const points=solve([-2,1,-2],[-1,2,-3])
const t=points[0],s=points[1]
const curve=[1,1,2],dd=[0,1,4],normal=sub(dd,scale(unit(curve),dot(unit(curve),dd)))
verify('Calc III',a,[
 N(R(c=>dot(sub([8,-3,4],scale(unit([2,-2,1]),c)),[2,-2,1]),0,10)),
 C(2,'A displacement (1,−3,−5) changes neither defining linear form.'),
 N(sqrt(2*norm(curve)**2/norm(normal))),
 C(0,'The bound by absolute y gives continuity. The quotient along the diagonal is nonzero despite zero coordinate derivatives.'),
 N(derivative(x=>(1+x*x)**2*exp((1+x*x)/(1+x)-1),1)),
 N(2*3**4),
 N(I(u=>u*u*cos(u**3),0,1)),
 N(norm(sub([1+t,t,0],[s,3,4+s]))),
 C(1,"Expand the path around u=0 to second order. The displacement difference has leading term 2t²r′(0), giving equal first derivatives and a second derivative difference 4r′(0)."),
 N(derivative(x=>x**3/(1+2*x),1)),
 C(3,'The objective is at most x squared, hence one. Both endpoints of the x diameter achieve it.'),
 N(2*(PI/4-.5))
])
const y0=(x:number)=>x*x,y1=(x:number)=>2*x
const b6=R(y=>derivative(t=>3*(5-2*t)**2+2*(5-2*t)*t+2*t*t,y),-5,5)
verify('Calc III',b,[
 C(1,'Dotting (4,4.5) with the two unit vectors returns 4 and 6.'),
 N(Math.acos(norm(sub([2,1,-2],scale(unit([2,-1,2]),-1/3)))/3)*180/PI),
 N(2*I(u=>hypot(1-u*u,2*u,1+u*u),0,1)),
 N(derivative(y=>12*sqrt(1-.25-y*y/36),3)),
 C(3,'The direction (2,−1,−1) is tangent and differs from the gradient only by a multiple of the normal.'),
 N(3*(5-2*b6)**2+2*(5-2*b6)*b6+2*b6*b6),
 N(area((x,y)=>x*y,0,2,y0,y1)/area(()=>1,0,2,y0,y1)),
 N(sqrt(2*(25+49)-64)),
 C(0,'The bound on 1 minus cosine follows by integrating sine or using a squared sine and its argument bound.'),
 N((R(z=>1.000003*exp(z-1)+1.999998*z*z-3,.8,1.2)-R(z=>.999997*exp(z-1)+2.000002*z*z-3,.8,1.2))/.00002),
 C(2,'Every feasible point satisfies x and y zero, so the singleton feasible set attains its minimum.'),
 N(R(r=>hypot(36/r,2)-5,2,12))
])
verify('Calc III',c,[
 N(I(r=>2*PI*r*((9-r*r)-1),0,sqrt(8))),
 C(1,"The interval v in [π,3π/2) maps onto just the upper half. Its additional mass is positive and smaller than the total."),
 N(norm([15,-30,15])),
 N(I(y=>3*(2-y)**2*y,0,2)/I(y=>3*(2-y)**2,0,2)),
 C(0,"Along the upper half the non-gradient work is +6π. Along the lower traversal from right to left it is −6π. Both scalar endpoint differences are identical."),
 N(I(x=>-x*x+x**3/3,0,1)+I(x=>-(x**3)+2*x**4/3,1,0)),
 C(3,'Substitute an arbitrary point on L translated by an arbitrary multiple of d. The value of 3x + y − z stays at 5.'),
 N(6*PI*I(z=>z*z,1,3)-81*PI+3*PI),
 N(derivative(t=>norm([cos(t)-sin(t),sin(t)+cos(t),1])*exp(t),log(2))),
 C(2,"Close the port with a matching outward patch of curl flux +4. The intact lateral flux is +5−18, so removing the patch gives −17."),
 N(second(x=>x===0?1:Math.expm1(x*x)/(x*x),0)),
 C(0,'At both z extremes the set contracts to the axis. Width grows up to the intersection plane then shrinks.'),
 N(.05*derivative(r=>PI*r*r*(80-3*(r-20)),20,.0001)),
 N(area((u,y)=>u**2,1,3,u=>u/3,u=>u/2)),
 N(I(t=>dot([2*t**3+t,2*t*t+t,t**3],[1,2*t,2]),0,1)),
 C(1,'The trace is zero, and rigid rotation is the mean of the two basis line-element rates 3 and 5.'),
 C(3,'On y=0 sufficiently small nonzero x gives a positive fourth-order term while along y=x² only the negative sixth power survives.'),
 N(6*I(t=>4*cos(t)**2*sin(t)*2,0,PI/2)-6*I(t=>cos(t)**2*sin(t),0,PI/2)),
 N(2*I(x=>(1+x)*hypot(1,sqrt(x)),0,3)),
 N(2*PI*I(r=>(2*r*r+1+.5*(4-r*r)**2)*r,0,2))
])
const A=[6,0,0],B=[0,3,0],D=[0,0,2]
const edge=(p:number[],q:number[])=>I(t=>{const [x,y,z]=sub(p,scale(sub(p,q),t));return dot([z,x,2*y],sub(q,p))},0,1)
verify('Calc III',d,[
 N(I(z=>PI*(4-z*z),-2,2)),
 C(2,'At x and y equal one the forward determinant is −2, so unit parameter area corresponds locally to half a unit of physical area. Scaling both x and y by a multiplies area by a squared.'),
 N(Math.abs(dot([10,-5,2],unit(cross([1,2,2],[2,1,-2]))))),
 N(I(t=>5*t*t*(1+t)*2*3,0,1)),
 C(3,"On x=0 equality of cross derivatives requires 3=5−a. At that value the field is the gradient of x² exp(y)+3xy−cos(x)+sin(y)."),
 N(I(y=>5*((4-1.5*(y-1))**2-1)/2,1,3)),
 C(0,'Nonproportional normals give two pivots. Proportional rows cannot select a line.'),
 N(area((x,y)=>dot([x*y,x,2*y],cross([1,0,y],[0,1,x])),0,1,()=>0,()=>2)),
 N(hypot(2,2,4)),
 C(1,'The divergence of (x,y,−z) is 1. The other options each have verified smooth vector potentials.'),
 N(second(x=>exp(-x*x),1)+second(y=>exp(-1-2*y*y),0)),
 C(3,'A constant azimuth section intersects the cone at 45 degrees, and the outer sphere extends from zero to 4 cos φ.'),
 N(solve([1,1,1,0],[2,-1,3,0],[1,0,0,.3])[2]),
 N(7*I(v=>exp(1-v)-1,0,1)),
 N(I(x=>1/x,1,2)+I(y=>2*exp(2*y),0,log(2)/2)+I(z=>log(2)+z,0,3)),
 C(0,'At the unit square the fluxes vanish but the second field gives a circulation of six.'),
 C(2,'The omitted edge holds the maximizer of the closed problem. Products along the diagonal approach one from below.'),
 N(I(x=>x*exp(x),0,1)+I(x=>(2-x)*exp(x),1,2)),
 N(norm(cross([2,0,1],[0,3,2]))*(2+3+4)/6),
 N(edge(A,B)+edge(B,D)+edge(D,A))
])
