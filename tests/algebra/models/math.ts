import assert from 'node:assert/strict'

type Reference = {
  method: string
  samples: number[][]
  tolerance?: number
  evaluate?: (...args:number[]) => number
  fromNames?: (values:Record<string,number>) => number
}

type Fn=(x:number)=>number
// Four-point Gauss integration is exact for polynomials through degree seven.
function quad(f:Fn,a=0,b=1){
  const d=(b-a)/2,m=a+d
  const pair=(x:number)=>f(m+d*x)+f(m-d*x)
  return d*(.34785484513745385*pair(.8611363115940526)+.6521451548625461*pair(.3399810435848563))
}

function root(f:Fn,a:number,b:number){
  if(f(a)===0)return a
  if(f(b)===0)return b
  const sign=Math.sign(f(a))
  assert.equal(sign*Math.sign(f(b)),-1)
  for(let i=0;i<72;i++){
    const x=(a+b)/2
    if(f(x)===0)return x
    if(sign*f(x)>0)a=x
    else b=x
  }
  return (a+b)/2
}

function system(...matrix:number[][]){
  const n=matrix.length
  for(let j=0;j<n;j++){
    let k=j
    for(let i=j+1;i<n;i++)if(Math.abs(matrix[i][j])>Math.abs(matrix[k][j]))k=i
    ;[matrix[k],matrix[j]]=[matrix[j],matrix[k]]
    const r=matrix[j],p=r[j]
    assert(Math.abs(p)>1e-14)
    for(let c=j;c<=n;c++)r[c]/=p
    for(let i=0;i<n;i++)if(i!==j){
      const w=matrix[i][j]
      for(let c=j;c<=n;c++)matrix[i][c]-=w*r[c]
    }
  }
  return matrix.map(r=>r[n])
}
function dot(v:number[],w:number[]){return v.reduce((s,x,i)=>s+x*w[i],0)}
const sq=(x:number)=>x*x
export const references:Record<string,Reference>={}


references['calc3/01']={
  method:'Move the camera along a normalized three-dimensional screw until the measured unit-axis component vanishes.',
  samples:[[.6,.4],[4,-3]],
  evaluate:(x,y)=>root(s=>dot([x+2*s/3,y-s/3,1+2*s/3],[3,4,0])/5,-100,100)
}
references['calc3/03']={
  method:'Use the determinant of the velocity and acceleration with an independent nonzero horizontal acceleration. Divide by the speed.',
  samples:[[.25,0,7],[.125,-2,4.3]],
  evaluate:(k,b,v)=>{
    const a=1.37, vy=2*k*b*v, ay=2*k*(b*a+v*v)
    return sq((v*ay-vy*a)/Math.hypot(v,vy))
  }
}
references['calc3/04']={
  method:'Apply the alternating corner measurements to a device with nonzero offset, gains and central interaction.',
  samples:[[5,.9,.15,.5],[3,-2,.5,.4]],
  evaluate:(a,b,h,d)=>{
    const f=(x:number,y:number)=>2-.8*x+.04*y+3*x*y+a*x**3*y+b*x*y**3
    return (f(h,d)-f(h,-d)-f(-h,d)+f(-h,-d))/(4*h*d)-3
  }
}

