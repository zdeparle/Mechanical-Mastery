import a from '../../src/degree/assess/diffeq/mid-a'
import b from '../../src/degree/assess/diffeq/mid-b'
import c from '../../src/degree/assess/diffeq/final-a'
import d from '../../src/degree/assess/diffeq/final-b'
import {verify,N,C,integral as I,root as R,sqrt,cos,sin,log,exp,PI,hypot} from './reference'
import {add,scale,solve} from './vector'
const evolve=(end:number,u:number[],f:(t:number,v:number[])=>number[],steps=400)=>{
 const h=end/steps
 for(let i=0;i<steps;i++){
  const t=i*h
  const k1=f(t,u)
  const k2=f(t+h/2,add(u,scale(k1,h/2)))
  const k3=f(t+h/2,add(u,scale(k2,h/2)))
  const k4=f(t+h,add(u,scale(k3,h)))
  u=add(u,scale(add(add(k1,k4),scale(add(k2,k3),2)),h/6))
 }
 return u
}
const derivative=(f:(x:number)=>number,x:number,h=.0002)=>(f(x-2*h)-8*f(x-h)+8*f(x+h)-f(x+2*h))/(12*h)
const yA=(t:number,y:number)=>2*t+1-y+t*t
let euler=1
for(const t of [0,.25])euler+=.25*yA(t,euler)
const AB=solve([8,12,12],[-12,8,0])
verify('Differential equations',a,[
 N(euler-1.25),
 C(3,"For a positive gap u=√(y−2) starts at 1 and obeys u′=−(3−u²)/2 ≤ −1. It reaches zero no later than t=1."),
 N(evolve(6,[54],(t,[m])=>[-3*m/(18-t)])[0]),
 N(evolve(PI/4,[3,-2],(t,[x,v])=>[v,-4*v-8*x])[0]),
 C(1,'The operator maps t² sin(3t)/12 to t cos(3t) plus sin(3t)/6. The latter is canceled by t cos(3t)/36.'),
 N(evolve(2,[2*exp(-2)],(t,[y])=>[4*t-2*y])[0]),
 N(evolve(1,evolve(1,[0,0],(t,[x,v])=>[v,3-x-2*v]),(t,[x,v])=>[v,-x-2*v])[0]),
 C(0,'For y=tan(t+π/4), the denominator cosine first vanishes at −3π/4 and π/4 around zero.'),
 N(R(t=>evolve(t,[4],(s,[x])=>[-2*s*x**1.5])[0]-4/9,0,2)),
 C(2,"The gradient of y exp(x)+xy²+ln y gives the supplied form for every y>0. At (0,1) its y partial is 2 and its level is 1."),
 N(3*hypot(...AB)),
 N(evolve(.5,[0,3],(t,[x,v])=>[v,-4*x-4*v])[0])
])
const mat=(t:number)=>evolve(t,[0,6],(s,[x,v])=>[v,-6*v-8*x])
verify('Differential equations',b,[
 C(2,"The even subsequence ratio is −0.84. The odd subsequence has that same ratio, while the exact two-step ratio is exp(−2.8)."),
 N(I(y=>1/(y*y-4),3,6)),
 N(evolve(1,[2],(x,[y])=>[-(2*x+y)/(x+2*y)])[0]),
 C(0,'The initial pair x=1, x′=−12 puts a negative coefficient on the slow mode, forcing a crossing.'),
 N(evolve(PI/4,[0,0],(s,[x,v])=>[v,1/cos(s)-x])[0]),
 N(evolve(2,[0,3,-8],(s,[x,v,a])=>[v,a,-6*a-12*v-8*x])[0]),
 C(3,'Causal Green functions are exp(−3t) and exp(−.75t) sin(√31 t/4) times 2/√31. Their right limits and second derivative balance give the required jumps.'),
 N(I(v=>2*v/(1+v*v),1,4)),
 N(R(t=>mat(t)[1],.1,1)),
 C(1,'By linearity the coefficients of the two forced solutions must each be one. Their sum includes two initial responses so the homogeneous coefficient must be minus one.'),
 N(I(s=>s*exp(s-3),2,3)),
 N(R(t=>evolve(t,[0,0],(s,[x,y])=>[1-x,2*(x-y)])[1]-.5,0,2))
])
const dy=[1,-1]
for(let n=0;n<4;n++)dy.push(-dy[n+1]-(n+2)*dy[n])
const T=5*log(4/3)
const p1=R(w=>PI/sqrt(w/2-4)-.50,9,300)
const osc=(t:number)=>evolve(t,[0,5/2],(s,[x,v])=>[v,-2*v-10*x],1200)
verify('Differential equations',c,[
 N(evolve(log(2),[0,0],(t,[x,y])=>[-2*x+y+3,x-2*y-1])[0]),
 C(0,'The radial energy decreases along every nonconstant trajectory. Its derivative vanishes only on the line y=0, whose only complete orbit is the equilibrium.'),
 N(dy[5]/120),
 N(2*cos(2*PI)+I(x=>1.5*sin(2*(PI-x))*sin(2*x),0,PI)),
 C(2,'The associated first-order system for the difference has initial state zero, no forcing and a continuous coefficient matrix.'),
 N((I(x=>2*x*sin(2*PI*x/3),0,1)+I(x=>(3-x)*sin(2*PI*x/3),1,3))/I(x=>sin(2*PI*x/3)**2,0,3)),
 N(I(h=>1/(sqrt(h)-1),4,9)),
 C(1,'The slope term at the right cancels that at the left when integrated in space. Any line with slope g is steady.'),
 N(evolve(3,[1],(s,[y])=>[(log(1+s)-2*y)/(1+s)])[0]),
 C(3,"Insertion of −cf′/2 in the velocity integral of the d’Alembert solution adds f(x−ct)/4 and subtracts f(x+ct)/4 from the equal split."),
 N(p1),
 C(0,'N annihilates its image. The exponential of the nilpotent part is linear in t.'),
 N(evolve(PI/4,[1,-2],(t,[x,v])=>[v,4+6*cos(2*t)-4*x])[0]),
 N(derivative(x=>x*(.3-x*x),sqrt(.3))),
 C(1,'The causal second-order step response starts with 7t²/2. Its velocity begins from zero and its second derivative from seven.'),
 N(solve([5,0,-1],[1,12,0])[1]),
 N(-2*osc(2*PI/3)[1]),
 C(3,'The vanishing boundary form in the difference of the two inner products leaves the eigenvalue separation times the weighted mode overlap.'),
 N(I(x=>6*sin(x)*exp(-.2*T)+4*sin(2*x)*exp(-.8*T)+3*sin(3*x)*exp(-1.8*T),0,PI)/PI),
 N(.5+I(x=>2/(1+x*x),-1,1)/4)
])
const curve=(t:number)=>evolve(t,[2,-10],(s,[x,v])=>[v,-6*v-9*x])
const u=(t:number)=>t*t*exp(-t)
const wave=(x:number)=>6*sin(PI*x/2)
verify('Differential equations',d,[
 C(1,'Differentiating the trigonometric propagator gives A times the propagator because A²=−4I. Its initial value is I.'),
 N(R(w=>w*w+.25-2,0,3)),
 N((I(s=>4*exp(-2*s),0,.10)-.4)/.01),
 N(R(x=>2*x*(x-1)+5*x+1,-2,-.8)),
 C(3,'The load is orthogonal to the nullspace. A forced third sine plus any homogeneous second sine solves the two endpoints.'),
 N(R(t=>evolve(t,[0],(s,[x])=>[2*s*(1-x)**2/(1+s*s)],1000)[0]-.75,0,5)),
 N(I(x=>cos(PI*x/4)*cos(PI*x),-2,2)/I(x=>cos(PI*x)**2,-2,2)),
 C(2,'The local potential xy² has partials y² and 2xy. Its level through (0,1) has nonvanishing gradient.'),
 N(R(t=>4*2*exp(-.01*PI*PI*t)-1,1,100)),
 C(1,'Following the right-going characteristic from x=5 meets the initial segment for travel distances four to six meters.'),
 N(curve(R(t=>curve(t)[1],0,1.5))[0]),
 N(evolve(2,[0,0],(s,[x,y])=>[-x+exp(-s),3*x-y])[1]),
 C(3,'A resonant natural mode with no damping has a term linear in time multiplying a sinusoid. The other one has a finite steady transfer gain.'),
 N(hypot(2,1)),
 N(evolve(1,[1,-1],(s,[x,v])=>[v,-4*v-13*x])[0]),
 C(0,'Every sine term vanishes at the origin. The opposite one-sided traces cancel.'),
 N(derivative(u,1)+2*u(1)),
 C(2,"In I the radial square decreases at rate −2y² and only the origin remains in y=0. In II y stays between y₀ and x₀² and x stays fixed, proving stability without attraction."),
 N(R(s=>cos(3*sqrt(s-2)),3,6)),
 N((wave(.5)+wave(1.5))/2+I(x=>24*PI*sin(3*PI*x/2),.5,1.5)/8)
])
