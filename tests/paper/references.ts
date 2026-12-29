/**
 * Independent classroom calculations for the 34 guided checks.
 * Pure TypeScript. No application imports, question copy, answer parsing or state.
 * Use references['course/NN']() to get the full-precision benchmark values.
 */
export type Benchmark=Record<string,number>
const {abs,PI,cos,sin,exp,sqrt,hypot,min,max}=Math
const sum=(a:number[])=>a.reduce((acc,x)=>acc+x,0)
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const inner=(a:number[],b:number[])=>sum(a.map((x,i)=>x*b[i]))
function solve(f:(x:number)=>number,a:number,b:number){
 if(!(a<b&&f(a)*f(b)<=0))throw RangeError('Expected a finite bracket')
 for(let i=0;i<80;i++){
  const mid=(a+b)/2
  if(f(mid)===0)return mid
  if(f(mid)*f(a)<=0)b=mid
  else a=mid
 }
 return (a+b)/2
}
export const references:Record<string,()=>Benchmark>={
 'physics1/09'(){
  // The moment arm about the instantaneous floor contact equals the two radii added.
  const force=8,R=.2,r=.05,theta=.6/R
  const work=(force*(R+r))*theta
  return {turn_rad:theta,cord_m:work/force,work_J:work,center_J:force*.6,couple_J:force*r*theta,lower_J:force*(R-r)*theta}
 },
 'statics/10'(){
  // Solve reactions, then take a cut looking from each end.
  const L=4,C=12,a=1,Ay=C/L,By=-Ay
  return {Ay_N:Ay,By_N:By,left_Nm:Ay*a,right_Nm:By*(L-a),rightEnd_Nm:Ay*L-C}
 },
 'physics2/10'(){
  const resistance=6,reactance=24,gain=reactance/resistance,Vs=9/gain
  return {input_A:3/resistance,element_V:gain*3,allowed_A:Vs/resistance,allowed_V:Vs,watt:Vs**2/resistance}
 },
 'solids/07'(){
  // Change of flange normal force over a 10 mm element from the bending stress.
  const Q=500*30,dM=3000*10,dN=dM*Q/1.5e6
  return {Q_mm3:Q,transfer_N:dN,flow_N_mm:dN/10,flange_MPa:dN/(50*10),web_MPa:dN/(5*10)}
 },
 'dynamics/05'(){
  const v=3,u=1,q=4
  const lost=.5*q*(v-u)**2,enter=.5*q*u*u,leave=.5*q*v*v,supply=lost+leave-enter
  return {push_N:supply/v,motor_W:supply,in_W:enter,out_W:leave,added_W:leave-enter,loss_W:lost}
 },
 'numerical/12'(){
  // Thomas solve on each grid. Record the largest discrepancy from the proposed exact nodal error.
  function grid(n:number){
   const h=1/n,N=n-1,d=Array<number>(N).fill(2)
   const v=range(N).map(j=>{const x=(j+1)*h;return (12*x*x-6*x)*h*h})
   for(let i=1;i<N;i++){d[i]-=1/d[i-1];v[i]+=v[i-1]/d[i-1]}
   for(let i=N-1;i>=0;i--)v[i]=(v[i]+(v[i+1]??0))/d[i]
   const check=v.map((value,j)=>{
    const x=(j+1)*h
    return abs(value-x**3*(1-x)+h*h*x*(1-x))
   })
   return {center:v[n/2-1],check:max(...check)}
  }
  const [a,b,c]=[2,4,8].map(grid)
  return {coarse:a.center,exactMidpoint:.5**3*(1-.5),errorCoarse:a.center-.5**4,medium:b.center,fine:c.center,worstMisfit:max(a.check,b.check,c.check)}
 },
 'fluids/11'(){
  // Darcy with a fresh friction factor at each diameter.
  const line=(D:number)=>{
   const U=2e-5/(PI*(D/2)**2),Re=850*U*D/.05
   const drop=(64/Re)*(5/D)*850*U*U/2
   return {Re,drop}
  }
  const a=line(.008),b=line(.012)
  return {Re8:a.Re,Re12:b.Re,p8_kPa:a.drop/1e3,p12_kPa:b.drop/1e3,ratio:a.drop/b.drop}
 },
 'measure/07'(){
  // Forward DFT by direct sums. One-sided endpoints count only once.
  const N=16,fs=16,n=range(N),x=n.map(i=>2*cos(2*PI*3*i/N)),w=n.map(i=>.5-.5*cos(2*PI*i/N))
  const y=x.map((v,i)=>v*w[i]),S2=inner(w,w)
  function DFT(values:number[],k:number){
   const phase=n.map(i=>2*PI*i*k/N)
   return hypot(inner(values,phase.map(cos)),inner(values,phase.map(sin)))
  }
  const mag=range(N/2+1).map(k=>DFT(y,k))
  const density=mag.map((v,k)=>(k===0||k===N/2?1:2)*v*v/(fs*S2))
  return {raw:DFT(x,3),left:mag[2],center:mag[3],right:mag[4],sumSquared:S2,oneSide:density[3],
   integrated:sum(density)*fs/N,centralRatio:density[3]/sum(density),timeRms:sqrt(inner(x,x)/N)}
 },
 'heat/13'(){
  // Compare driving differences at the proposed flux. Negative coating drop conflicts with passive transport.
  const drive=.6,k=.02,j=.015,film=j/k
  return {total_s_m:drive/j,film_s_m:film/j,coating_s_m:(drive-film)/j,limit_mol_m2s:k*drive}
 },
 'vibrations/11'(){
  // Physical 2-by-2 complex dynamic stiffness. Use its expanded determinant.
  const q=(w:number)=>{
   const A=500-4*w*w,D=100-w*w
   const detRe=A*D-100**2,detIm=w*(A+D-200)
   const det=hypot(detRe,detIm)
   return {primary:hypot(D,w)/det*1000,stroke:w*w/det*1000}
  }
  const omega=solve(w=>(500-4*w*w)*(100-w*w)-10000,7,9)
  return {pole_rad_s:omega,x7_mm:q(7).primary,x8_mm:q(8).primary,x9_mm:q(9).primary,
   x78_mm:q(7.8).primary,relative78_mm:q(7.8).stroke}
 },
 'machine/11'(){
  const d0=20,d1=22,load=1.5
  const stress0=d0**3,stress1=d1**3
  const I0=PI*d0**4/64,I1=PI*d1**4/64
  return {utilization:(.60*load+.2)*stress0/stress1,deflection_mm:.08*load*I0/I1,hours:13000*(.5/(.5*load))**3}
 },
 'practice/09'(){
  const expected=(a:number,b:number)=>.5*a+.5*b
  const prior=min(expected(30,90),expected(60,60))
  const quiet=min(.8*30+.2*90,60)
  const busy=min(.2*30+.8*90,60)
  const policy=expected(quiet,busy),perfect=expected(min(30,60),min(90,60))
  return {prior,quietPart:quiet/2,busyPart:busy/2,policy,paid:policy+10,perfect,gross:prior-policy,ideal:prior-perfect}
 },
 'fracture/10'(){
  // Accumulate time with an age-based risk set rather than subtracting each unit's observations.
  const events=[[0,1],[10,1],[20,-1],[30,1],[50,-1],[70,-1]]
  let exposure=0,previous=0,risk=0,riskBefore20=0
  for(const [age,delta] of events){
   exposure+=risk*(age-previous)
   if(age===20)riskBefore20=risk
   risk+=delta;previous=age
  }
  return {unitHours:exposure,fittedPerHour:2/exposure,preEntryHours:20+50+70-exposure,riskBefore20}
 },
 'capstone2/12'(){
  const oldMean=(80+78)/2,newMean=(60+74)/2
  const earlyMean=(80+74)/2,lateMean=(60+78)/2
  return {firstOrder_s:80-60,reverseOrder_s:78-74,workflow_s:oldMean-newMean,period_s:earlyMean-lateMean}
 },

 'computing/12'(){
  // Report a count for a missing event. End times are valid observations.
  function sweep(end:number){
   let t=0,x=1
   while(t<end){
    const dt=min(.40,end-t),y=x-dt
    if(x>.1&&y<=.1)return {count:1,last:y,crossing:t+dt*(x-.1)/(x-y)}
    t+=dt;x=y
   }
   return {count:0,last:x,crossing:undefined}
  }
  const a=sweep(.85),b=sweep(1)
  if(b.crossing===undefined)throw Error('Missing crossing')
  return {shortCount:a.count,shortEnd_m:a.last,longCount:b.count,longEnd_m:b.last,longTime_s:b.crossing}
 },
 'graphics/08'(){
  const radius=(t:number)=>hypot(.06*(1-t),.08*t)
  return {mid_mm:radius(.5),midRequired_mm:2*radius(.5),worstRequired_mm:2*max(radius(0),radius(1)),falseMidDiameter_mm:radius(0)+radius(1)}
 },
 'calc3/13'(){
  // Simpson integration of the normal flux between any two stations, with unit width in y.
  const flux=(a:number,b:number)=>{
   const g=(x:number)=>6*x*x-2
   return (b-a)/6*(g(a)+4*g((a+b)/2)+g(b))
  }
  const z=1/sqrt(3)
  return {split_m:z,inner_m3s:flux(-z,z),outer_m3s:flux(-1,-z)+flux(z,1),whole_m3s:flux(-1,1)}
 },
 'linear/14'(){
  // Mass-weighted projection onto each of two mutually orthogonal modes.
  const M=[3,5],release=[7,-1]
  const amplitude=(phi:number[])=>{
   const dual=M.map((v,i)=>v*phi[i])
   return inner(dual,release)/inner(dual,phi)
  }
  const a=amplitude([1,1]),b=amplitude([5,-3])
  return {common_mm:a,relative_mm:b,cart1_mm:a+5*b*cos(PI/2),cart2_mm:a-3*b*cos(PI/2),massCenter_mm:inner(M,release)/sum(M)}
 },
 'chemistry/10'(){
  // Solve for the forward reaction extent in moles instead of the final concentration.
  const A=(x:number)=>(.25-x)/2,B=(x:number)=>(.5+2*x)/2
  const Q=(x:number)=>B(x)**2/A(x)
  const x=solve(u=>Q(u)-1,0,.24)
  return {K:.50**2/.25,instantQ:Q(0),finalQ:Q(x),A_mol_L:A(x),B_mol_L:B(x),B_mol:2*B(x),lostA_mol:x,gainB_mol:2*x}
 },
 'diffeq/11'(){
  // Use a non-unit length and a non-unit trial amplitude.
  const L=3.4,k=PI/(4*L),X=(x:number)=>2*cos(k*x),s=(x:number)=>-2*k*sin(k*x)
  return {leftSlope:s(0),rightBalance:L*s(L)+PI/4*X(L),rightValue:X(L),rightSlope:s(L),unitConstantResidual:PI/4}
 },
 'materials/04'(){
  // Bracket the positive root. The other reading is below the lower asymptote.
  const stress=(d:number)=>120+300/sqrt(d)
  return {size_um:solve(d=>stress(d)-150,1,200),highRoot:(150-120)/300,lowInverseRoot:(90-120)/300,resubstitution_MPa:stress((300/(90-120))**2)}
 },
 'thermo/12'(){
  const k=1.4,r=6,cut=1.5,T1=310
  const T2=T1*r**(k-1),T3=T2*cut,T4=T1*cut**k
  const eta=1-(cut**k-1)/(k*(cut-1)*r**(k-1))
  return {expansion:r/cut,T2_K:T2,T3_K:T3,T4_K:T4,T4ratio:T4/T1,eta,heatRatio:(T4-T1)/(k*(T3-T2))}
 },
 'circuits/08'(){
  // Recover the quadrature voltage from the in-phase voltage and source magnitude.
  const VR=20/2,VX=sqrt(26**2-VR**2),X=VX/2
  return {R_ohm:VR/2,Z_ohm:hypot(VR,VX)/2,X_ohm:X,L_mH:1e3*X/600,C_uF:1e6/(600*X)}
 },

 'statistics/11'(){
  // Least squares from the individual data rather than exploiting symmetry.
  const x=[-1,-1,0,0,1,1],y=[2.9,3.1,1.9,2.1,2.9,3.1]
  const slope=inner(x,y)/inner(x,x),level=sum(y)/y.length
  const residual=sum(y.map((v,j)=>(v-level-slope*x[j])**2))
  const repeat=sum([0,2,4].map(j=>(y[j+1]-y[j])**2/2))
  return {slope,level_mV:level,repeat_mV2:repeat,lackFit_mV2:residual-repeat,total_mV2:residual}
 },
 'mechanisms/08'(){
  const N=180/60,work=1200*.005,shaft=2*PI*2
  return {v_m_s:N*.005,load_J:work,shaft_J:shaft,output_W:work*N,input_W:shaft*N,efficiency:work/shaft,tensionDiff_N:shaft/(2*PI*.04)}
 },
 'controls/13'(){
  // Autonomous unity-feedback state derivative at x=1 recovers the pole.
  const dx=(delta:number,x:number)=>-(1+2*delta)*x
  return {dcBound:2,positiveDeltaPole:dx(1,1),negativeDeltaPole:dx(-1,1),boundaryPole:dx(-.5,1)}
 },
 'fea/09'(){
  // Exact integral over the physical square. The displacement is v = a xy / L².
  const E=2000,G=E/2,L=20,a=.020,t=1
  const squareMoment=(2*L)*(2*L**3/3)
  const energy=.5*(E+G)*(a/L**2)**2*t*squareMoment
  return {center_Nmm:0,gaussDensity_N_mm2:energy/(4*L*L*t),det_mm2:L*L,total_Nmm:energy}
 },
 'mechatronics/10'(){
  // Integer hundredths of an ampere avoid binary rounding at the controller interface.
  const compare=(delta:number)=>{
   let z=0,r=0
   const trace=range(3).map(()=>{
    const actual=Math.round(z/10)/10,other=Math.round(r/10)/10
    z+=delta;r+=Math.round(delta/10)*10
    return {actual,other}
   })
   return {tick:1+trace.findIndex(x=>x.actual!==x.other),last:trace[2].actual,wrong:trace[2].other}
  }
  const p=compare(4),m=compare(-4)
  return {firstDifferent:p.tick,third_A:p.last,reverseThird_A:m.last,lost_A:p.wrong}
 },
 'energy/12'(){
  const deliver=(charge:number)=>charge*.90*.80
  return {before_kWh:solve(q=>deliver(q)-48,0,100),after_kWh:48/.80,delivered_kWh:deliver(65),short_kWh:48-deliver(65)}
 },
 'robotics/10'(){
  // Central difference in physical time at the turning point.
  const angle=(t:number,v:number)=>2*(v*t)**2
  const torque=(v:number)=>.5*(angle(.01,v)+angle(-.01,v))/.01**2+.5
  return {accel_rad_s2:2*(torque(1.2)-.5),torque_Nm:torque(1.2),speedLimit_s_1:solve(v=>torque(v)-3,0,2)}
 },
 'aero/13'(){
  const moment=(h:number,CN:number)=>-.015+(h-.30)*CN
  const slope=(h:number)=>(moment(h,.70)-moment(h,.20))/.50
  return {neutral:solve(slope,0,1),neutralMoment:moment(.30,.20),maxMomentStableUpperBound:moment(.30,.70),
   trimCN:solve(c=>moment(.35,c),.2,.7),trimSlope:slope(.35)}
 },
 'calc2/05'(){
  const integrate=(n:number,p:number)=>sum(range(n+1).map(j=>(j===0||j===n?1:j%2?4:2)*p*2/(3*n)))
  return {four_J:integrate(4,1.02),eight_J:integrate(8,1.02),bias_J:integrate(8,1.02)-integrate(8,1)}
 },
 'manufacture/13'(){
  const starts=152,passed=.75*starts,repeats=starts-passed,recovered=.5*repeats
  const time=max(starts/86,(starts+repeats)/95)
  return {baseline_h:86*.75,visitsPerStart:(starts+repeats)/starts,yield:(passed+recovered)/starts,
   new_h:(passed+recovered)/time,visitsAt86_h:86*(starts+repeats)/starts}
 },
 'capstone1/06'(){
  // Direct evaluation of both weighted ratings, with an independent dense sample.
  const diff=(w:number,a:number)=>w*(4+a)+(1-w)*(-1-a)
  let minimum=Infinity,maximum=-Infinity
  for(let i=0;i<=300;i++)for(let j=0;j<=120;j++){
   const y=diff(.4+.001*i,-3+j*.05)
   minimum=min(minimum,y);maximum=max(maximum,y)
  }
  return {lowLeft:diff(.4,-3),lowRight:diff(.4,3),highLeft:diff(.7,-3),highRight:diff(.7,3),minimum,maximum}
 }
}
