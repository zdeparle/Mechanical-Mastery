import assert from 'node:assert/strict'

export const visible:Record<string,string[]>={}
const {sin,cos,sqrt,PI,exp,log,abs,hypot}=Math
function check(got:number,wanted:number,tol=1e-10){
  assert(Number.isFinite(got)&&abs(got-wanted)<=tol,`${got} vs ${wanted} (absolute tolerance ${tol})`)
}
function quadrature(f:(x:number)=>number,a:number,b:number,n=2400){
  const h=(b-a)/n
  let sum=0
  for(let i=0;i<n;i++){
    const u=a+i*h
    sum+=f(u)+4*f(u+h/2)+f(u+h)
  }
  return sum*h/6
}

function calc2(){
  const torque=(x:number)=>4+8*cos(x)
  const turn=(g:(x:number)=>number)=>quadrature(g,0,2*PI)
  const motor=turn(x=>Math.max(0,torque(x))),brake=turn(x=>Math.max(0,-torque(x)))
  check(motor,16*PI/3+8*sqrt(3));check(brake,8*sqrt(3)-8*PI/3)
  check(motor,30.61,.005);check(brake,5.48,.005);check(motor-brake,25.13,.005);check(motor-28,2.61,.005)
  check(turn(x=>Math.max(0,-4-4*cos(x))),0)

  // Accumulate chords in Cartesian coordinates with a uniform time grid.
  let s=0,x=12,y=0
  for(let i=1;i<=5000;i++){
    const r=12+4.8*i/1000,theta=4*log(r/12)/3
    const u=r*cos(theta),v=r*sin(theta)
    const ds=hypot(u-x,v-y)
    check(ds*1000,8,2e-7)
    s+=ds;x=u;y=v
  }
  check(s,40,1e-6);check(s/8,5,2e-7);check(hypot(x,y),36)
  check(sqrt(64-4.8**2),6.4)
  check(6.4/12,.533,.0005);check(6.4/36,.178,.0005)

  const resistance=(z:number)=>quadrature(u=>6/(1+z*u),-1,1)
  const r4=(z:number)=>12+4*z*z+2.4*z**4
  const bound=12*.4**6/(7*(1-.16))
  check(resistance(.4),15*log(7/3));check(resistance(.4),12.70947,.000005)
  check(r4(.4),12.70144);check(r4(0),12);assert(bound<.00836)
  for(let i=-40;i<=40;i++){
    const z=i/100,error=resistance(z)-r4(z)
    assert(error>=-1e-12&&error<=bound)
  }
}
Object.assign(visible,{
  'calc2/02':['5.48','30.61','2.61 J short'],
  'calc2/09':['4.8','0.178 rad/s','40 mm of groove'],
  'calc2/13':['0.00836','12.70947','12.70144'],
})

function calc3(){
  // Project all four corners of the proposed inversion, including the half-error test.
  for(const [e,lo,hi] of [[0,.2,.2],[.05,-.15,.55],[.025,.025,.375]]){
    const extrema=[-e,e].flatMap(u=>[-e,e].map(v=>((2.36+v)-(24/25)*(2.4+u))/(7/25)))
    check(Math.min(...extrema),lo);check(Math.max(...extrema),hi)
    check((24*(2.4+e)+7*lo)/25,2.36-e)
    check((24*(2.4-e)+7*hi)/25,2.36+e)
  }
  // In the minimax problem the distances must sum to at least 3.
  const blur=(x:number,y=0)=>Math.max(hypot(x,y),2*hypot(x-3,y))**2
  check(blur(0),36);check(blur(3),9);check(blur(2),4)
  const h=1e-6
  check((blur(2)-blur(2-h))/h,-8,5e-6);check((blur(2+h)-blur(2))/h,4,2e-6)
  for(let i=0;i<=300;i++)for(let j=-50;j<=50;j++)assert(blur(i/100,j/50)>=4)
  // Project onto the shaft in physical coordinates. Simpson integrates these quadratics exactly.
  const panel=(z:number)=>2.5/.48*quadrature(x=>quadrature(y=>{
    const t=.6*x+.8*y
    return (x-.6*t)**2+(y-.8*t)**2+z*z
  },0,.8,8),0,.6,8)
  check(panel(0),.096);check(panel(.02),.097);check(panel(.02)-panel(0),.001)
}
Object.assign(visible,{
  'calc3/01':['−0.15 to +0.55 mm','0.025 through 0.375 mm','2.31 mm'],
  'calc3/06':['peak penalty is 4','36 and 9','triangle inequality'],
  'calc3/10':['0.096','0.001','0.097 kg·m²'],
})