references['calc3/06']={
  method:'Balance both partial derivatives against one unknown constraint force and impose the total travel as a third equation.',
  samples:[[1,1,7,2],[2,11,100,.4]],
  evaluate:(a,b,c,D)=>system([a+c,-c,-1,0],[-c,b+c,-1,0],[1,1,0,D])[0]
}
references['calc3/07']={
  method:'Resolve each force into Cartesian components and form the planar cross product around the axis at several angular positions.',
  samples:[[.002,.006,Math.PI,31000],[.32,.321,2*Math.PI,500]],
  evaluate:(a,b,q,k)=>quad(r=>quad(t=>{
    const x=r*Math.cos(t),y=r*Math.sin(t)
    return r*(x*(k*x)-y*(-k*y))
  },0,q),a,b)
}
references['calc3/08']={
  method:'Integrate a vertical column up to the inclined surface and sweep the triangular footprint in Cartesian coordinates.',
  samples:[[.6,.8,.5,8,2],[1,1,1,1,1]],
  evaluate:(L,W,H,p,g)=>quad(x=>quad(y=>quad(z=>p+g*z,0,H*(1-x/L-y/W)),0,W*(1-x/L)),0,L)
}
references['calc3/10']={
  method:'Compute kinetic energy from the actual planar velocities of small pieces rotating at three radians per second. Infer inertia from the energy.',
  samples:[[.65,.2,.1,.75],[2,3,1,4]],
  evaluate:(L,B,m,n)=>{
    const speed=(x:number,y:number)=>Math.hypot(-3*y,3*x)
    const energy=quad(s=>.5*m*sq(speed(s,0))/L,0,L)+quad(y=>.5*n*sq(speed(L,y))/B,0,B)
    return 2*energy/9
  }
}

references['calc3/11']={
  method:'Evaluate the outward and return forces and velocities in one time interval on each stroke, then integrate power.',
  samples:[[6,3,1,1],[.7,-.8,.75,.6]],
  evaluate:(a,b,L,H)=>{
    const power=(x:number,y:number,u:number,v:number)=>dot([a*x*y,b*x*x],[u,v])
    return quad(t=>power(L*t,H*t*t,L,2*H*t)+power(L*(1-t),H*(1-t),-L,-H))
  }
}
references['calc3/13']={
  method:'Close the volume with the base and two vertical walls. Integrate divergence and remove the three nontrivial boundary fluxes.',
  samples:[[4,2,1.5,1,0,0],[.5,.6,.23,-.7,.3,-.2]],
  evaluate:(L,W,H,u,w,c)=>{
    const interior=quad(x=>quad(y=>quad(()=>c,0,H*x*y/(L*W)),0,W),0,L)
    const floor=quad(()=>quad(()=>-w,0,L),0,W)
    const wall=quad(y=>quad(()=>u,0,H*y/W),0,W)
    return interior-floor-wall
  }
}
references['calc3/14']={
  method:'Walk all three straight edges in the specified order, integrating velocity along the tangent of each segment.',
  samples:[[.25,.5,.1,0,8],[2,3,.2,1.4,0]],
  evaluate:(L,W,H,a,b)=>{
    const points=[[0,0,0],[L,0,H],[0,W,0],[0,0,0]]
    return points.slice(0,3).reduce((s,p,i)=>{
      const v=p.map((x,j)=>points[i+1][j]-x)
      return s+quad(t=>dot([0,a*sq(p[0]+t*v[0]),b*(p[1]+t*v[1])],v))
    },0)
  }
}

references['linear/01']={
  method:'Solve all the monitor rows together, with partial pivoting on the raw coefficients.',
  samples:[[1,0,-2],[.4,-1,0]],
  evaluate:(A,B,C)=>system([1,2,0,A],[0,1,3,B],[-2,0,1,C])[0]
}
references['linear/02']={
  method:'Construct the normal of the span of the first two columns. Vary the x gain until the last direction lies in that plane.',
  samples:[[1,1],[.125,.25]],
  evaluate:(a,b)=>{
    const u=[1,a,0],v=[0,1,b]
    const normal=u.map((_,i)=>u[(i+1)%3]*v[(i+2)%3]-v[(i+1)%3]*u[(i+2)%3])
    return root(c=>dot(normal,[c,0,1]),-100,0)
  }
}
references['linear/04']={
  method:'Calibrate twice from nonzero observations, on the original unpermuted rows. Subtract the two first reconstructed components.',
  samples:[[1,.25,3,4,1,.5],[4,0,3,1,1,8]],
  evaluate:(a,b,c,d,e,h)=>{
    const x=(r:number)=>system([0,a,b,5],[c,d,0,-3],[0,0,e,r])[0]
    return x(3+h)-x(3)
  }
}
references['linear/06']={
  method:'Determine the two real displacements from the two trusted probes and predict the middle output.',
  samples:[[.5,1.2,-.1],[1,-1,4]],
  evaluate:(A,B,C)=>{
    const [x,y]=system([1,1,A],[1,4,C])
    return 2*x-y-B
  }
}

