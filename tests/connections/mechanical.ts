// Pure independent references. First member is recall, second member is application.
// Numerical arrays preserve the order of the two instructor-authored slips. Choices are zero-based.
export type Proof={value:number,slips:number[]}|{correct:number}
export type PathProof=()=>[Proof,Proof]
function N(value:number,a:number,b:number):Proof{return {value,slips:[a,b]}}
function C(...options:boolean[]):Proof{
 if(options.length!==4||options.filter(Boolean).length!==1)throw Error('Expected a unique decision')
 return {correct:options.findIndex(Boolean)}
}
function root(f:(x:number)=>number,l:number,h:number){
 const sign=Math.sign(f(l))
 if(sign===0||sign!==-Math.sign(f(h)))throw Error('Root does not lie between the limits')
 for(let i=0;i<72;i++){
   const m=(l+h)/2
   if(Math.sign(f(m))===sign)l=m
   else h=m
 }
 return (l+h)/2
}
function area(f:(x:number)=>number,a:number,b:number,n=2048){
 const step=(b-a)/n
 let z=f(a)+f(b)
 for(let i=1;i<n;i++)z+=(i%2?4:2)*f(a+i*step)
 return z*step/3
}
export const proofs:Record<string,PathProof>={
 'physics1/statics':()=>{
   // Compute the two support normals using force balance and moment about the rear foot.
   const front=(bal:number,x:number,h:number,p:number)=>(720*.25-bal*x+h*p)/.50
   const rear=(bal:number,x:number,h:number,p:number)=>720-bal-front(bal,x,h,p)
   const reserve=(p:number)=>.36*(front(120,.25,.14,p)+rear(120,.25,.14,p))-p
   const slide=.36*(720-150),lift=root(p=>rear(150,.10,.60,p),0,400)
   if(root(p=>rear(150,.25,.60,p),0,400)<=slide)throw Error("Centered reference should slide first")
   return [N(reserve(180),reserve(0),.36*720-180),C(slide<lift,lift<slide&&front(150,.10,.60,lift)>0,front(150,.10,.60,lift)<=0,lift===slide)]
 },
 'statics/solids':()=>{
   // The left segment sees the support reaction and the drag up to the cut.
   const force=(p:number,q:number,x:number)=>p-.3*q+q*x
   const x=area(()=>force(4,20,0)/(200*180),0,360)
   const y=area(u=>force(4,20,u/1000)/(200*100),0,300)
   return [N(force(4.5,18,.1),force(4.5,18,0),force(4.5,18,.2)),N(x+y,Math.abs(x)+Math.abs(y),x+4*300/(200*100))]
 },
 'calc3/solids':()=>{
   const J=(a:number,b:number)=>area(r=>2*Math.PI*r*r*r,a,b)
   const f=100*J(8,10)/J(6,10)
   const twist=60*.4/(80e9*J(.006,.010))
   const stress=80e9*.010*twist/.4
   const s=stress<=55e6,t=twist<=Math.PI/180
   return [N(f,100*(100-64)/(100-36),100*J(8,10)/J(0,10)),C(!s&&!t,!s&&t,s&&!t,s&&t)]
 },
 'chemistry/materials':()=>{
   const prefactor=1.2e-9/Math.exp(-4000/500)
   const D=(t:number)=>prefactor*Math.exp(-4000/t)
   const ratio=D(550)/D(500)
   const flow=(t:number)=>3600e3*10/(.0008/(D(t)*.00024))
   return [N(ratio,1/ratio,Math.log(ratio)),N(flow(625),flow(500),flow(625)/10)]
 },
 'statics/materials':()=>{
   const angle=Math.atan2(.45,.6)
   const axial=(p:number)=>p/Math.sin(angle)
   const h=axial(1.80)*Math.cos(angle)
   const tie=(a:number,e:number,rho:number)=>({
     ok:axial(2400)<=Math.min(120e6*a,.0005*e*a/.75),
     mass:.75*a*rho
   })
   const a=tie(90e-6,70e9,2700),b=tie(36e-6,200e9,7800)
   return [N(.35-h,h-.35,-h),C(a.ok&&!b.ok,b.ok&&!a.ok,a.ok&&b.ok&&b.mass<a.mass,a.ok&&b.ok&&a.mass<b.mass)]
 },
 'solids/mechanisms':()=>{
   const momentA=(x:number)=>-600*.1/.3*x
   const turn=1000*area(x=>momentA(x)/3000,0,.30)
   const tilt=-.0015*100
   const bend=1000*area(x=>(.1-x)*(-450*(.1-x))/3000,0,.1)
   return [N(turn,momentA(.3)*.3/3,-turn),N(tilt+bend,bend,tilt)]
 },
 'materials/mechanisms':()=>{
   const min=20-70,max=20+70,range=max-min,ratio=min/max
   const hours=(rpm:number)=>root(t=>t*rpm*60/1.08e6-.60,0,100)
   return [C(range===140&&ratio===-5/9,range===70&&ratio===-5/9,range===140&&ratio===5/9,range===70&&ratio===5/9),N(hours(1200-900),hours(1200),hours(1200+900))]
 },
 'dynamics/mechanisms':()=>{
   const position=(t:number,w:number,a:number)=>{const angle=w*t+.5*a*t*t;return angle*(.025-.009*angle)}
   const acc=(w:number,a:number,h:number)=>(position(h,w,a)+position(-h,w,a))/(h*h)
   const at=(w:number,a:number)=>(4*acc(w,a,.0001)-acc(w,a,.0002))/3
   const force=4*at(30,0)+45
   const power=force*30*.025,torque=power/30
   if(Math.abs(Math.abs(torque)-.495)>1e-8)throw Error('Torque magnitude')
   return [N(at(20,400),.025*400,.025*400-.009*20**2),C(force>0&&torque>0,force>0&&torque<0,force<0&&torque>0,force<0&&torque<0)]
 },
 'materials/manufacture':()=>{
   const f=16500,initial=75,volume=initial*20
   const current=volume/16
   const peak=225*volume/12
   const work=area(h=>170*volume/h,12,20)
   const p=peak<=29000,e=work<=120000
   return [N(-f/current,-f/initial,f/current),C(p&&e,p&&!e,!p&&e,!p&&!e)]
 },
 'graphics/manufacture':()=>{
   const locate=(a:number,b:number)=>a+(b-a)*300/200
   const second=root(y=>locate(10,y)-25,0,50)
   const worst=Math.max(...[-10,10].flatMap(a=>[-10,10].map(b=>Math.abs(locate(a,b)))))
   return [N(second,second-10,25*200/300),N(60-worst-6,60-10-6,60-worst)]
 },
 'statistics/manufacture':()=>{
   // For a single tray every off-diagonal covariance is nonzero.
   const sd=(n:number,shared:boolean)=>Math.sqrt((n*(6**2+8**2)+(shared?n*(n-1)*6**2:0))/(n*n))
   const single=14>3*sd(16,true),separate=14>3*sd(16,false)
   return [N(sd(4,true),sd(4,false),8/Math.sqrt(4)),C(!single&&separate,single&&!separate,single&&separate,!single&&!separate)]
 },
 'mechanisms/machine':()=>{
   const share=(a:number,b:number)=>100*b*2.4**3/(a*1.2**3+b*2.4**3)
   const need=(p:number)=>p*Math.cbrt(1200*60*2000/1e6)
   const a=12>=need(6*(500-300)/500),b=21.6>=need(6*300/500)
   return [N(share(9000,1500),100/7,share(10,5)),C(a&&b,a&&!b,!a&&b,!a&&!b)]
 },
 'manufacture/machine':()=>{
   const bond=(fraction:number)=>2880/(24*75*fraction)
   // Solve moment balance on the two complete welds, retaining the direct force separately.
   const w=root(w=>[-20,20].reduce((s,x)=>s+area(y=>3*(x*(-10+w*x)+w*y*y),-30,30),0)+3600*30,-2,2)
   const peak=Math.max(...[-20,20].flatMap(x=>[-30,30].map(y=>Math.hypot(-w*y,-10+w*x))))
   return [N(bond(.80),bond(1),bond(.20)),N(peak,10,Math.abs(-10+w*20))]
 },
 'measure/machine':()=>{
   const individual=.5**2+.3**2,covariance=.3**2
   const lower=101.2-1.3,upper=101.2+1.3,isMoving=[false,true,true,true]
   return [N(Math.sqrt(2*individual+2*covariance),Math.sqrt(2*individual),Math.hypot(.5,.5)),
     C(isMoving[0]&&99+.6<=102,isMoving[1]&&lower<=102&&upper>102,isMoving[2]&&lower>102,isMoving[3]&&upper<=102)]
 },
 'numerical/fea':()=>{
   const q=(x:number)=>-60+(380/.40)*x-(180/.16)*x*x
   const load=area(q,0,.80)
   const g=(x:number)=>240*(3*(x/.8)**2-1)
   const left=area(x=>(1-x/.8)*g(x),0,.8)
   const right=area(x=>x/.8*g(x),0,.8)
   const pair=(a:number,b:number)=>Math.abs(left-a)+Math.abs(right-b)<1e-9
   return [N(load,.20*(-60+280-20),(.80/3)*(-60+140-20)),C(pair(48,48),pair(0,0),pair(48,-48),pair(-48,48))]
 },
 'solids/fea':()=>{
   const angle=Math.atan2(4,3)
   const axial=20+30*Math.cos(2*angle)
   const shear=20*Math.sin(2*angle)
   const edge=(x:number,y:number)=>area(s=>Math.hypot(x,y)*(1-s/50)*3,0,50)
   const jump=edge(.8*15,.6*15)
   return [N(axial+shear,axial,axial+shear/2),N(jump,2*jump,edge(2*40*.6+.8*15,2*10*.8+.6*15))]
 },
 'machine/capstone1':()=>{
   const difference=Math.max(...[-30,30].flatMap(b=>[-8,8].flatMap(x=>[-12,12].map(y=>Math.abs((b+x)-(b+y))))))
   const distance=(e:number)=>root(x=>e+.35*x-52,0,180)
   return [C(difference===20,difference===80,difference===50,difference===4),N(distance(24),distance(0),distance(15))]
 },
 'heat/capstone1':()=>{
   const g=root(g=>18*Math.exp(-27*g/18)-6,0,2)
   const step=(v:number,t:number,p:number)=>v*Math.exp(-.9*t/18)+p/.9*(1-Math.exp(-.9*t/18))
   let peak=0
   for(let i=0;i<80;i++)peak=step(step(peak,14,0),6,18)
   return [N(g,18/27,(18-6)/27),N(peak,step(0,6,18),18*6/20/.9)]
 },
 'controls/capstone1':()=>{
   const trace=(delay:boolean,limit:number)=>{
     let x=0,held=0
     for(let i=0;i<4;i++){
       const v=Math.min(limit,Math.max(-limit,5*(1.10-x)))
       x+=.10*(delay?held:v)
       held=v
     }
     return 1.10-x
   }
   // Two witness data sets giving the same signed mean. Retuning would change the controller under test.
   const means=[.02,-.03,.04,-.01]
   const pass=(errors:number[])=>errors.every(x=>Math.abs(x)<=.16)
   const allGood=means.flatMap(x=>[x,x])
   const alsoPossible=means.flatMap(x=>[x+.18,x-.18])
   const compatible=(errors:number[])=>means.every((x,i)=>Math.abs(x-(errors[2*i]+errors[2*i+1])/2)<1e-10)
   const hasPass=compatible(allGood)&&pass(allGood)
   const hasViolation=compatible(alsoPossible)&&!pass(alsoPossible)
   const controllerMatches=(old:number,current:number)=>old===current
   return [N(trace(true,4),trace(false,4),trace(true,Infinity)),
     C(!hasViolation,!hasPass,hasPass&&hasViolation,controllerMatches(5,6))]
 },
 'machine/fracture':()=>{
   const bolt=(p:number)=>Math.max(p,8+.25*p)
   const swing=bolt(14)-bolt(4)
   const peak=(a:number)=>root(p=>1000*p/a-350,0,50)
   return [N(swing/2,.25*(14-4)/2,swing),N(Math.max(...[40,42,44].map(peak)),peak(40),peak(42))]
 },
 'statistics/fracture':()=>{
   const density=(t:number)=>2*t/600**2
   const age=(lo:number)=>root(t=>area(density,lo,t)-area(density,t,600),lo,600)
   const lifetimes=[[0,100,1],[0,300,1],[0,240,0],[0,400,0],[200,300,1],[200,420,0]]
   const estimate=(immediate:boolean,ignoreCensor:boolean)=>[100,300].reduce((s,t)=>{
     const risk=lifetimes.filter(([enter,end,failed])=>(immediate||enter<t)&&(end>=t||(!failed&&ignoreCensor)))
     const deaths=risk.filter(([,end,failed])=>end===t&&failed).length
     return s*(risk.length-deaths)/risk.length
   },100)
   return [N(age(200),age(0),age(200)-200),N(estimate(false,false),estimate(true,false),estimate(false,true))]
 },
 'materials/fracture':()=>{
   const stress=(mm:number,y:number)=>root(s=>s*y*Math.sqrt(Math.PI*mm/1000)-22,0,500)
   const yieldLength=root(r=>24/Math.sqrt(2*Math.PI*r/1000)-480,.001,10)
   const a=yieldLength<=20/2*.05,b=yieldLength<=6*.05
   return [N(stress(6,1.06),stress(12,1.06),stress(6,1)),C(a&&b,a&&!b,!a&&b,!a&&!b)]
 },
}
