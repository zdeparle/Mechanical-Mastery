import assert from 'node:assert/strict'

type Reference = {
  method: string
  samples: number[][]
  tolerance?: number
  evaluate?: (...args: number[]) => number
  fromNames?: (row: Record<string, number>) => number
}

// Independent physical models. The formulas and grader are never imported.
type Function1=(x:number)=>number
function quad(f:Function1,a=0,b=1,n=128){
  assert(n>0&&n%2===0)
  const h=(b-a)/n
  let y=f(a)+f(b)
  for(let i=1;i<n;i++)y+=(i%2?4:2)*f(a+i*h)
  return y*h/3
}
function zero(f:Function1,a:number,b:number){
  const sign=Math.sign(f(a))
  if(!sign)return a
  if(!f(b))return b
  assert(Math.sign(f(b))===-sign,'Root bracket')
  for(let n=0;n<88;n++){
    const m=(a+b)/2
    if(f(m)===0)return m
    if(Math.sign(f(m))===sign)a=m;else b=m
  }
  return (a+b)/2
}
function system(ab:number[][]){
  const a=ab.map(r=>r.slice())
  for(let j=0;j<a.length;j++){
    let top=j
    for(let k=j+1;k<a.length;k++)if(Math.abs(a[k][j])>Math.abs(a[top][j]))top=k
    ;[a[top],a[j]]=[a[j],a[top]]
    const p=a[j][j]
    assert(Math.abs(p)>1e-22,'Singular system')
    a[j]=a[j].map(x=>x/p)
    for(let i=0;i<a.length;i++)if(i!==j)a[i]=a[i].map((x,k)=>x-a[j][k]*a[i][j])
  }
  return a.map(r=>r[a.length])
}
export const references: Record<string,Reference> = {


  'thermo/01': {
    method:'Balance the piston and rod separately with an unknown internal interface force.',
    samples:[[.015,.005,101325,55000,800],[.004,.001,94000,18000,40]],
    fromNames:({A,B,P,v,F})=>{
      assert(B<A&&v<P)
      // Place the whole mechanical load on the rod. Its division only changes the internal force.
      return system([[A,-1,(P-v)*(A-B)],[0,1,P*B+F]])[0]
    }
  },
  'thermo/03': {
    method:'Interpolate three heat capacities in actual temperature increments, integrate the resulting cv curve, and check positivity.',
    samples:[[.23,240,1020,1031,1050,295],[1.2,150,1040,1060,1061,300]],
    fromNames:({m,D,a,b,c,R})=>{
      const [r,s,t]=system([[1,0,0,a],[1,D/2,D*D/4,b],[1,D,D*D,c]])
      return m*quad(x=>{const cv=r+s*x+t*x*x-R;assert(cv>0);return cv},0,D)
    }
  },
  'thermo/04': {
    method:'Integrate absolute face pressure against gas volume on either side of spring engagement.',
    samples:[[130000,.009,.12,.09,1200,88],[101300,.001,.075,.002,7800,20]],
    fromNames:({P,A,x,d,k,U})=>{
      assert(d<x)
      const pressure=(volume:number)=>P+k*Math.max(0,volume/A-d)/A
      return U+quad(pressure,0,d*A)+quad(pressure,d*A,x*A)
    }
  },
  'thermo/06': {
    method:'Take a centered derivative of the stored-energy-to-mass ratio advanced by the instantaneous port balances.',
    samples:[[5,-150000,-85000,160000,.45,.19,.31,1100],[.75,91000,195000,120000,.82,.18,.13,2200]],
    fromNames:({M,u,h,p,v,a,b,Q})=>{
      const nominal=(dt:number)=>(M*u+a*h*dt-b*(u+p*v)*dt-Q*dt)/(M+a*dt-b*dt)
      const rate=(dt:number)=>(nominal(dt)-nominal(-dt))/(2*dt)
      return (4*rate(.0005)-rate(.001))/3
    }
  },
  'thermo/07': {
    method:'Find both outlet flows simultaneously from the full mass and energy balance.',
    samples:[[3,621000,420000,2676000,210],[.35,995000,760000,2778000,62]],
    fromNames:({m,h,a,b,V})=>{
      assert(a<h&&h<b)
      const [drain,jet]=system([[1,1,m],[a,b+.5*V*V,m*h]])
      assert(drain>0&&jet>0)
      return drain
    }
  },
  'thermo/09': {
    method:'Balance both refrigerators and the intermediate reservoir as four coupled unknown power rates.',
    samples:[[4800,250,287,325,.79,.5],[750,225,265,301,.45,.64]],
    fromNames:({Q,C,M,H,a,b})=>{
      assert(C<M&&M<H&&a<=1&&b<=1)
      const lower=a*C/(M-C),upper=b*M/(H-M)
      // Cold work, intermediate heat, warm work, rejected heat.
      const x=system([[lower,0,0,0,Q],[-1,1,0,0,Q],[0,-1,upper,0,0],[0,-1,-1,1,0]])
      return x[3]-Q
    }
  },
  'thermo/10': {
    method:'Find the interface temperature that splits the lost work of a 10 kW leak at a 298 K reference.',
    samples:[[720,380,.24],[310,266,.63]],
    fromNames:({H,C,f})=>{
      assert(C<H&&f<1)
      const loss=(a:number,b:number)=>298*(1e4/b-1e4/a)
      return zero(T=>loss(H,T)/(loss(H,T)+loss(T,C))-f,C,H)
    }
  },
  'thermo/11': {
    method:'Rebuild the temperatures stage by stage and adjust the heat extraction until shaft power matches its target.',
    samples:[[280,.2,1010,1.34,1.4,.85,.80,56000],[310,2,1000,1.2,1.3,.80,.75,430000]],
    fromNames:({T,m,c,r,s,a,b,P})=>{
      assert(r>1&&s>1&&a<=1&&b<=1)
      const second=T+(r*T-T)/a
      const power=(Q:number)=>{
        const third=second-Q/(m*c),fourth=third+(third*s-third)/b
        return m*(c*(fourth-third)+c*(second-T))
      }
      const full=m*c*(second-T)
      assert(power(0)>P&&power(full)<P)
      return zero(Q=>power(Q)-P,0,full)
    }
  },
  'thermo/12': {
    method:'Integrate p dV separately on the two isentropes, taking the minimum cycle volume as one cubic meter.',
    samples:[[100000,9,1.5,3,7400000],[86000,6.25,1.5,2.5,4000000]],
    fromNames:({p,r,k,a,H})=>{
      assert(k>1&&r>1&&Math.abs(r**(k-1)-a)<1e-12&&H>p*r**k)
      const compress=quad(v=>p*(r/v)**k,r,1,2048)
      const expand=quad(v=>H/v**k,1,r,2048)
      return (compress+expand)/(r-1)
    }
  },
  'thermo/14': {
    method:'Vary diverted heat until a reversible engine on the delivered service can replace both electric debits.',
    samples:[[405,298,.17,.88,3200],[520,290,.27,.75,960]],
    fromNames:({H,C,a,b,P})=>{
      assert(C<H&&b<=1&&b*(1-C/H)>a)
      const balance=(q:number)=>{const supplied=q*b,rejected=supplied*C/H;return supplied-rejected-a*q-P}
      let hi=P
      while(balance(hi)<0)hi*=2
      return b*zero(balance,0,hi)
    }
  },
  'heat/01': {
    method:'Solve the two absolute flux equations for h and emissivity and check that the implied gray surface is feasible.',
    samples:[[410,280,310,360,1740.672,1513.8435],[350,312,220,295,1355.20236,1125.0475725]],
    fromNames:({S,A,U,V,p,q})=>{
      assert(S>V&&V>U&&S>A&&p>q)
      const black=(k:number)=>5.670374419e-8*k**4
      const [h,e]=system([[S-A,black(S)-black(U),p],[S-A,black(S)-black(V),q]])
      assert(e>0&&e<=1&&h>0)
      return h
    }
  },
  'heat/03': {
    method:'Fit the exact quadratic conduction profile to three temperatures and differentiate it twice.',
    samples:[[.6,.0008,.002,296,298,295],[8.2,.011,.019,341,348,305]],
    fromNames:({k,a,b,L,M,R})=>{
      assert(M>L&&M>R&&a!==b)
      const [, ,B]=system([[1,0,0,L],[1,a,a*a,M],[1,a+b,(a+b)**2,R]])
      return -2*k*B
    }
  },
  'heat/04': {
    method:'Recover the decay parameter from the measured midpoint and integrate the excess temperature over both halves.',
    samples:[[295,321,316],[273,340,312]],
    fromNames:({A,M,T})=>{
      assert(A<T&&T<M)
      const mL=zero(y=>(T-A)*Math.cosh(y/2)+A-M,0,30)
      const theta=(u:number)=>(T-A)*Math.cosh(mL*(1-u))
      return quad(theta,.5,1,512)/quad(theta,0,.5,512)
    }
  },
  'heat/06': {
    method:'Fit clock origin and inverse diffusivity simultaneously from the two similarity observations.',
    samples:[[.003,.006,7,10,.75],[.005,.012,13,35,1.2]],
    fromNames:({x,y,a,b,z})=>{
      assert(x<y&&a<b)
      const [t0,beta]=system([[1,(x/2/z)**2,a],[1,(y/2/z)**2,b]])
      assert(t0<a&&beta>0)
      return 1/beta
    }
  },
  'heat/07': {
    method:'Solve for the audit-strip entrance and the station matching a quadrature average of its local coefficient.',
    samples:[[1.8,3.6],[.25,1.15]],
    fromNames:({L,r})=>{
      assert(r>1)
      const h=(x:number)=>24*Math.sqrt(L/x)
      const a=zero(x=>h(x)/h(L)-r,1e-12*L,L)
      const average=quad(h,a,L,4096)/(L-a)
      return zero(x=>h(x)-average,a,L)
    }
  },
  'heat/08': {
    method:'Recover the radial polynomial in the true radius fraction and integrate the moving stream in annular shells.',
    samples:[[302,317,284],[365,349,381]],
    fromNames:({A,C,W})=>{
      assert(C!==W)
      const [a,b]=system([[1,1,W-C],[.5,1/3,A-C]])
      const temp=(r:number)=>C+a*r*r+b*r**4
      const flow=(r:number)=>2*Math.PI*r*(1-r*r)
      assert(Math.abs(quad(r=>2*r*temp(r),0,1,2048)-A)<1e-9)
      return quad(r=>temp(r)*flow(r),0,1,2048)/quad(flow)
    }
  },
  'heat/09': {
    method:'Vary wall temperature and divide the separately computed Grashof number by Reynolds number squared.',
    samples:[[1,.25,287,9.81,.12],[.4,.75,320,9.7,.75]],
    fromNames:({U,L,T,g,r})=>{
      assert(r*U**2<.1*g*L)
      const nu=1.6e-5
      const Re=U*L/nu
      const Ri=(x:number)=>g*(x-T)/(.5*(x+T))*L**3/nu**2/Re**2
      return zero(x=>Ri(x)-r,T,2*T)-T
    }
  },
  'heat/11': {
    method:'Split the total absorbed power and solve numerically for a specified quality difference.',
    samples:[[.012,.65,10000,2180000,.3],[.56,.4,52000,202000,.33]],
    fromNames:({m,f,P,L,d})=>{
      assert(f<1&&d<1&&f*d<P/m/L&&P/m/L<1-(1-f)*d)
      const A=(q:number)=>q/(m*f)/L
      const B=(q:number)=>(P-q)/(m-m*f)/L
      const q=zero(x=>A(x)-B(x)-d,0,P)
      assert(A(q)<1&&B(q)>0)
      return q
    }
  },
  'heat/12': {
    method:'Shoot for the intermediate cold temperature that closes both core balances from prescribed external inlets.',
    samples:[[420,800,.42,.78],[240,1000,.85,.24]],
    fromNames:({a,b,e,f})=>{
      assert(a<b&&e<1&&f<1)
      const H=360,C=280
      const firstHot=(cold:number)=>H-e*(H-cold)
      const Q2=(cold:number)=>f*a*(firstHot(cold)-C)
      const middle=zero(x=>C+Q2(x)/b-x,C,H)
      const final=firstHot(middle)-Q2(middle)/a
      assert(C<final&&final<H)
      return (H-final)/(H-C)
    }
  },
  'heat/14': {
    method:'Solve for actual case rise, chip power and baseline in an augmented steady heat balance at the junction ceiling.',
    samples:[[.2,15,.45,7,40],[.1,18,.3,1.6,25]],
    fromNames:({g,P,R,G,D})=>{
      assert(G*D>P+g*D*(1+G*R))
      return system([[G,-1,0,P],[1,R,0,D],[0,1,-1,g*D]])[2]
    }
  },
  'fluids/01': {
    method:'Find the speed where shear and brake tractions balance, then subtract both oil-film dissipation rates from the moving-wall input.',
    samples:[[.25,.0006,.00055,.042,.025,66],[.75,.00018,.00023,.09,.027,277]],
    fromNames:({U,a,b,m,n,c})=>{
      const upper=(v:number)=>m*(U-v)/a,lower=(v:number)=>n*v/b
      const v=zero(x=>upper(x)-lower(x)-c*x,0,U)
      return upper(v)*U-(a*upper(v)**2/m+b*lower(v)**2/n)
    }
  },
  'fluids/02': {
    method:'Solve for the well drop and vertical tube rise using equal static pressures at a submerged junction and equal displaced volumes.',
    samples:[[314,975,9.8,.007,.0002,.18],[720,1110,9.81,.004,.00016,.9]],
    fromNames:({D,r,g,A,a,s})=>{
      assert(a<A&&s<1)
      const [,h]=system([[A,-a/s,0],[r*g,r*g,D]])
      return h/s
    }
  },
  'fluids/04': {
    method:'Advance a tracer forward and backward by a small time step and difference its laboratory velocities.',
    samples:[[-4,.6,1.25,3],[3.6,.2,7.2,2.1]],
    fromNames:({A,L,a,b})=>{
      const lab=(dt:number)=>{
        const X=L+a*L*dt,Y=b*L*dt
        return 2+A*dt+a*X-b*Y
      }
      const step=1e-4
      return (lab(step)-lab(-step))/(2*step)
    }
  },
  'fluids/05': {
    method:'Recover the traveling surface speed from the inventory change in a fixed unit-area observation box, then use its right-side flux.',
    samples:[[1.21,2.15,330,110],[1.05,1.6,-23,-163]],
    fromNames:({a,b,u,v})=>{
      assert(b>a&&u>v)
      const dt=.00005
      const inv=(w:number)=>a*(1+w*dt)+b*(1-w*dt)
      const w=zero(x=>inv(x)-(a+b)-dt*(a*u-b*v),-2000,2000)
      return b*(v-w)
    }
  },
  'fluids/07': {
    method:'Solve the discharge by the full Bernoulli balance, then locate the pressure boundary by propagating energy backward from the free jet.',
    samples:[[99500,30000,1000,9.81,5,1.9,.5,.65],[105000,23000,911,9.81,1.4,.8,.75,1.1]],
    fromNames:({P,p,d,g,D,K,f,r})=>{
      assert(P>p&&f<1)
      const V=zero(x=>d*g*D-.5*d*x*x*(1+K),0,Math.sqrt(4*g*D))
      const end=P-d*g*D+.5*d*V*V
      const crest=end+.5*d*V**2*(1-f)*K
      return zero(z=>p+d*g*z+.5*d*(r*V)**2-crest,0,2*P/(d*g))
    }
  },
  'fluids/08': {
    method:'Fit an unrestricted quadratic to the governing curvature and both wall laws. Integrate the actual velocity profile by quadrature.',
    samples:[[3000,.045,.0015,.00004],[8500,.035,.00048,.00031]],
    fromNames:({G,m,h,b})=>{
      const [a,d,c]=system([[2*m,0,0,-G],[h*h,h,1,0],[0,-b,1,0]])
      return quad(y=>a*y*y+d*y+c,0,h)
    }
  },
  'fluids/09': {
    method:'Choose a positive production speed, enforce Weber equality in the lab, and search diameter for the Reynolds match.',
    samples:[[.005,1.5e-6,2.2e-6,998,1050,.061,.044],[.0016,6.2e-6,3.1e-6,1070,920,.043,.056]],
    fromNames:({D,n,m,r,s,A,B})=>{
      const U=3,We=r*U**2*D/A,Re=U*D/n
      const labVelocity=(d:number)=>Math.sqrt(We*B/(s*d))
      return zero(d=>labVelocity(d)*d/m-Re,D/10000,D*10000)
    }
  },
  'fluids/11': {
    method:'Reconstruct the axial volume-rate distribution and integrate wall shear times perimeter, dividing by cross-section.',
    samples:[[70,.18,3.5,1018,.014,.55],[18,.072,4,990,.025,.23]],
    fromNames:({L,D,U,d,f,r})=>{
      assert(r<1)
      const A=Math.PI*D**2/4,Q0=A*U,side=(Q0-r*Q0)/L
      const shear=(x:number)=>f*d*((Q0-x*side)/A)**2/8
      return quad(x=>shear(x)*Math.PI*D,0,L)/A
    }
  },
  'fluids/13': {
    method:'Use the full isentropic area–Mach curve. Estimate its curvature at Mach one by a five-point stencil and apply the chain rule at a stationary area.',
    samples:[[.000075,.032,1.25],[.004,.52,1.6]],
    tolerance:2e-8,
    fromNames:({A,k,g})=>{
      assert(g>1)
      const area=(M:number)=>A/M*((2+(g-1)*M*M)/(g+1))**((g+1)/(2*(g-1)))
      const d2=(h:number)=>(-area(1-2*h)+16*area(1-h)-30*area(1)+16*area(1+h)-area(1+2*h))/(12*h*h)
      const curvature=(16*d2(.003)-d2(.006))/15
      assert(curvature>0)
      return k/curvature
    }
  },
  'fluids/14': {
    method:'Find the efficiency for which total shaft work plus process heat, less loss to the room, exactly fills the thermal budget.',
    samples:[[.00055,110000,1870,.4,996,4100,.9],[.003,160000,13500,.88,1010,3900,1.2]],
    fromNames:({Q,p,P,f,r,c,D})=>{
      assert(f<1&&r*Q*c*D>P+p*Q)
      const load=(e:number)=>{
        const shaft=Q*p/e,rejected=(shaft-Q*p)*(1-f)
        return (shaft+P-rejected)/(r*Q*c)
      }
      return zero(e=>load(e)-D,1e-6,1)
    }
  },
  'energy/01': {
    method:'Reconstruct the line-one, simultaneous and line-two intervals in order and solve for the target ratio of total energies.',
    samples:[[3600,30000,20000,105000,85000,150000,.3],[10000,100000,60000,300000,200000,400000,.39]],
    fromNames:({t,P,Q,A,B,C,e})=>{
      assert(A>P&&B>Q&&C>P+Q&&C<A+B&&e>(P+Q)/(A+B)&&e<(P+Q)/C)
      const efficiency=(x:number)=>{
        let out=0,burn=0
        for(const [time,load,fuel] of [[t-x,P,A],[x,P+Q,C],[t-x,Q,B]]){
          out+=time*load;burn+=time*fuel
        }
        return out/burn
      }
      return zero(x=>efficiency(x)-e,0,t)
    }
  },
  'energy/02': {
    method:'Take one mole of carbon and solve for oxygen supply and hydrogen atoms using both analyzer fractions and dry product accounting.',
    samples:[[.09,.055,3.76],[.131,.023,3.76]],
    fromNames:({c,o,n})=>{
      // Unknowns are dry amount, oxygen in, oxygen out and atomic hydrogen.
      const [,,exhaust,h]=system([[c,0,0,0,1],[o,0,-1,0,0],[1,-n,-1,0,1],[0,1,-1,-.25,1]])
      assert(c+o<1&&exhaust>0&&h>0&&h<=4)
      return h
    }
  },
  'energy/04': {
    method:'Reconstruct two states from fixed corrected coordinates and the same pressure ratio, fit reference flow to power, then balance torque and drag.',
    samples:[[85000,1850,.96,.80,2.3,.9],[280000,3850,1.1,1.15,3.8,.935]],
    fromNames:({W,N,s,r,d,e})=>{
      assert(e<=1)
      const h=(T:number)=>1005*T*(2.8**(.4/1.4)-1)/.83
      const t1=300,p1=1e5,m1=W/h(t1),n2=s*N,p2=r*p1
      const t2=zero(T=>n2/Math.sqrt(T)-N/Math.sqrt(t1),100,800)
      const m2=zero(m=>m*Math.sqrt(t2)/p2-m1*Math.sqrt(t1)/p1,0,100*m1)
      return n2*(d+m2*h(t2)/n2)/e
    }
  },
  'energy/05': {
    method:'Compute two complete generator operating points at constant inlet volume flow. Divide the actual chiller load by their export difference.',
    samples:[[312,1004,415000,.93],[350,1040,612000,.91]],
    fromNames:({T,c,w,e})=>{
      assert(e<=1)
      const mass=(x:number)=>100000*8/(287*x)
      const gross=(x:number)=>e*mass(x)*(w-c*x*(1.65-1)/.85)
      assert(gross(T)>0)
      const changed=(x:number)=>mass(x)*c*(T-x)/(gross(x)-gross(T))
      const c1=changed(T-10),c2=changed(T-22)
      assert(Math.abs(c1-c2)<1e-10)
      return c1
    }
  },
  'energy/07': {
    method:'Adjust the bleed fraction until an independently staged gas calculation recovers the measured intermediate temperature and total enthalpy use.',
    samples:[[820,555,490,530000,2350000],[860,600,520,640000,2220000]],
    fromNames:({A,B,C,a,b})=>{
      assert(A>B&&B>C&&a*(A-B)<b*(B-C))
      const G=36000
      const temperature=(x:number)=>{
        const feed=G*(A-C)/(a+(1-x)*b)
        return A-feed*(1-x)*b/G
      }
      return zero(x=>temperature(x)-B,0,1)
    }
  },
  'energy/08': {
    method:'Compare absolute fuel demand for the same simultaneous heating and cooling services under each dispatch.',
    samples:[[.86,.4,1.9,.05],[.9,.32,2.5,.019]],
    fromNames:({b,e,C,p})=>{
      assert(b<=1&&e<=1&&p*C<1)
      const heat=450,cold=400,avail=100
      const direct=(heat-avail)/b+cold/C/e
      const absorber=(x:number)=>heat/b+((cold-x*avail)/C+p*x*avail)/e
      return zero(x=>absorber(x)-direct,0,cold/avail)
    }
  },
  'energy/09': {
    method:'Balance the two flash outlets, construct an explicit adiabatic mixer and add the two compressor work inputs.',
    samples:[[295000,240000,445000,421000,515000],[48000,-18000,195000,177000,268000]],
    fromNames:({a,b,c,d,h})=>{
      assert(b<a&&a<c&&b<d&&h>Math.max(c,d))
      const [liquid,vapor]=system([[1,1,1],[b,c,a]])
      const cop=(p:number)=>{
        const intermediate=liquid*p+vapor*c
        const W1=liquid*(p-d),W2=h-intermediate
        assert(W1>0&&W2>0)
        return liquid*(d-b)/(W1+W2)
      }
      const y=Math.max(d,c)
      const one=cop((y+h)/2),two=cop((y+2*h)/3)
      assert(Math.abs(one-two)<1e-12)
      return one
    }
  },
  'energy/11': {
    method:'Solve separate mass, water and power equations for bypass dry mass, treated dry mass and liquid drain mass.',
    samples:[[1.5225,.015,.007,66000,30000,38000,34000],[4.072,.018,.009,80000,38000,51000,125000]],
    fromNames:({M,w,u,h,k,d,Q})=>{
      assert(u<w&&Q*(1+w)<M*(h-k-(w-u)*d))
      const [b,t,l]=system([[1+w,1+w,0,M],[0,w-u,-1,0],[0,h-k,-d,Q]])
      assert(b>0&&t>0&&l>0)
      return b/(t+b)
    }
  },
  'energy/13': {
    method:'Balance customer heat and full pump electricity for the two layouts, summing hydraulic work on each parallel line.',
    samples:[[.018,165000,70000,.75,.69,530,3.6],[.035,95000,94000,.66,.79,470,4.5]],
    fromNames:({Q,p,D,a,b,P,C})=>{
      assert(a<=1&&b<=1&&C>1)
      const customer=1.2e6,baseLoss=30000,K=p/Q**2
      const pump=(v:number,eff:number)=>v*(D+K*v**2)/eff
      const old=(customer+baseLoss)/C+pump(Q,a)
      const changed=(x:number)=>(customer+baseLoss+x)/C+2*pump(Q/2,b)+P
      assert(changed(0)<old)
      return zero(extra=>changed(extra)-old,0,customer)
    }
  },
  'energy/14': {
    method:'Compare two complete hourly fuel ledgers, including permanent auxiliaries and boiler backup both during and outside heat recovery.',
    samples:[[120000,3.2,.83,.36,3400],[350000,4.1,.92,.41,5100]],
    fromNames:({Q,C,b,e,P})=>{
      assert(C>1&&b<=1&&e<=1&&P*b*(C-1)<Q*(e*C-b))
      const W=zero(x=>(x+Q)-C*x,0,10*Q),load=4*(W+Q),duration=8760*3600
      const heatOnly=load/b
      const run=(load-W-Q)/b+(W+P)/e
      const idle=heatOnly+P/e
      return zero(hours=>hours*run+(duration-hours)*idle-duration*heatOnly,0,duration)/duration
    }
  },
}