references['linear/08']={
  method:'Fit the beam offset and angle directly by the two normal equations, then subtract the middle request.',
  samples:[[1,2,4],[1,3,2]],
  evaluate:(A,B,C)=>system([3,1,A+B+C],[1,5,-A+2*C])[0]-B
}
references['linear/09']={
  method:'Form the sampled physical position, velocity and half-squared-time columns and solve the full three-parameter least-squares system.',
  samples:[[1,1.5,3,5.5,1],[3,-1,-2,4,.8]],
  evaluate:(A,B,C,D,h)=>{
    const columns=[[1,1,1,1],[0,h,2*h,3*h],[0,.5*h*h,2*h*h,4.5*h*h]]
    return system(...columns.map(c=>[...columns.map(d=>dot(c,d)),dot(c,[A,B,C,D])]))[2]
  }
}
references['linear/10']={
  method:'Adjust the second gain until the image of a scaled trial vector is perpendicular to the normal of the requested line.',
  samples:[[.9,0,0,2],[.75,.5,.4,1.5]],
  evaluate:(p,q,b,r)=>root(g=>dot([2*p-2*q*r,2*b-2*g*r],[r,1]),-10,10)
}

references['linear/11']={
  method:'Use simultaneous substitution on both readings three separate times.',
  samples:[[280,340,.8,.2],[287,308,.1,.2]],
  evaluate:(x,y,u,v)=>{
    for(let i=0;i<3;i++) [x,y]=[x+u*(y-x),y+v*(x-y)]
    return x
  }
}
references['linear/13']={
  method:'Write the stationarity and two feasibility equations with a multiplier for each measured output and solve all five unknowns.',
  samples:[[3,4,0],[-.5,.12,10]],
  evaluate:(A,B,c)=>system([1,0,0,1,1,0],[0,1,0,1,-1,0],[0,0,1,0,c,0],[1,1,0,0,0,A],[1,-1,c,0,0,B])[0]
}
references['linear/14']={
  method:'Give the masses opposite displacements, compute spring forces by their relative extensions and tune the unknown stiffness until acceleration preserves the shape.',
  samples:[[4,4,900,15,1],[1,1.5,40,5,.4]],
  evaluate:(m,n,k,t,r)=>{
    const u=.001, v=-r*u, coupling=t*(v-u), ax=(coupling-k*u)/m
    return root(s=>(-coupling-s*v)/n+r*ax,0,10000)
  }
}

