/** Numerically independent checks for the proposed eleven-subject expansion. */
import assert from 'node:assert/strict'

export const visible:Record<string,string[]>={
 'graphics/02':['(6,8)','(6,24)','8√13 mm'],
 'graphics/05':['-25\\ \\mathrm N','0<x<30','25, 25 and 50 N'],
 'graphics/13':['20.000','0.010 mm','9.970 mm'],

 'manufacture/02':['54/99','1.21','144 cm²'],
 'manufacture/05':['144\\ \\mathrm W','496\\ \\mathrm W','22.5%'],
 'manufacture/09':['0 to 2 g','p\\le0.015','196 g'],
 'controls/03':['u=0.40','y=0.12','No value'],
 'controls/05':['ab>32','8<a<16','24 − 32/ε','(s² + 4)'],
 'controls/10':['g=15','1.10','0.35 mm','0.05 mm'],
 'machine/03':['81\\ \\mathrm{N/mm}','53.44','0.495'],
 'machine/07':['50\\ \\mathrm{mm}','4400','(180,-140,-920)','−79,200 N·mm'],
 'machine/09':['2.4\\ \\mathrm s','384\\ \\mathrm J','192 J'],
 'fea/01':['−0.08 mm','−0.24 and −0.18 mm','150(-0.06)=-9'],
 'fea/07':['0.002','50\\ \\mathrm{MPa}','-10000','+10 kN'],
 'fea/13':['0.05\\ \\mathrm{mm}','u=0.36','36 N','24 N'],
 'mechatronics/03':['0.002','6.502 mm','8.500 mm'],
 'mechatronics/05':['170\\ \\mathrm{\\mu s}','17-2=15','0.936','359 μs'],
 'mechatronics/13':['[1014,1015]','−4, +4 and +11 μm','−11, −3 and +4 μm'],
 'practice/01':['673','rejects 18','USD 152'],
 'practice/05':['370\\ \\mathrm{USD}','USD 176','USD 88','USD 80'],
 'practice/11':['21.6','q=16','20.4 kg CO₂e'],
 'capstone1/02':['0.075','8000 equal cells','37.5%'],
 'capstone1/09':['0.25\\ \\mathrm{ms}','26\\ \\mathrm{\\mu m}','35 to 59 μm','3 μm too far'],
 'capstone1/13':['0.3487','28.43','29 B jobs','5.23%','4.71%'],
 'robotics/03':['w=-2','-0.0381','−0.20 + 0.20'],
 'robotics/07':['102.96','=99','10100.25','2 mm inward'],
 'robotics/11':['22.62','65\\ \\mathrm{mm}','3 mm'],
 'fracture/03':['19.9676','20.0011','4.51','22.09'],
 'fracture/07':['8000','32000','45,056 cycles'],
 'fracture/12':['89.46%','0.96770','60.65%','90.98%'],
 'capstone2/03':['0&1&2&3&0&1&2&0','Three waiting slots','a fourth slot'],
 'capstone2/04':['+50.98 to +79.02 μm','+199 μm','299.910 mm'],
 'capstone2/10':['c=96','82.67 μm','a = 2/3','82 μm'],
}

