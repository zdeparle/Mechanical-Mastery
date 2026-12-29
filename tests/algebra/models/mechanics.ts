import assert from 'node:assert/strict'

type Reference = {
  method:string
  samples:number[][]
  tolerance?:number
  evaluate?:(...args:number[])=>number
  fromNames?:(row:Record<string,number>)=>number
}
const {sqrt,hypot,sin,cos,abs,atan,atan2,PI}=Math
type F = (x:number)=>number
const plus=(...v:number[][])=>v[0].map((_,j)=>v.reduce((s,x)=>s+x[j],0))
const times=(c:number,v:number[])=>v.map(x=>c*x)
const inner=(a:number[],b:number[])=>a.reduce((s,x,j)=>s+x*b[j],0)
const cross=([x,y,z]:number[],[a,b,c]:number[])=>[y*c-z*b,z*a-x*c,x*b-y*a]
const norm=(x:number[])=>hypot(...x)
const unit=(v:number[])=>times(1/norm(v),v)
function solve(rows:number[][]){
  // Solve an augmented system to evaluate joint, contact and measurement models.
  const a=rows.map(x=>x.slice())
  assert(a.length&&a.every(r=>r.length===a.length+1))
  for(let j=0;j<a.length;j++){
    let i=j
    for(let k=j+1;k<a.length;k++)if(abs(a[k][j])>abs(a[i][j]))i=k
    ;[a[j],a[i]]=[a[i],a[j]]
    const pivot=a[j][j]
    assert(abs(pivot)>1e-20)
    a[j]=a[j].map(x=>x/pivot)
    for(i=0;i<a.length;i++)if(i!==j)a[i]=a[i].map((x,k)=>x-a[i][j]*a[j][k])
  }
  return a.map(r=>r[a.length])
}
function zero(f:F,lo:number,hi:number){
  if(!f(lo))return lo
  if(!f(hi))return hi
  const s=Math.sign(f(lo))
  assert.equal(Math.sign(f(hi)),-s)
  for(let j=0;j<96;j++){
    const mid=(lo+hi)/2,sign=Math.sign(f(mid))
    if(!sign)return mid
    if(sign===s)lo=mid
    else hi=mid
  }
  return (lo+hi)/2
}
function integrate(f:F,a:number,b:number,n=192){
  const h=(b-a)/n
  let total=0
  for(let j=0;j<n;j++){
    const left=a+j*h
    total+=f(left)+4*f(left+h/2)+f(left+h)
  }
  return total*h/6
}
export const references:Record<string,Reference>={
  'statics/01':{
    method:'Resolve the requested vector in normalized actuator directions and square the solved axial force.',
    samples:[[1,2,50,90],[.24,.36,400,-30]],
    fromNames:({a,b,P,Q})=>{
      const u=unit([1,a]),v=unit([1,-b])
      return solve([[u[0],v[0],P],[u[1],v[1],Q]])[0]**2
    }
  },
  'statics/03':{
    method:'Translate the resultant within the plane z = 0 and minimize residual moment by solving the two least-squares normal equations.',
    samples:[[.16,.14,.06,110,230,75],[.8,.2,.1,380,125,720]],
    fromNames:({a,b,c,P,Q,W})=>{
      const M=plus(cross([0,0,a],[P,0,0]),cross([0,0,b],[0,Q,0]),cross([c,0,0],[0,0,W]))
      const R=[P,Q,W],u=cross([1,0,0],R),v=cross([0,1,0],R)
      const [x,y]=solve([[inner(u,u),inner(u,v),inner(M,u)],[inner(u,v),inner(v,v),inner(M,v)]])
      const rest=plus(M,cross([-x,-y,0],R))
      return inner(rest,rest)
    }
  },
  'statics/04':{
    method:'Resolve the ramp normal and balance the vertical pin load, the normal and the actuator with a moment equation about the roller.',
    samples:[[.33,.48,.4,.22,.12,260],[.12,.3,.32,.13,2.1,1300]],
    fromNames:({a,b,h,k,s,W})=>{
      assert(k>0&&h>k)
      const [x,y]=unit([-s,1])
      const [N,F]=solve([[x,1,0,0],[y,0,1,W],[0,h-k,-b,(a-b)*W]])
      assert(N>0)
      return F
    }
  },
  'statics/05':{
    method:'Model the hinge as a point locator at O and a floating journal at (a,b,0). Solve for the two transverse journal forces and the strut using all moment components.',
    samples:[[.2,.25,.45,.06,.19,900,80],[.6,.1,.25,.06,.4,200,510]],
    fromNames:({a,b,c,d,h,H,W})=>{
      const p=[a,b,0],M=cross([0,d,h],[-H,0,W])
      const f1=cross(p,unit([-b,a,0])),f2=cross(p,[0,0,1]),f3=cross([c,0,0],[0,0,1])
      return solve(M.map((x,i)=>[f1[i],f2[i],f3[i],x]))[2]
    }
  },
  'statics/06':{
    method:'Evaluate the distributed weight torque about a trial line support directly in dimensional x and bisect to equilibrium.',
    samples:[[.34,.85,.15],[1.4,.08,1.8]],
    fromNames:({L,p,q})=>{
      assert(p>0&&p<1)
      const width=(x:number)=>.15*((L-x)/L+p*x/L)
      const density=(x:number)=>.04*((L-x)/L+(1+q)*x/L)
      return zero(x0=>integrate(x=>9.81*(x-x0)*density(x)*width(x),0,L,32),0,L)
    }
  },

  'statics/07':{
    method:'Solve the ten joint equilibrium equations for all seven two-force members and the three support components at once.',
    samples:[[2,1,900,-450],[.8,.9,850,425]],
    fromNames:({a,h,P,H})=>{
      assert(abs(H)*h<a*P)
      const p=[[0,0],[a,0],[2*a,0],[a/2,h],[1.5*a,h]]
      const eq=Array.from({length:10},()=>Array<number>(11).fill(0))
      const pairs=[[0,1],[1,2],[0,3],[3,1],[3,4],[1,4],[4,2]]
      pairs.forEach(([i,j],k)=>{
        const u=unit(plus(p[j],times(-1,p[i])))
        for(let d=0;d<2;d++){eq[2*i+d][k]=u[d];eq[2*j+d][k]=-u[d]}
      })
      eq[0][7]=eq[1][8]=eq[5][9]=1
      eq[3][10]=P;eq[6][10]=-H
      const solution=solve(eq)
      assert(solution[8]>0&&solution[9]>0)
      return solution[0]
    }
  },
  'statics/09':{
    method:'Integrate the moment of each inward force at its actual point of application along the circular edge.',
    samples:[[.75,.25,.14,850,60],[.16,.23,.06,950,80]],
    fromNames:({a,b,R,q,P})=>{
      assert(R>0)
      const curve=integrate(t=>{
        const n=[cos(t),sin(t),0]
        return cross(plus([a,b,0],times(R,n)),times(-q*R,n))[2]
      },0,PI/2,512)
      return -curve-cross([a,b+R,0],[-P,0,0])[2]
    }
  },
  'statics/10':{
    method:'Start from a right-hand cut with the applied end couple, fit its parabolic moment diagram at three stations and use the stationary ordinate and both ends.',
    samples:[[.8,1100,100],[3.7,640,3800]],
    fromNames:({L,q,C})=>{
      assert(2*C<q*L*L)
      const b=integrate(x=>q*x/L,0,L)+C/L
      const moment=(x:number)=>b*(L-x)-C-integrate(u=>q*(u-x),x,L)
      const [j,k,l]=solve([0,L/2,L].map(x=>[x*x,x,1,moment(x)]))
      const t=-k/(2*j)
      assert(t>0&&t<L)
      return (j*t+k)*t+l+Math.min(moment(0),moment(L))
    }
  },
  'statics/12':{
    method:'Combine the wedge angle and friction angle to get the force inclination, then resolve the resultant against the horizontal drive and the weight.',
    samples:[[.25,.12,600,300],[.4,.18,1200,1050]],
    fromNames:({s,m,W,P})=>{
      assert(P*(1-m*s)>W*(s+m))
      const angle=atan(s)+atan(m)
      const [force,g]=solve([[sin(angle),0,P],[cos(angle),-P,W]])
      assert(force>0&&g>0)
      return g
    }
  },
  'statics/14':{
    method:'Differentiate the total potential of spring and weight along the two actual rack coordinates by a centered secant, exact for a quadratic.',
    samples:[[.25,.40,.625,900,160],[.80,.08,2,1250,240]],
    fromNames:({a,b,r,k,W})=>{
      const U=(x:number)=>.5*k*hypot(a+x,b-r*x)**2+W*(b-r*x)
      const d=Math.min(a,b/r)/8
      return (U(d)-U(-d))/(2*d)
    }
  },

  'solids/01':{
    method:'Balance both unknown mean tractions as forces on their respective areas and take moments about the applied pull line.',
    samples:[[23000,.002,.007,.06,.08],[480,.0007,.001,.012,.025]],
    fromNames:({P,e,h,b,L})=>{
      assert(e<h)
      const S=b*L
      return solve([[S,S,P],[S*(h-e),-S*(h+e),0]])[0]
    }
  },
  'solids/02':{
    method:'Trace the full stress–strain path as line segments and compute its signed polygon area, closing along the zero-stress axis.',
    samples:[[115e9,280e6,1e9,.005],[120e9,360e6,60e9,.002]],
    fromNames:({E,Y,H,d})=>{
      assert(H<E)
      const p=Y+H*d,t=Y/E+d
      const nodes=[[0,0],[Y/E,Y],[t,p],[t-p/E,0],[0,0]]
      let out=0
      for(let j=1;j<nodes.length;j++){
        const [x,y]=nodes[j-1],[u,v]=nodes[j]
        out+=(y*u-x*v)/2
      }
      return out
    }
  },
  'solids/03':{
    method:'Integrate extension by influence distance. A force applied at radius x stretches only the inner length x.',
    samples:[[.25,.00012,7850,11e-6,160,.25,206e9],[.60,.00035,2750,22e-6,85,.40,74e9]],
    fromNames:({L,A,r,a,w,M,E})=>{
      const influence=(x:number)=>x/(E*A)
      const distributed=integrate(x=>r*A*x*w*w*influence(x),0,L)
      const tip=M*w*w*L*influence(L)
      return zero(drop=>distributed+tip-a*drop*L,0,1000)
    }
  },
  'solids/06':{
    method:'Use exact two-point Gauss integration in each layer and solve for the two outside-face strains that annul the two elastic energy derivatives.',
    samples:[[.001,210e9,210e9,.0002],[.0005,30e9,95e9,.0009]],
    fromNames:({h,E,D,f})=>{
      const mat=[[0,0,0],[0,0,0]]
      for(const layer of [-1,1])for(const sign of [-1,1]){
        const coord=(layer+sign/sqrt(3))/2
        const phi=[(1-coord)/2,(1+coord)/2]
        const mod=layer===1?E:D,free=layer===1?f:0
        for(const i of [0,1]){
          for(const j of [0,1])mat[i][j]+=mod*phi[i]*phi[j]
          mat[i][2]+=mod*phi[i]*free
        }
      }
      const [bottom,top]=solve(mat)
      return (top-bottom)/(2*h)
    }
  },
  'solids/07':{
    method:'Recover the change in flange compression across the tributary interval from the two bending moments of an equivalent uniformly loaded simple span.',
    samples:[[.12,.09,1400,.00008,8e-6],[.07,.085,3500,.00028,4e-5]],
    fromNames:({a,b,w,Q,I})=>{
      const L=3*Math.max(a,b)
      const M=(s:number)=>w*L*s/2-integrate(u=>w*(s-u),0,s)
      return Q/I*(M((L+b)/2)-M((L-a)/2))
    }
  },

  'solids/09':{
    method:'Assemble two Euler–Bernoulli frame elements. Solve for the free nodal translations and rotations and recover the guide reaction at the restrained tip.',
    fromNames:({a,b,A,I,P})=>{
      const E=160e9
      const K=Array.from({length:9},()=>Array<number>(9).fill(0))
      for(const [i,L,c,s] of [[0,a,1,0],[3,b,0,1]]){
        const u=E*A/L,z=E*I/L**3,h=12*z,g=6*L*z,v=2*L*L*z
        const kl=[
          [u,0,0,-u,0,0],[0,h,g,0,-h,g],[0,g,2*v,0,-g,v],
          [-u,0,0,u,0,0],[0,-h,-g,0,h,-g],[0,g,v,0,-g,2*v]
        ]
        const T=[[c,s,0],[-s,c,0],[0,0,1]]
        for(let j=0;j<6;j++)for(let k=0;k<6;k++)
          for(let p=0;p<3;p++)for(let q=0;q<3;q++)
            K[i+j][i+k]+=T[p][j%3]*kl[j-j%3+p][k-k%3+q]*T[q][k%3]
      }
      const free=[3,4,5,7,8]
      const d=solve(free.map(i=>[...free.map(j=>K[i][j]),i===7?-P:0]))
      return inner(free.map(j=>K[6][j]),d)
    },
    samples:[[.42,.065,.000325,1.18e-8,185],[.16,.48,.0006,2.4e-8,145]]
  },
  'solids/10':{
    method:'Use a unit tangent and normal at the requested orientation. Recover the needed stress by two complete projections of the tensor, at zero correction and at a known calibration stress.',
    samples:[[90e6,20e6,-12e6,.25],[20e6,60e6,18e6,1.6]],
    fromNames:({X,Y,T,r})=>{
      const theta=atan(r)
      const q=(A:number)=>{
        const n=[cos(theta),sin(theta)]
        return inner([-sin(theta),cos(theta)],[inner([X+A,T],n),inner([T,Y],n)])
      }
      return -q(0)*100e6/(q(100e6)-q(0))
    }
  },
  'solids/11':{
    method:'Project an unknown symmetric strain tensor onto each rotated pair of grid axes. Give all channels one arbitrary common offset, solve the resulting linear system and extract engineering shear.',
    samples:[[.00051,.00011,.00043,.06],[.00010,-.0002,.00015,.012]],
    fromNames:({A,B,C,k})=>{
      assert(k<1)
      const solveOffset=(offset:number)=>{
        const angles=[0,PI/2,atan(.5)]
        const work=(t:number)=>[cos(t)**2,sin(t)**2,2*sin(t)*cos(t)]
        const eq=angles.map((t,i)=>[...plus(work(t),times(k,work(t+PI/2))),[A,B,C][i]-offset])
        return 2*solve(eq)[2]
      }
      const raw=solveOffset(0)
      assert(abs(solveOffset(.00004)-raw)<1e-13)
      return raw
    }
  },
  'solids/12':{
    method:'Guess a common axial strain, compute wall and tie resultants over their separate full areas, then bracket the strain using end thrust.',
    samples:[[.30,.004,520000,68e9,200e9,.29,.14],[.06,.001,280000,190e9,70e9,.32,.05]],
    fromNames:({r,t,p,D,E,v,f})=>{
      assert(f<1&&v<.5&&r/t>=20)
      const area=2*PI*r*t,thrust=p*PI*r**2
      const hoop=(2*r*p)/(2*t)
      const residual=(strain:number)=>area*(E*strain+v*hoop)+f*area*D*strain-thrust
      const e=zero(residual,0,hoop/E)
      return (thrust-f*area*D*e)/area
    }
  },
  'solids/14':{
    method:'Use sine curvature integrals to find the compressive load from transverse virtual work at touch. Independently solve axial support equilibrium for the temperature change.',
    samples:[[1.2,.00041,180e9,19e6,14e-6,.0006,.0035,19000],[2.1,.0012,170e9,25e6,16e-6,.001,.0046,52000]],
    fromNames:({L,A,E,k,a,e,g,P})=>{
      assert(e<g&&g/L<.01)
      const D=P*(L/PI)**2
      const shape=(x:number)=>sin(PI*x/L)
      const curvature=(x:number)=>-((PI/L)**2)*shape(x)
      const elastic=integrate(x=>D*(g-e)*curvature(x)**2,0,L)
      const leverage=integrate(x=>g*((PI/L)*cos(PI*x/L))**2,0,L)
      const N=elastic/leverage,u=N/k
      assert(N<P)
      return zero(dT=>E*A*(a*dT-u/L)-k*u,0,1e3)
    }
  },

  'dynamics/01':{
    method:'Follow independent quadratic horizontal trajectories and take a fourth-order centered difference of the constrained height, exact on this quartic trace.',
    samples:[[.15,-.03,.22,.12,.16,.32],[.75,.43,-1.2,.3,-2.4,1.2]],
    fromNames:({R,d,v,u,a,b})=>{
      const y=(t:number)=>{
        const follower=d+v*t+a*t*t/2,vertex=u*t+b*t*t/2
        return .35-(follower-vertex)**2/(2*R)
      }
      const h=.025
      return (-y(2*h)+16*y(h)-30*y(0)+16*y(-h)-y(-2*h))/(12*h*h)
    }
  },
  'dynamics/02':{
    method:'Recover speeds from the two limiting radii for an arbitrary mass and solve the whole-bend energy balance with constant guide load at the midpoint as a cross-check.',
    samples:[[15,6,34,210,43],[10,3,16,460,50]],
    fromNames:({R,r,L,N,D})=>{
      assert(R>r)
      const mass=38,vi=sqrt(N*R/mass),vf=sqrt(N*r/mass)
      const F=D+(mass*vf**2/2-mass*vi**2/2)/L
      const v2mid=vi**2+2*(F-D)*L/2/mass
      assert(abs(mass*v2mid/((R+r)/2)-N)<1e-9)
      return F
    }
  },
  'dynamics/04':{
    method:'Locate the force reversal by bracketing. Integrate the net force backwards from the specified minimum kinetic energy and check both sides.',
    samples:[[1.2,4.4,28,2.5,36],[.32,.18,95,3.2,4.5]],
    fromNames:({L,a,k,u,m})=>{
      const F=(x:number)=>k*(x-L)*(1+x/a)
      const x0=zero(F,0,2*L)
      const T=(x:number)=>m*u*u/2+integrate(F,x0,x)
      assert(T(x0/2)>T(x0)&&T(2*L)>T(x0))
      return 2*T(0)/m
    }
  },
  'dynamics/05':{
    method:'Solve both impacts for impulse and subtract restitution and capture losses from the total initial energy. The remaining energy fixes displacement squared.',
    samples:[[.18,.65,.72,3.2,.48,1720],[.40,1.2,2,1.5,.65,980]],
    fromNames:({m,M,B,u,e,k})=>{
      assert(m<e*M&&e<1)
      const j=zero(q=>q/M-(u-q/m)-e*u,0,2*m*u)
      const v=j/M,z=u-j/m
      assert(z<0)
      const second=zero(q=>v-q/M-q/B,0,j)
      const lost1=.5*j*(1-e)*u
      const lost2=.5*second*v
      return 2*(m*u*u/2-lost1-lost2-m*z*z/2)/k
    }
  },
  'dynamics/07':{
    method:'Construct the absolute camera y coordinates with different local sleeve accelerations. Vary support acceleration and angular acceleration until both readings are reproduced.',
    samples:[[.50,-4.2,.3,.12,1.0,-.30],[1.2,1.4,.45,-.12,2.3,1.8]],
    fromNames:({d,w,u,v,A,B})=>{
      const ay=(slot:number,speed:number,relativeAcc:number,alpha:number)=>{
        const y=(t:number)=>(slot+speed*t+.5*relativeAcc*t*t)*sin(w*t+alpha*t*t/2)
        const h=.0001
        return (-y(2*h)+16*y(h)+16*y(-h)-y(-2*h))/(12*h*h)
      }
      const match=(alpha:number)=>{
        const base=A-ay(.26,u,1.6,alpha)
        return base+ay(.26+d,v,-2.4,alpha)-B
      }
      return zero(match,-100,100)
    }
  },

  'dynamics/08':{
    method:'Integrate squared distance to the offset pivot directly over a polar mesh. Normalize the density weights by the independently integrated mass.',
    samples:[[1.1,.11,1.6],[12,.34,5]],
    fromNames:({M,R,b})=>{
      let mass=0,inertia=0
      for(let i=0;i<64;i++){
        const theta=2*PI*(i+.5)/64
        const dm=(r:number)=>r*(1+b*(r/R)**2)
        mass+=integrate(dm,0,R)
        inertia+=integrate(r=>dm(r)*((r*cos(theta)-R)**2+(r*sin(theta))**2),0,R)
      }
      return M*inertia/mass
    }
  },
  'dynamics/09':{
    method:'Solve the x acceleration, angular acceleration and force height together with the zero marker component. Use angular momentum balance about a fixed point at the current marker location.',
    samples:[[.12,.05,90,5,.14,12],[.10,.25,55,4.8,.25,-4]],
    fromNames:({a,b,F,m,I,w})=>{
      // About that point, b*m*aG + I*alpha = (b-h)F.
      return solve([[m,0,0,F],[1,-b,0,a*w*w],[b*m,I,F,b*F]])[2]
    }
  },
  'dynamics/11':{
    method:'Conserve angular momentum with the impulse arm measured about the bottom contact, enforcing rolling before recovering the horizontal impulse from translation.',
    samples:[[2,.32,.28,1.05,.12],[12,.2,.16,2.5,.23]],
    fromNames:({m,R,h,v,I})=>{
      assert(h<=R&&I<m*R*h)
      // Positive clockwise about the stationary coincident point.
      const [,J]=solve([[m,-1,m*v],[I/R+m*R,-(h+R),m*R*v]])
      return J
    }
  },
  'dynamics/12':{
    method:'Reconstruct the three body-frame rate changes by an inertial momentum derivative in an independently rotated orthonormal frame and find the torque where the first two coincide.',
    samples:[[.34,.26,.19,-6,5,-4],[.15,.14,.22,11,5,0.8]],
    fromNames:({A,B,C,u,v,w})=>{
      assert(A+B>C&&B+C>A&&C+A>B)
      const i=unit([1,2,2]),j=unit([-2,-1,2]),k=cross(i,j)
      const omega=plus(times(u,i),times(v,j),times(w,k))
      const turn=plus(times(A*u,cross(omega,i)),times(B*v,cross(omega,j)),times(C*w,cross(omega,k)))
      return zero(t=>{
        const rot=plus(times(t,i),times(-t,j),times(-1,turn))
        return inner(rot,i)/A-inner(rot,j)/B
      },-200,200)
    }
  },
  'dynamics/14':{
    method:'Integrate instantaneous squared input over time from the derivative of the stored spring and kinetic energies plus working power.',
    samples:[[.050,2,18,680,75],[.075,4,20,1600,150]],
    fromNames:({r,m,w,k,P})=>{
      const period=2*PI/w
      let sum=0
      for(let j=0;j<512;j++){
        const t=(j+.5)*period/512
        const x=r*cos(w*t),v=-r*w*sin(w*t),a=-r*w*w*cos(w*t)
        const power=m*a*v+k*x*v+P*Math.max(v,0)
        sum+=(power/w)**2
      }
      return sum/512
    }
  },

  'mechanisms/01':{
    method:'Use triangular area from semiperimeter and recover the two-sided height relative to the fixed base.',
    samples:[[.095,.095,.075],[.180,.155,.33]],
    fromNames:({a,b,d})=>{
      assert(abs(a-b)<d&&d<a+b)
      const s=(a+b+d)/2,area=sqrt(s*(s-a)*(s-b)*(s-d))
      return (4*area/d)**2
    }
  },
  'mechanisms/03':{
    method:'Reconstruct exact slider positions on the right assembly branch. Vary angular acceleration until the centered second derivative of the slider position vanishes.',
    samples:[[.04,.02,.15,.01,25],[.016,.05,.16,.065,18]],
    tolerance:3e-8,
    fromNames:({p,y,h,d,w})=>{
      const rod=hypot(h,d),offset=y-d
      const x=(t:number,alpha:number)=>{
        const angle=w*t+alpha*t*t/2
        const x0=p*cos(angle)-y*sin(angle),y0=p*sin(angle)+y*cos(angle)
        return x0+sqrt(rod*rod-(offset-y0)**2)
      }
      const dt=.002/w
      const dd=(alpha:number)=>(
        -x(2*dt,alpha)+16*x(dt,alpha)-30*x(0,alpha)+16*x(-dt,alpha)-x(-2*dt,alpha)
      )/(12*dt**2)
      return zero(dd,-20*w*w,20*w*w)
    }
  },
  'mechanisms/04':{
    method:'Recover a cubic in physical time from its four endpoint conditions. Evaluate required return force including acceleration across the whole rise, including its one-sided end.',
    samples:[[2,.03,.10,500],[.6,.008,.08,440]],
    fromNames:({m,h,T,k})=>{
      assert(k*T*T<6*m)
      const [a,b]=solve([[T**2,T**3,h],[2*T,3*T**2,0]])
      let preload=0
      for(let j=0;j<=1000;j++){
        const t=T*j/1000,s=a*t*t+b*t**3,acc=2*a+6*b*t
        preload=Math.max(preload,-m*acc-k*s)
      }
      return preload
    }
  },
  'mechanisms/05':{
    method:'Choose a reference involute pressure angle at the original setting. Reconstruct both base circles and resolve the forces at each working pressure angle.',
    samples:[[.15,.151,2,12.6],[.094,.0945,2.5,38]],
    fromNames:({a,b,g,T})=>{
      assert(b>a)
      const square=(c:number)=>{
        const r=a*cos(PI/9)/(1+g),gearBase=r*g
        const phi=Math.acos((r+gearBase)/c)
        return ((T/r)*sin(phi))**2
      }
      return square(b)-square(a)
    }
  },
  'mechanisms/07':{
    method:'Use a Hertzian contact half-width and integrate the associated elliptical traction law. Vary positive force on a log scale until pressure and bending fractions coincide.',
    samples:[[.032,.0032,.30,95e6,32e9,.012,.92,720e6],[.018,.002,.42,140e6,31e9,.007,.96,910e6]],
    fromNames:({b,m,Y,S,D,R,c,P})=>{
      assert(c<1)
      const projected=integrate(a=>cos(a)**2,-PI/2,PI/2)
      const dif=(logF:number)=>{
        const F=Math.exp(logF),line=F/(c*b),E=PI*D
        const halfWidth=sqrt(4*line*R/(PI*E))
        const peak=line/(projected*halfWidth)
        return F/(b*m*Y*S)-peak/P
      }
      return Math.exp(zero(dif,-20,30))
    }
  },

  'mechanisms/08':{
    method:'Use explicit span direction vectors. Vary torque until the least allowed slack tension produces the stated shaft pull.',
    samples:[[.18,.45,1.85,1500],[.042,.96,3.8,520]],
    fromNames:({r,q,c,B})=>{
      assert(q<1&&c>1)
      const t=[q,sqrt(1-q*q)]
      const T=zero(M=>{
        const [high,low]=solve([[r,-r,M],[1,-c,0]])
        return norm(plus([high,0],times(low,t)))-B
      },0,r*B)
      return T*T
    }
  },
  'mechanisms/10':{
    method:'Evaluate the combined rotating stress trace at its maximizing angle and solve the proportional life criterion by scalar bisection.',
    samples:[[20e6,1.6,.16,.72,140e6,1.8],[58e6,1.8,.14,.65,240e6,1.4]],
    fromNames:({B,K,u,q,S,n})=>{
      assert(K>1&&q<1&&n>1)
      const life=(X:number)=>{
        const angle=atan2(X,B)
        const trace=(t:number)=>B*cos(t)+X*sin(t)
        const alt=(trace(angle)-trace(angle+PI))/2
        return 1/(u+((1-q)*alt+q*K*alt)/S)
      }
      assert(life(0)>n)
      return zero(x=>life(x)-n,0,S)**2
    }
  },
  'mechanisms/11':{
    method:'Solve for two engaged displacements and a common physical clearance directly in arc length. The elastic parts scale with torque magnitude.',
    samples:[[.016,12,28,.005,.010],[.054,80,120,.009,.011]],
    fromNames:({R,A,B,x,y})=>{
      assert(B>A&&y>x&&B*x>A*y)
      return solve([[2,0,1,R*x],[0,2,1,R*y],[B,-A,0,0]])[2]
    }
  },
  'mechanisms/12':{
    method:'Solve for the common position of the contacted faces. Compare each body’s force from the discrepancy between constrained and free position.',
    samples:[[.00020,.84,.00068,.00012,142e6,77e6],[.00010,.46,.00052,.00025,85e6,145e6]],
    fromNames:({g,L,s,h,k,K})=>{
      const stop=L*h+g,shaft=L*s
      assert(shaft>stop)
      const x=zero(y=>k*(shaft-y)-K*(y-stop),stop,shaft)
      return K*(x-stop)
    }
  },
  'mechanisms/14':{
    method:'Lay out two pitch circles for each ratio with a fixed center distance. Apply input torque derived from ideal power and compare accumulated basic duty using pinion bearing revolutions.',
    samples:[[2.4,1.6],[2,2.5]],
    fromNames:({g,h})=>{
      assert(g>1&&h>1)
      const usage=(z:number)=>{
        const [r,gear]=solve([[1,1,.12],[z,-1,0]])
        const pinTurns=12000*gear/r
        const input=56*12000/pinTurns
        const bearing=input/(2*r*cos(PI/9))
        return pinTurns/(1e6*(7500/bearing)**3)
      }
      return usage(g)/usage(h)
    }
  }

}