references['diffeq/01']={
  method:'March the time and state explicitly over one and two equal subintervals and compare final states.',
  samples:[[1,0,1,1,.5],[2,.2,.75,2,.4]],
  evaluate:(a,b,k,v,h)=>{
    function step(n:number){
      let u=v
      for(let i=0;i<n;i++)u+=h/n*(a+b*i*h/n-k*u)
      return u
    }
    return step(2)-step(1)
  }
}
references['diffeq/03']={
  method:'Integrate the expanded angular-velocity balance by Runge–Kutta while the inertia changes through the step.',
  samples:[[3,.2,0,0,1,4],[.1,.1,.2,0,1,2]],
  evaluate:(J,g,M,b,T,w)=>{
    const rhs=(t:number,u:number)=>(M+b*t-g*u)/(J+g*t)
    const h=T/512
    for(let i=0;i<512;i++){
      const t=i*h,a=rhs(t,w),k=rhs(t+h/2,w+a*h/2),c=rhs(t+h/2,w+k*h/2),d=rhs(t+h,w+h*c)
      w+=h*(a+2*k+2*c+d)/6
    }
    return w
  }
}
references['diffeq/04']={
  method:'Integrate displacement and velocity together under the critical equation using fourth-order time steps. Shoot for zero displacement at the requested time.',
  samples:[[1,.2,1],[.25,5,.65]],
  evaluate:(A,p,T)=>{
    const hit=(v:number)=>{
      let x=A
      const h=T/768
      const a=(u:number,w:number)=>-p*p*u-2*p*w
      for(let i=0;i<768;i++){
        const ax=v,av=a(x,v),bx=v+av*h/2,bv=a(x+ax*h/2,bx)
        const cx=v+bv*h/2,cv=a(x+bx*h/2,cx),dx=v+cv*h,dv=a(x+cx*h,dx)
        x+=h*(ax+2*bx+2*cx+dx)/6
        v+=h*(av+2*bv+2*cv+dv)/6
      }
      return x
    }
    return root(hit,-100,0)
  }
}

references['diffeq/06']={
  method:'Construct the free transient and the delayed step response in time. Integrate both against the actual recorder and solve for the required multiplier.',
  samples:[[1,1,4,.2,0,1,1,.2],[.5,1,6,.03,-.1,2,.25,.07]],
  evaluate:(m,c,k,x,v,p,d,Z)=>{
    const beta=c/(2*m),w=Math.sqrt(k/m-beta*beta)
    const free=(h:number,u:number,t:number)=>Math.exp(-beta*t)*(h*Math.cos(w*t)+(u+beta*h)*Math.sin(w*t)/w)
    const integrate=(f:Fn,start:number)=>{
      let sum=0
      const dt=45/p/256
      for(let i=0;i<256;i++)sum+=quad(t=>p*Math.exp(-p*t)*f(t-start),start+i*dt,start+(i+1)*dt)
      return sum
    }
    const zero=integrate(t=>free(x,v,t),0)
    const step=integrate(t=>(1-free(1,0,t))/k,-Math.log(d)/p)
    return (Z-zero)/step
  }
}
references['diffeq/07']={
  method:'Integrate angular acceleration up to each time within the pulse. Sum travel in the powered interval and the coast separately.',
  samples:[[.3,.5,2,5],[4,-1,.8,2.2]],
  evaluate:(J,M,d,T)=>{
    const w=(t:number)=>quad(s=>M*(1-s/d)/J,0,t)
    return quad(w,0,d)+quad(()=>w(d),d,T)
  }
}
references['diffeq/08']={
  method:'Evaluate the original lossy matrix exponential directly with a convergent power series acting on the given initial masses.',
  samples:[[1,1,.01,.05,4],[5,2,.55,.3,.9]],
  evaluate:(A,B,a,b,T)=>{
    const p=Math.log(2)/T
    assert(a<=p&&b<=p)
    let x=A,y=B,z=0,sum=0
    for(let i=1;i<=36;i++){
      const h=T/i
      ;[x,y,z]=[-p*h*x,h*(a*x-p*y),h*(b*y-p*z)]
      sum+=z
    }
    return sum
  }
}

references['diffeq/10']={
  method:'Differentiate the acceleration law twice by the product rule, assemble the initial derivatives and convert the fourth derivative to a coefficient.',
  samples:[[2,0,1,.5,0],[1,2,3,2,1]],
  evaluate:(a,b,f,X,V)=>{
    const ddx=f-a*X
    const fourth=-a*ddx-a*b*V-a*b*V
    return fourth/(4*3*2)
  }
}
references['diffeq/11']={
  method:'Infer the span from the measured phase, then find missing boundary stiffness from the distributed kinetic and strain energy of the complete mode.',
  samples:[[120,2,-1],[80,.6,-3.5]],
  evaluate:(P,q,r)=>{
    const L=Math.atan2(1,r)/q
    let energy=0
    for(let j=0;j<24;j++)energy+=quad(x=>P*(sq(q*Math.sin(q*x))-sq(q*Math.cos(q*x))),j*L/24,(j+1)*L/24)
    return energy/sq(Math.sin(q*L))
  }
}

