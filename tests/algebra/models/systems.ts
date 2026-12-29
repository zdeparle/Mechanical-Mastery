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



  'vibrations/02': {
    method:'Integrate the squared free trajectory from each characteristic-root family, allowing the slowest mode thirty decay constants.',
    samples:[[1,20,100,.010,.15],[1,12,100,-.005,.05]],
    fromNames:({m,c,k,X,v})=>{
      const a=c/(2*m),d=k/m-a*a,r=Math.sqrt(Math.abs(d))
      const x=(t:number)=>Math.exp(-a*t)*(d>0?X*Math.cos(r*t)+(v+a*X)*Math.sin(r*t)/r:
        d===0?X+(v+a*X)*t:X*Math.cosh(r*t)+(v+a*X)*Math.sinh(r*t)/r)
      return quad(t=>x(t)**2,0,30/(d<0?a-r:a),65536)
    }
  },
  'vibrations/03': {
    method:'Solve simultaneously for stiffness, mass and damping from the static increment plus the two signed acceleration records.',
    samples:[[3,.006,.004,.1,-.2,-1.5,0],[.75,.01,.019,.16,-.37,-3.5,-.7]],
    fromNames:({F,d,x,u,v,A,B})=>{
      assert(v<0&&A<0&&B>A&&A*v>B*u)
      const [k,m,c]=system([[d,0,0,F],[x,A,u,0],[x,B,v,0]])
      assert(k>0&&m>0&&c>0)
      return c
    }
  },
  'vibrations/04': {
    method:'Allocate sinusoidal input power to parasitic loss first. Maximize remaining electrical output over physically available peak speeds by direct search.',
    samples:[[4,3,1],[.25,.78,.38]],
    fromNames:({F,b,e})=>{
      assert(e<=1)
      const power=(v:number)=>quad(t=>{
        const h=Math.cos(2*Math.PI*t)
        return e*(F*h-b*v*h)*(v*h)
      })
      let lo=0,hi=F/b
      for(let i=0;i<86;i++){
        const l=(2*lo+hi)/3,r=(lo+2*hi)/3
        if(power(l)>power(r))hi=r;else lo=l
      }
      return power((lo+hi)/2)
    }
  },
  'vibrations/05': {
    method:'Recover the damping from the observed mass amplitude using a complex harmonic force balance. Integrate squared travel relative to the moving base.',
    samples:[[2,500,26,.00072,.0011],[1.5,250,65,.00052,.0025]],
    fromNames:({m,k,w,X,Y})=>{
      assert(m*w*w>2*k&&X<Y&&X>=k*Y/(m*w*w-k))
      const z=k-m*w*w
      const response=(c:number)=>system([[z,-c*w,k*Y],[c*w,z,c*w*Y]])
      const c=zero(c=>Math.hypot(...response(c))-X,0,1000*m*w)
      const [a,b]=response(c)
      return quad(t=>((a-Y)*Math.cos(t*2*Math.PI)-b*Math.sin(t*2*Math.PI))**2)
    }
  },
  'vibrations/07': {
    method:'Convolve the load with the displacement and velocity impulse responses of a chosen mass over its full period. Sum potential and kinetic contributions.',
    samples:[[8,1,115],[8,10,530]],
    fromNames:({A,B,k})=>{
      assert(A!==B)
      const m=1.7,w=Math.sqrt(k/m),T=2*Math.PI/w
      const P=(t:number)=>A+(B-A)*t/T
      const x=quad(t=>P(t)*Math.sin(w*(T-t))/(m*w),0,T,2048)
      const v=quad(t=>P(t)*Math.cos(w*(T-t))/m,0,T,2048)
      return .5*(k*x*x+m*v*v)
    }
  },

  'vibrations/08': {
    method:'Fit the low tone to generated digital readings by least squares. Integrate actual and reconstructed continuous accelerations separately over one turn.',
    samples:[[.0008,-.0008,60,300],[.0012,.00002,150,300]],
    fromNames:({A,B,w,v})=>{
      const n=1+v/w
      assert(Number.isInteger(n)&&n>2&&B!==0)
      let xy=0,xx=0
      for(let i=0;i<n;i++){
        const t=2*Math.PI*i/(w+v),x=Math.cos(w*t)
        xy+=x*(A*x+B*Math.cos(v*t))
        xx+=x*x
      }
      return quad(t=>{
        const theta=2*Math.PI*t
        const real=-A*w*w*Math.cos(theta)-B*v*v*Math.cos(v*theta/w)
        const predicted=-xy/xx*w*w*Math.cos(theta)
        return real*real-predicted*predicted
      })
    }
  },
  'vibrations/10': {
    method:'Generate all eight equiprobable sign combinations for independent two-point noises. Reconstruct both coordinates and average the squared error in the second.',
    samples:[[1,1,7e-6,5e-6,3e-6],[.4,1.4,.0005,.0004,.0003]],
    fromNames:({a,b,r,s,t})=>{
      let err=0
      const q=.001,p=-.0007
      for(const e of [-r,r])for(const f of [-s,s])for(const g of [-t,t]){
        const [x,y]=[q+p+e+f,a*q-b*p+e+g]
        const [,estimate]=system([[1,1,x],[a,-b,y]])
        err+=(estimate-p)**2
      }
      return err/8
    }
  },
  'vibrations/11': {
    method:'Set a trial primary mass. Enforce zero determinant at the two poles with auxiliary stiffness fixed per kilogram by the antiresonance. Solve for support stiffness and absorber mass simultaneously.',
    samples:[[18,27,21],[5,8.1,7.9]],
    fromNames:({A,B,C})=>{
      assert(A<C&&C<B)
      const M=2.4
      const [K,m]=system([A,B].map(w=>[C*C-w*w,-C*C*w*w,M*w*w*(C*C-w*w)]))
      assert(K>0&&m>0)
      return m/M
    }
  },
  'vibrations/13': {
    method:'Start at the negative ghost point and advance the actual central difference scheme. Calculate energy at each subsequent half step independently of its initial closed form.',
    samples:[[3,680,.12,.025,.72],[.015,300,.011,-.01,.37]],
    fromNames:({m,k,h,X,v})=>{
      assert(k*h*h<4*m)
      let x=X,y=X-h*v-h*h*k*X/(2*m)
      const E=[]
      for(let i=0;i<24;i++){
        const z=2*x-y-h*h*k*x/m
        E.push(.5*m*((z-x)/h)**2+.5*k*x*z)
        y=x;x=z
      }
      assert(Math.max(...E)-Math.min(...E)<1e-11)
      return E[23]
    }
  },
  'vibrations/14': {
    method:'Calculate ground and relative losses from the instantaneous housing velocities, integrate over a turn and search for the passive damper consistent with measured power.',
    samples:[[40,.001,.0005,30,.21],[200,.00045,.00011,9,.201]],
    fromNames:({w,A,B,b,P})=>{
      const balance=(d:number)=>quad(t=>{
        const j=2*Math.PI*t,x=-w*A*Math.sin(j)-2*w*B*Math.sin(2*j),y=-w*A*Math.sin(j)+2*w*B*Math.sin(2*j)
        return b*x*x+b*y*y+d*(x-y)**2
      })-P
      assert(balance(0)<0)
      return zero(balance,0,5000)
    }
  },

  'controls/01': {
    method:'Solve for an unknown applied force and an encoder bias at an arbitrary reference position. Substitute them back into both physical balances.',
    samples:[[5000,1000,4000,.002,.002],[2200,1500,2000,.001,.003]],
    fromNames:({k,a,b,A,B})=>{
      assert(b>a)
      const r=.01
      const [D,n]=system([[1,-a,k*A-a*(r-A)],[1,-b,k*B-b*(r-B)]])
      for(const [g,x] of [[a,A],[b,B]])assert(Math.abs(g*(r-x-n)+D-k*x)<1e-10)
      return D
    }
  },
  'controls/03': {
    method:'Integrate the time-domain force and actuator balances over the complete transient. Recover the shift and actuator force deficit as simultaneous unknown integrals.',
    samples:[[2,.002,23,90],[11,.32,55,22]],
    fromNames:({D,T,b,K})=>system([[b,-1,0],[K,1,-T*D]])[0]
  },
  'controls/04': {
    method:'Construct the time response about the new ramp from the two initial conditions, including the repeated-pole case. Integrate it numerically until the slow pole has decayed.',
    samples:[[.18,.15,.009,.6,-.1],[.03,.08,.4,-.02,-.16]],
    fromNames:({a,b,z,u,v})=>{
      assert(u!==v)
      const x=(u-v)*(a+b+z),vel=v-u
      const p=-1/a,q=-1/b
      const f=p===q?(t:number)=>(x+(vel-p*x)*t)*Math.exp(p*t):(t:number)=>{
        const c=(vel-q*x)/(p-q)
        return c*Math.exp(p*t)+(x-c)*Math.exp(q*t)
      }
      return quad(f,0,45*Math.max(a,b),16384)
    }
  },
  'controls/06': {
    method:'Search physical controller gains for the greatest squared imaginary component of the state matrix eigenvalues. Use speed and accumulated speed error as the states.',
    samples:[[.5,20,44],[8,5,6]],
    fromNames:({m,c,z})=>{
      assert(m*z>c)
      const response=(k:number)=>{
        const A=[[-(c+k)/m,k*z/m],[-1,0]]
        const trace=A[0][0]+A[1][1],det=A[0][0]*A[1][1]-A[0][1]*A[1][0]
        return -(trace*trace-4*det)/4
      }
      let l=0,r=8*m*z
      for(let i=0;i<84;i++){
        const a=(2*l+r)/3,b=(l+2*r)/3
        if(response(a)>response(b))r=b;else l=a
      }
      const value=response((l+r)/2)
      assert(value>0)
      return value
    }
  },
  'controls/07': {
    method:'Resolve the sine and cosine output terms through real feedback equations. Maximize their total mean square over scalar gain without using the stationarity formula.',
    samples:[[-.31,-.95,.002],[-1.1,.09,.00064]],
    fromNames:({a,b,D})=>{
      assert(a<0&&b!==0)
      const power=(g:number)=>{
        const [r,i]=system([[1+g*a,-g*b,D*Math.SQRT2],[g*b,1+g*a,0]])
        return (r*r+i*i)/2
      }
      let l=0,r=100
      for(let i=0;i<100;i++){
        const x=(2*l+r)/3,y=(l+2*r)/3
        if(power(x)>power(y))r=y;else l=x
      }
      return power((l+r)/2)
    }
  },

  'controls/08': {
    method:'Solve the real and imaginary target matching equations as a coupled linear system for both time constants and substitute them in the complex frequency response.',
    samples:[[.2,.52,.45,600],[5,5.06,.1,2]],
    fromNames:({K,a,b,w})=>{
      assert(a>K)
      const [T,p]=system([[0,-b*w,K-a],[K*w,-a*w,b]])
      const [re,im]=system([[1,-w*p,K],[w*p,1,K*w*T]])
      assert(T>p&&p>0&&Math.hypot(a-re,b-im)<1e-9)
      return T
    }
  },
  'controls/10': {
    method:'Fit trace and determinant simultaneously. Verify both decay rates in the physical two-level state matrix, including the sign reversal of the faster-level feedback.',
    samples:[[.8,.07,.11,.5,.62],[.005,.08,.25,.27,.6]],
    fromNames:({S,a,b,l,r})=>{
      assert(a<b&&b<l&&l<r)
      const g=.5/S
      const [p,q]=system([[g,g,l+r-a-b],[b*g,a*g,l*r-a*b]])
      assert(q<0&&p>0)
      for(const z of [l,r])assert(Math.abs((z-a-g*p)*(z-b-g*q)-g*g*p*q)<1e-10)
      return p
    }
  },
  'controls/11': {
    method:'Run a constant-speed thought experiment with a known motor force. Match the true speed, estimated speed and innovation at uniform observer motion.',
    samples:[[2.3,14,16,33,.003,0],[.8,5,5,16,0,.12]],
    fromNames:({m,b,h,g,d,D})=>{
      const u=.7
      const [v,y]=system([[b,0,0,u+D],[-1,1,h,d],[0,b,-m*g,u]])
      return y-v
    }
  },
  'controls/13': {
    method:'Allocate the shared budget by angle. Align the physical tone with the negative loop action and solve the phasor balance at each trial allocation. Search the entire positive quadrant.',
    samples:[[-1,.06,.00005,.00008],[0,-1.8,.00032,.0002]],
    fromNames:({a,b,U,V})=>{
      assert(b!==0)
      const power=(t:number)=>{
        const d=U*Math.cos(t),n=-V*Math.sin(t)/Math.hypot(a,b),x=a*n,y=-b*n
        const [r,i]=system([[1+a,-b,d-a*x+b*y],[b,1+a,-a*y-b*x]])
        return r*r+i*i
      }
      let l=0,r=Math.PI/2
      for(let i=0;i<90;i++){
        const x=(2*l+r)/3,y=(l+2*r)/3
        if(power(x)>power(y))r=y;else l=x
      }
      return power((l+r)/2)
    }
  },
  'controls/14': {
    method:'Run the delayed controller with a zero initial command until its periodic orbit settles. Integrate the physical interpolation over two final intervals, preserving command timing.',
    samples:[[.004,.6,360,.0007,0],[.015,.92,11,.00018,.00032]],
    fromNames:({h,b,K,N,d})=>{
      assert(h*b*K<1)
      let x=0,u=0,p=0
      const r=.003
      for(let j=0;j<10002;j++){
        const v=b*u+d
        if(j>=10000)p+=.5*quad(t=>(r-x-v*h*t)**2)
        u=K*(r-x-(j%2?-N:N))
        x+=v*h
      }
      return p
    }
  },

  'mechatronics/01': {
    method:'Enumerate the sixteen endpoint combinations, reconstruct true gauge and counter intervals with an arbitrary common offset and select the shortest travel.',
    samples:[[.28,7e-6,8500,.4,720],[.008,.00001,325,.14,1260]],
    fromNames:({L,E,N,B,M})=>{
      assert(L>2*E&&N>2*B)
      const possible=[]
      for(const u of [-E,E])for(const v of [-E,E])for(const a of [-B,B])for(const b of [-B,B]){
        const x0=.1-.023-u,x1=.1+L-.023-v,n0=45000-a,n1=45000-N-b
        possible.push(M*(x1-x0)/(n0-n1))
      }
      return Math.min(...possible)
    }
  },
  'mechatronics/02': {
    method:'For a trial phase, count actual timer samples until the report completes. Locate the boundary of the successful phase set by bisection.',
    samples:[[20000,2,0,3,.00028,.00004],[24e6,4,359,6,.000356,.000015]],
    fromNames:({f,p,R,N,D,C})=>{
      assert([p,R,N].every(Number.isInteger)&&R>=0&&N>=2)
      const dt=p/f
      let T=0
      for(let j=0;j<=R;j++)T+=dt
      assert(C<T&&D>(N-1)*T+C&&D<N*T+C)
      const delay=(phase:number)=>{
        let next=phase*T,high=1
        while(high<N){next+=T;high++}
        return next+C-D
      }
      return zero(delay,0,1)
    }
  },
  'mechatronics/04': {
    method:'Solve the two capacitor recurrences simultaneously for offset and current, then iterate the actual alternating sequence from zero to verify both observed voltages.',
    samples:[[.04,25,.9,.55,1.2,1.21],[.008,30,.2,.1,.7,.55]],
    fromNames:({R,G,r,s,A,B})=>{
      assert(r<1&&s<1&&r!==s)
      const [offset,I]=system([[1-r,(1-r)*R*G,A-r*B],[1-s,0,B-s*A]])
      let y=0,x=0
      for(let j=0;j<400;j++){
        x=y*r+(offset+G*R*I)*(1-r)
        y=x*s+offset*(1-s)
      }
      assert(Math.hypot(x-A,y-B)<1e-10)
      return I
    }
  },
  'mechatronics/05': {
    method:'Timestamp the launches and arrivals of successive frames and integrate sample age between each pair of arrivals. Search line rates above the non-overlap threshold.',
    samples:[[.004,1,20,20,.002,.0064],[.0012,12,44,12,.00035,.009]],
    fromNames:({T,n,H,p,d,A})=>{
      assert([n,H,p].every(Number.isInteger))
      const B=H+n*p
      const residual=(rate:number)=>{
        const stamps=Array.from({length:7},(_,j)=>(n*(j+1)-1)*T)
        const arrivals=stamps.map(s=>s+B/rate+d)
        let sum=0
        for(let i=0;i<6;i++)sum+=quad(t=>t-stamps[i],arrivals[i],arrivals[i+1],4)
        return sum/(arrivals[6]-arrivals[0])-A
      }
      const R=zero(residual,B/(n*T),1e12)
      assert(B/R<n*T)
      return R
    }
  },
  'mechatronics/06': {
    method:'Use the instantaneous terminal voltage including inductive drop and signed winding current. Integrate external delivered power through the prescribed ramp.',
    samples:[[240,.03,2,.04,1.7,.01],[30,.18,3.6,.012,1.2,.014]],
    fromNames:({w,K,I,T,R,L})=>quad(t=>{
      const amps=-I*t/T,volts=R*amps-L*I/T+K*w
      return -volts*amps
    },0,T)
  },

  'mechatronics/08': {
    method:'Apply a sinusoidal acceleration with the correct RMS to two explicit rotor torque balances. Integrate torque squared over a cycle and search the force where the loss difference changes sign.',
    samples:[[1,.0001,.006,.008,6],[6,.00025,.001,.004,1.5]],
    fromNames:({m,J,r,s,A})=>{
      assert(s>r&&J>m*r*s)
      const loss=(u:number,F:number)=>quad(t=>{
        const a=A*Math.SQRT2*Math.cos(2*Math.PI*t)
        return ((F+m*a)*u+J*(a/u))**2
      })
      return zero(f=>loss(r,f)-loss(s,f),0,1e4)**2
    }
  },
  'mechatronics/10': {
    method:'Track the raw-minus-applied deficits and solve for both the ordinary increment and correction rate. Replay both upper-slew interventions from a compatible initial applied value.',
    samples:[[.02,12,4,3.6,3.36],[.005,50,2.3,2.2,2.17]],
    fromNames:({h,S,A,B,C})=>{
      const u=Math.min(A,B-S*h)-.1
      const [J,k]=system([[1,h*(u-A),B-A],[1,h*(u+h*S-B),C-B]])
      let q=A,old=u-h*S
      for(const target of [B,C]){
        const y=Math.min(q,old+h*S)
        assert(y<q)
        q+=J+h*k*(y-q)
        assert(Math.abs(q-target)<1e-10)
        old=y
      }
      assert(k>0)
      return 1/k
    }
  },
  'mechatronics/11': {
    method:'Integrate the commanded acceleration for speed at each candidate instant. Search over segment time for the largest required motor force.',
    samples:[[3,20,6,.3,2,.45],[4,50,12,.03,1,.081]],
    fromNames:({m,b,K,v,A,T})=>{
      assert(b*T>m)
      const a=(t:number)=>A*(1-t/T)
      const I=(t:number)=>(b*(v+quad(a,0,t,8))+m*a(t))/K
      let lo=0,hi=T
      for(let i=0;i<80;i++){
        const p=(lo*2+hi)/3,q=(lo+2*hi)/3
        if(I(p)>I(q))hi=q;else lo=p
      }
      const y=I((lo+hi)/2)
      assert(y>I(0)&&y>I(T))
      return y
    }
  },
  'mechatronics/12': {
    method:'Advance velocity and position by direct quadrature separately for each acceleration regime. Locate the first zero of velocity in the last regime by a root search.',
    samples:[[.7,2.5,.012,8,.07],[.02,3,.007,3,.006]],
    fromNames:({v,a,h,b,T})=>{
      let x=0,speed=v
      const move=(acc:Function1,t:number)=>{
        const V=(j:number)=>speed+quad(acc,0,j,6)
        x+=quad(V,0,t,6)
        speed=V(t)
      }
      move(()=>a,h)
      move(t=>a*(1-t/T)-b*t/T,T)
      assert(speed>0)
      const stop=zero(t=>speed+quad(()=>-b,0,t,4),0,50)
      move(()=>-b,stop)
      assert(Math.abs(speed)<1e-12)
      return x
    }
  },
  'mechatronics/13': {
    method:'Jointly fit the absolute offset, drift slope and compliance with the clock origin at the middle reading, using all three measured holds.',
    samples:[[1,4,7,10,.001,.0006,.0011],[5.5,7,6,24,-.002,-.003,-.0023]],
    fromNames:({a,b,F,H,R,S,T})=>{
      assert(H>F&&(a+b)*S<b*R+a*T)
      return system([[1,-a,-F,R],[1,0,-H,S],[1,b,-F,T]])[2]
    }
  },

  'robotics/01': {
    method:'Integrate the magnitude of the two-link position Jacobian over the allowed joint rectangle. Check radial containment and single coverage before normalizing by sheet area.',
    samples:[[.24,.28,1,.92,.15,.08,.54],[.7,.35,.25,-.4,-.7,.25,1]],
    fromNames:({a,b,f,u,v,d,D})=>{
      assert(v>-1&&u>v&&u<1&&f<=1&&D>d)
      const lo=Math.acos(u),hi=Math.acos(v)
      const reach=(q:number)=>Math.hypot(a+b*Math.cos(q),b*Math.sin(q))
      assert(d<=reach(hi)&&reach(lo)<=D)
      const area=quad(q=>quad(p=>{
        const i=-a*Math.sin(p)-b*Math.sin(p+q),j=-b*Math.sin(p+q)
        const k=a*Math.cos(p)+b*Math.cos(p+q),l=b*Math.cos(p+q)
        return Math.abs(i*l-j*k)
      },0,2*Math.PI*f,8),lo,hi,512)
      return area/(Math.PI*(D*D-d*d))
    }
  },
  'robotics/02': {
    method:'Fit the rotation as the difference of measured bearings and the scale as a length ratio. Transform the displacement in polar coordinates.',
    samples:[[.14,.13,-.042,.079,-.034,.02,.015],[.2,-.08,.06,.15,.09,-.03,.051]],
    fromNames:({a,b,c,d,x,y,S})=>{
      const rotation=Math.atan2(d,c)-Math.atan2(b,a)
      const scale=Math.hypot(c,d)/Math.hypot(a,b)
      return scale*Math.hypot(x,y)*Math.sin(Math.atan2(y,x)+rotation)-S
    }
  },
  'robotics/04': {
    method:'Recover the physical angles and trace the elbow, telescope and side pin in sequence using explicit rotations. Search the final length that restores the initial datum.',
    samples:[[.8,.6,.07,.2],[.38,.23,.04,.82]],
    fromNames:({a,b,t,p})=>{
      assert(t<a&&p<1)
      const angle=2*Math.atan(p)
      const position=(q:number,l:number)=>{
        const elbow=Math.PI/2-2*q
        return a*Math.cos(q)+l*Math.cos(q+elbow)+t*Math.cos(q+elbow+Math.PI/2)
      }
      return zero(length=>position(angle,length)-position(0,b),0,2*a)-b
    }
  },
  'robotics/05': {
    method:'Recover both inverse kinematic shoulder postures using atan2 and the two signed elbow angles. Compute squared distance from one elbow to their midpoint.',
    samples:[[.5,.5,.42],[.2,.5,.69]],
    fromNames:({a,b,r})=>{
      assert(r>Math.abs(a-b)&&r<a+b)
      const angle=Math.acos((r*r-a*a-b*b)/(2*a*b))
      const elbows=[angle,-angle].map(q=>{
        const p=.6-Math.atan2(b*Math.sin(q),a+b*Math.cos(q))
        return [a*Math.cos(p),a*Math.sin(p)]
      })
      return elbows[0].reduce((v,x,i)=>v+((x-elbows[1][i])/2)**2,0)
    }
  },
  'robotics/06': {
    method:'Search for equal lengths of the two noise-scaled perpendicular sensitivity columns. Confirm the result with four independent sign combinations in Cartesian coordinates.',
    samples:[[.45,.002,.002],[.24,.003,.0002]],
    fromNames:({a,s,t})=>{
      const y=(x:number)=>Math.sqrt(x*(a-x))
      const x=zero(x=>s*Math.hypot(x,y(x))-t*Math.hypot(a-x,y(x)),0,a)
      let xx=0,yy=0,xy=0
      for(const e of [s,-s])for(const f of [t,-t]){
        const dx=-y(x)*(e+f),dy=x*e+(x-a)*f
        xx+=dx*dx;yy+=dy*dy;xy+=dx*dy
      }
      assert(Math.abs(xx-yy)+Math.abs(xy)<1e-10*(xx+yy))
      return y(x)
    }
  },

  'robotics/08': {
    method:'At each load placement solve force and moment equilibrium for pad tractions. Search the complete placement interval for the smallest required per-pad normal force.',
    samples:[[.08,24,.5,.42,.26],[.036,55,.18,.12,.7]],
    fromNames:({a,W,M,u,v})=>{
      assert(u!==v&&M<2*a*W*v/(u+v))
      const demand=(x:number)=>{
        const [L,R]=system([[1,1,W],[-a,a,W*x+M]])
        return Math.max(Math.abs(L)/u,Math.abs(R)/v)
      }
      let l=-a,r=a
      for(let i=0;i<100;i++){
        const x=(l*2+r)/3,y=(l+2*r)/3
        if(demand(x)<demand(y))r=y;else l=x
      }
      return (l+r)/2
    }
  },
  'robotics/10': {
    method:'Intersect both complete signed acceleration windows, then bracket the squared speed where their intersection first vanishes. Include both negative torque limits.',
    samples:[[.02,.3,.12,.7,.5,.1,1.7,1.2],[3,4,5,2,.8,.4,8,4]],
    fromNames:({A,B,C,D,G,H,P,Q})=>{
      assert(G<P&&H<Q)
      const width=(x:number)=>{
        const i=[(-P-B*x-G)/A,(P-B*x-G)/A]
        const j=[(D*x+H-Q)/C,(D*x+H+Q)/C]
        return Math.min(i[1],j[1])-Math.max(i[0],j[0])
      }
      return zero(width,0,1000)
    }
  },
  'robotics/11': {
    method:'Search the positive half of the mirrored planner edge using physical Euclidean distances, then compare the squared minimum distance and inflated squared threshold.',
    samples:[[.42,.42,.05,.25,.035],[.65,.46,.1,.32,.05]],
    fromNames:({a,h,r,R,c})=>{
      assert(a*a<2*h*h)
      const distance=(t:number)=>Math.hypot(a*t,h*(1-t*t))
      let l=0,u=1
      for(let j=0;j<90;j++){
        const x=(2*l+u)/3,y=(l+2*u)/3
        if(distance(x)<distance(y))u=y;else l=x
      }
      return distance((l+u)/2)**2-(r+R+c)**2
    }
  },
  'robotics/13': {
    method:'Obtain the body rotation from the chord after removing the two longitudinal marker offsets. Reconstruct wheel paths from the recovered yaw and midpoint chord. Check both marker coordinates.',
    samples:[[.1,2.4,.65,.33],[.27,1.24,.19,.04]],
    fromNames:({a,p,x,y})=>{
      assert(p>1)
      const yaw=2*Math.atan2(y,2*a+x)
      const cx=x+a*(1-Math.cos(yaw)),cy=y-a*Math.sin(yaw)
      const arc=Math.hypot(cx,cy)*yaw/(2*Math.sin(.5*yaw))
      const L=2*arc/(1+p),R=L*p
      const width=(R-L)/yaw
      const omega=(R-L)/width
      const V=(R+L)/2
      assert(Math.abs(quad(t=>V*Math.cos(omega*t)-a*omega*Math.sin(omega*t))-x)<1e-9)
      assert(Math.abs(quad(t=>V*Math.sin(omega*t)+a*omega*Math.cos(omega*t))-y)<1e-9)
      return width
    }
  },
  'robotics/14': {
    method:'Use inverse kinematics and both geometric Jacobian columns over a radial sweep including both endpoints. Optimize the worst determinant numerically over the entire reachable length interval.',
    samples:[[.1,.56,.72],[.23,.41,.83]],
    fromNames:({a,r,s})=>{
      assert(s>r&&s-r<2*a&&s*s-r*r>4*a*a)
      const worst=(b:number)=>{
        let min=Infinity
        for(let j=0;j<=64;j++){
          const rho=r+(s-r)*j/64
          const q=Math.acos(Math.max(-1,Math.min(1,(rho*rho-a*a-b*b)/(2*a*b))))
          const h=.36-Math.atan2(b*Math.sin(q),a+b*Math.cos(q))
          const ex=a*Math.cos(h),ey=a*Math.sin(h)
          const x=ex+b*Math.cos(h+q),y=ey+b*Math.sin(h+q)
          min=Math.min(min,(x*(y-ey)-y*(x-ex))**2)
        }
        return min
      }
      let l=Math.max(s-a,a-r),u=a+r
      for(let i=0;i<100;i++){
        const x=(2*l+u)/3,y=(l+2*u)/3
        if(worst(x)>worst(y))u=y;else l=x
      }
      return ((l+u)/2)**2
    }
  },
}
