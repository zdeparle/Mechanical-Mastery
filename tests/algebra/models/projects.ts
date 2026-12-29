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



references['computing/01']={
  method:'Reconstruct several whole turns before the supplied remainder. Accumulate exact and truncated travel over the individual runs.',
  samples:[[.01,10,2,1],[.4,5,4,3]],
  evaluate:(p,c,N,r)=>{
    const n=3*c+r
    let total=0
    for(let i=0;i<N;i++)total+=p*(n/c)-p*Math.floor(n/c)
    return total
  }
}
references['computing/02']={
  method:'Sample a descending ramp from an interior index. Invert its measured mean and compare with the time attached to the last entry.',
  samples:[[.002,1,11],[.1,4,7]],
  evaluate:(h,k,n)=>{
    const times=Array.from({length:n},(_,j)=>(37+j*k)*h)
    const average=times.reduce((s,t)=>s+5-2*t,0)/n
    return times[n-1]-(5-average)/2
  }
}
references['computing/04']={
  method:'Infer the intercept from the two entries. Run the alternating iteration to numerical convergence and compare to the last reported value.',
  samples:[[4,6,.25],[1,2,.85]],
  evaluate:(A,B,q)=>{
    const d=B+q*A
    let x=B
    for(let j=0;j<500;j++)x=d-q*x
    return x-B
  }
}
references['computing/05']={
  method:'Run two forward voltage functions and choose the input pressure by bisection until the final reading agrees.',
  samples:[[.01,.03,3,.02,5],[.002,-.1,1.5,.11,-1]],
  evaluate:(a,b,g,t,Y)=>{
    const voltage=(p:number)=>a*p+b
    const amplify=(v:number)=>g*v-t
    return root(p=>amplify(voltage(p))-Y,-1e6,1e6)
  }
}

references['computing/07']={
  method:'Find the two boundary speeds by resolving the worst of the two interval accelerations against the stated limit.',
  samples:[[10,12,2,1],[6,6.5,.5,2]],
  evaluate:(A,B,g,h)=>{
    const mid=(A+B)/2
    const residual=(u:number)=>Math.max(Math.abs(u-A),Math.abs(B-u))/h-g
    return root(residual,mid,B+2*g*h)-root(residual,A-2*g*h,mid)
  }
}
references['computing/08']={
  method:'Read the new branch force from a separate equilibrium solve and convert the relief on the first branch to displacement.',
  samples:[[40,1e5,.00001],[7,50,.03]],
  evaluate:(F,k,d)=>{
    const x=root(v=>k*v+d*v-F,0,10)
    return d*x/k
  }
}
references['computing/09']={
  method:'Use the areas of the three subtriangles as barycentric weights, with the same winding direction as the support triangle.',
  samples:[[4,1,2,12,2,1],[5,2,6,140,1.6,.9]],
  evaluate:(a,b,c,P,x,y)=>{
    const vertices=[[0,0],[a,0],[b,c]]
    const weights=vertices.map((_,i)=>{
      const [p,q]=vertices[(i+1)%3],[u,v]=vertices[(i+2)%3]
      return .5*((p-x)*(v-y)-(u-x)*(q-y))
    })
    assert(weights.every(w=>w>0))
    return P*weights[1]/weights.reduce((s,w)=>s+w,0)
  }
}