function diffeq(){
  // z=sqrt(h/H) removes the outlet singularity. Use the actual shape in meters.
  const H=.9,v=.05,b=.38
  for(const [area,t,rate] of [
    [(h:number)=>b*(1+h/H),48,.025],[()=>1.5*b,54,1/30],
  ] as const){
    check(quadrature(area,0,H),b*1.5*H)
    check(b*v/area(H),rate)
    check(quadrature(z=>area(H*z*z)*2*H/(b*v),0,1),t)
  }
  // Velocity Verlet propagation across the isolated switch, independent of transforms.
  const n=10000,a=PI/20,dt=a/n
  check(a,.157,.0005)
  let x=0,u=0
  for(let i=0;i<3*n;i++){
    const f=i<n?6:12
    u+=dt*(f-2000*x)/10
    x+=dt*u
    u+=dt*(f-2000*x)/10
    if(i<n-1)assert(u>0)
    else{check(u,0,2e-9);check(x,.006,1e-10)}
  }
  check(6*.006,.036);check(.5*2000*.006**2,.036);check(2000*x,12,2e-7)
  // Compose flow laws without exponentiating. The two averaged rates share a time scale.
  const A=([x,y]:number[])=>[x+.5*2*y,y],B=([x,y]:number[])=>[x,y-3*x/3]
  for(const [S,T,r2,end] of [[A,B,5,[2,-1]],[B,A,1,[1,0]]] as const){
    const p=T(S([1,1])),[a,c]=T(S([1,0])),[b,d]=T(S([0,1]))
    check(p[0],end[0]);check(p[1],end[1]);check(hypot(...p),sqrt(r2));check(a*d-b*c,1)
    assert(abs(hypot(...p)-hypot(cos(1)+sin(1),cos(1)-sin(1)))>.4)
  }
}
Object.assign(visible,{
  'diffeq/02':['0.025 m/s','48\\ \\mathrm s','54 s'],
  'diffeq/06':['0.157 s','F = 6 N and G = 6 N','0.036 J'],
  'diffeq/08':['clockwise rotation by one radian','√5 mm and 1 mm','determinant one'],
})

function linear(){
  const move=(m:number,n:number,p=0)=>[2*m+n+p,m+2*n+p]
  assert.deepEqual(move(1,1,1),[4,4])
  for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++){
    assert.deepEqual(move(x,y,-x-y),[x,y])
    const m=(2*x-y)/3,n=(2*y-x)/3
    assert.equal(Number.isInteger(m)&&Number.isInteger(n),(x+y)%3===0)
    check(m,x-(x+y)/3);check(n,y-(x+y)/3)
    const [u,v]=move(m,n);check(u,x);check(v,y)
  }
  // Start the family from the last bin and enforce all neighboring sums.
  const centers=[]
  for(let k=0;k<=150;k++){
    const d=k/10,c=15-d,b=14-c,a=12-b
    if(Math.min(a,b,c,d)<0)continue
    check(a+b+c+d,27);check(a+c,2+2*a)
    const moment=(b+2*c+3*d)/10
    check(moment,5.5-.2*a)
    centers.push(moment/27)
  }
  check(Math.min(...centers),3.1/27);check(Math.min(...centers),.115,.0005)
  check(Math.max(...centers),5.5/27);check(Math.max(...centers),.204,.0005)
  // Project scaled observations onto their one consistency plane. Its normal is (-1,-1,s).
  const fit=(s:number)=>{
    const norm2=2+s*s,r=(10-3-4)/norm2
    return [3+r,4+r,10/s-s*r]
  }
  const score=(x:number,y:number)=>(3-x)**2+(4-y)**2+(10-x-y)**2/4
  assert.deepEqual(fit(2),[3.5,4.5,4]);assert.deepEqual(fit(1),[4,5,9])
  check(score(3.5,4.5),1.5);check(score(4,5),2.25)
  for(const p of [3-3.5,4-4.5])check(p+(10-3.5-4.5)/4,0)
}
Object.assign(visible,{
  'linear/02':['sum is 8','every integer point','three divides the sum'],
  'linear/06':['27\\ \\mathrm{kg}','0.115 to 0.204 m','12, 0, 14, 1'],
  'linear/09':['3.5 N and y = 4.5 N','squared length 1.5','2.25'],
})

