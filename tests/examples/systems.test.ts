import {test as suite} from 'node:test'
import assert from 'node:assert/strict'
import {examples} from './load'

suite('Vibrations, mechatronics, robotics and finite elements · recompute the third worked example in every week',async()=>{
const subjects=["vibrations","mechatronics","robotics","fea"]
const entries=await examples(subjects,3)
const id=(e:{course:string,week:string})=>e.course+'/'+e.week
const totals={references:0,anchors:0,comparisons:0}
const perWeek:Record<string,number>={}
const {abs,sin,cos,tan,PI,exp,log,sqrt,hypot,atan2,min,max,round,ceil,floor}=Math
const sum=(xs:number[])=>xs.reduce((a,b)=>a+b,0)
const rad=(d:number)=>d*PI/180
function near(x:number,y:number,tol=1e-9*max(1,abs(y))){
 assert(Number.isFinite(x)&&abs(x-y)<=tol+1e-13*max(1,abs(y)),x+' ≠ '+y+' ± '+tol)
 totals.comparisons++
}
function integral(fn:(x:number)=>number,a:number,b:number,n=1024){
 const h=(b-a)/n
 let s=fn(a)+fn(b)
 for(let i=1;i<n;i++)s+=(i%2?4:2)*fn(a+i*h)
 return s*h/3
}
function bisect(fn:(x:number)=>number,a:number,b:number){
 if(!fn(a))return a
 if(!fn(b))return b
 const sign=Math.sign(fn(a))
 assert(sign*fn(b)<0,'bracket must straddle zero')
 for(let i=0;i<80;i++){
   const m=(a+b)/2
   if(sign*fn(m)>0)a=m;else b=m
 }
 return (a+b)/2
}
function linear(matrix:number[][],v:number[]){
 const a=matrix.map((row,i)=>[...row,v[i]])
 for(let i=0;i<v.length;i++){
   let p=i
   for(let j=i+1;j<v.length;j++)if(abs(a[j][i])>abs(a[p][i]))p=j
   assert(abs(a[p][i])>1e-13)
   ;[a[p],a[i]]=[a[i],a[p]]
   const scale=a[i][i]
   a[i]=a[i].map(x=>x/scale)
   for(let j=0;j<v.length;j++)if(j!==i)a[j]=a[j].map((x,k)=>x-a[j][i]*a[i][k])
 }
 return a.map(r=>r[v.length])
}
// Each independent calculation is checked against a complete numeral in the
// published solution. No answer is taken from the existing lesson or exam.
function test(key:string){
 const e=entries.find(x=>id(x)===key)!.example
 const shown=[...e.steps.flatMap(s=>[s.text,s.math]),e.check].join(' ').replaceAll('−','-')
 const claim=(anchor:string)=>{
   assert(shown.includes(anchor.replaceAll('−','-')),key+' missing '+anchor)
   totals.anchors++
 }
 const v=(x:number,number:string,anchor?:string)=>{
  assert(/^-?\d+(\.\d+)?$/.test(number),key+' malformed reference '+number)
  const token=new RegExp('(?<![0-9.\\\\-])'+number.replace('.','\\.')+'(?![0-9]|\\.\\d)')
  assert(token.test(shown)||token.test(shown.replace(/- +/g,'-')),key+' displayed number missing '+number)
  if(anchor)claim(anchor)
  const digits=number.split('.')[1]?.length
  const y=Number(number)
  near(x,y,digits ? .5*10**(-digits) : 1e-9*max(1,abs(y)))
  totals.references++
  perWeek[key]=(perWeek[key]??0)+1
 }
 return {v,claim}
}
{
 const {v,claim}=test('vibrations/01')
 const tangent=(m:number)=>{const q=1e-5;return (q-m*.16*9.81*sin(q))/q}
 const I=.5*.16**2
 v(I,'0.0128');v(tangent(.5),'0.2152')
 v(sqrt(tangent(.5)/I)/(2*PI),'0.653')
 v(bisect(tangent,.5,.7),'0.637')
 v(tangent(.65),'-0.02024')
 claim('a small displacement grows')
}
{
 const {v,claim}=test('vibrations/02')
 const [a,b]=linear([[1,1],[-2,-8]],[10,-76])
 v(-8*10,'-80');v(10*exp(-8),'0.00335')
 v(a*exp(-2),'0.0902');v(a*exp(-2)+b*exp(-8),'0.09335')
 assert(a>0&&b>0&&a*exp(-2)>.08);claim('fall monotonically')
}
{
 const {v}=test('vibrations/03')
 // Recover m and c from the two distinct first-order coefficients.
 const [m,c]=linear([[4,-1],[7,-1]],[0,6])
 near(c,8);v(m,'2.00')
 const k=(a:number,b:number)=>m*hypot(a,b)**2
 v(k(2,sqrt(96)),'200');v(k(3.5,9.10),'190.12')
 v(bisect(b=>k(3.5,b)-200,0,20),'9.37')
}
{
 const {v,claim}=test('vibrations/04')
 const f=(t:number)=>6*cos(t),vel=(t:number)=>-.1*sin(t)
 const aux=(t:number)=>2*(-2*cos(t))+20*vel(t)+10*cos(t)-f(t)
 near(aux(0),0);near(aux(PI/2),-2)
 v(integral(t=>f(t)*vel(t),0,2*PI)/(2*PI),'0')
 v(integral(t=>aux(t)*vel(t),0,2*PI)/(2*PI),'0.100')
 claim('−2 sin(20t) N')
}
{
 const {v,claim}=test('vibrations/05')
 const load=[8000*.0005,200*30*.0005]
 const f=load.map(x=>-4.5*x/hypot(...load))
 const [u,w]=linear([[4400,-6000],[6000,4400]],[4+f[0],3+f[1]])
 v(f[0],'-3.60');v(f[1],'-2.70')
 v(1e3*hypot(u,w),'0.0672')
 assert(hypot(u,w)>.060e-3);claim('exceeds the requested travel limit')
}
{
 const {v}=test('vibrations/06')
 const [a,b]=linear([[30,15],[0,15*sqrt(3)]],[60*cos(rad(20)),60*sin(rad(20))])
 v(a,'1.484');v(b,'0.790');v(a+b,'2.274')
 v(hypot(60-60*cos(rad(20)),60*sin(rad(20)))*1e-6*300**2,'1.88')
}
{
 const {v,claim}=test('vibrations/07')
 // Dynamic integration of a half wave using velocity Verlet with a small time step.
 const D=PI/20,n=20000,h=D/n
 const a=(t:number,x:number)=>2*sin(20*t)-400*x
 let x=0,u=0
 for(let i=0;i<n;i++){
   u+=h*a(i*h,x)/2
   x+=h*u
   u+=h*a((i+1)*h,x)/2
 }
 const J=integral(t=>20*sin(20*t),0,D)
 v(J,'2.00');v(J/10/20*1000,'10.0')
 near(u,0,1e-8);v(hypot(x,u/20)*1000,'7.85')
 claim('resolved pulse meets')
}
{
 const {v,claim}=test('vibrations/08')
 for(const sign of [1,-1]){
   const x=(t:number)=>sin(t)+sign*.5*sin(3*t)
   let peak=0
   for(let j=0;j<8000;j++)peak=max(peak,abs(x(2*PI*j/8000)))
   v(peak,sign===1?'1.076':'1.50')
   v(sqrt(integral(t=>x(t)**2,0,2*PI)/(2*PI)),'0.791')
 }
 claim('exceeds the limit')
}
{
 const {v}=test('vibrations/09')
 // Solve for grounding and connector constants via the first shape and trace.
 const [k1,k2,c]=linear([[1,0,-1],[0,2,1],[1,.5,1.5]],[81,324,81+324])
 v(k1,'189');v(k2,'108');v(c,'108')
 near((k1+c-324)/c,-.25)
 v(-c-(k2+c)/4,'-162')
}
{
 const {v}=test('vibrations/10')
 // Invert physical dynamic stiffness. One sensor crosses a zero between poles.
 const solve=(w:number)=>linear([[1000-w*w,-600],[-600,1000-w*w]],[1,0])
 const w=bisect(w=>solve(w)[0],21,39)
 v(w,'31.62');v(solve(w)[1]*1e3,'-1.667')
 near(w*w-400,600)
}
{
 const {v}=test('vibrations/11')
 const [x,y]=linear([[900,-400],[-400,0]],[4,.2])
 v(x*1000,'-0.500');v(y*1000,'-11.125');v(y-x,'-0.010625')
 v(1000*abs(y-x),'10.625');v(-400*y,'4.45')
}
{
 const {v,claim}=test('vibrations/12')
 const d=integral(x=>sin(PI*x)**2,0,1)
 for(const mid of [true,false]){
   const curv=(x:number)=>PI**4*sin(PI*x)**2
   const outer=2*integral(curv,0,.25),inner=integral(curv,.25,.75)
   const f=sqrt(((mid?50:100)*inner+(mid?100:50)*outer)/d)/(2*PI)
   v(f,mid?'12.07':'14.98')
 }
 claim('upper bound')
}
{
 const {v}=test('vibrations/13')
 // Starting at a crest, a CD step advances by the acceleration term h²a/2.
 const first=(k:number,h:number)=>1-h*h*k/(2*.5)
 const k=bisect(k=>first(k,.01)-cos(1),4000,5000)
 v(k,'4596.98');v(.5*100**2,'5000')
 v(Math.acos(first(k,.005))/.005,'96.83');v(sqrt(k/.5),'95.89')
}
{
 const {v}=test('vibrations/14')
 const d=(ms:number)=>hypot(.8-.8*cos(.1*PI*ms),.8*sin(.1*PI*ms))
 v(2*1500/60,'50');v(d(.50),'0.1255');v(bisect(t=>d(t)-.10,0,1),'0.398')
}

{
 const {v,claim}=test('mechatronics/01')
 // Recover the affine displacement from each possible extreme reading pair.
 const x=(l:number,r:number)=>{const [a,b]=linear([[1,-40],[1,40]],[l,r]);return a+80*b}
 const extremes:number[]=[]
 for(const e of [-5,5])for(const L of [-3,3])for(const R of [-3,3])extremes.push(x(-10-e-L,20-e-R))
 v(x(-10,20),'35');v(min(...extremes),'24');v(max(...extremes),'46')
 v((max(...extremes)-min(...extremes))/2,'11')
 assert(max(...extremes)>45);claim('a concrete case outside')
}
{
 const {v}=test('mechatronics/02')
 let remaining=65,queue=0,t=0,when=0
 while(remaining&&t<1000){
  if(t%50===0)queue+=12
  if(t>=19){if(queue)queue--;else remaining--}
  if(remaining===8&&!when)when=t+1
  t++
 }
 assert(!remaining);v(t,'120');v(t-115,'5');v(65-8,'57');near(when,100)
}
{
 const {v}=test('mechatronics/03')
 const order=['00','01','11','10']
 const trace=['00','10','11','01','00']
 const motion=Array.from({length:7},(_,i)=>i-3).filter(n=>trace.every((s,i)=>order[(i*n+16)%4]===s))
 assert.equal(motion.length,2)
 const total=motion.map(n=>4*n*(trace.length-1)),speed=total.map(um=>um/1000/(4*100e-6))
 v(total[0],'-16');v(total[1],'48');v(speed[0],'-40');v(speed[1],'120')
 near(total.filter(y=>abs(y-49)<=3).length,1)
}
{
 const {v}=test('mechatronics/04')
 // Enumerate tenths of a mA, evaluating the code rule in integer microvolts.
 const code=(i:number,offset:number)=>floor((50*i+offset)/2000)
 const samples=Array.from({length:40001},(_,i)=>i-20000)
 const A=samples.filter(i=>code(i,1024000)===571), B=samples.filter(i=>code(i,1025000)===572)
 const common=A.filter(i=>B.includes(i))
 v(A[0]/10,'236');v((B.at(-1)!+1)/10,'242')
 v(common[0]/10,'238');v((common.at(-1)!+1)/10,'240')
 near(common.length,20)
}
{
 const {v}=test('mechatronics/05')
 // Remove the turnaround interval, enumerate all integral-microsecond delay splits.
 const wire=10550-10000-(10000-9850)
 const ds=Array.from({length:251},(_,i)=>i+100).filter(d=>wire-d>=100&&wire-d<=350)
 const gaps=ds.map(d=>10550-(wire-d)-10000),age=gaps.map(g=>13200-12000-g)
 v(min(...gaps)/1000,'0.250');v(max(...gaps)/1000,'0.450')
 v(min(...age)/1000,'0.750');v(max(...age)/1000,'0.950');v((13200-12000-(10550-wire/2-10000))/1000,'0.850')
 assert(min(...age)<900&&max(...age)>900)
}
{
 const {v}=test('mechatronics/06')
 const demand=(i:number)=>24*i-2*i**2-64
 const fast=bisect(demand,0,6),slow=bisect(demand,6,12)
 v(64/(.1*slow),'80');v(64/(.1*fast),'160')
 v(fast,'4');v(slow,'8');v(2*fast**2,'32');v(2*slow**2,'128')
 assert(fast<5&&slow>5)
}
{
 const {v}=test('mechatronics/07')
 // Relax an initially idle RL circuit, then integrate i²R directly for both polarities.
 const t=.002/2,half=t*log(2)
 const drive=(i:number,u:number,h:number)=>i*exp(-h/t)+u/2*(1-exp(-h/t))
 let i=0
 for(let j=0;j<50;j++)i=drive(drive(i,10,half),-10,half)
 const up=(h:number)=>drive(i,10,h),down=(h:number)=>drive(up(half),-10,h)
 near(down(half),i)
 near(integral(h=>up(h)+down(h),0,half),0)
 const loss=integral(h=>2*(up(h)**2+down(h)**2),0,half)/(2*half)
 v(up(half),'1.667');v(integral(up,0,half)/half,'0.1910');v(loss,'1.910');v(sqrt(loss/2),'0.977')
}
{
 const {v}=test('mechatronics/08')
 const pg=8*9.81*.4,pLoad=8*.4*.5,pRot=.002*(.4/.01)*(.5/.01)
 const waste=(pg-pLoad)*.25
 const mech=pLoad+pRot+waste-pg
 v(pg,'31.392');v(pLoad,'1.600');v(pRot,'4.000');v(waste,'7.448')
 v((pg-pLoad)/.4,'74.48');v(mech,'-18.344');v(mech/(.4/.01),'-0.4586')
}
{
 const {v}=test('mechatronics/09')
 // Reciprocal deceleration is affine in added inertia.
 const [p,q]=linear([[1,0],[1,.004]],[1/30,1/18])
 v(1/q,'0.180');v(p/q,'0.00600');v(-1/(p+q*.012),'-10');v((p/q+.012)*9,'0.162')
}
{
 const {v}=test('mechatronics/10')
 function trace(measured:boolean){
  let z=.5
  return [1,1,1,0].map((e,j)=>{
   const asked=e+z
   const limit=(u:number,a:number)=>max(-a,min(u,a))
   const soft=limit(asked,3),actual=limit(soft,j<3?1.2:3)
   z+=.4*e+.5*((measured?actual:soft)-asked)
   return {z,asked,actual}
  })
 }
 const hard=trace(true),local=trace(false)
 for(let j=0;j<3;j++)near(hard[j].actual,local[j].actual)
 v(local[2].asked,'2.30');v(local[3].actual,'1.70')
 v(hard[0].z,'0.75');v(hard[1].z,'0.875');v(hard[3].actual,'0.9375');v(1-hard[3].actual,'0.0625')
}
{
 const {v}=test('mechatronics/11')
 const dx=Array.from({length:5},(_,i)=>integral(u=>240*u*(1-u),i/5,(i+1)/5))
 near(sum(dx),40);near(dx[0],dx[4]);near(dx[1],dx[3])
 v(dx[0],'4.16');v(dx[1],'9.92');v(max(...dx),'11.84')
 v(sum(dx.slice(0,2)),'14.08');v(sum(dx.slice(0,3)),'25.92');v(11.9-max(...dx),'0.06')
}
{
 const {v}=test('mechatronics/12')
 const t=(i:number,first:number)=>(first+8*i)*1000/100
 const ok=(timeout:number)=>[4.7,5.3].every(x=>t(0,x)<timeout&&t(1,x)>=timeout)
 v(t(0,4.7),'47');v(t(0,5.3),'53');v(t(1,4.7),'127')
 assert(!ok(53)&&ok(53.001)&&ok(80)&&ok(127)&&!ok(127.001)&&!ok(130))
}
{
 const {v,claim}=test('mechatronics/13')
 const xs=Array.from({length:5001},(_,j)=>j/100)
 const valid=(x:number)=>[12,20,31].map((y,i)=>abs(y-x)<=[5,5,8][i])
 const possible=xs.filter(x=>valid(x).filter(Boolean).length>=2)
 const good=possible.filter(x=>x<=22),bad=possible.filter(x=>x>22)
 v(min(...good),'15');v(max(...good),'17');v(min(...bad),'23');v(max(...bad),'25')
 assert(possible.every(x=>valid(x)[1]));assert(!possible.includes(20))
 claim('B must be healthy')
}
{
 const {v}=test('mechatronics/14')
 // Integrate the tightest of three affine bounds to recover the longest possible move.
 const reach=(T:number,ms:number)=>{
  const a=(10-2)/4,b=(10+2)/4,V=.12/ms
  const points=[0,min(T,V/a),T*b/(a+b),max(0,T-V/b),T].sort((x,y)=>x-y)
  const lo=(t:number)=>min(a*t,V,b*(T-t))
  return sum(points.slice(1).map((u,j)=>(u-points[j])*(lo(u)+lo(points[j]))/2))
 }
 const duration=(ms:number)=>bisect(t=>reach(t,ms)-.12,.01,1)
 v(duration(.4),'0.525');v(duration(.35),'0.49286');v((.5-duration(.35))*1000,'7.14')
 v(reach(.5,.4),'0.1125');v(reach(.5,.35),'0.12245')
}


{
 const {v}=test('robotics/01')
 // Evaluate all integer-mm builds, including each extremal corner.
 const reach=Array.from({length:11},(_,i)=>445+i).flatMap(a=>Array.from({length:15},(_,j)=>{
  const b=253+j
  return [abs(a-b)+10,a+b-10] as const
 }))
 const lo=max(...reach.map(r=>r[0])),hi=min(...reach.map(r=>r[1]))
 v(lo,'212');v(hi,'688');v(lo-204,'8');v(hi-682,'6')
 v(hi-lo,'476');v(682-204-(hi-lo),'2')
 assert(reach.every(([L,H])=>H-L>=682-204))
}
{
 const {v}=test('robotics/02')
 // Simultaneous absolute point and wrist offsets from p and R^T p.
 const [x,y,a,b]=linear([[1,0,-1,0],[0,1,0,-1],[0,1,-1,0],[-1,0,0,-1]],[205,80,25,-220])
 v(x,'240');v(y,'60');v(a,'35');v(b,'-20');v(-x-a,'-275');v(-y-b,'-40')
}
{
 const {v}=test('robotics/03')
 let x=0,y=0,z=0
 for(let i=1;i<=4;i++){
  ;[x,y,z]=[150-y,50+x,z-3]
  if(i===2){
   v(x/2,'50');v(y/2,'100')
   v(x,'100');v(y,'200');v(z,'-6')
  }
 }
 near(x,0);near(y,0);v(z,'-12');v(z/(2*PI),'-1.910')
}
{
 const {v}=test('robotics/04')
 // Solve for the hit and the distance travelled by transforming it back into the pitching frame.
 const u=rad(-30)
 const [ray,z]=linear([[-1,-sin(u)],[0,cos(u)]],[300-400*cos(u),80-400*sin(u)])
 // R_y(u)^T (400,0,z) = (300+ray,0,80).
 assert(ray>0)
 v(600-ray*cos(u),'419.808');v(100+z+ray*sin(u),'319.282')
 v(z+100,'423.316');v(z+100-423,'0.316')
}
{
 const {v}=test('robotics/05')
 // Walk backward and forward using the orientation of each link at the upper elbow.
 const theta=(x:number)=>atan2(sqrt(300**2-(x/2)**2),x/2)*180/PI
 const bend=(x:number)=>atan2(-sqrt(300**2-(x/2)**2),x/2)*180/PI-theta(x)+360
 v(theta(-300),'120');v(theta(300),'60');v(bend(0),'180');v(bend(300),'240')
 v(bend(300)-360,'-120')
 for(let x=-300;x<=300;x+=2){
  const q=rad(theta(x)),w=rad(bend(x))
  assert(bend(x)>=110&&bend(x)<=250)
  near(300*(cos(q)+cos(q+w)),x)
  near(300*(sin(q)+sin(q+w)),0)
 }
}
{
 const {v}=test('robotics/06')
 // Differentiate the outer boundary x(y) by a rationalized second difference.
 const R=.4+.3,dy=.14*1e-5
 const a=2*.14**2/(R+sqrt(R*R-dy*dy))
 v(a,'0.0280');v(sqrt(a/R),'0.200')
 for(let i=-40;i<=40;i++){
  const u=i/20,w=(.14-.4*u)/.3
  assert(.4*u*u+.3*w*w>=a-1e-9)
 }
}
{
 const {v}=test('robotics/07')
 const f=(x:number)=>((.2*x-2.2)/.8)**2+((x-5.5)/2)**2
 const a=bisect(t=>f(t+.0001)-f(t-.0001),4,9)
 v(a,'6.60');v(a*.2,'1.32');v(a*.2-2.2,'-0.88')
 v((2.2-.8)/.2,'7');v(5.5+2,'7.5')
 const trial=7.2
 v(.2*trial,'1.44');v(.2*trial-2.2,'-0.76');v(trial-5.5,'1.70')
 assert(f(a)<f(trial))
}
{
 const {v}=test('robotics/08')
 const [L,R]=linear([[1,1],[-.03,.03]],[40,.6])
 const cost=(side:number)=>{
  // Search all nonnegative integer normal forces, checking exact constraints.
  for(let budget=0;budget<200;budget++)for(let n=0;n<=budget;n++)
   if(2*n-budget===side&&n*.5>=abs(L)-1e-11&&(budget-n)*.5>=abs(R)-1e-11)return budget
  throw Error('no trial')
 }
 v(L,'10');v(R,'30');v(cost(20),'140');v(cost(-20),'100')
 v(.5*(120-20)/2,'25');v(.5*(120+20)/2,'35')
}
{
 const {v}=test('robotics/09')
 // Unit angular accelerations at rest produce these point accelerations.
 const e=[0,.4],u=[-.2*sin(rad(60)),.2*cos(rad(60))],p=[u[0],.4+u[1]]
 const dot=(x:number[],y:number[])=>sum(x.map((z,i)=>z*y[i]))
 const M=[[dot(e,e)+2*dot(p,p),2*dot(p,u)],[2*dot(u,p),2*dot(u,u)]]
 const [a,b]=linear(M,[2,0])
 v(M[0][0],'0.720');v(M[0][1],'0.160');v(M[1][1],'0.080')
 v(a,'5.00');v(b,'-10.00');v(a+b,'-5.00')
 near(dot(u,p.map((z,i)=>z*a+u[i]*b)),0)
}
{
 const {v}=test('robotics/10')
 const E=.5*.8*.8**2,W=(1.4-.6)*.25
 v(E,'0.256');v(W,'0.200');v(E-W,'0.056')
 v(E/(1.4-.6),'0.320');v(E/(1.4-.6)-.25,'0.070');v(sqrt(W*2/.8),'0.7071')
}
{
 const {v}=test('robotics/11')
 // Finite segments split at wait/start and stop/wait transitions.
 const p=(t:number)=>max(-.6,min(.6,t*.5-.6))
 function clearance(d:number){
  const times=[0,d,2.4,d+2.4]
  return min(...times.slice(1).map((t,i)=>{
   const [x,y]=[p(times[i]),p(times[i]-d)]
   const u=p(t)-x,h=p(t-d)-y
   const r=max(0,min(1,-(x*u+y*h)/(u*u+h*h)))
   return hypot(x+r*u,y+r*h)
  }))
 }
 const threshold=bisect(d=>clearance(d)-.080-.050-.020,.05,1)
 v(threshold,'0.42426');v(ceil(1000*threshold),'425');v(clearance(.3),'0.1061')
 assert(clearance(.424)<.15&&clearance(.425)>.15)
}
{
 const {v}=test('robotics/12')
 // Simultaneous force balance and nonseparation.
 const [x,y,F]=linear([[20,0,.6],[0,80,.8],[.6,.8,-1/100]],[0,0,-.720])
 v(x,'-0.600');v(y,'-0.200');v(F,'20.0')
 v(-.8*x+.6*y,'0.360');v(-.6*x-.8*y,'0.520');v(F/100,'0.200')
 assert(-.8*x+.6*y>.30)
}
{
 const {v}=test('robotics/13')
 // Minimize speed via distance to the instantaneous center under both wheel bounds.
 function candidates(w:number){
  const a=[]
  for(let i=-840;i<=840;i++){
   const L=i/2000,R=L+.4*w
   if(abs(R)>.42+1e-12)continue
   const center=.2+L/w
   a.push({L,R,v:(L+R)/2,s:w*hypot(.15,.35-center)})
  }
  return a.sort((a,b)=>a.s-b.s)[0]
 }
 const A=candidates(.8),B=candidates(.75)
 v(A.v,'0.260');v(A.s,'0.12166');v(B.v,'0.2625');v(B.R,'0.4125');v(B.L,'0.1125')
 v(B.s,'0.1125');assert(A.s>.121&&B.s<.121)
}
{
 const {v}=test('robotics/14')
 // Moment of each mass times acceleration about each joint, evaluated in axes attached instantaneously to the shoulder.
 function evaluate(t:number){
  const omega=2*sin(2*t),alpha=4*cos(2*t)
  const [ex,ey]=[-.3*omega**2,.3*alpha]
  const [px,py]=[ex-.2*alpha,ey-.2*omega**2]
  return [.3*ey+2*(.3*py-.2*px),-2*.2*px]
 }
 const samples=Array.from({length:12001},(_,i)=>evaluate(i*PI/24000))
 const S=max(...samples.map(x=>abs(x[0]))),E=max(...samples.map(x=>abs(x[1])))
 v(S,'1.40');v(E,'0.5333');v(evaluate(PI/4)[1],'0.480');v(evaluate(PI/2)[1],'-0.320')
 assert(S<=1.5&&E<=.55)
 near(evaluate(Math.acos(1/3)/2)[1],E,1e-7)
}


{
 const {v}=test('fea/01')
 const eps=(y:number)=>(11.2+((y+5)/10)*(20.8-11.2))/80000
 const sigma=(y:number)=>eps(y)*200000
 const F=integral(y=>12*sigma(y),-5,5),M=integral(y=>12*y*sigma(y),-5,5)
 near(F,4800);v(M,'2400');v(M/F,'0.500')
 v(eps(0)*80000,'16.0');v(sigma(5),'52');v(sigma(-5),'28')
 v((eps(5)-eps(-5))/10,'0.000012');v(integral(y=>12*y*y,-5,5),'1000')
}
{
 const {v}=test('fea/02')
 // One Lagrange multiplier imposes the lever constraint.
 const [a,b,L]=linear([[40,0,2],[0,30,1],[2,1,0]],[32,-16,0])
 v(a,'0.400');v(b,'-0.800');v(-2*L,'-16');v(-L,'-8')
 v((32*a-16*b)/2,'12.8')
 near((32*a-16*b),40*a*a+30*b*b)
}
{
 const {v}=test('fea/03')
 // Compare a consistent one-element load to an explicit node on the collar.
 const left=1.2e6/100,right=1.2e6/300
 const [c,b]=linear([[left+right,-right],[-right,right]],[1200,0])
 const N=(x:number)=>x/400,fc=1200*N(100),u=fc*400/1.2e6
 v(b,'0.100');near(b,u);v(fc,'300');v(N(100)*u,'0.0250')
 v(.5*u*u*1.2e6/400,'15.0');v(.5*(left*c*c+right*(b-c)**2),'60.0')
 v(-left*c,'-1200')
}
{
 const {v}=test('fea/04')
 // Solve equilibrium and equal strains as two independent force equations.
 const ta=20e-6*50,tb=12e-6*50
 const [A,B]=linear([[1,1],[1/7e6,-1/14e6]],[0,tb-ta])
 v((ta+A/7e6)*400,'0.29333');v(A/1000,'-1.867');v(B/1000,'1.867')
 near(ta+A/7e6,tb+B/14e6);v((ta-tb)*400,'0.160')
}
{
 const {v}=test('fea/05')
 const n=[[1,0],[0,1],[.6,.8]]
 // Enumerate all independent sets. Discard a set if force signs disagree with its active ties.
 const admissible:number[][]=[]
 for(const mask of [3,5,6,7]){
  const active=n.filter((_,i)=>mask&(1<<i))
  const K=[0,1].map(i=>[0,1].map(j=>1000*sum(active.map(u=>u[i]*u[j]))))
  const [x,y]=linear(K,[30,120])
  if(mask===7){v(x,'-0.0042');v(y,'0.0744')}
  const ext=n.map(([a,b])=>a*x+b*y)
  if(ext.every((t,i)=>t>0===Boolean(mask&(1<<i))))admissible.push([x,y,...ext.map(t=>1000*max(0,t))])
 }
 assert.equal(admissible.length,1)
 const [x,y,Fx,Fy,Fd]=admissible[0]
 near(Fx,0);v(Fy,'80');v(Fd,'50');v(x,'-0.02333');v(y,'0.0800')
 v((x*30+y*120)/2,'4.45')
}
{
 const {v}=test('fea/06')
 const L=.8,r=.12,B=6000
 const K=[[20e6/L,0,0],[0,12*B/L**3,-6*B/L**2],[0,-6*B/L**2,4*B/L]]
 const [x,w,theta]=linear(K,[300,0,-300*r])
 const result=x-r*theta
 const flex=(K[1][1]*w*w+2*K[1][2]*w*theta+K[2][2]*theta**2)/2
 v(x*1e3,'0.0120');v(theta,'-0.00480');v(result*1e3,'0.588')
 v(x*x*K[0][0]/2,'0.0018');v(flex,'0.0864');v(.5*result*300,'0.0882')
 near(result/x,49)
}
{
 const {v}=test('fea/07')
 // Free contraction and series compliance of block and restraint.
 const free=-.30*(100+50)/150000*100
 const F=-free/(100/150000/400+1/600000)
 const z=free+100*F/150000/400
 v(z/100*1e6,'-150');v(F/400,'22.5');v(F,'9000');v(-z,'0.0150')
 v(free/100*1e6,'-300');v(-150000*free/100,'45')
}
{
 const {v}=test('fea/08')
 const evalTriangle=(size:number)=>{
  const xyz=[[0,0],[20*size,0],[20*size,10*size]].map(([x,y])=>[1,x,y])
  const [,ux,uy]=linear(xyz,xyz.map(([,x,y])=>-.0001*x*y))
  const [,vx]=linear(xyz,xyz.map(([,x])=>.0001*x*x/2))
  near(ux,0);return [uy,vx,(uy+vx)*60000]
 }
 const [a,b,t]=evalTriangle(1)
 v(a,'-0.00200');v(b,'0.00100');v(t,'-60.0');v(evalTriangle(.5)[2],'-30.0')
}
{
 const {v}=test('fea/09')
 // Reconstruct the isoparametric map and gradient solely from nodal values.
 const density=(xi:number,eta:number,taper=.5)=>{
  const A=[[0,0],[0,0]],b=[0,0]
  for(const r of [-1,1])for(const s of [-1,1]){
   const x=20*r*(1+s*taper),y=10*s,u=.02*r
   const grad=[r*(1+s*eta)/4,s*(1+r*xi)/4]
   for(const i of [0,1]){A[i][0]+=grad[i]*x;A[i][1]+=grad[i]*y;b[i]+=grad[i]*u}
  }
  const det=A[0][0]*A[1][1]-A[0][1]*A[1][0]
  assert(det>0)
  const [ex,gamma]=linear(A,b)
  return .5*2*(100000*ex**2+50000*gamma**2)*det
 }
 const exact=integral(y=>integral(x=>density(x,y),-1,1,8),-1,1)
 const grid=[-1/sqrt(3),1/sqrt(3)]
 const U=sum(grid.flatMap(x=>grid.map(y=>density(x,y))))
 v(exact,'102.537');v(U,'101.818');v(100*(1-U/exact),'0.701');v(4*density(0,0,0),'80')
}
{
 const {v}=test('fea/10')
 const n=[.6,.8],t=[-.8,.6]
 const side=(x:number,y:number,z:number,E:number)=>{
  const project=(d:number[])=>[d[0]*x+d[1]*z,d[1]*y+d[0]*z]
  const tr=project(n),u=project(t)
  const tt=t[0]*u[0]+t[1]*u[1]
  const strain=(t[0]**2*(x-.25*y)+t[1]**2*(y-.25*x)+2*t[0]*t[1]*1.25*z)/E
  return {tr,tt,strain}
 }
 const A=side(100,50,0,65000),B=side(151.2,78.8,-38.4,145000)
 near(A.tr[0],B.tr[0]);near(A.tr[1],B.tr[1]);near(A.strain,B.strain)
 v(B.tr[0],'60');v(B.tr[1],'40');v(A.strain,'0.00100')
 v(A.tt,'82');v(B.tt,'162');v((A.tt+B.tt)/2,'122');v(B.tt-A.tt,'80')
}
{
 const {v}=test('fea/11')
 // Advance the two degrees of freedom using a centered implicit time step.
 const C=[[4,2],[2,4]],K=[[1.5,-1.5],[-1.5,1.5]]
 const source=[12,0],initial=linear(C,source)
 v(initial[0],'4');v(initial[1],'-2')
 const dt=.2/1000
 const L=C.map((row,i)=>row.map((c,j)=>c+dt/2*K[i][j]))
 let T=[30,30]
 for(let n=0;n<1000;n++){
  const b=C.map((row,i)=>dt*source[i]+sum(row.map((c,j)=>T[j]*(c-dt/2*K[i][j]))))
  T=linear(L,b)
 }
 v(T[1],'29.682');v(sum(T)/2-30,'0.200');v(6*(sum(T)-60),'2.40')
 assert(T[1]<30)
}
{
 const {v}=test('fea/12')
 const f=(p:number)=>[sqrt(1e4-.5*p)/(2*PI),sqrt(22500-2*p)/(2*PI)]
 const crossing=bisect(p=>f(p)[0]-f(p)[1],0,10000)
 const pcrit=bisect(p=>(1e4-.5*p)*(22500-2*p),1,15000)
 v(crossing/1000,'8.333');v(f(0)[0],'15.92');v(f(10000)[0],'11.25');v(f(10000)[1],'7.96')
 v(pcrit/1000,'11.25');v(1e4-.5*pcrit,'4375')
}
{
 const {v}=test('fea/13')
 const residual=(u:number)=>100*u-(50+80*u)
 let x=0,delta=0
 for(let step=1;step<=9;step++){
  delta=-residual(x)/100
  if(step<9)assert(delta>=.10)
  x+=delta
 }
 assert(delta<.10&&x<2.2)
 v(delta,'0.08389');v(x,'2.16446');v(residual(x),'-6.711')
 v(x-residual(x)/100,'2.23156')
 const free=bisect(residual,0,4)
 v(free,'2.50');v(-residual(min(free,2.2)),'6')
}
{
 const {v}=test('fea/14')
 const pressure=(beta:number)=>10000/integral(x=>8*10*cos(x)**2,-beta,beta)
 const boundary=bisect(q=>pressure(rad(q))-90,45,90)
 near(integral(x=>8*10*cos(x)*sin(x),-PI/4,PI/4),0)
 v(pressure(PI/2),'79.58');v(pressure(PI/4),'97.25')
 v(boundary,'51.7124');v(pressure(rad(52)),'89.75');v(1e4/8/20,'62.5')
 assert(pressure(rad(51))>90)
}

for(const e of entries)assert(perWeek[id(e)]>=2,id(e)+' insufficient independent references')
assert.deepEqual(new Set(Object.keys(perWeek)),new Set(entries.map(id)))
assert(totals.comparisons>=entries.length)
})