references['computing/10']={
  method:'Solve for each limiting crossing with two linear segments. Require the other segment to fit the available positive slope range.',
  samples:[[2,7,5,2,10],[.1,1,2,.1,50]],
  evaluate:(L,A,B,e,k)=>{
    const left=root(x=>k*x-A+e,0,L)
    const right=root(x=>k*(L-x)-B+e,0,L)
    assert((B-e)/(L-left)<k&&(A-e)/right<k)
    return right-left
  }
}
references['computing/12']={
  method:'Search for the crossing of a linear speed function in physical time. Integrate pre-event distance over the truncated interval.',
  samples:[[2,6,5,1,3,7],[.2,.8,.6,.3,4,1]],
  evaluate:(u,v,w,h,T,D)=>{
    const speed=(t:number)=>u*(1-t/h)+v*t/h
    const at=root(t=>speed(t)-w,0,h)
    return (D+quad(speed,0,at))/(T+at)
  }
}
references['computing/14']={
  method:'Compare the endpoint report with integration of the simultaneous voltage and current samples using a polynomial-exact quadrature.',
  samples:[[5,7,1.5,-.5,.7],[110,90,2,3,2.4]],
  evaluate:(U,V,I,J,T)=>{
    const power=(t:number)=>((T-t)*U+t*V)*((T-t)*I+t*J)/(T*T)
    return T*(power(0)+power(T))/2-quad(power,0,T)
  }
}

references['practice/01']={
  method:'Compare total net room for the batch after preserving the remaining contribution under each production plan.',
  samples:[[.5,.28,.25,1],[.4,.2,.3,0]],
  evaluate:(c,d,g,x)=>root(f=>-f-c-g*x+d*x-(-1+d),0,1)
}
references['practice/02']={
  method:'Discount the deposit and the quarter-two balance to time zero and vary the discount until the single later payment has the same present value.',
  samples:[[.45,.04],[.25,.01]],
  evaluate:(f,i)=>root(d=>f*(1-d)+(1-f)*(1-d)/(1+i)**2-1/(1+i)**3,0,1)
}
references['practice/04']={
  method:'Simulate four replacement cycles at the calendar cash dates and equate rental and ownership by discounted sums.',
  samples:[[.08,.19,.25,.05],[.03,.21,.67,.08]],
  evaluate:(a,b,s,i)=>root(R=>{
    let gap=0
    for(let start=0;start<8;start+=2){
      gap-=1/(1+i)**start
      gap+=(R-a-b)/(1+i)**(start+1)
      gap+=(R-a+s)/(1+i)**(start+2)
    }
    return gap
  },0,2)
}
references['practice/05']={
  method:'Seek a zero ending account balance after charging interest on the unrecovered portion each year.',
  samples:[[.5,.2,.8,.01,.04],[.62,.1,1,.25,.08]],
  evaluate:(a,b,c,d,i)=>root(x=>{
    let debt=1
    debt+=i*debt-a
    debt+=i*debt-b-c*x+d
    return debt
  },0,1)
}

references['practice/07']={
  method:'Build two after-tax ledgers with equal operating income and sale price but different remaining bases. Discount each full ledger and subtract.',
  samples:[[.1,.25,.12],[.35,.19,.06]],
  evaluate:(t,d,i)=>{
    const value=(shift:number)=>{
      let basis=1,pw=-1
      for(let year=1;year<=3;year++){
        const depreciation=.2+(year===1?shift:0)
        basis-=depreciation
        pw+=(.6-t*(.6-depreciation))/(1+i)**year
      }
      return pw+(.8-t*(.8-basis))/(1+i)**3
    }
    return value(d)-value(0)
  }
}
references['practice/08']={
  method:'Compare rental and ownership as separate discounted policies, enumerating both the failure and no-failure cases.',
  samples:[[.1,.6,0,1.5,.05],[.12,.4,.4,.6,.08]],
  evaluate:(c,s,p,d,i)=>{
    const rented=1-3/(1+i)
    const old=(x:number,bill:number)=>-c+(s+x-3-bill)/(1+i)
    return root(x=>(1-p)*old(x,0)+p*old(x,d)-rented,0,4)
  }
}
references['practice/10']={
  method:'Find the daily fraction where the measured total duration of the new process equals a baseline with the same user count.',
  samples:[[80,9,3,35,18],[125,5,7,140,150]],
  evaluate:(N,a,b,S,R)=>root(f=>N*f*(60-a)+N*(1-f)*(60+b)+R-(60*N+S),0,1)
}