export function verify(){
 let count=0
 function check(value:number,expected:number,tol=2e-10*Math.max(1,Math.abs(expected))){
  assert(Number.isFinite(value)&&Math.abs(value-expected)<=tol,'Received '+value+', expected '+expected+' ± '+tol)
  count++
 }
 const {abs,min,max,PI,sin,cos,exp,log,hypot,sqrt}=Math
 const sum=(a:number[])=>a.reduce((a,b)=>a+b,0)
 const range=(n:number)=>Array.from({length:n},(_,i)=>i)

 // graphics/02. Reproject both right views into the supplied views.
 for(const [i,row] of [[[6,8],[30,24]],[[6,24],[30,8]]].entries()){
  check(row.filter(([y,z])=>y<12&&z>18).length,i)
  check(hypot(row[1][0]-row[0][0],row[0][1]-row[1][1]),8*sqrt(13))
  assert.deepEqual(row.map(p=>p[1]).sort((a,b)=>a-b),[8,24])
  assert.deepEqual(row.map(p=>p[0]),[6,30])
 }
 // graphics/05. Reconstruct the force and center of each candidate resultant.
 for(const [x,a,b,c] of [[45,-25,75,50],[15,25,25,50],[0,50,0,50],[30,0,50,50]]){
  check(a+b+c,100)
  check(60*b/(a+b+c),x)
  check(40*c/(a+b+c),20)
  assert.equal(min(a,b,c)>0,x>0&&x<30)
 }
 // graphics/13. Evaluate both probes separately in a full sweep.
 {
  const r=(deg:number)=>10+.030*cos(PI*deg/60)
  const sweep=range(360)
  check(max(...sweep.map(r)),10.030)
  check(min(...sweep.map(r)),9.970)
  check(r(0)-10.020,.010)
  check(max(...sweep.map(t=>abs(r(t)+r(t+180)-20))),0)
 }
 // manufacture/02. Count the mold contacts face by face.
 {
  const Ab=5*3*3,Ap=6*6+(6*6-3*3)+4*6*1.5
  check(Ab,45);check(Ap,99);check(Ab+Ap,144)
  check(3**3/Ab,.60);check((6*6*1.5)/Ap,6/11)
  check(((3**3*Ap)/(6*6*1.5*Ab))**2,1.21)
 }
 // manufacture/05. Project the resultant, then obtain each power independently.
 {
  const v=1.6,w=v/(4/3),phi=Math.atan(w/v)
  const drive=400*v,face=120*w,shear=(400*cos(phi)-120*sin(phi))*hypot(v,w)
  check(w,1.20);check(drive,640);check(shear,496);check(face,144);check(shear+face,drive)
  check(100*face/drive,22.5);check(400*cos(phi)*hypot(v,w),640)
  check(Math.tan(phi),3/4);check(hypot(v,w),2);check(shear/hypot(v,w),248)
 }
 // manufacture/09. Deduce wall porosity from independent choices of residue.
 {
  const p=(mass:number)=>1-(198-mass)/(5*40)
  check(p(0),.01);check(p(1),.015);check(p(2),.02)
  check(5*40*(1-p(2)),196);check(5*40*(1-p(0)),198)
  assert(p(4)>.02)
 }
 // controls/03. Test consistency by evaluating the original two-stage loop.
 {
  const residual=(u:number,r:number,a:number)=>2*(r-(.30-a*u))-u
  check(residual(.40,.32,.45),0);check(.30-.45*.40,.12)
  for(const u of [-4,0,.4,5]){check(residual(u,.32,.5),.04);check(residual(u,.30,.5),0)}
 }
 // controls/05. Leading Hurwitz minors and the two quadratic products.
 {
  for(const a of range(25)){
   const d2=4*6-a,d3=4*6*a-16*8-a*a
   assert.equal(d2>0&&d3>0,abs(a-12)<4)
   check(d3,-(a-8)*(a-16))
  }
  assert(24-32/1e-4<0)
  for(const [a,u,v] of [[8,2,4],[16,4,2]]){
   check(u+v,6);check(4*u,a);check(u*v,8)
  }
 }
 // controls/10. Test both closed-loop eigenvectors, then the physical velocity at each proposed hold.
 {
  for(const pole of [-3,-5]){
   const x=-pole,z=1
   check(-2*x-6*x+15*z,pole*x);check(-x,pole*z)
  }
  check(-2*.40+1.10-.30,0);check(-2*.35+1-.30,0);check(.40-.35,.05)
 }
 // machine/03. Solve for coil compression from the equality of the two restoring forces.
 {
  const k=(d:number)=>16*d**4
  const F=(d:number)=>k(d)*(64/(16+k(d)))
  check(k(1.5),81);check(F(1),32);check(F(1.5),53.44,.005)
  check(F(1)/k(1),2);check(F(1.5)/F(1)/1.5**3,48/97);check(48/97,.495,.0005)
  check(k(1.5)/k(1)/1.5**3,1.5)
 }
 // machine/07. Solve for displacement and rotation using unshifted coordinates and k=1.
 {
  const x=[0,40,80],k=[1,1,2]
  const a=sum(k),b=sum(k.map((v,i)=>v*x[i])),d=sum(k.map((v,i)=>v*x[i]**2))
  const F=-880,M=90*F,y=(F*d-M*b)/(a*d-b*b),theta=(M*a-F*b)/(a*d-b*b)
  const loads=k.map((v,i)=>v*(y+theta*x[i]))
  check(b/a,50);check(d-b*b/a,4400);check(M-b/a*F,-35200);check(theta,-8);check(y+theta*b/a,-220)
  loads.forEach((f,i)=>check(f,[180,-140,-920][i]))
  check(sum(loads),-880);check(sum(loads.map((v,i)=>v*x[i])),-79200)
 }
 // machine/09. Solve for speed matching, then integrate sliding power with midpoint samples.
 {
  const t=.12*(60+20)/4,w=(s:number)=>-20+s*4/.12
  const q=sum(range(80).map(i=>4*(60-w((i+.5)*t/80))*t/80))
  check(t,2.4);check(q/4,96);check(q,384);check(.06*(w(t)**2-w(0)**2),192);check(4*60*t,576)
 }

 // fea/01. Cross flexibility read directly in mm/N, separately from cross work.
 {
  const Ba=-.12/150,Ab=-.06/100
  check(Ba*100,-.08);check(Ba*300,-.24);check(Ab*300,-.18)
  check(-.06*150,-9);check(-.12*100,-12)
 }
 // fea/07. Principal stretches in a rotated basis give equal and opposite normal stresses.
 {
  const e=(x:number,y:number)=>(x*.001*y+y*.001*x)/(x*x+y*y)
  const s1=2*25000*e(1,1),s2=2*25000*e(1,-1)
  check(e(1,1)-e(1,-1),.002);check((s1-s2)/2,50)
  check(-100*2*(s1-s2)/2,-10000);check(100*2*(s1-s2)/2000,10)
  check(100*2*(s1+s2)/2,0)
 }
 // fea/13. The post-contact tangent follows from the two loading points, then remove series compliance.
 {
  const slope=(60-100*.30)/(.40-.30)
  const pad=1/(1/(slope-100)-1/400)
  const u=.30+(60-30)/(pad+100)
  check(pad,400);check((slope-100)*.1,20);check(20/pad,.05);check(20/400,.05);check(u,.36)
  check(100*u,36);check(pad*(u-.30),24);check(60-100*.35-pad*(.35-.3),5)
 }

 // mechatronics/03. Compute each candidate interval in integer micrometers, with an open upper bin edge.
 {
  const pitch=4000/(2*1000)
  const fit=(lo:number,hi:number)=>range(10).flatMap(n=>{
   const left=(n*1000+250)*pitch
   return left<=hi&&left+pitch>lo?[[n,max(lo,left),min(hi,left+pitch)]]:[]
  })
  check(pitch/1000,.002);assert.deepEqual(fit(6500,8500),[[3,6500,6502],[4,8500,8500]])
  assert.deepEqual(fit(7300,8700),[[4,8500,8502]])
 }
 // mechatronics/05. Enumerate nonpreemptible frame sizes and count wire time including a possible short last frame.
 {
  const us=(bytes:number)=>bytes*10/1e6*1e6
  const age=(n:number,after=0)=>us(n+2+12)-after+60
  const largest=max(...range(361).filter(n=>age(n)<=350))
  check(largest,15);check(us(12),120);check(us(largest+2),170);check(age(16,1),359)
  let total=5*us(12),packets=0
  for(let b=360;b>0;b-=largest){total+=us(min(b,largest)+2);packets++}
  check(packets,24);check(total/5000,.936)
 }
 // mechatronics/13. Test all candidate healthy pairs by their separation, then evaluate the possible truths.
 for(const a of [1002,1003]){
  const r=[a,1011,1018],errors=(x:number)=>r.map(v=>v-x)
  const sep=[[0,1],[0,2],[1,2]].map(([i,j])=>abs(r[i]-r[j])<=8)
  assert.deepEqual(sep,[a===1003,false,true])
  check(max(r[1],r[2])-4,1014);check(min(r[1],r[2])+4,1015)
  if(a===1003){assert.deepEqual(errors(1007),[-4,4,11]);assert.deepEqual(errors(1014),[-11,-3,4])}
 }

 // practice/01. Reprice each lot by the supplier units it displaces, then charge setup on the first.
 {
  let c=75*11,q=75
  range(4).forEach(i=>{
   const purchaseOffset=min(24,q)
   q-=purchaseOffset
   c+=180+(i===0?100:0)-11*purchaseOffset
   check(c,[841,757,673,820][i]);check(q,[51,27,3,0][i])
  })
  check(3*30,90);check(3*(30-24),18);check(3*24*11,792)
  check(3*180+100,640);check(825-673,152)
 }
 // practice/05. Enumerate all subsets at the future comparison date.
 {
  const worth=(mask:number,overlap:number)=>{
   const i=range(3).filter(k=>mask&(1<<k))
   const cost=sum(i.map(k=>[1200,900,1500][k]))
   const saving=sum(i.map(k=>[1716,1265,2145][k]))-((mask&3)===3?overlap:0)
   return cost>2100?null:saving-cost*1.1
  }
  assert.deepEqual(range(8).filter(i=>worth(i,264)!==null),[0,1,2,3,4])
  for(const i of range(5))check(worth(i,264)!/1.1,[0,360,250,370,450][i])
  check(worth(3,176)!,worth(4,0)!);check(worth(4,0)!-worth(3,264)!,88)
  check((worth(3,0)!-worth(4,0)!)/1.1,160);check(1716+1265-264,2717);check(2717-2145,572);check(600*1.1,660);check(88/1.1,80)
 }
 // practice/11. Count purchased energy independently in overlapping and non-overlapping hours.
 {
  const A=30*.40+60*.15
  const B=(coincident:number)=>36*.40+.15*(60-min(40,coincident))
  check(A,21);check(40-12,28);check(60-12,48);check(60-20,40);check(B(12),21.6);check(B(12)-A,.6)
  check(B(16),A);check(B(20),20.4);check(B(20)-A,-.6)
 }

 // capstone1/02. Scan all integer-micrometer phases, including the exact equal split.
 {
  const worst=(p:number)=>min(...range(p).map(x=>max(min(p-x,60),max(0,x+60-p))/p))
  check(60/100,.60);check(worst(100),.30);check(worst(80),.375);check(worst(75),.40)
  check(max(...range(41).map(i=>i+60).filter(p=>worst(p)>=.4)),75);check(600000/75,8000)
 }
 // capstone1/09. Midpoint quadrature integrates each constant-brightness segment exactly.
 {
  const times=range(40).map(i=>(i+.5)/100),light=times.map(t=>t<.2?1:3)
  const position=(x:number,t:number)=>x+60*(.15+t)
  const mean=(x:number)=>sum(times.map((t,i)=>light[i]*position(x,t)))/sum(light)
  check(mean(26),50);check(mean(29),53);check((mean(26)-26)/60-.15,.25)
  check(position(26,0),35);check(position(26,.4),59);check(position(26,.4)-position(26,0),24)
  check(position(26,.1),41);check(position(26,.3),53)
 }
 // capstone1/13. Exhaust the boundary scenarios separately. Check the minimum by repeated trials.
 {
  const worst=(n:number)=>max(.9**n,.9**90)
  check(worst(10),.3487,.00005)
  let p=1,n=0
  while(p>.05){p*=.9;n++}
  check(n,29);check(n-10,19);check(log(.05)/log(.9),28.43,.005)
  check(worst(n-1)*100,5.23,.005);check(worst(n)*100,4.71,.005)
  assert(worst(n)<=.05&&worst(n-1)>.05)
 }
 // robotics/03. Generate velocities from the proposed vector field, then test pitch at all three points.
 {
  const points=[[0,0,0],[.4,0,0],[0,.3,0]]
  const v=points.map(([x,y,z])=>[.1+z-.5*y,.5*x+2*z,-2*y-x])
  const obs=[[.1,0,0],[.1,.2,-.4],[-.05,0,-.6]]
  v.forEach((p,i)=>p.forEach((vi,j)=>check(vi,obs[i][j])))
  for(const [u,w,t]of v){
   check(-2*u+w+.5*t,-.2)
   check((-2*u+w+.5*t)/hypot(-2,1,.5)**2,-.0381,.00005)
  }
 }
 // robotics/07. Derive the chord foot from its direction and compare to the radial bound.
 {
  check(hypot(101,20),102.96,.005)
  check(hypot(99,20),101);check(99-101,-2)
  const t=-101*(-2)/(4+400)
  check(t,.5);check((101-2*t)**2+(20*t)**2,10100);check(100.5**2,10100.25)
  assert(hypot(100,10)<100.5)
  check(max(...range(21).map(y=>abs(hypot(sqrt(101**2-y*y),y)-101))),0)
 }
 // robotics/11. Project all four rotating corners directly at the extremum and around the quarter turn.
 {
  const x=(t:number)=>max(...[-60,60].flatMap(x=>[-25,25].map(y=>x*cos(t)-y*sin(t))))
  const t=Math.acos(12/13)
  check(sin(t),5/13);check(t*180/PI,22.62,.005)
  check(x(0),60);check(x(PI/2),25);check(x(t),65);check(68-x(t),3);check(68-(x(t)-1),4)
  assert(max(...range(901).map(i=>x(PI*i/1800)))<=65)
 }

 // fracture/03. Solve the squared criterion by Newton iteration, recovering K independently in mm.
 {
  const K=(d:number)=>(154+7*d)*sqrt(PI*d)/sqrt(1000)
  let d=4
  for(const _ of range(6))d-=((154+7*d)**2*d-400000/PI)/((154+7*d)*(154+21*d))
  check(K(d),20);assert(d>3.87&&d<3.88)
  check(K(1),9.02,.005);check(K(6),26.91,.005)
  check(K(3.87),19.9676,.00005);check(K(3.88),20.0011,.00005)
  const flat=400000/(168**2*PI)
  check(1.10+2/20,1.2);check(flat,4.51,.005);check(flat-d,.63,.005);check(K(4.51),22.09,.005)
 }
 // fracture/07. Integrate a depth-dependent example exactly one cycle at a time.
 // Take da/dN proportional to a^(3/2), normalize so a grows from 1 to 4 in 88000 low cycles.
 {
  const step=(a:number,factor:number)=>(1/sqrt(a)-factor**3/176000)**-2
  let a=1,cycles=0,high=0
  for(;a<4-1e-9&&cycles<33000;cycles++){
   const pulse=cycles%4===3
   if(pulse)high++
   a=step(a,pulse?2:1)
  }
  check(a,4,1e-9);check(high,8000);check(cycles,32000);check(cycles-high,24000);check(8*high,64000)
  check(cycles/4,8000);check(3+2**3,11);check(88000/((1+1+1+2)/4)**3,45056)
 }
 // fracture/12. Sum first-failure density times the spare survival probability at 100 midpoints.
 {
  const f=(t:number)=>exp(-t/200),T=100
  const bonus=sum(range(T).map(i=>.005*f(i+.5)*f(T-i-.5)))
  const R=(c:number)=>f(T)+c*bonus
  check(100*R(.95),89.46,.005);check(100*R(0),60.65,.005);check(100*R(1),90.98,.005)
  check((.9-R(0))/(R(1)-R(0)),.96770,.000005)
  assert(R(.96769)<.90&&R(.96770)>.90)
 }

 // capstone2/03. Discrete queue with explicit service order and admission peak.
 for(const direct of [true,false]){
  const q=new Set<number>(),waiting:number[]=[]
  let peak=0,next=0
  for(const id of [0,4,2,3,1,7,6,5]){
   if(direct&&id===next)next++
   else q.add(id)
   peak=max(peak,q.size)
   while(q.delete(next))next++
   waiting.push(q.size)
  }
  check(peak,direct?3:4);check(next,8)
  assert.deepEqual(waiting,[0,1,2,3,0,1,2,0])
 }
 // capstone2/04. Check both limiting lines via their original intercepts, then reject the false corner.
 {
  const err=(a:number,b:number,y:number)=>1000*((y-a)/b-350)
  const e=[.9998,1.0002].flatMap(b=>[350.091,350.099].map(y=>err(300.03-300*b,b,y)))
  check(Math.floor(100*min(...e))/100,50.98);check(Math.ceil(100*max(...e))/100,79.02)
  assert(max(...e.map(abs))<=80)
  check(300.03-300*1.0002,-.03);check(err(-.03,.9998,350.099),199,.5)
  check(-.03+300*.9998,299.910)
 }
 // capstone2/10. Use direct linear interpolation at each load extreme, then a grid sweep.
 {
  const line=(a:number,b:number)=>(1-a)*((1-b)*32+b*40)+a*((1-b)*52+b*72)
  const c=(80-line(.5,1))/.25
  const f=(a:number,b:number)=>line(a,b)+c*a*(1-a)
  check(c,96);check(line(.5,1),56);check(80-line(.5,1),24);check(f(1,1)-f(1,0)-f(0,1)+f(0,0),12)
  const grid=range(301).flatMap(i=>range(11).map(j=>[i/300,j/10,f(i/300,j/10)]))
  const [a,b,peak]=grid.reduce((p,q)=>p[2]>q[2]?p:q)
  check(a,2/3);check(b,1);check(peak,248/3);check(peak,82.67,.005)
  check(line(.75,1),64);check(f(.75,1)-line(.75,1),18);check(f(.75,1),82)
  assert(grid.every(([x,y,e])=>e>0&&e<=peak&&f(x,1)>=f(x,y)))
 }
 return count
}