references['diffeq/12']={
  method:'Project the two-piece initial shape directly onto the first sine function and divide by its measured squared norm.',
  samples:[[.02,1,2,Math.PI/3,Math.sin(Math.PI/3)],[.001,.3,.6,Math.PI/.9,Math.sin(Math.PI/3)]],
  evaluate:(H,a,b,q,s)=>{
    assert(Math.abs(q*(a+b)-Math.PI)<1e-12&&Math.abs(Math.sin(q*a)-s)<1e-12)
    const section=(f:Fn,l:number,r:number)=>{
      let sum=0
      for(let i=0;i<12;i++)sum+=quad(f,l+(r-l)*i/12,l+(r-l)*(i+1)/12)
      return sum
    }
    const shape=(x:number)=>Math.sin(Math.PI*x/(a+b))
    const area=section(x=>H*x/a*shape(x),0,a)+section(x=>H*(a+b-x)/b*shape(x),a,a+b)
    return area/section(x=>sq(shape(x)),0,a+b)
  }
}
references['diffeq/13']={
  method:'Choose a diffusivity and a nonzero second mode. Reconstruct both amplitudes and integrate the Fourier heat flux at midspan over the elapsed time.',
  samples:[[5,2,.1,335,300],[70,.8,.8,283,299]],
  evaluate:(C,q,r,P,Q)=>{
    const D=.13,L=Math.PI/q,t=-Math.log(r)/(D*q*q),mean=(P+Q)/2-2
    const [A,B]=system([r,r**4,P-mean],[-r,r**4,Q-mean])
    const flow=(u:number)=>D*C*(q*A*Math.sin(q*L/2)*Math.exp(-D*q*q*u)+2*q*B*Math.sin(q*L)*Math.exp(-4*D*q*q*u))
    let heat=0
    for(let i=0;i<16;i++)heat+=quad(flow,i*t/16,(i+1)*t/16)
    return heat
  }
}

references['numerical/01']={
  method:'Reconstruct leakage from each pair of readings by subtracting the predicted main flow before converting flow to leakage conductance.',
  samples:[[.08,500,.0001,.001],[3,4,.5,.125]],
  evaluate:(Q,P,g,e)=>{
    const leak=(q:number,p:number)=>(q-g*p)/p
    return leak(Q*(1+e),P*(1-e))/leak(Q,P)-1
  }
}
references['numerical/03']={
  method:'Assign a nonzero offset to the second row, fit the other offset by simulating two sweeps and iterate from the original state to convergence.',
  samples:[[.5,-.75,270,279],[.2,.1,340,325]],
  evaluate:(a,b,X,Y)=>{
    const run=(c:number,n:number)=>{
      let x=X,y=100
      for(let i=0;i<n;i++) [x,y]=[c+a*y,84+b*x]
      return x
    }
    const c=root(k=>run(k,2)-Y,-1000,1000)
    return run(c,512)-Y
  }
}
references['numerical/04']={
  method:'Find the exact chord zero by bisection. Evaluate the gap to a quadratic with the limiting second derivative through both endpoints, then convert it to a distance.',
  samples:[[.5,2,2,2,1],[1,.4,4,3,1]],
  evaluate:(L,P,Q,m,M)=>{
    const chord=(x:number)=>-P+(P+Q)*x/L
    const s=root(chord,0,L)
    const [a,b,c]=system([0,0,1,-P],[L*L,L,1,Q],[2,0,0,M])
    assert(b>=m)
    return Math.abs(a*s*s+b*s+c)/m
  }
}
references['numerical/05']={
  method:'Construct the Jacobian rows by central differences of the actual residuals and solve the two correction equations with pivoting.',
  samples:[[.1,1.1,.8,.1],[.02,.7,.44,.11]],
  evaluate:(A,L,x,y)=>{
    const row=(f:(a:number,b:number)=>number)=>[(f(x+1,y)-f(x-1,y))/2,(f(x,y+1)-f(x,y-1))/2,-f(x,y)]
    return x+system(row((a,b)=>a*b-A),row((a,b)=>a+2*b-L))[0]
  }
}