references['practice/11']={
  method:'Allocate delivered energy between two sources and find the crossing from the complete physical inventory.',
  samples:[[8,4,10,.8,.2],[3,2,20,.06,.01]],
  evaluate:(A,B,E,p,q)=>root(f=>B+p*(f*E)+q*(E-f*E)-A,0,1)
}
references['practice/13']={
  method:'Construct the full record list, remove the flagged entries, enumerate possible pass totals and take the observed range.',
  samples:[[31,9,13,0],[66,12,40,3]],
  evaluate:(N,P,F,R)=>{
    const rows=Array.from({length:N},(_,j)=>j<P?'pass':j<P+F?'fail':j>=N-R?'duplicate':'unknown').filter(k=>k!=='duplicate')
    const u=rows.filter(x=>x==='unknown').length
    const counts=Array.from({length:u+1},(_,j)=>(rows.filter(x=>x==='pass').length+j)/rows.length)
    return Math.max(...counts)-Math.min(...counts)
  }
}
references['practice/14']={
  method:'Run a cash account forward for three periods with decreasing savings. Locate the year-two service charge that closes the account at zero.',
  samples:[[.9,.5,.1],[.7,.8,.03]],
  evaluate:(s,r,i)=>root(d=>{
    let balance=-1,receipt=s
    for(let j=1;j<=3;j++){
      balance=balance*(1+i)+receipt-(j===2?d:0)
      receipt*=r
    }
    return balance
  },0,3)
}

references['capstone1/01']={
  method:'Enumerate the four original and new repeat combinations and weight the paired differences in occupied time by their frequencies.',
  samples:[[40,6,4,1,0,.1],[180,18,15,2,.9,.2]],
  evaluate:(N,s,t,c,f,g)=>{
    let sum=0
    for(const i of [0,1])for(const j of [0,1])sum+=(i?f:1-f)*(j?g:1-g)*((1+i)*s-((1+j)*t+c))
    return sum*N
  }
}
references['capstone1/02']={
  method:'Locate the reading difference that just meets the largest ratio over all four corners of the measurement rectangle.',
  samples:[[.5,.001,.0001,.01],[1.2,.002,.001,.002]],
  evaluate:(R,u,v,e)=>root(d=>Math.max(...[-u,u].flatMap(x=>[-v,v].map(y=>(R+d+y)/(R+x))))-1-e,-R/2,R/2)
}
references['capstone1/04']={
  method:'March a continuous buffer through all three writer phases, clipping only at an empty queue. Save the smallest signed capacity remainder.',
  samples:[[15,3,1,2,0,2,10,114],[120,10,.5,.3,6,12,6,1000]],
  evaluate:(r,w,a,b,n,B,H,M)=>{
    let minimum=M-H-B*n
    for(const [duration,rate] of [[a,0],[b,w],[a+b,3*r]]){
      for(let j=0;j<64;j++){
        n=Math.max(0,n+(r-rate)*duration/64)
        minimum=Math.min(minimum,M-H-n*B)
      }
    }
    return minimum
  }
}