function computing(){
  const x=[13,9.5,8,12.5,15,11.5,10,14.5,17],r=[3,-1,-3,1]
  check(r.reduce((a,b)=>a+b,0),0);check((x[8]-x[0])/.2,20)
  for(let i=0;i<x.length;i++){
    check(x[i],10+i/40*20+r[i%4])
    if(i>=4)check(x[i]-x[i-4],2)
  }
  check((x[0]+x[1]+x[2]+x[3]-6/2)/4,10)
  // Every feasible real coordinate lies between the two rows by the triangle inequality.
  // Independently enumerate vertices: fixing endpoint values and active +/-2 edges or
  // zero nodes forces each vertex to have integer entries. Check bounds and both witnesses.
  let lo=Infinity,hi=-Infinity
  const volume=(q:number[])=>q.slice(1).reduce((s,x,i)=>s+(x+q[i])/2,0)
  for(let a=0;a<=5;a++)for(let b=0;b<=7;b++)for(let c=0;c<=7;c++){
    const rates=[3,a,b,c,5]
    if(rates.slice(1).some((x,i)=>abs(x-rates[i])>2))continue
    const v=volume(rates);lo=Math.min(lo,v);hi=Math.max(hi,v)
  }
  check(lo,9);check(hi,23);check(lo+hi,32);check(volume([3,3.5,4,4.5,5]),16)
  check(volume([3,1,1,3,5]),lo);check(volume([3,5,7,7,5]),hi)
  // Accumulate forward differences to certify the integer command without bisection.
  const V=[0]
  for(let i=0;i<32;i++)V.push(V[i]+2*i+26)
  assert.deepEqual([16,8,12,14,13].map(n=>V[n]),[656,264,444,546,494])
  assert.equal(V.findIndex(q=>q>=500),14);assert.equal(V.findIndex(q=>q>=494),13)
  assert(!V.includes(500))
}
Object.assign(visible,{
  'computing/02':['x[:-4] with x[4:]','20\\ \\mathrm{\\mu m/s}','(+3, −1, −3, +1)'],
  'computing/07':['[3, 1, 1, 3, 5]','9 L through 23 L','16 L'],
  'computing/10':['444, 546 and 494','return hi = 14','4.94 and 5.46 mL'],
})

