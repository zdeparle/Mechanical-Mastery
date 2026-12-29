import assert from 'node:assert/strict'

type Reference = {
  method:string
  samples:number[][]
  tolerance?:number
  evaluate?:(...args:number[])=>number
  fromNames?:(row:Record<string,number>)=>number
}
const {sqrt,hypot,sin,cos,abs,atan,PI}=Math
type F = (x:number)=>number
const plus=(...v:number[][])=>v[0].map((_,j)=>v.reduce((s,x)=>s+x[j],0))
const times=(c:number,v:number[])=>v.map(x=>c*x)
const inner=(a:number[],b:number[])=>a.reduce((s,x,j)=>s+x*b[j],0)
const cross=([x,y,z]:number[],[a,b,c]:number[])=>[y*c-z*b,z*a-x*c,x*b-y*a]
const norm=(x:number[])=>hypot(...x)
const unit=(v:number[])=>times(1/norm(v),v)
function solve(rows:number[][]){
  // Solve the coupled equations in their original variable order.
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
  'physics2/01':{
    method:'Form each Coulomb vector at the actual charge position and take the signed cross products with its lever arm. Sum the two torques before squaring.',
    samples:[[.050,14e-9,65e-9,.030,8.99e9],[.016,8e-9,35e-9,.12,8.99e9]],
    fromNames:({a,q,Q,h,k})=>{
      const source=[0,h,0]
      const torque=(side:number)=>{
        const at=[side*a,0,0],offset=plus(at,times(-1,source))
        const F=times(k*Q*(side*q)/inner(offset,offset),unit(offset))
        return cross(at,F)
      }
      const moment=plus(torque(-1),torque(1))
      return inner(moment,moment)
    }
  },
  'physics2/03':{
    method:'Recover all coefficients from the three absolute potential samples and differentiate the fitted polynomial at the origin.',
    samples:[[.02,.02,-8,1,6],[.012,.003,5.6,5.7,6.3]],
    fromNames:({a,b,L,C,R})=>-solve([[1,-a,a*a,L],[1,0,0,C],[1,b,b*b,R]])[1]
  },
  'physics2/05':{
    method:'Integrate voltage gradient along a trace with an arbitrary inlet area, fit the current to the terminal voltage, then find the largest local product of electric field and current density.',
    samples:[[.055,.45,1.8e-7,.08,2.8],[.24,4.5,3e-6,.44,.64]],
    fromNames:({L,v,r,a,b})=>{
      const area=(x:number)=>4.6e-8/(1+b*x/L)
      const field=(i:number,x:number)=>r*(1+a*x/L)*i/area(x)
      const drop=(i:number)=>integrate(x=>field(i,x),0,L,32)
      const I=v/drop(1)
      let peak=0
      for(let j=0;j<=100;j++){
        const x=j*L/100
        peak=Math.max(peak,field(I,x)*I/area(x))
      }
      return peak
    }
  },
  'physics2/06':{
    method:'Integrate both branch-current deviations via nodal charge balance. The leakage current deficit and source excess sum to capacitor charge change, and their branch resistance products match.',
    samples:[[5,820,2200,10e-6,6],[12,40e3,4.7e3,.33e-6,-2]],
    fromNames:({V,R,r,C,U})=>{
      const node=zero(v=>(V-v)/R-v/r,0,V)
      return solve([[1,1,C*(node-U)],[R,-r,0]])[0]
    }
  },
  'physics2/07':{
    method:'Find the selector speed from the signed Lorentz force and integrate the vertical velocity through a half-turn at each ion cyclotron frequency.',
    samples:[[1.6e-19,1.66e-26,2.32e-26,13000,.050,.45],[1.6e-19,3.4e-26,4.6e-26,1800,.02,.18]],
    fromNames:({q,m,M,E,B,b})=>{
      assert(m<M)
      const v=zero(speed=>q*(E+cross([speed,0,0],[0,0,B])[1]),0,1e7)
      const y=(mass:number)=>{
        const rate=q*b/mass
        return integrate(t=>-v*sin(rate*t),0,PI/rate,512)
      }
      return y(M)-y(m)
    }
  },

  'physics2/08':{
    method:'Choose any inner radius below the first sample. Solve for core current and signed shell current density using the two Ampère loops, then evaluate the full enclosed current.',
    samples:[[.003,.004,.005,.00036,.00022],[.005,.007,.0075,.00052,.00011]],
    fromNames:({x,y,c,A,B})=>{
      assert(x<y&&y<c&&x*A>y*B)
      const a=x*.75,mu=4e-7*PI
      const area=(r:number)=>PI*(r*r-a*a)
      const [core,shell]=solve([[1,area(x),2*PI*x*A/mu],[1,area(y),2*PI*y*B/mu]])
      assert(shell<0&&core>0)
      return mu*(core+shell*area(c))/(2*PI*c)
    }
  },
  'physics2/09':{
    method:'Integrate load-resistor power over physical time using the exponential speed decay. Recover transit time from the integrated distance law.',
    samples:[[.050,.18,2.2,.8,.8,.32,.15],[.15,.5,1.4,.30,.7,.24,.22]],
    fromNames:({m,L,u,d,B,R,r})=>{
      const a=(B*L)**2/(m*(R+r))
      assert(d*a<u)
      const time=-Math.log1p(-d*a/u)/a
      return integrate(t=>R*(B*L*u*Math.exp(-a*t)/(R+r))**2,0,time)
    }
  },
  'physics2/11':{
    method:'Solve separate reflected and transmitted power unknowns from energy conservation and signed momentum flux, requiring both to be nonnegative.',
    samples:[[15,6,5.6e-8,3e8],[2.4,.5,8e-9,3e8]],
    fromNames:({W,P,F,c})=>{
      assert(P<W)
      const [R,U]=solve([[1,1,W-P],[1,-1,F*c-W]])
      assert(R>=0&&U>=0)
      return U/W
    }
  },
  'physics2/13':{
    method:'Fit the two unknown lengths directly to the measured cycles and check that the inferred one-way sample thickness is positive.',
    samples:[[.5e-6,.70e-6,1.5,1.48,56,38],[532e-9,640e-9,1.582,1.573,210,174]],
    fromNames:({p,q,a,b,A,B})=>{
      assert(a>b&&b>1&&p<q)
      const [x,d]=solve([[2/p,2*(a-1)/p,A],[2/q,2*(b-1)/q,B]])
      assert(d>0)
      return x
    }
  },
  'physics2/14':{
    method:'Trace rays at four neighboring temperatures with the sine law and differentiate the screen spacing by a symmetric fourth-order difference.',
    samples:[[1.5e-6,405e-9,14e-6,8e-6],[.90e-6,.75e-6,25e-6,15e-6]],
    fromNames:({d,w,a,b})=>{
      assert(d>w)
      const x=(t:number)=>.38*(1+b*t)*Math.tan(Math.asin(w/(d*(1+a*t))))
      return (-x(2)+8*x(1)-8*x(-1)+x(-2))/(12*x(0))
    }
  },

  'circuits/01':{
    method:'Sample both channels at the same physical times and integrate the instantaneous SI port power by Simpson quadrature.',
    samples:[[.008,3,8,.7,.7],[2.5,14,14.5,1.2,.11]],
    fromNames:({T,A,B,I,J})=>{
      assert(B>A)
      return integrate(t=>(A+(B-A)*t/T)*(I-(I+J)*t/T),0,T)
    }
  },
  'circuits/03':{
    method:'Solve both original nodal balances and the ideal voltage constraint simultaneously for Va, Vb and the unknown source current.',
    samples:[[3,1000,1000,4700,.05],[12,3900,1500,1e4,.28]],
    fromNames:({V,R,S,L,E})=>solve([
      [2/R+1/L,-1/L,-1,V/R],[-1/L,1/R+1/S+1/L,1,V/R],[1,-1,0,E]
    ])[2]
  },
  'circuits/04':{
    method:'Vary the actual positive load resistance on a logarithmic scale, solve the full nodal equation at every trial and maximize load dissipation by ternary search.',
    samples:[[3.3,2100,800,.00020],[9,3000,2000,.00079]],
    fromNames:({V,R,r,g})=>{
      assert(g<1/R+1/r)
      const power=(x:number)=>{
        const load=R*Math.exp(x)
        const i=(v:number)=>(V-v)/R+g*v-v/r-v/load
        const v=zero(i,0,V*1e5)
        return v*v/load
      }
      let a=-18,b=18
      for(let j=0;j<102;j++){
        const p=(a*2+b)/3,q=(a+b*2)/3
        if(power(p)>power(q))b=q
        else a=p
      }
      return power((a+b)/2)
    }
  },
  'circuits/06':{
    method:'Advance both capacitor voltages by RK4 in units of the common decay time. Infer the unknown input from the two independent trial responses by affine interpolation.',
    samples:[[4e-9,9e-9,-1.30,-1.01,.08],[1e-8,1.8e-9,.05,-.22,.75]],
    fromNames:({C,H,W,V,f})=>{
      assert(f<1)
      const h=-Math.log(f)/1024
      const rhs=([x,y]:number[])=>times((x-y)/(C+H),[-H,C])
      const output=(u:number)=>{
        let p=[u,W]
        for(let j=0;j<1024;j++){
          const a=rhs(p),b=rhs(plus(p,times(h/2,a)))
          const c=rhs(plus(p,times(h/2,b))),d=rhs(plus(p,times(h,c)))
          p=plus(p,times(h/6,plus(a,times(2,b),times(2,c),d)))
        }
        assert(abs((p[0]-p[1])-f*(u-W))<1e-10)
        return p[1]
      }
      const lo=output(0),hi=output(1)
      return (V-lo)/(hi-lo)
    }
  },
  'circuits/07':{
    method:'For each trial resistance fit the capacitance from the complex pole of the first ring. Bracket the resistance which also satisfies the second characteristic equation.',
    samples:[[2100,1800,8,.012],[15500,15100,12,.002]],
    fromNames:({a,b,r,L})=>{
      assert(a>b&&4*L**2*(a*a-b*b)>r*r)
      const residual=(R:number)=>{
        const u=-R/(2*L),v=-(R+r)/(2*L)
        const C=1/(-L*(u*u-a*a)-R*u)
        return L*(v*v-b*b)+(R+r)*v+1/C
      }
      let upper=r
      while(residual(upper)>0)upper*=2
      return zero(residual,0,upper)
    }
  },

  'circuits/08':{
    method:'Fit the first impedance phase from the ratio of squared power factors at the two frequencies. Recover the inductive voltage drop and current magnitude from the first phasor triangle.',
    samples:[[9,600,2.55,2.1],[20,800,52,14]],
    fromNames:({V,w,P,D})=>{
      assert(P>D&&D>P/4)
      const phase=zero(theta=>P*cos(atan(2*Math.tan(theta)))**2-D*cos(theta)**2,0,PI/2-1e-4)
      const rms=P/(V*cos(phase))
      return (V*sin(phase)/rms/w)**2
    }
  },
  'circuits/10':{
    method:'Integrate the difference in instantaneous conduction losses along the measured ramp, restore the extra commutation loss and seek a zero net difference.',
    samples:[[6,5,125e-6,.50,.010,25e-6],[1.8,.06,200e-6,.40,.052,60e-6]],
    fromNames:({B,A,T,U,r,E})=>{
      assert(B>A&&2*E<U*(A+B)*T)
      const residual=(R:number)=>E+integrate(t=>{
        const i=B+(A-B)*t/T
        return i*((R*i)-(U+r*i))
      },0,T)
      return zero(residual,0,r+U/A)
    }
  },
  'circuits/11':{
    method:'Replace the matched part by two physical grounded resistors. Use both KCL equations and the unrestricted finite-gain constitutive equation as a coupled three-node system.',
    samples:[[1800,56000,15e-9,25e-9,1e5],[1000,2000,600e-9,45e-9,55]],
    fromNames:({R,F,p,n,A})=>solve([
      [1/R+1/F,0,0,-p],[0,1/R+1/F,-1/F,-n],[A,-A,-1,0]
    ])[2]
  },
  'circuits/13':{
    method:'Apply the forward integer quantizer at each calibration corner. Bisect for the first travel that enters code k and the first that leaves it, then take the span of all corner intervals.',
    samples:[[55,58,.002,4.096,4096,3],[3.8,4.35,.08,2.8,256,254]],
    fromNames:({g,h,e,V,N,k})=>{
      assert(h>g&&Number.isInteger(N)&&Number.isInteger(k)&&k<=N-2&&k*V/N>e)
      const edges:number[]=[]
      for(const a of [g,h])for(const b of [-e,e])for(const target of [k,k+1]){
        let lo=0,hi=3*V/g
        for(let j=0;j<100;j++){
          const mid=(lo+hi)/2
          if(Math.floor((a*mid+b)*N/V)<target)lo=mid
          else hi=mid
        }
        edges.push(hi)
      }
      return Math.max(...edges)-Math.min(...edges)
    }
  },
  'circuits/14':{
    method:'Find the last feasible gain by intersecting the allowed reference intervals for all four force and offset corners. Check the limiting interval collapses to one point.',
    samples:[[2.4e-6,2000,100,.0002,.4,4.4,.25],[1e-5,950,850,.0001,-3,-.3,.18]],
    fromNames:({s,P,Q,d,L,U,h})=>{
      assert(U>L+2*h)
      const terms=[-P,Q].flatMap(F=>[-d,d].map(b=>s*F+b))
      const low=(G:number)=>Math.max(...terms.map(x=>L+h-G*x))
      const high=(G:number)=>Math.min(...terms.map(x=>U-h-G*x))
      const gain=zero(G=>high(G)-low(G),0,(U-L)/d)
      assert(abs(high(gain)-low(gain))<1e-12)
      return high(gain)
    }
  },

  'measure/01':{
    method:'Fit unloaded thickness and compliance simultaneously by enforcing the two original contact comparisons, then load the inferred pad directly at the reporting force.',
    samples:[[.008,9e-7,1e-6,5,14,13,7e-6,13e-6],[.013,8e-7,-7e-6,2,5,3,14e-6,-18e-6]],
    fromNames:({L,c,e,F,G,H,a,b})=>{
      assert(F<H&&H<G)
      const [unloaded,compliance]=solve([[1,-F,a+L-c*F-e],[1,-G,b+L-c*G-e]])
      assert(compliance>0&&unloaded>compliance*G)
      return unloaded-H*compliance
    }
  },
  'measure/03':{
    method:'Perturb the three independent error sources in all eight sign combinations and refit the static load location. Take the variance of the directional derivatives using a symmetric five-point stencil.',
    samples:[[.4,110,120,.21,.17,.06],[2.1,900,120,.8,1.2,.90]],
    fromNames:({D,A,B,a,b,c})=>{
      const signs=[-1,1],slopes:number[]=[]
      for(const i of signs)for(const j of signs)for(const k of signs){
        const position=(x:number)=>{
          const left=A+x*(a*i+c*k),right=B+x*(b*j+c*k)
          return zero(t=>left*t-right*(D-t),0,D)
        }
        const h=.05
        slopes.push((position(-2*h)-8*position(-h)+8*position(h)-position(2*h))/(12*h))
      }
      return inner(slopes,slopes)/slopes.length
    }
  },
  'measure/04':{
    method:'Integrate the pressure channel state through the ramp and hold with RK4. Advance a second state accumulating only the hold readings and form the signed discrepancy independently.',
    samples:[[5e4,.03,.035,.1,Math.exp(-.3),Math.exp(-.35)],[1.2e5,.15,.5,.1,Math.exp(-1.5),Math.exp(-5)]],
    fromNames:({P,T,H,u,a,b})=>{
      assert(abs(Math.exp(-T/u)-a)<1e-12&&abs(Math.exp(-H/u)-b)<1e-12)
      let y=0,area=0
      for(const duration of [T,H].entries()){
        const [hold,t]=duration,h=t/2048
        const change=(r:number,z:number)=>((hold?P:P*r/T)-z)/u
        for(let j=0;j<2048;j++){
          const r=j*h
          const k1=change(r,y),p2=y+h*k1/2,k2=change(r+h/2,p2)
          const p3=y+h*k2/2,k3=change(r+h/2,p3),p4=y+h*k3,k4=change(r+h,p4)
          if(hold)area+=h*(y+2*p2+2*p3+p4)/6
          y+=h*(k1+2*k2+2*k3+k4)/6
        }
      }
      return area/H-P
    }
  },
  'measure/06':{
    method:'Synthesize both clock-locked analog records at a rational frequency and build a four-column matrix of sampled sine and cosine projections. Solve the numerical fit for the original high-frequency sine component.',
    samples:[[.6,.4,.1,.2],[-.85,-.41,-.9,.14]],
    fromNames:({X,Y,U,V})=>{
      const rows=[X,Y,U,V].map((rhs,j)=>{
        const row=[0,0,0,0],N=32
        for(let n=0;n<N;n++){
          const t=n/N,lo=2*PI*3*t,hi=2*PI*29*t+(j>=2?PI/2:0)
          const probe=j%2?sin(lo):cos(lo)
          ;[cos(lo),sin(lo),cos(hi),sin(hi)].forEach((v,k)=>row[k]+=2*probe*v/N)
        }
        return [...row,rhs]
      })
      return solve(rows)[3]
    }
  },
  'measure/07':{
    method:'Apply the actual periodic window to each pure cosine basis and accumulate the two real forward-transform sums sample by sample. Solve the resulting measured mixing system.',
    samples:[[12,1.3,-.44],[160,8,-24]],
    fromNames:({N,X,Y})=>{
      assert(Number.isInteger(N)&&N>=12&&N%2===0)
      const response=(input:number,k:number)=>{
        let sum=0
        for(let n=0;n<N;n++){
          const th=2*PI*n/N
          sum+=cos(input*th)*sin(th/2)**2*cos(k*th)
        }
        return sum
      }
      return solve([3,4].map((k,j)=>[response(3,k),response(4,k),[X,Y][j]]))[0]
    }
  },

  'measure/08':{
    method:'Vary elastic curvature in a forward beam model. Build the two gauge resistances, solve both unloaded node currents at each trial and match the observed differential voltage.',
    samples:[[.008,70e9,2.08,7.4e-8,4.096,-.00022,.00068],[.025,210e9,1.95,1.3e-6,6,.00016,-.0022]],
    fromNames:({c,E,g,I,V,z,y})=>{
      const residual=(k:number)=>{
        const [u,l]=[c,-c].map(x=>350*(1+g*(z+k*x)))
        assert(u>0&&l>0)
        const [right,left]=solve([[2/350,0,V/350],[0,1/l+1/u,V/u]])
        return right-left-y
      }
      return E*I*zero(residual,-.003/c,.003/c)
    }
  },
  'measure/10':{
    method:'Place a virtual differential instrument below both taps and assign two absolute port pressures. Reconstruct both tap pressures and subtract the full outlet mechanical power from the inlet power.',
    samples:[[1050,940,.01,.006,1.8,9.81,4400,.01],[920,870,.008,.007,.35,9.80,2000,.005]],
    fromNames:({r,f,A,B,h,g,P,Q})=>{
      assert(A>B)
      const base=10*f*g*h+abs(P)
      const power=(port:number,z:number,area:number)=>{
        const tap=port-f*g*(z+h)
        return Q*tap+r*Q*(g*z+.5*(Q/area)**2)
      }
      const loss=power(base+P,0,A)-power(base,h,B)
      assert(loss>0)
      return loss
    }
  },
  'measure/11':{
    method:'Interpolate a quadratic position history through the three encoder edge positions. Its linear coefficient about the middle timestamp gives the signed boundary speed.',
    samples:[[75,80,.05,.048,4e-6],[380,60,.2,.04,8e-6]],
    fromNames:({M,N,T,H,d})=>{
      assert([M,N].every(Number.isInteger))
      const [,v,c]=solve([[1,-T,T*T,0],[1,0,0,M*d],[1,H,H*H,(M+N)*d]])
      assert(v-2*c*T>0&&v+2*c*H>0)
      return v
    }
  },
  'measure/12':{
    method:'Enumerate every raw reading with its operator, part interaction and setup identifiers. Accumulate the signed effect of a one-standard-deviation impulse in each distinct random source and sum squared responses.',
    samples:[[3,0,2,4e-6,7e-6,9e-6],[8,3,5,15e-6,13e-6,12e-6]],
    fromNames:({n,m,r,s,o,e})=>{
      assert([n,m,r].every(Number.isInteger)&&0<=m&&m<=n)
      const weights=new Map<string,number>()
      const add=(key:string,x:number)=>weights.set(key,(weights.get(key)??0)+x)
      for(const part of [1,-1])for(let j=0;j<n;j++)for(let k=0;k<r;k++){
        const operator=j<m?String(j):part+'/'+j
        const scale=part/(n*r)
        add('op/'+operator,scale*s)
        add('int/'+part+'/'+operator,scale*o)
        add('rep/'+part+'/'+operator+'/'+k,scale*e)
      }
      return Array.from(weights.values()).reduce((v,w)=>v+w*w,0)
    }
  },
  'measure/13':{
    method:'Construct an actual observation list with one repeated value and two symmetric free deviations to match the reported statistics. Delete a single physical row, recompute the variance directly and divide by the genuine sample size.',
    samples:[[4,2.25,1.12,2.7],[10,-12.4,3.4,-10.75]],
    fromNames:({n,m,v,d})=>{
      assert(Number.isInteger(n)&&n>=3)
      const rest=((n+1)*m-2*d)/(n-1)
      const t=sqrt((n*v-2*(d-m)**2-(n-1)*(rest-m)**2)/2)
      assert(Number.isFinite(t))
      const rows=[d,rest+t,rest-t,...Array(n-3).fill(rest),d] as number[]
      const mean=(x:number[])=>x.reduce((s,y)=>s+y,0)/x.length
      const variance=(x:number[])=>x.reduce((s,y)=>s+(y-mean(x))**2,0)/(x.length-1)
      assert(abs(mean(rows)-m)<1e-12&&abs(variance(rows)-v)<1e-12)
      rows.pop()
      return variance(rows)/rows.length
    }
  },

  'statistics/01':{
    method:'Construct actual shift records with symmetric deviations matching the given summaries, concatenate them and measure their ordinary sample variance directly.',
    samples:[[2,7,-3,-3,1.8,4.5],[14,5,3,-9,0,1.5]],
    fromNames:({n,m,A,B,s,t})=>{
      const build=(count:number,mean:number,sd:number)=>{
        assert(Number.isInteger(count)&&count>=2&&sd>=0)
        const q=sd*sqrt((count-1)/2)
        return [mean+q,mean-q,...Array<number>(count-2).fill(mean)]
      }
      const log=[...build(n,A,s),...build(m,B,t)]
      const u=log.reduce((a,x)=>a+x,0)/log.length
      return log.reduce((v,x)=>v+(x-u)**2,0)/(log.length-1)
    }
  },
  'statistics/03':{
    method:'Propagate probability through surviving histories with zero or one prior consecutive pass. Charge attempt and failure time to the active paths until remaining probability is negligible.',
    samples:[[1.2,.24,.28],[7.1,.96,2.5]],
    fromNames:({T,p,H})=>{
      assert(p<1)
      let none=1,one=0,elapsed=0
      while(none+one>1e-16){
        const active=none+one,failed=active*(1-p)
        elapsed+=active*T+failed*H
        one=none*p
        none=failed
      }
      return elapsed
    }
  },
  'statistics/04':{
    method:'Integrate over a uniform probability coordinate using the inverse CDF. Evaluate stored energy from actual positive spring compression, breaking the integral at first engagement.',
    samples:[[.025,650,.016],[.07,3500,.017]],
    fromNames:({L,k,d})=>{
      assert(L>d)
      return integrate(q=>.5*k*Math.max(0,L*sqrt(q)-d)**2,(d/L)**2,1,4096)
    }
  },
  'statistics/06':{
    method:'Build a two-thickness population with the required variance. Enumerate exact without-replacement probabilities by state recursion and add the variance of individual independent reading impulses.',
    samples:[[9,9,2,6e-5,5e-5],[17,4,1,12e-5,9e-6]],
    fromNames:({N,n,r,s,e})=>{
      assert([N,n,r].every(Number.isInteger)&&N>=2&&n<=N&&s>=0)
      const a=Math.floor(N/2),b=N-a
      const high=s*sqrt(b/a),low=-s*sqrt(a/b)
      let law=[1]
      for(let i=0;i<n;i++){
        const next=Array<number>(i+2).fill(0)
        law.forEach((p,j)=>{
          if(!p)return
          next[j+1]+=p*(a-j)/(N-i)
          next[j]+=p*(b-(i-j))/(N-i)
        })
        law=next
      }
      assert(abs(law.reduce((x,y)=>x+y)-1)<1e-12)
      let variance=law.reduce((u,p,j)=>u+p*((high*j+low*(n-j))/n)**2,0)
      for(let i=0;i<n*r;i++)variance+=(e/(n*r))**2
      return variance
    }
  },
  'statistics/07':{
    method:'Use the four equally likely pairs of independent two-point noise values. Fit a quadratic to their actual mean squared errors at three blends and find its minimum.',
    samples:[[.0004,.0004,.0006,.0006],[.002,.001,.008,.0005]],
    fromNames:({b,c,s,t})=>{
      const cases=[b-s,b+s].flatMap(X=>[-c-t,-c+t].map(Y=>[X,Y]))
      const risk=(w:number)=>cases.reduce((v,[x,y])=>v+(x*w+y*(1-w))**2,0)/cases.length
      const [a,d]=solve([0,.5,1].map(w=>[w*w,w,1,risk(w)]))
      const opt=-d/(2*a)
      assert(opt>0&&opt<1&&risk(opt)<=Math.min(risk(0),risk(1)))
      return opt
    }
  },

  'statistics/08':{
    method:'Match the raw critical sample means obtained by moving outward from the null and inward from the design alternative. Bisect the continuous reading count without rearranging the variance bound.',
    samples:[[.012,.28,2.05,1.28,.075],[2.5,1.6,1.65,.84,6.6]],
    fromNames:({b,s,z,q,D})=>{
      assert(D>b*(z+q))
      const gap=(n:number)=>{
        const u=hypot(b,s/sqrt(n))
        return D-q*u-z*u
      }
      let hi=1
      while(gap(hi)<0)hi*=2
      const n=zero(gap,Number.EPSILON,hi)
      assert(gap(Math.ceil(n))>=0&&gap(Math.max(Number.EPSILON,Math.floor(n)))<=0)
      return n
    }
  },
  'statistics/10':{
    method:'Construct a complete three-category table with the remaining count assigned to a third label. Recompute Pearson statistics for the entire table before and after grouping.',
    samples:[[20,40,10,50],[8.25,5.75,0,12]],
    fromNames:({E,F,A,B})=>{
      assert([A,B].every(Number.isInteger)&&A>=0&&B>=0)
      const n=Math.ceil(Math.max(E+F,A+B))+50
      const obs=[A,B,n-A-B],exp=[E,F,n-E-F]
      const pearson=(x:number[],y:number[])=>x.reduce((s,v,j)=>s+(v-y[j])**2/y[j],0)
      const merge=(x:number[])=>[x[0]+x[1],x[2]]
      return pearson(obs,exp)-pearson(merge(obs),merge(exp))
    }
  },
  'statistics/11':{
    method:'Construct a centered calibration with the specified travel spread. Refit the line after a one-standard-deviation impulse in each training or future row and add the squared changes in actual prediction error.',
    samples:[[.0007,5,3,3,.003,.003],[.025,1.8,2,7,-.06,.02]],
    fromNames:({S,s,n,k,x,y})=>{
      assert([n,k].every(Number.isInteger))
      const cal=[-2,-1,0,1,2].map(z=>z*sqrt(S/10))
      let v=0
      for(let i=0;i<cal.length+n+k;i++){
        const response=(j:number)=>i===j?s:0
        const ycal=cal.map((_,j)=>response(j))
        const [intercept,slope]=solve([[cal.length,0,ycal.reduce((a,b)=>a+b)],[0,inner(cal,cal),inner(cal,ycal)]])
        const prediction=(intercept+slope*x)-(intercept+slope*y)
        let actual=0
        for(let j=0;j<n+k;j++)actual+=response(cal.length+j)*(j<n?1/n:-1/k)
        v+=(actual-prediction)**2
      }
      return v
    }
  },
  'statistics/12':{
    method:'Realize the centered cross-products on four synthetic design rows. Solve the full intercept and slope equations for every individual response impulse, then repeat with the specified new rows.',
    samples:[[22,12,0,1.5],[12,7,8,2.25]],
    fromNames:({A,B,C,h})=>{
      assert(A*B>C*C)
      const scale=sqrt(A/2),z=C/(2*scale),rest=sqrt(B/2-z*z)
      const points=[[1,scale,z],[1,-scale,-z],[1,0,rest],[1,0,-rest]]
      const variance=()=>{
        const cols=[0,1,2].map(i=>points.map(p=>p[i]))
        const gram=cols.map(a=>cols.map(b=>inner(a,b)))
        return points.reduce((v,r)=>v+solve(gram.map((g,j)=>[...g,r[j]]))[1]**2,0)
      }
      const original=variance()
      points.push([1,0,h],[1,0,-h])
      return variance()/original
    }
  },
  'statistics/13':{
    method:'Construct three full groups with the specified means and pooled residual variance. Compare residual sums of squares for a fitted physical line versus the three separate means and divide the extra sum by the estimated error variance.',
    samples:[[3,8,8,1.3,2.8,4.1,.04],[6,3,9,4,7,16,.25]],
    fromNames:({n,u,v,A,B,C,M})=>{
      assert(Number.isInteger(n)&&n>=2)
      const d=sqrt((n-1)*M/2)
      const rows=[0,u,u+v].flatMap((x,j)=>{
        const group=[A,B,C][j]
        return [d,-d,...Array<number>(n-2).fill(0)].map(e=>({x,y:group+e,group}))
      })
      const xs=rows.map(q=>q.x),ys=rows.map(q=>q.y)
      const sum=(p:number[])=>p.reduce((a,b)=>a+b)
      const [a,b]=solve([[rows.length,sum(xs),sum(ys)],[sum(xs),inner(xs,xs),inner(xs,ys)]])
      const reduced=sum(rows.map(({x,y})=>(y-a-b*x)**2))
      const full=sum(rows.map(({group,y})=>(y-group)**2))
      // Orthogonal fitted-value difference avoids cancellation under exact linearity.
      const extra=sum(rows.map(({group,x})=>(group-a-b*x)**2))
      assert(abs(reduced-full-extra)<1e-10*Math.max(1,full,reduced))
      return extra/(full/(rows.length-3))
    }
  },
}