references['capstone1/05']={
  method:'Seek the field limit using the furthest of four shifted-edge images. Locate the pitch boundary separately by mapping an allowed object pitch onto the sensor.',
  samples:[[.3,.003,.016,.000005,.00012],[.5,.01,.04,.000007,.00007]],
  evaluate:(W,u,S,p,d)=>{
    const upper=root(m=>Math.max(...[-u,u].flatMap(x=>[-W/2,W/2].map(y=>Math.abs(m*(x+y)))))-S/2,0,1)
    return upper-root(m=>m*d-p,0,1)
  }
}
references['capstone1/07']={
  method:'Search for equal time and blur reserves as shares of their limits, then square the crossing speed.',
  samples:[[.2,4,.00004,.0004],[.8,20,.00005,.0005]],
  evaluate:(L,T,B,t)=>sq(root(v=>(T-L/v)/T-(B-v*t)/B,1e-6,10))
}
references['capstone1/08']={
  method:'Solve for absolute motion of each endpoint under a trial flexibility and locate the separation boundary.',
  samples:[[50,1e6,1,.00001],[40,4e6,0,.00003]],
  evaluate:(F,k,r,D)=>root(u=>{
    const [bridge,camera,scale]=system([k,0,0,F],[-1,1,0,F*u],[-r,0,1,0])
    assert(bridge>0)
    return camera-scale-D
  },0,1)
}
references['capstone1/10']={
  method:'Track the temperature rise during light and dark phases separately. Vary the time extension until the final temperature reaches the bound.',
  samples:[[1,40,6,5,40,.3,2,.5],[4,20,20,5,15,.4,3,2]],
  evaluate:(T,C,D,P,W,f,R,t)=>root(extra=>{
    const on=t+extra
    const hot=quad(()=>P+f*W-R,0,on)/C
    return hot+quad(()=>P-R,on,D)/C-T
  },0,D-t)
}

references['capstone1/11']={
  method:'Enumerate cases with at least one good copy in the no-common-fault branch and invert that success probability.',
  samples:[[.2,.1,.1],[.03,.15,.02]],
  evaluate:(a,b,p)=>root(q=>(1-q)*((1-a)*(1-b)+a*(1-b)+(1-a)*b)-(1-p),0,1)
}
references['capstone1/12']={
  method:'For each gauge error extreme locate the two true-clearance equalities by bisection and intersect the resulting reading intervals.',
  samples:[[.4,.9,.5,.3,.02],[.2,.9,.6,.3,.15]],
  evaluate:(A,B,L,U,e)=>{
    const lower=[e,-e].map(x=>root(y=>A+y+x-L,-1,2))
    const upper=[e,-e].map(x=>root(y=>B-y-x-U,-1,2))
    return Math.min(...upper)-Math.max(...lower)
  }
}
references['capstone1/14']={
  method:'Simulate the two scheduled end times and find the launch fraction where a completed receipt first reaches its deadline.',
  samples:[[12,10,2,15],[5,3,1,7]],
  evaluate:(T,E,c,D)=>root(f=>Math.max(T,f*T+E)+c-D,0,1)
}


references['capstone2/01']={
  method:'Rebuild a file containing 107 line intervals. Compare the total annotated length with the actual wheel travel inferred from total counts.',
  samples:[[5,10,.2,.2,1500,3000],[8,7,.12,.135,2048,2304]],
  evaluate:(n,m,p,q,C,D)=>{
    const reported=(107*n/C)*p,actual=(107*m/D)*q
    return (reported-actual)/actual
  }
}
references['capstone2/02']={
  method:'Enumerate all sign combinations, recover actual widths and compare total true wall material with the limit.',
  samples:[[.08,.07,.0001,.00025,.009],[.009,.006,.00005,.00004,.0029]],
  evaluate:(A,B,u,e,L)=>{
    const margins=[]
    for(const z of [-u,u])for(const outside of [-e,e])for(const slot of [-e,e]){
      const trueA=A-z-outside,trueB=B+z-slot
      assert(trueA>trueB&&trueB>0)
      margins.push(trueA-trueB-L)
    }
    return Math.min(...margins)
  }
}
references['capstone2/04']={
  method:'Fit the three monomial coefficients and the separate line parameters in physical distance, then subtract both predictions.',
  samples:[[.1,.2,.35],[-.001,.005,.014]],
  evaluate:(A,B,C)=>{
    const h=.31,x=h/2
    const poly=system([1,0,0,A],[1,h,h*h,B],[1,2*h,4*h*h,C])
    const line=system([1,0,A],[1,2*h,C])
    return dot(poly,[1,x,x*x])-dot(line,[1,x])
  }
}