function numerical(){
  // Solve all load-box vertices by a direct pivot, then substitute to verify signs and sharpness.
  let p=0,q=0
  for(const a of [-.012,.012])for(const b of [-.012,.012]){
    const y=(a+2*b/3)/(4-3),x=(a+3*y)/2
    check(2*x-3*y,a);check(-3*x+6*y,b)
    p=Math.max(p,abs(x));q=Math.max(q,abs(y))
  }
  check(p,.036);check(q,.020);check(p/9,.004);check(q/5,.004)
  check(2*9-3*5,3);check(6*5-3*9,3)
  // Solve backward in physical time from the terminal point. Integrate the speed.
  const first=(t:number)=>48*t*t,second=(t:number)=>96*(1-t)-144*(1-t)**2
  check(first(0),0);check(first(.5),12);check(second(.5),12);check(second(1),0)
  check(96*.5,288*(1-.5)-96)
  check(quadrature(first,0,.5),2);check(quadrature(second,.5,1),6)
  check(second(2/3),16);check(second(2/3)-15,1)
  for(let j=0;j<=600;j++){
    const v=j<300?first(j/600):second(j/600)
    assert(v>=0&&v<=16+1e-13)
  }
  check(8*(3*.5**2-2*.5**3),4)
  const nodes=[.5-sqrt(1/12),.5+sqrt(1/12)]
  const radial=(r:number)=>2*PI*r*1e4*(1-r/.1)**3
  const exact=quadrature(radial,0,.1),estimate=.05*(radial(nodes[0]*.1)+radial(nodes[1]*.1))
  for(const u of nodes)check(u*(1-u),1/6)
  check(exact,10*PI);check(exact,31.42,.005);check(estimate,34.91,.005)
  check((estimate/exact-1)*100,11.1,.05);check(estimate-exact,3.49,.005)
  check((nodes[0]**4+nodes[1]**4)/2,7/36);check((estimate-exact)/(200*PI),1/180)
}
Object.assign(visible,{
  'numerical/02':['margin of 3 N/mm','0.036','0.020'],
  'numerical/07':['joining speed is 12 mm/s','2/3 s','16 mm/s'],
  'numerical/09':['34.91','31.42','11.1%','3.49 W'],
})

function physics1(){
  // Parametrize the jet by total flight time T. v²=20/T²+20+25T² is minimized
  // when T²=sqrt(.8), while the height inequality requires T²>=1.2.
  for(const [t2,H] of [[sqrt(.8),2.12],[1.2,2.50]]){
    const T=sqrt(t2),u=4/T,w=2/T+5*T
    const y=(t:number)=>t*(w-5*t)
    check(y(T),2);check(y(T/2),H,.005)
    if(t2===1.2){
      check(w/u,2);check(Math.atan2(w,u)*180/PI,63.4,.05);check(hypot(u,w),8.16,.005)
      check((w-10*T)/u,-1);check(u*u+w*w,200/3);assert(25-20/t2**2>0)
    }else check(w/u,(1+sqrt(5))/2)
  }
  // Use finite differences on actual spring energy, including the degenerate height.
  const energy=(h:number,x:number)=>60*(hypot(h,x)-.5)**2
  for(const [h,K] of [[.4,-30],[.5,0],[.6,20]]){
    const d=1e-4
    check((energy(h,d)+energy(h,-d)-2*energy(h,0))/d**2,K,5e-6)
    for(let i=-10;i<=10;i++){
      const x=i/20,force=(energy(h,x-1e-6)-energy(h,x+1e-6))/2e-6
      check(force,120*x*(.5/hypot(h,x)-1),2e-8)
      if(h===.5)check(energy(h,x),60*x**4/(hypot(h,x)+.5)**2)
    }
  }
  check(energy(.4,0),.60);check(energy(.4,.3),0);check(energy(.4,-.3),0)
  // Test the balance with an actual incident waveform, integrate both energy paths.
  const c=sqrt(100/.01),Z=.01*c
  check(c,100);check(Z,1)
  const incident=(t:number)=>.3*sin(2*PI*t),E=quadrature(t=>Z*incident(t)**2,0,1)
  for(const [b,r,H] of [[0,1,0],[1,0,1],[3,-.5,.75],[7,-.75,.4375]]){
    const heat=quadrature(t=>{
      const v=incident(t),w=r*v
      check(-100*(w-v)/c,b*(w+v))
      return b*(w+v)**2
    },0,1)
    check(heat/E,H);check(H,4*b*Z/(b+Z)**2)
    check(quadrature(t=>Z*(r*incident(t))**2,0,1)+heat,E)
  }
}
Object.assign(visible,{
  'physics1/02':['2.12 m','63.4°','8.16 m/s'],
  'physics1/06':['±0.30 m','−30 N/m','+20 N/m','0.60 J'],
  'physics1/13':['100 m/s','Matching b to 1 kg/s','three quarters'],
})

