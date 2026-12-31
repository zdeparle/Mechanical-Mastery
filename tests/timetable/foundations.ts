import assert from 'node:assert/strict'
export function prove(questions:Record<number,readonly (readonly string[])[]>){
 const fields:Record<string,{claims:string[],principal:number[],basis:string}>={}
 const near=(a:number,b:number,tol=1e-9)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' vs '+b)
 const check=(id:string,principal:number[],basis:string,...claims:string[])=>{
  const [t,w]=id.split('-').map(Number),answer=questions[t][w-1][2]
  assert(principal.every(Number.isFinite)&&principal.length>0)
  assert(!fields[id]&&basis.length>=30&&claims.length>=2)
  for(const word of claims)assert(answer.includes(word),id+' expects '+word+' in '+answer)
  fields[id]={claims,principal,basis}
 }
 const f=(value:number,n:number)=>value.toFixed(n).replace('-','−')
 const {PI,exp,hypot,log}=Math
 const integral=(g:(x:number)=>number,a:number,b:number,n=1024)=>{
  // Composite Simpson. All of the polynomial examples are exact to roundoff.
  let sum=g(a)+g(b)
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*g(a+(b-a)*i/n)
  return sum*(b-a)/(3*n)
 }
 const derivative=(g:(x:number)=>number,a:number,h=1e-6)=>(g(a+h)-g(a-h))/(2*h)
 const root=(g:(x:number)=>number,a:number,b:number)=>{
  // Endpoint residuals must have opposite signs.
  assert(g(a)*g(b)<0)
  for(let i=0;i<64;i++){
   const m=(a+b)/2
   if(!g(m))return m
   if(g(a)*g(m)<0)b=m
   else a=m
  }
  return (a+b)/2
 }
 // Term one
 {
  const d=integral(t=>600*t,0,2)
  near(d/1000,.6*2**2/2)
  check('01-01',[d],'Integrate speed in mm/s. The resulting 1200 mm is travel, before any clearance.',f(d,0)+' mm',f(d/1000,1)+' m','clearance')
 }
 {
  const images=Array.from({length:100},(_,i)=>i*50).filter(t=>t<=500)
  const length=images.slice(1).reduce((sum,t,i)=>sum+4*(t-images[i])/1e3,0)
  near(images.length,11)
  check('01-02',[images.length-1,images.length,length],'Use integer millisecond timestamps to include both endpoints without floating-point drift.','ten time intervals','eleven positions',f(length,1)+' m')
 }
 {
  const area=integral(t=>2*4**2*Math.cos(t)**2,-PI/2,PI/2),real=1200/area,wrong=1200/64
  near(area,PI*4**2)
  assert(wrong<real)
  check('01-03',[area,real,wrong],'Slice the solid section into chords. Divide one end load in N by each area in mm² to obtain MPa.',f(area,2)+' mm²',f(real,2)+' MPa',f(wrong,2)+' MPa','understates')
 }
 {
  const end=root(t=>1-2*t,0,1),distance=integral(t=>1-2*t,0,end),worst=252-4
  assert(252>=distance*1000&&worst<distance*1000)
  check('01-04',[distance,worst,worst-distance*1000],'Stop at the first zero speed. The lower travel bound is decisive even though nominal travel suffices.',f(distance,3)+' m',worst+' mm',f(distance*1000-worst,0)+' mm shortfall')
 }
 {
  // Bound the residual after 100 s analytically instead of integrating an infinite grid.
  const tail=integral(t=>80*exp(-t/2),6,100,16384)
  near(tail+160*exp(-50),160*exp(-3))
  check('01-05',[tail],'Quadrature on [6,100] s leaves under 4 × 10⁻²⁰ J. Subinterval refinement before the cutoff never changes this energy.',f(tail,2)+' J','infinity')
 }
 {
  const change=100*(20.02-20)*(20.02+20)/20**2
  near(1+change/100,(20.02/20)**2);near(20.02**2-16**2,144.8004)
  assert((20.02**2-16**2)/(20**2-16**2)>1+change/100)
  check('01-06',[change],'Compute the mass gain from the added annulus relative to a solid reference. A fixed bore changes the denominator.',f(change,4)+'%',f(1+change/100,6))
 }
 {
  const low=integral(()=>0,0,.004),high=integral(()=>600,0,.004),triangle=integral(t=>600*t/.004,0,.004)
  assert(low<triangle&&triangle<high)
  check('01-07',[low,high,triangle],'The integral is order preserving. Both constant bounds and an intermediate ramp satisfy the missing record.','0 to '+f(high,1)+' N·s','shape assumption')
 }
 {
  const x=derivative(t=>.05*Math.cos(6*t),0),y=derivative(t=>.05*Math.sin(6*t),0)
  near(x,0);near(hypot(x,y),.05*6)
  check('01-08',[x,y],'Centered differences in the two coordinates show a nonzero tangential speed at the initial point.','x derivative vanishes',f(y,2)+' m/s')
 }
 {
  const disk=(r:number,k:number)=>integral(x=>2*PI*x**(k+1),0,r)
  const mass=disk(.5,0)/disk(1,0),polar=disk(.5,2)/disk(1,2)
  near(mass,.25);near(polar,.0625)
  check('01-09',[mass,polar],'Integrate concentric rings with uniform areal mass and compare to the original disk about the same normal axis.','1/'+f(1/mass,0),'1/'+f(1/polar,0),'original disk')
 }
 {
  const balance=(x:number)=>10*x+2*x*x*x-15,a=balance(1),b=balance(2),x=root(balance,1,2)
  // For b>a the secant slope equals 10+2(a²+ab+b²) ≥ 16 on [1,2].
  near(balance(x),0);near(derivative(balance,x),10+6*x*x)
  check('01-10',[a,b,x],'Force magnitude less applied load is continuous. Every secant slope is at least 16 N/cm in this interval.',f(a,0)+' N',f(b,0)+' N','exactly once')
 }
 {
  // Choose A and R unrelated to 1. Substitute u=R/r so the tail maps to [0,0.1].
  const A=7,R=3,energy=(ratio:number)=>integral(()=>A/R,0,ratio)
  const missed=energy(.1)/energy(1)
  near(1-missed,integral(r=>A/r**2,R,10*R,4096)/energy(1))
  check('01-11',[missed],'The reciprocal-radius substitution makes the work density constant. The last tenth of the transformed domain is missing.','A/(10R)',f(100*missed,0)+'%')
 }
 {
  const line=(u:number)=>.8*(1-u)-.2*u
  const u=root(line,0,1),t=1.20+.05*u
  // A continuous, more strongly curved trace preserves both samples but can cross repeatedly.
  const ripple=(s:number)=>line(s)+Math.sin(4*PI*s)
  near(ripple(0),.8);near(ripple(1),-.2)
  assert(ripple(.375)<0&&ripple(.625)>0)
  check('01-12',[u,t],'Linear interpolation is exact for a straight segment only. A continuous oscillatory perturbation can vanish at both endpoints.',f(u,1),f(t,2)+' s')
 }
 {
  const delay=3e-3,speed=.60/delay
  near(.60/(delay-.001),300)
  const period=.004,phase=(t:number)=>Math.cos(2*PI*t/period)
  near(phase(delay),phase(delay+period))
  check('01-13',[speed,.60/(delay+period)],'Equal channel lags cancel. Delays separated by a period produce coincident phase despite different implied speeds.',f(speed,0)+' m/s','periods')
 }
 {
  const frequency=(L:number)=>Math.sqrt(60/.015)/(2*L)
  const ratio=frequency(.8*1.02)/frequency(.8),linear=1-.02
  near(ratio-linear,.02**2/1.02);near(Math.sqrt(60/.015)/(4*.8*1.02)/frequency(.8),ratio/2)
  check('01-14',[ratio,100*(1-ratio),100*(ratio-linear)],'Compare exact fundamental frequencies for the same wave speed and mode. Subtract decreases in percentage points.',f(linear,2),f(ratio,6),f(100*(1-ratio),3)+'%',f(100*(ratio-linear),3)+' percentage points')
 }

 // Term two
 {
  const L=hypot(3,4),theta=Math.atan2(4,3)-Math.atan2(40,80)
  const F=hypot(80,40),parallel=F*Math.cos(theta),normal=F*Math.sin(theta)
  near(parallel,80*3/L+40*4/L);near(normal,40);near(F,89.4427191)
  near(80*Math.cos(Math.atan2(4,3)),48)
  assert(/89\.44 N|48 N/.test(questions[2][0][2]))
  check('02-01',[parallel,normal],'Resolve by the angle difference. A transverse component remains despite the accidental equality with the x component.','(0.6, 0.8, 0)',f(parallel,0)+' N')
 }
 {
  const residual=[-30,-40,-10].map((v,i)=>v+[30,40,0][i])
  assert.deepEqual(residual,[0,0,-10])
  check('02-02',residual,'Two positive tensions can cancel the in-plane components, but the z-row of the cable matrix is identically zero.','30','40',f(residual[2],0)+' N')
 }
 {
  const x=(a:number)=>.2*Math.cos(a),y=(a:number)=>.2*Math.sin(a)
  const moment=x(0)*50-y(0)*0,power=50*derivative(y,0)
  near(derivative(x,0),0);near(moment*1,power)
  check('02-03',[moment,power],'At zero angle a transverse force and positive z rotation produce positive power equal to torque times angular speed.',f(moment,0)+' N·m','along z',f(power,0)+' W')
 }
 {
  // Take moments about the right support to find left, then close vertical equilibrium.
  const reaction=(L:number,a=.3)=>100-100*(L-a)/L
  const d=derivative(L=>reaction(L),.6),step=reaction(.599)-reaction(.6)
  near(d,-100*.3/.6**2);near(derivative(L=>reaction(L,-.3),.6),-d)
  assert(step>0)
  check('02-04',[d,step],'For a downward load to the right of the fixed left location, decreasing the spacing raises the right reaction. Moving the load to the left would flip the derivative.',f(d,2)+' N/m',f(step,3)+' N')
 }
 {
  const m=.4,R=287,p=1e5,V=(T:number)=>m*R*T/p
  near(V(600)/V(300),2);near(m*R*300/V(300),m*R*600/V(600))
  check('02-05',[V(300),V(600)],'Two positive V,T pairs and the stationary state share the same constant pressure. A second independent record is necessary.','p dV = mR dT','pressure')
 }
 {
  const total=integral(x=>300*x,0,2),moment=(a:number)=>integral(x=>300*x*(x-a),0,2)
  const arm=root(moment,0,2)
  near(arm,4/3);near(moment(arm),0);near(moment(1.333),.2)
  assert(Math.abs(moment(arm+.1))>0&&Math.abs(moment(arm-.1))>0)
  check('02-06',[total,moment(0),arm],'Integrating about a trial attachment gives an affine moment with nonzero slope. Its unique zero is the minimum absolute moment.',f(total,0)+' N',f(moment(0),0)+' N·m',f(arm,3)+' m','stability')
 }
 {
  const area=(x:number,y:number)=>{
   const a=hypot(4-x,1-y),b=hypot(1-x,3-y),c=hypot(3,2)
   const s=(a+b+c)/2
   return Math.sqrt(s*(s-a)*(s-b)*(s-c))
  }
  near(area(0,0),5.5);near(area(1,1),3)
  check('02-07',[area(0,0),area(1,1)],'Heron’s formula independently checks the triangle and shows sensitivity to the joint location. For two nonzero collinear bars the direction matrix loses rank.',f(area(0,0),1)+' m²','one line')
 }
 {
  const volume=PI*.5**2*2,total=volume*(1+3)/2,surface=3*volume
  near(total,integral(z=>integral(r=>2*PI*r*(1+z),0,.5,16),0,2,16))
  near(surface/total,1.5);near(total,PI)
  check('02-08',[total,surface],'Equal-area slices give equal weight to the two ends of a linear profile. The surface estimate overshoots by half the actual amount.','π mol','1.5π mol','linear')
 }
 {
  const slope=(10-100)/2,downward=-slope
  assert.deepEqual([0,1,2].map(x=>100+slope*x),[100,55,10])
  const alternative=(x:number)=>100+slope*x+x*(x-1)*(x-2)
  near(alternative(1),55);assert(Math.abs(derivative(alternative,1)-slope)>.9)
  check('02-09',[slope,downward],'The constant derivative follows from the linear model. A cubic can fit exactly the same data while implying a nonuniform load.',f(slope,0),f(downward,0)+' N/m','downward','intervals unobserved')
 }
 {
  const L=4,w=20,R=integral(x=>w*x,0,L)/L
  // Taking moments of the left segment gives w*x*(L-x)/2.
  const value=(x:number)=>w*x*(L-x)/2
  const at=root(x=>derivative(value,x),0,L)
  near(at,2);near(value(0),0);near(value(L),0)
  near(R,40);near(value(at),40)
  assert(value(at-.1)<value(at)&&value(at+.1)<value(at))
  check('02-10',[R,at,value(at)],'The sagging-positive parabola is strictly concave and vanishes at both simple supports. Its peak lies at the symmetry plane.',f(at,0)+' m',f(value(at),0)+' N·m')
 }
 {
  const work=integral(()=>-12,0,2)+integral(()=>12,2,0)
  check('02-11',[work],'Both force and differential travel change sign at reversal. The two negative works add despite zero net displacement.',f(work,0)+' J','zero')
 }
 {
  const r=.15,tangential=3/r
  const work=integral(t=>-tangential*Math.sin(t)*(-r*Math.sin(t))+tangential*Math.cos(t)*r*Math.cos(t),0,2*PI)
  near(work,3*2*PI)
  check('02-12',[tangential,work],'Integrate Cartesian force and displacement components around the circle. Angular and translational work refer to the same input.',f(work/PI,0)+'π J',f(tangential,0)+' N')
 }
 {
  const current=integral(()=>integral(()=>15,0,.10,16),0,.20,16),charge=integral(()=>current,0,50)
  near(current,.3);near(charge,15)
  check('02-13',[current,charge],'Integrate the normal component over one face, then over elapsed time. The question asks for the magnitude of charge.',f(current,2)+' A',f(charge,0)+' C')
 }
 {
  assert(/dot product 60 − 60 vanishes|60δx − 30\(2δx\) = 0 J/.test(questions[2][13][2]))
  const work=(u:number)=>60*u-30*(2*u)
  near(work(-.5),0);near(work(.012),0)
  const U=(u:number,k:number)=>k*u*u/2
  for(const k of [-4,4]){near(derivative(u=>U(u,k),0),0);near(U(.1,k)/U(.1,-k),-1)}
  check('02-14',[work(-.5),U(.1,4),U(.1,-4)],'The first variation vanishes identically. Opposite quadratic curvatures can share that stationary value, so stability remains open.','60','Stability')
 }

 // Term three
 {
  const stress=200/20+.1*(300/20)
  near(stress,(200+integral(()=>300,0,.1))/20)
  check('03-01',[stress],'Advance the stress directly using a constant area. One N/mm² is one MPa and the exact linear ramp has no truncation error.',f(stress,1)+' MPa','230 N','constant slope')
 }
 {
  const e0=.002,d0=.200
  // Independent fourth-order integration of dy/ds=-y over unit reduced time s=t/τ.
  const rev=(dt:number)=>{let y=e0;for(let i=0;i<1/dt;i++)y*=1-dt+dt**2/2-dt**3/6+dt**4/24;return y}
  const spacing=d0*(1+rev(1/128)),delta=spacing-d0
  near(delta,d0*e0/Math.E,1e-13)
  check('03-02',[delta,spacing],'The normal spacing grows with positive strain. At one time constant the residual offset must be less than its original value.',f(delta,6)+' nm','0.002/e')
 }
 {
  const rise=integral(t=>.5*exp(-t/60),0,60)
  const delta=800*12e-6*rise
  near(rise,30*(1-1/Math.E))
  check('03-03',[rise,delta],'Integrate the temperature ramp rate before multiplying by free length in mm and the expansion coefficient per kelvin.',f(rise,2)+' K',f(delta,3)+' mm')
 }
 {
  const gap=1e-3,reduction=.01e-3,C=(x:number)=>8.854e-12*.02/x
  const k=2/(reduction*1000),ratio=(C(gap-reduction)-C(gap))/C(gap)
  near(1/k,.005);near(ratio,1/99)
  check('03-04',[k,ratio],'Use displacement per applied force and two absolute capacitances. The unknown area and permittivity cancel in the fractional change.',f(k,0)+' N/mm',f(ratio,5))
 }
 {
  const rho=.2,L=1
  const watts=(area:number)=>rho*(5/area)**2*area*L // integrate ρJ²
  const initial=watts(1),later=watts(4),voltage=5*.2
  near(voltage**2/(rho*L/4),4*initial)
  check('03-05',[initial,later],'Doubling diameter quarters the current density. Sixteen times less heating per volume combined with four times the volume gives one quarter of the original power.',f(initial,0)+' W',f(later,2)+' W','voltage')
 }
 {
  const V=(t:number)=>integral(s=>4/20*exp(-s/20),0,t,256)
  const fraction=V(50)/4,reach=root(t=>V(t)-.95*4,0,100)
  assert(reach>50&&fraction<.95)
  near(reach,-20*log(.05))
  check('03-06',[fraction,reach,V(50)],'Integrate the impulse response in milliseconds and solve for the crossing of 3.8 mV. At the deadline the output is still below target.',f(fraction,3),f(reach,1)+' ms')
 }
 {
  const trials=[[4,.005],[2,.010]].map(([I,t])=>({force:I*.50*.10,impulse:I*t*.50*.10}))
  near(trials[0].impulse,trials[1].impulse)
  check('03-07',[trials[0].force,trials[1].force,trials[0].impulse],'The two rectangular trials carry equal charge in the same field and wire. The shorter pulse has twice the peak force.',f(trials[0].force,2),f(trials[1].force,2)+' N',f(trials[0].impulse,3)+' N·s')
 }
 {
  const theta=integral(()=>.020,0,.5),tip=integral(x=>.020*(.5-x),0,.5)
  near(theta*.5/2,tip)
  const circle=(1-Math.cos(theta))/.020
  assert(Math.abs(circle-tip)<3e-8)
  check('03-08',[theta,tip,circle],'Integrate each curvature increment times its remaining travel. An exact constant-curvature arc gives a consistent small-angle check.',f(theta,3)+' rad',f(tip,4)+' m','double')
 }
 {
  const emf=(v:number)=>.72*v,I=(v:number)=>emf(v)/2.1,drag=(v:number)=>-.72*I(v)
  const hold=(x:number,v:number)=>15*x-drag(v)
  near(emf(0),0);near(I(0),0);near(hold(.2,0),3)
  for(const v of [-2,2])near(drag(v)*v,-(I(v)**2)*2.1)
  check('03-09',[drag(0),hold(.2,0)],'In the passive, closed, negligible-inductance model there is no source of steady braking current at rest. Mechanical power lost while moving equals Joule heating.','zero speed','spring','dissipate')
 }
 {
  const reversals=2*50*20*60,cycles=reversals/2,damage=cycles/600000
  near(cycles,60000)
  check('03-10',[cycles,damage],'Pair the positive and negative half cycles. The given fatigue criterion uses whole cycles, with damage measured as a fraction.','60,000 full cycles',f(damage,2))
 }
 {
  const stress=(t:number)=>4*exp(-t),s=root(d=>stress(.73+d)-.5*stress(.73),0,2)
  near(s,log(2));near(stress(s),2);near(stress(2*s),1)
  check('03-11',[s,stress(s)],'Use reduced time t/τ. The same halving interval works from a nonzero start, and constant axial strain leaves fixed separation.','τ ln 2','strain')
 }
 {
  const sigma=(x:number)=>{
   // Integrate one pressure component around half a circular wall. Divide by two exposed cut sections per unit axial length.
   const pressure=.4+.06*Math.sin(x)
   return integral(a=>pressure*100*Math.sin(a),0,PI,64)/(2*2)
  }
  const mean=integral(sigma,0,2*PI,64)/(2*PI),amp=integral(x=>sigma(x)*Math.sin(x),0,2*PI,64)/PI
  near(mean,20,1e-7);near(amp,3,1e-7)
  check('03-12',[mean,amp],'Project the pressure onto a diameter, then recover the constant and sine terms by integrating over one full period. Positive internal pressure produces hoop tension.',f(mean,0)+' MPa',f(amp,0)+' MPa','time average')
 }
 {
  // First-principles transient check. Finite differences on the whole slab
  // with zero normalized boundary excess, unit initial excess. Stable step.
  const halfTime=(L:number,N:number)=>{
   const alpha=.001,D=.4,dt=D*(L/N)**2/alpha
   let old=Array.from({length:N+1},(_,i)=>+(i>0&&i<N))
   for(let k=1;k<100000;k++){
    const next=old.map((y,i)=>i===0||i===N?0:y+D*(old[i-1]+old[i+1]-2*y))
    if(next[N/2]<=.5)return dt*(k-1+(old[N/2]-.5)/(old[N/2]-next[N/2]))
    old=next
   }
   throw Error('Center never crossed')
  }
  const h1=halfTime(.01,40),h2=halfTime(.02,80)
  const t1=halfTime(.01,80),t2=halfTime(.02,160)
  const extrapolated=(4*t2-h2)/(4*t1-h1)
  near(extrapolated,4,1e-6)
  assert(Math.abs(t2/t1-4)<Math.abs(h2/h1-4)/3)
  // Weak convection, surface area and h fixed, well-mixed slab. τ=ρcL/(2h).
  near((.02/2)/(.01/2),2)
  check('03-13',[t1,t2,extrapolated],'Each slab has the same initial temperature as the other. Matching step changes on both surfaces produce similar center histories. A fixed convection coefficient would change the Biot number.','αt/L²','four times')
 }
 {
  const L=.8,EI=22,T=50,mu=.005,F=(x:number)=>PI**2*EI/x**2,f1=(x:number)=>Math.sqrt(T/mu)/(2*x)
  const column=F(.8*L)/F(L),string=f1(.8*L)/f1(L)
  near(column,string**2);near(1/column,.64);near(1/string,.8)
  check('03-14',[column,string],'For unchanged modes the wavenumber increases by the reciprocal length factor. Column load depends on its square and string frequency on its first power.',f(column,4),f(string,2))
 }
 assert.equal(Object.keys(fields).length,42)
 return fields
}