references['capstone2/06']={
  method:'Translate the two independent error extremes through both endpoints of the drift range and keep the smallest signed separation.',
  samples:[[4,4.1,-.02,.03,.01,.02],[.5,.55,.01,.01,.02,.03]],
  evaluate:(a,b,o,d,u,v)=>{
    let result=Infinity
    for(const line of [a-u,a+u])for(const req of [b-v,b+v])for(const offset of [o-d,o+d])result=Math.min(result,req-offset-line)
    return result
  }
}
references['capstone2/07']={
  method:'Run the booking as two sets of serial trials and a single pool of reserve runs. Locate the recording duration at which the final check ends on time.',
  samples:[[200,10,5,4,0,2],[610,60,10,10,1,5]],
  evaluate:(T,s,c,N,R,a)=>root(t=>{
    let clock=s+c
    for(const runs of [N,N+R]){
      for(let j=0;j<runs;j++)clock+=a+t
      clock+=c
    }
    return clock-T
  },0,T)
}
references['capstone2/08']={
  method:'Add a common translation and tilt, fit the endpoint line at each of the eight observed error corners and read off the worst central residual.',
  samples:[[.04,.02,.05,.8,.003],[.03,.1,.12,.3,.001]],
  evaluate:(A,B,C,f,u)=>{
    const xs=[0,f*.8,.8]
    let maximum=-Infinity
    for(let j=0;j<8;j++){
      const [l,m,r]=[A,B,C].map((x,i)=>x+.001-.01*xs[i]+(j&(1<<i)?u:-u))
      const [c,s]=system([1,0,l],[1,.8,r])
      maximum=Math.max(maximum,m-c-s*xs[1])
    }
    return maximum
  }
}
references['capstone2/09']={
  method:'Integrate the actual quadratic speed with two distinct positive initial speeds and check that both travel contrasts agree.',
  samples:[[.03,1,-4],[.16,1.2,-2]],
  evaluate:(T,a,j)=>{
    const contrast=(v:number)=>{
      const speed=(t:number)=>v+a*t+j*t*t/2
      return quad(speed,T/2,T)-quad(speed,0,T/2)
    }
    assert(Math.abs(contrast(4)-contrast(1))<1e-13)
    return contrast(1)
  }
}


references['capstone2/11']={
  method:'Fit a constant offset, a direction term and signed velocity to the four observations by simultaneous least squares. Check the residual at every observation.',
  samples:[[1,2,4,2,4.5,1.5],[.5,1,.003,.001,.0028,.0012]],
  evaluate:(u,w,A,B,C,D)=>{
    const columns=[[1,1,1,1],[1,-1,1,-1],[u,-u,w,-w]]
    const values=[A,B,C,D]
    const x=system(...columns.map(v=>[...columns.map(z=>dot(v,z)),dot(v,values)]))
    values.forEach((y,i)=>assert(Math.abs(dot(x,columns.map(v=>v[i]))-y)<1e-12))
    return x[2]
  }
}
references['capstone2/12']={
  method:'Create one matched record for each clerk, overlap the specified successes and count the two outcomes among differing records only.',
  samples:[[22,4,1,12,9],[18,3,5,8,6]],
  evaluate:(n,a,b,c,d)=>{
    const old=Array.from({length:n},(_,i)=>i<c)
    const now=old.map((ok,i)=>ok?i<d:i<c+(n-a-b)-d)
    assert.equal(now.filter(Boolean).length,n-a-b)
    const change=now.filter((ok,i)=>ok!==old[i])
    return change.filter(Boolean).length/change.length
  }
}
references['capstone2/13']={
  method:'Accumulate the file, copy and diagnostic streams in independent counters. Locate the crossing of the minimum empty fraction.',
  samples:[[1e7,1e6,.15,1,.75,1e5,1024],[1e8,0,.2,.1,3,2e5,960]],
  evaluate:(M,H,p,r,f,B,g)=>root(t=>{
    const files=t*f
    const free=M-H-files*B-files*r*B-g*t
    return free/M-p
  },0,1e6)
}