function statics(){
  for(const [P,L,R] of [[-135,225,0],[240,0,300],[0,144,108],[135,63,216]]){
    check(.6*L-.8*R+P,0);check(.8*L+.6*R,180)
    check(144-.6*P,L);check(108+.8*P,R)
  }
  // Sum all six independent reactions and the two external loads as actual 3D vectors.
  for(const h of [.1,.3,.45,.6]){
    const C=(67.5-150*h)/.4,B=(130-100*h)/.6,A=600-C-B
    const sum=[0,0,0,0,0,0]
    for(const [x,y,z,u,v,w] of [
      [0,0,0,0,0,A],[.6,0,0,0,0,B],[0,.4,0,0,0,C],
      [0,0,.05,0,75,0],[.6,0,.05,0,75,0],[0,.2,.1,100,0,0],
      [.2,.1,.25,0,0,-600],[.3,.2,h,-100,-150,0],
    ]) [u,v,w,y*w-z*v,z*u-x*w,x*v-y*u].forEach((q,i)=>{sum[i]+=q})
    for(const q of sum)check(q,0)
    assert(A>0&&B>0);assert.equal(C>=0,h<=.45)
    if(h===.45){check(A,1375/3);check(B,425/3);check(C,0);check(150*(h-.05),60)}
  }
  // Resolve the friction-angle force directly and integrate pressure over annuli.
  const phi=Math.atan(.1),lambda=Math.atan(.14),W=2000
  const thread=20*Math.tan(phi-lambda),pressure=W/(PI*(.02**2-.01**2))
  const integral=quadrature(r=>2*PI*r*pressure*r,.01,.02)
  check(thread,-.789,.0005);check(1000*integral/W,15.56,.005);check(integral*.03,.933,.0005)
  check(thread+.03*integral,.144,.0005);check(-thread/integral,.0254,.00005)
}
Object.assign(visible,{
  'statics/02':['−135 to +135 N','+240 N','300 N'],
  'statics/05':['75 N','0.45 m','60 N·m'],
  'statics/12':['15.56','+0.144','0.0254'],
})

function dynamics(){
  // Reconstruct the free trajectory and verify the radial force from Cartesian differentiation.
  const r=(t:number)=>(1+t*t)/2,angle=(t:number)=>2*(Math.atan(t)+t/(1+t*t))
  const pos=(t:number)=>[r(t)*cos(angle(t)),r(t)*sin(angle(t))]
  for(const t of [0,.25,.75,1]){
    const dt=1e-4,a=pos(t-dt),b=pos(t),c=pos(t+dt)
    const V=b.map((_,i)=>(c[i]-a[i])/(2*dt)),F=b.map((x,i)=>.5*(c[i]-2*x+a[i])/dt**2)
    check(b[0]*V[1]-b[1]*V[0],1,6e-8)
    const tension=-(b[0]*F[0]+b[1]*F[1])/r(t)
    check(tension,.5*(1/r(t)**3-1),3e-7)
    if(t===0)check(tension,3.5,3e-7)
    if(t===1)check(tension,0,3e-7)
  }
  for(const d of [.01,.25,1,2,10]){
    check(r(1+d)**2-hypot(1+d,d)**2,d**3+d**4/4)
    check((1+d)-d,1)
  }
  check(r(2),2.5);check(hypot(2,1),sqrt(5))
  // Linear and angular impulses give rolling contact after J = mU/3.
  const m=3,U=3,R=.2,I=m*R**2/2,f=.2*m*10,J=U/(1/m+R**2/I),t=J/f
  check(J,3);check(t,.5);check(J/m,1);check(J*R/I,10);check(J*U,9)
  const v=(time:number)=>f*time*(1/m+R**2/I)
  check(quadrature(v,0,t)*f,4.5);check(quadrature(t=>U-v(t),0,t),.75)
  check((J*R)**2/(2*I),3)
  // Finite-difference linearization of -I^-1 (w cross Iw), independently in each plane.
  const rates=(w:number[])=>w.map((_,i)=>{
    const j=(i+1)%3,k=(i+2)%3
    return w[j]*w[k]*(j-k)/(3+i)
  })
  for(const [axis,other,a,b] of [[1,2,-4,-2.4],[2,1,-4,6]]){
    const eps=1e-4,s=[0,0,0]
    s[axis]=12;s[other]=eps
    check(rates(s)[0]/eps,a);s[other]=0;s[0]=eps;check(rates(s)[other]/eps,b)
    if(axis===1){check(a*b,9.6);check(1/sqrt(a*b),.323,.0005)}
    else{check(a*b,-24);check(sqrt(-a*b),4.90,.005)}
    const w=[.3,-.7,3]
    check(rates(w).reduce((t,d,i)=>t+(i+3)*w[i]*d,0),0)
  }
}
Object.assign(visible,{
  'dynamics/03':['3.5 N','t = 1 s','√5 m'],
  'dynamics/10':['9\\ \\mathrm J','0.75 m of slip','4.5 J of heating'],
  'dynamics/12':['0.323 s','4.90 rad/s','initial instability'],
})