references['numerical/07']={
  method:'Solve for all coefficients of both local cubics, imposing both endpoint velocities and matching the first two derivatives.',
  samples:[[0,1,2,1,1],[1,4,1,2,2]],
  evaluate:(P,Q,R,a,b)=>system(
    [1,0,0,0,0,0,0,0,P],[0,1,0,0,0,0,0,0,0],
    [1,a,a*a,a**3,0,0,0,0,Q],[0,0,0,0,1,0,0,0,Q],
    [0,0,0,0,1,b,b*b,b**3,R],[0,0,0,0,0,1,2*b,3*b*b,0],
    [0,1,2*a,3*a*a,0,-1,0,0,0],[0,0,2,6*a,0,0,-2,0,0]
  )[5]
}
references['numerical/08']={
  method:'Interpolate all sixteen extreme error records with a cubic in normalized time and read the largest absolute derivative at the center.',
  samples:[[.03,.12],[.5,1]],
  evaluate:(e,h)=>{
    let worst=0
    for(let bits=0;bits<16;bits++){
      const poly=system(...[-3,-1,1,3].map((x,i)=>[1,x,x*x,x**3,bits&(1<<i)?e:-e]))
      worst=Math.max(worst,Math.abs(poly[1]/h))
    }
    return worst
  }
}
references['numerical/10']={
  method:'Run the explicit midpoint method on three initial phases and compare the changes in kinetic plus potential energy.',
  samples:[[12,2,.2],[8,.5,.05]],
  evaluate:(k,m,h)=>{
    const E=(x:number,v:number)=>(k*x*x+m*v*v)/2
    const changes=[[.7,-.2],[.1,0],[0,1]].map(([x,v])=>{
      const xm=x+h*v/2,vm=v-h*k*x/(2*m)
      return E(x+h*vm,v-h*k*xm/m)/E(x,v)-1
    })
    for(const e of changes)assert(Math.abs(e-changes[0])<1e-13)
    return changes[0]
  }
}

references['numerical/11']={
  method:'Solve the implicit residual for the new state at each trial step and search the duration that achieves the required state ratio.',
  samples:[[5,0,.1],[.2,1,.75]],
  evaluate:(k,w,r)=>{
    const initial=2
    const next=(h:number)=>root(y=>y-initial+h*k*((1-w)*initial+w*y),-1000,1000)
    return root(h=>next(h)/initial-r,0,10/k)
  }
}
references['numerical/12']={
  method:'Infer the logarithmic slope from spacing and displacement changes, then fit offset and gain to coarse and fine grid values.',
  samples:[[1,1.5,1.625],[5,3,2.875]],
  evaluate:(C,M,F)=>{
    const order=Math.log2(Math.abs((M-C)/(F-M)))
    assert(order>0)
    return system([1,1,C],[1,.25**order,F])[0]
  }
}
references['numerical/14']={
  method:'Find the positive current where the energy budgets on two complete five-meter lengths coincide and square the result.',
  samples:[[.00008,.0001,8e8,1.8e-8,9e5],[.000001,.000003,2.8e8,1.65e-8,1.7e7]],
  evaluate:(a,b,g,p,t)=>{
    const energy=(S:number,I:number)=>5*S*g+I*(I*5*p/S)*t
    return sq(root(I=>energy(a,I)-energy(b,I),0,1000))
  }
}