function solids(){
  const area=(s:number)=>1e-4*exp(.002*s)
  const W=(s:number)=>2e4*quadrature(area,0,s,100),stress=(s:number)=>(1000+W(s))/area(s)
  for(const s of [0,10,50,95,100])check(stress(s),1e7,.00001)
  check(W(100),221.4,.05);check(area(100)*1e6,122.1,.05)
  check(quadrature(x=>stress(x)/2e10,0,100,100),.05)
  // Integrate the actual piecewise curvature with initial conditions and independently
  // recover the right-hand initial slope by requiring zero final displacement.
  const left=(x:number)=>-300*(1-x)/20000,B=quadrature(x=>(1-x)*left(x),0,1)
  check(B,-.005);check(quadrature(left,0,1),-.0075)
  const right=(s:number)=>300*Math.min(s,2-s)/40000
  const q=-(B+quadrature(s=>(2-s)*right(s),0,2))/2
  check(q,-.00125);check(q+quadrature(right,0,1),.0025)
  check(B+q+quadrature(s=>(1-s)*right(s),0,1),-.005)
  let l=0,h=1
  for(let i=0;i<48;i++){
    const k=(l+h)/2
    if(q+quadrature(right,0,k,8)<0)l=k
    else h=k
  }
  check(l,1/sqrt(3));check(l,.577,.0005)
  check(-1000*(B+l*q+quadrature(s=>(l-s)*right(s),0,l)),5.481,.0005)
  // Find the needed frame reaction by inverse compatibility in SI units.
  const r=.075,t=.0015,p=.6e6,E=200e9,A=2*PI*r*t,hoop=2*r*p/(2*t)
  const axial=(R:number)=>(p*PI*r*r-R)/A
  const micro=(R:number,dT:number)=>1e6*(axial(R)-.3*hoop)/E+12*dT
  const reaction=micro(0,10)/(micro(0,10)-micro(1,10))
  check(hoop/1e6,30);check(reaction,6750*PI,1e-5);check(reaction/1000,21.2,.05)
  check(axial(reaction)/1e6,-15,1e-7);check(micro(reaction,10),0,1e-7)
  check(micro(p*PI*r*r,3.75),0);check(micro(p*PI*r*r,10),75)
}
Object.assign(visible,{
  'solids/03':['122.1 mm²','0.050','221.4 N'],
  'solids/08':['-0.0075','-0.00125','0.577 m','5.481 mm'],
  'solids/12':['-15','21.2 kN','3.75 K'],
})

function mechanisms(){
  // Place the point on one moving circle intersection, then check closure and area directly.
  let least=Infinity
  for(let k=0;k<=360;k++){
    const a=PI*k/180,x=10*cos(a),y=10*sin(a),d=hypot(70-x,y)
    const h=sqrt(50**2-d*d/4),X=(70+x)/2+h*y/d,Y=y/2+h*(70-x)/d
    const cross=(70-x)*(Y-y)+y*(X-x)
    assert(cross>0);least=Math.min(least,h)
    check(hypot(X-x,Y-y),50);check(hypot(X-70,Y),50)
    if(!k){check(X,40);check(Y,40);check(cross,2400)}
    if(k===180){check(X,30);check(Y,30);check(cross,2400);check((70-x)*(-30-y)+y*(30-x),-2400)}
  }
  check(least,30)
  // Eliminate the planet rotation and obtain torque by solving moment and power balance.
  const planet=36,wp=8-(120-8)*24/planet
  check(8+(wp-8)*planet/96,-20)
  const R=6*(120-8)/(8+20),load=-6-R+1
  check(R,24);check(load,-29);check(6*120-20*R+8*load-8,0)
  check(20*R,480);check(-8*load,232);check(-8*load/720*100,32.2,.05)
  // Solve in force coordinates via common advance. Interrogate each flank at both loads.
  const second=(F1:number)=>Math.max(0,(F1/24-.05)*16)
  check(35*6*20/1000,4.2);check(60*2.5*20/1000,3)
  check(second(1.2),0);check(second(3),1.2);check((3+second(3))*20,84)
  let l=0,h=5
  for(let i=0;i<60;i++){
    const f=(l+h)/2
    if((f+second(f))*20<100)l=f
    else h=f
  }
  check(l,3.48);check(second(l),1.52);check(l/24,.145);assert(l>3&&5/2<3)
}
Object.assign(visible,{
  'mechanisms/02':['+2400','(30, 30) mm','60 mm apart'],
  'mechanisms/06':['−29 N·m','480 W','232 W','32.2%'],
  'mechanisms/11':['0.125 mm','84\\ \\mathrm{N\\,m}','3.48 kN','1.52 kN'],
})

function vibrations(){
  // Rebuild a physical underdamped signal with zero velocity at the measured extrema.
  const T=.2,omega=2*PI/T,a=log(2)/T
  const movement=(t:number)=>8*exp(-a*t)*(cos(omega*t)+a/omega*sin(omega*t))
  const observations=[9,5.2,3.4,2.6,2.3]
  check(a,3.47,.005)
  observations.forEach((y,j)=>{
    const t=T*j,h=1e-6
    check(y,movement(t)+1+t)
    check((movement(t+h)-movement(t-h))/(2*h),0,1e-6)
    if(j<3)check(observations[j+2]-2*observations[j+1]+y,2*.5**j)
  })
  // Responses in real coordinates, including the signed cross-axis effect of i.
  const cost=(x:number,y:number)=>hypot(x-4,y+4)**2+hypot(-2-2*y,-2+2*x)**2
  check(cost(1,-1),18);check(cost(4,-4),72);check(cost(1.6,-1.6),14.4)
  for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
    check(cost(1.6+i/10,-1.6+j/10)-14.4,5*(i*i+j*j)/100)
  }
  // Construct the physical damping matrix directly and project onto both mode shapes.
  const m=[2,3],A=[1,1],B=[3,-2]
  const inner=(u:number[],v:number[])=>u.reduce((s,x,i)=>s+x*v[i],0)
  const mass=(u:number[])=>u.map((x,i)=>x*m[i])
  const damp=(u:number[])=>[7*u[0]-3*u[1],-3*u[0]+9*u[1]]
  check(inner(mass(A),B),0);check(inner(damp(A),B),0)
  check(inner(mass(A),A),5);check(inner(mass(B),B),30)
  check(inner(damp(A),A),10);check(inner(damp(B),B),135)
  check(inner(damp(A),A)/(2*12*inner(mass(A),A)),1/12)
  check(inner(damp(B),B)/(2*30*inner(mass(B),B)),.075)
  check(inner(damp([4,-1]),[4,-1]),145)
}
Object.assign(visible,{
  'vibrations/03':['q = 0.50','3.47 per second','2.30 mm'],
  'vibrations/06':['1.6-1.6i','14.4 μm²','72 μm²'],
  'vibrations/10':['b = 6 N·s/m','d=3','0.0833','145 W'],
})

export function verify(){
  calc2();calc3();diffeq();linear();computing();numerical()
  physics1();statics();dynamics();solids();mechanisms();vibrations()
}
