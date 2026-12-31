import {test as suite} from 'node:test'
import assert from 'node:assert/strict'
import {examples} from './load'

suite('Statics, mechanics of materials, dynamics and mechanisms · recompute the third worked example in every week',async()=>{
const subjects=["statics","solids","dynamics","mechanisms"]
const rows=await examples(subjects,3)
const solutions=new Map(rows.map(({course,week,example:e})=>[course+'/'+week,e.steps.flatMap(s=>[s.text,s.math]).concat(e.check).join('\n')]))
let proofs=0,anchors=0
const {sin,cos,tan,asin,acos,atan2,atan,exp,log,sqrt,PI,hypot,abs,min,max}=Math
const rad=(angle:number)=>angle*PI/180,deg=(angle:number)=>angle*180/PI
const close=(a:number,b:number,tol=1e-9)=>{
  proofs++
  assert(Number.isFinite(a)&&abs(a-b)<=tol,`${a} vs ${b} within ${tol}`)
}
function vec(g:number[],e:number[],tol=1e-9){
  assert.equal(g.length,e.length)
  g.forEach((x,i)=>close(x,e[i],tol))
}
const dot=(u:number[],v:number[])=>u.reduce((q,x,i)=>q+x*v[i],0)
const cross=([a,b,c]:number[],[d,e,f]:number[])=>[b*f-c*e,c*d-a*f,a*e-b*d]
const add=(...vectors:number[][])=>vectors[0].map((_,j)=>vectors.reduce((s,v)=>s+v[j],0))
const scale=(c:number,v:number[])=>v.map(x=>x*c)
function integrate(f:(x:number)=>number,a:number,b:number,n=1200){
  const h=(b-a)/n
  let total=0
  for(let i=0;i<n;i++){
    const left=a+i*h
    total+=f(left)+4*f(left+h/2)+f(left+h)
  }
  return total*h/6
}
function rootOf(f:(x:number)=>number,l:number,h:number){
  const s=Math.sign(f(l));assert(s!==0&&Math.sign(f(h))===-s)
  for(let k=0;k<64;k++){
    const m=(l+h)/2
    if(Math.sign(f(m))===s)l=m
    else h=m
  }
  return (l+h)/2
}
const done=new Set<string>()
function exercise(key:string,literal:string[],proof:()=>void){
  const sentence=solutions.get(key)
  assert(sentence&&!done.has(key),key)
  done.add(key)
  for(const word of literal){assert(sentence.includes(word),key+' • '+word);anchors++}
  const count=proofs
  try{proof()}catch(err){console.error(key);throw err}
  assert(proofs>=count+2&&new Set(literal).size>=2,key)
}
const S=(w:string,a:string[],proof:()=>void)=>exercise('statics/'+w,a,proof)
const B=(w:string,a:string[],proof:()=>void)=>exercise('solids/'+w,a,proof)
const D=(w:string,a:string[],proof:()=>void)=>exercise('dynamics/'+w,a,proof)
const M=(w:string,a:string[],proof:()=>void)=>exercise('mechanisms/'+w,a,proof)

S('01',['900,300,450','1050','(2, 2, 2) m','1 m apart'],()=>{
  const u=[4,4,2],v=[4,-4,2]
  const F=add(scale(900/hypot(...u),u),scale(450/hypot(...v),v))
  vec(F,[900,300,450]);close(hypot(...F),1050)
  vec(scale(.5,u),[2,2,1]);vec(add([0,4,1],scale(.5,v)),[2,2,2])
  assert(dot([0,4,1],cross(u,v))!==0)
})
S('02',['400\\ \\mathrm N','3.75','6.25','(2.25, −3.00) m'],()=>{
  const pulls=[[-2.25,3],[3.75,5]]
  vec(pulls.map(v=>hypot(...v)),[3.75,6.25])
  vec(add(...pulls.map(v=>scale(400/hypot(...v),v)),[0,-640]),[0,0])
})
S('03',['0.12 m','0.05 m','-12.6','+2.0 N·m','200 N²·m'],()=>{
  const f=[60,-80,100],r=[.12,.05,.25],measured=[25,3,-10.6]
  const twist=dot(f,measured)/100
  close(twist,2);close(dot(f,measured),200);close(cross(r,f)[2],-12.6)
  vec(add(cross(r,f),[0,0,twist]),measured)
})
S('04',['80\\le P\\le400','240 N','(200, 220) N'],()=>{
  for(const [H,P] of [[-200,80],[0,240],[200,400]]){
    const pin=[-H,300-P]
    close(.4*pin[0]-.3*pin[1]-.1*300+.2*P,0)
    close(.4*H+.4*300-.5*P,0)
    if(P===80)vec(pin,[200,220])
  }
})
S('05',['−6 N·m','20 mm','96.05 N','141.5 N'],()=>{
  const F=[-120,0,-600],A=[60,75,600],B=[60,-75,0]
  vec(add(A,B,F),[0,0,0]);vec(add(cross([.02,.05,.3],F),cross([0,0,.4],B),[0,0,-6]),[0,0,0])
  close(hypot(60,75),96.05,.005);close(hypot(120,75),141.5,.05)
  for(let i=0;i<=600;i++)assert(max(hypot(30+i*.15,75),hypot(90-i*.15,75))>=hypot(60,75)-1e-12)
})
S('06',['0.300','0.400','4/3 m','0.100 kN·m'],()=>{
  const pressure=(z:number)=>10*(1.18-z)-13*(1-z)
  const force=integrate(pressure,0,1),moment=integrate(z=>z*pressure(z),0,1)
  vec([force,moment,moment/force,moment-force],[.3,.4,4/3,.1])
  close(integrate(pressure,0,.4),-.24);close(integrate(pressure,.4,1),.54)
})
S('07',['5.25 and 0.75 kN','3.75 kN','−3.75 kN','3 kN compression'],()=>{
  // Use a whole-body moment to infer BC directly, then take joint C.
  for(const p of [-3,3]){
    const B=(4*3+3*p)/4,T=(B-3)*5/3
    close(B,p>0?5.25:.75);close(T,p>0?3.75:-3.75)
    close(.8*T,p);close(3+.6*T,B)
  }
})
S('08',['350','24\\le x','26.963','288 N'],()=>{
  const C=(x:number)=>168*100/(2*x),F=(x:number)=>C(x)*sqrt(1-(x/100)**2)
  close(C(24),350);close(rootOf(x=>F(x)-300,24,28),26.963,.0005)
  close(F(28),288);close(C(28),300)
})
S('09',['-1.00','-6.00','0.400','+2.40 kN·m'],()=>{
  vec(add([-.5,4],[1.50,2],[-1,-6]),[0,0])
  for(const [offset,m] of [[.4,0],[.8,2.4]])close(-1+.40-1.5*4+(1.5-offset)*6+m,0)
})
S('10',['1.243','3.088','2(3 − a)²'],()=>{
  const M=(a:number,x:number)=>12*max(0,x-a)+12*max(0,x-(6-a))-2*x*x
  const a=rootOf(x=>M(x,x)+M(x,3),0,1.5)
  close(a,1.243,.0005);close(M(a,3),3.088,.0005);close(M(a,6),0)
  close(M(a,3)-M(a,a),2*(3-a)**2)
  for(let i=0;i<=300;i++){
    const x=i/100;assert(max(abs(M(x,x)),abs(M(x,3)))>=M(a,3)-1e-12)
    assert(abs(M(a,2*x))<=M(a,3)+1e-12)
  }
})
S('11',['190\\ \\mathrm N','10\\le T\\le45','(45, 30) N'],()=>{
  for(const [p,t,f] of [[190,45,100],[120,10,100],[120,45,30]]){
    const q=t
    close(t+q+f-p,0);close(t-q,0)
    assert(q<=.30*150&&f<=.20*(150+350))
  }
})
S('12',['149.81','187.45','140 N','3.003'],()=>{
  close(rootOf(x=>log(240/x)-.3*PI/2,130,170),149.81,.005)
  close(rootOf(x=>log(x/100)-.2*PI,170,210),187.45,.005)
  assert(log(240/140)>.3*PI/2&&log(240/160)<.3*PI/2)
  close(exp(.2*PI),1.8745,.00005);close(exp(.15*PI),1.6020,.00005)
  close(exp(.35*PI),3.003,.0005)
})
S('13',['37 cm⁴','56.31°','2331 cm⁸'],()=>{
  const moment=(t:number)=>55*cos(t)**2+45*sin(t)**2-24*sin(t)*cos(t)
  close(moment(PI/4),38)
  const theta=atan(1.5)
  close(deg(theta),56.31,.005);close(moment(theta),37);close(moment(theta+PI/2),63)
  close(55*45-12**2,2331)
})
S('14',['36.87°','143.13°','0.090','−8 N·m'],()=>{
  const U=(x:number)=>400*.05*(1-cos(x))-12*x,h=1e-4
  for(const [angle,y,k] of [[36.87,.01,12],[143.13,.09,-12]]){
    const a=rootOf(x=>12-20*sin(x),rad(angle-1),rad(angle+1))
    close(deg(a),angle,.005);close(.05*(1-cos(a)),y)
    close((U(a+h)-U(a-h))/(2*h),0,1e-6)
    assert(k*(U(a+h)+U(a-h)-2*U(a))>0)
  }
  close(12-20*sin(PI/2),-8);assert(20-20*sin(PI/2+.1)>0)
})

B('01',['C=75','150\\ \\mathrm{MPa}','9 kN','3 kN'],()=>{
  const stress=(y:number)=>75*(1+(y/15)**2)
  close(4*integrate(stress,-15,15),12000)
  close(4*integrate(y=>y*(stress(y)-100),-15,15),0)
  close(stress(15),150)
  close(4*integrate(y=>stress(y)-75,-15,15),3000)
  assert(stress(15)>125&&100<125)
})
B('02',['=80\\ \\mathrm N','80.301 N','2.75 J','3.00 J','60 N'],()=>{
  const force=(u:number)=>500*(1000*u/100+2e6*(u/100)**3)
  close(force(1),6000)
  close(force(1.01)-force(1),80.301)
  close((force(1.00001)-force(.99999))*500,80,1e-7)
  close(.01*force(1),60)
  close(integrate(force,0,1)*.001,2.75)
  close(force(1)*.0005,3)
})
B('03',['0.288 mm','+0.160 mm','+0.208 mm','+0.368 mm'],()=>{
  for(const [dTB,x] of [[30,.16],[25,.208]]){
    const end=.368
    const Fa=2e7*(end/800-12e-6*30)
    const Fb=1e7*((end-x)/400-24e-6*dTB)
    close(Fa,2000);close(Fb,-2000);close(Fa+Fb,0)
  }
  close(800*12e-6*30,.288);close(400*24e-6*30,.288)
})
B('04',['100\\ \\mathrm{kN/mm}','0.180','10.8 kN','0.250 mm','7 kN'],()=>{
  const load=(u:number)=>60*u+100*max(0,u-.18)
  vec([.1,.2,.3,.18].map(load),[6,14,30,10.8])
  const u=rootOf(x=>load(x)-22,0,1)
  close(u,.25);close(22-60*u,7)
})
B('05',['29.47','2605.76','7.68 mrad','10.23 mrad','4/3'],()=>{
  const J=integrate(r=>2*PI*r**3,0,.012),K=80e9*J
  const t=(x:number)=>120*(1-x)-40
  const phi=(u:number)=>integrate(t,0,u)*1000/K
  const peak=rootOf(t,0,1)
  close(K,2605.76,.005);close(peak,2/3)
  close(max(abs(t(0)),abs(t(1)))*.012/J/1e6,29.47,.005)
  close(phi(1),7.68,.005);close(phi(peak),10.23,.005)
  close(phi(peak)/phi(1),4/3);assert(phi(1)<9&&9<phi(peak))
})
B('06',['42000','-12600','−42 MPa','−12.6 kN'],()=>{
  const f=(y:number,dt=10)=>70000*(-100e-6-30e-6*y-20e-6*dt)
  vec([f(-10),f(10)],[0,-42])
  close(30*integrate(y=>f(y),-10,10),-12600)
  for(const t of [-30,0,10,18]){
    close(-30*integrate(y=>y*f(y,t),-10,10),42000)
  }
  close(30*integrate(y=>f(y,0),-10,10),-4200)
})
B('07',['15 MPa','20 MPa','6.325 mm','6000π N'],()=>{
  const I=integrate(t=>(20*sin(t))**2*800*cos(t)**2,-PI/2,PI/2)
  const tau=(y:number)=>6000*PI*integrate(t=>20*sin(t)*800*cos(t)**2,asin(y/20),PI/2)/(I*2*sqrt(400-y*y))
  close(tau(0),20)
  const y=rootOf(z=>tau(z)-18,0,10)
  close(y,6.325,.0005);close(tau(-y),18)
  close(integrate(t=>20*cos(t)**2*800*cos(t)**2,-PI/2,PI/2),6000*PI)
})
B('08',['1.20 mm','360\\ \\mathrm N','0.825 mm','0.075 mm','+0.0036'],()=>{
  // Symmetry fixes the slope at x=1. Integrate from that point, imposing v(0)=0.
  const v=(x:number,p:number)=>1000*integrate(t=>-min(x,t)*(p*t/1e5-12e-6*10/.05),0,1)
  const p=rootOf(P=>v(1,P),0,1000)
  close(v(1,0),1.2);close(p,360)
  close(v(.5,0),.900);close(v(.5,0)-v(.5,p),.825);close(v(.5,p),.075)
  close(p*.5/50000,.0036)
})
B('09',['0.2083 mm','0.3000 mm','−0.0917 mm','0.001 rad'],()=>{
  // Independent rigid-arm displacement from curvature and twist.
  const bend=integrate(x=>100*(.5-x)**2/20000,0,.5)
  close(1000*bend,.2083,.00005)
  for(const [load,probe] of [[.3,-.2],[-.2,.3]]){
    const phi=100*load*.5/10000
    close(1000*probe*phi,-.30)
    close(1000*(bend+probe*phi),-.0917,.00005)
  }
  close(.2*100*.5/10000,.001)
})
B('10',['=52','s=30','-20\\quad','60² + 20²'],()=>{
  const n=[.6,.8],m=[-.8,.6]
  close(dot([60,20],n),52)
  const t=add(scale(60,n),scale(-20,m))
  vec(t,[52,36]);close(dot(t,t),60**2+20**2)
  close((t[1]-.6*20)/.8,30)
})
B('11',['200\\sqrt3','346.4 microstrain','15°','−100 microstrain'],()=>{
  // Reproject a diagonal tensor through its eigenframe at each actual grid.
  const s=200*sqrt(3)
  const read=(d:number)=>200+s*(cos(rad(d-15))**2-sin(rad(d-15))**2)
  vec([0,60,120,90].map(read),[500,200,-100,-100])
  close(read(15)-200,346.4,.05);close(read(15)+read(105),400)
  close(read(45)-read(135),s)
})
B('12',['68.8 MPa','+23.4 MPa','40.0 MPa','−15.0 MPa','1825 MPa²'],()=>{
  const axial=2*PI*160**2/(320*PI*4),hoop=2*320/8
  for(const d of [1,-1]){
    const shear=d*3072e3*PI/(320*PI*4*160)
    for(const s of [1,-1]){
      const force=add(scale(.8,[axial,shear]),scale(.6*s,[shear,hoop]))
      const normal=dot(force,[.8,.6*s]),tangent=dot(force,[-.6*s,.8])
      vec([normal,tangent],s===d?[68.8,d*23.4]:[40,-d*15])
      assert.equal(normal<=55&&abs(tangent)<=18,s!==d)
      if(s!==d)close(dot(force,force),1825)
    }
  }
})
B('13',['105 MPa','1.022','90 to 120 MPa','60 MPa','150 MPa'],()=>{
  // Compare amplitudes to the remaining allowable stress rather than solving the expanded index.
  const spare=(s:number)=>90*(1-(210+s)/900)-(210-s)/2
  const b=rootOf(x=>min(spare(x-15),spare(x+15)),15,195)
  close(b,105);vec([b-15,b+15],[90,120]);assert(210<260)
  close(1-spare(85)/90,1.022,.0005);assert(spare(85)<0)
  vec([(210-90)/2,(210+90)/2],[60,150])
})
B('14',['40 kN','1.20 mm','1.991 mm','−0.294 mm','0.849 mm'],()=>{
  const v=(x:number)=>1.2*sin(PI*x)+8*sin(2*PI*x)/7
  // Differentiate the displayed shape and fit the unloaded bow in pin coordinates x/L.
  const bow=(x:number)=>.6*sin(PI*x)+sin(2*PI*x),h=1e-4
  const delta=(x:number)=>v(x)-bow(x)
  for(const x of [.25,.5,.75,.93]){
    close(10/(PI*PI)*(delta(x+h)-2*delta(x)+delta(x-h))/h**2+5*v(x),0,1e-6)
  }
  close(v(.5),1.2);close(v(.25),1.991,.0005);close(v(.75),-.294,.0005)
  close((v(.25)+v(.75))/2,.849,.0005);assert(v(.5)<1.8&&v(.25)>1.8)
})


D('01',['(0.50, 0) m/s','(0, −0.20) m/s²','0.25t²','0.09t²'],()=>{
  // Check each proposed tip velocity/acceleration against its own axial rate.
  const v=[.5,0],a=[0,-.2]
  for(const s of [1,-1]){
    const r=[s*.6,.8],l=hypot(...r),ld=dot(v,r)/l
    close(l,1);close(ld,.3*s)
    close((dot(v,v)+dot(a,r)-ld**2)/l,0)
    close(dot(v,v)-ld**2,.25-.09)
  }
})
D('02',['−6.4 N','+6.4 N','12.8','zero heading change'],()=>{
  const heading=(t:number)=>integrate(s=>.025*s,-2,4*t,32)
  const a=(t:number)=>[4*cos(heading(t)),4*sin(heading(t))]
  const h=1e-5
  const signed=(t:number)=>dot([-sin(heading(t)),cos(heading(t))],scale(8/(2*h),add(a(t+h),scale(-1,a(t-h)))))
  vec([signed(-.5),signed(.5)],[-6.4,6.4],1e-7)
  close((signed(.01)-signed(-.01))/.02,12.8,1e-6)
  close(heading(.5),0)
})
D('03',['3.20','0.96','0.60 s','4.00 m','20 m²/s'],()=>{
  const p=(t:number)=>[5-3*t,4*t],h=1e-4
  const r=(t:number)=>hypot(...p(t)),th=(t:number)=>atan2(p(t)[1],p(t)[0])
  const dd=(f:(t:number)=>number)=>(f(h)+f(-h)-2*f(0))/h**2
  close(dd(r),3.2,1e-6);close(dd(th),.96,1e-6)
  const t=rootOf(t=>dot(p(t),[-3,4]),0,1)
  close(t,.6);close(r(t),4);close(cross([...p(t),0],[-3,4,0])[2],20)
})
D('04',['618.6','140 J','382.88','233.92','191.44 W'],()=>{
  const v=(t:number)=>2-.5*t,drag=(t:number)=>30*v(t)**2
  const e=(t:number)=>.8*(20*(9.81+.5)*v(t)-drag(t))
  close(integrate(v,0,2),3);close(integrate(drag,0,2),140)
  close(integrate(e,0,2),382.88)
  close(382.88/.8+140,618.6)
  close(max(...Array.from({length:501},(_,i)=>e(i/250))),233.92)
  close(382.88/2,191.44);assert(382.88<400&&e(0)>220)
})
D('05',['-8\\ \\mathrm N','−24 W','8 N·s','−5 m/s'],()=>{
  const dt=.25,m=4*dt
  // First catch and then expel a quarter-second packet in the cart frame.
  const intoCart=m*(3-0),fromCart=m*(-5)
  close(intoCart+fromCart,-8*dt)
  close((intoCart+fromCart)*3/dt,-24)
  close(m*(3-5)/dt,-8)
})
D('06',['1.50\\ \\mathrm{m/s}','1.00\\ \\mathrm{rad/s}','33.69','23.96','1.50 m left'],()=>{
  // Recover the individual rolling centers by intersecting wheel normals with the rear-axle line.
  const center=(y:number,a:number)=>y+.8/tan(rad(a))
  close(center(.30,33.69),1.50,.0005);close(center(-.30,23.96),1.50,.0005)
  vec([1.2/(1.5-.3),1.8/(1.5+.3)],[1,1])
  for(const [vx,y,angle] of [[1.2,.3,33.69],[1.8,-.3,23.96]]){
    close(dot([.8,y-1.5],[vx,.8]),0)
    close(deg(atan2(.8,vx)),angle,.005)
  }
})
D('07',['(0,-3.20)','(0,6.40)','(-4.80,0)','−4 rad/s'],()=>{
  // Differentiate the composed point trajectory in the inertial frame.
  const point=(t:number)=>{
    const c=cos(4*t),s=sin(4*t),r=.8/.2,a=.3+.2*sin(r*t),b=.2*cos(r*t)
    return [c*a-s*b,s*a+c*b]
  }
  const h=.0001
  vec(scale(1/h**2,add(point(h),point(-h),scale(-2,point(0)))),[-4.8,0],1e-6)
  close(.8**2/.2,3.2);vec(scale(2,cross([0,0,4],[.8,0,0])),[0,6.4,0])
})
D('08',['0.250 kg·m²','1.20 kg','0.152','0.108','6.50 N·m'],()=>{
  const exact=(m:number)=>.2**2*(5-m)+m*.3**2
  close(exact(1),.25);close(rootOf(m=>25*exact(m)-6.5,0,5),1.2)
  vec([3.8*.2**2,1.2*.3**2],[.152,.108])
  assert(25*exact(1)<6.5);close(25*exact(1.2),6.5)
})
D('09',['−13.2 N','41.4 N','−6.35 m/s²','+34.5 rad/s²','−16.7 m/s²','+3.3 m/s²'],()=>{
  const acc=(left:number,right:number)=>{
    const a=(left+right)/12-9.8,alpha=(right-left)*.30/.36
    return [a-.3*alpha,a+.3*alpha,a,alpha]
  }
  vec(acc(-13.2,34.8),[-20,4,-8,40])
  const right=rootOf(q=>acc(0,q)[1]-4,0,200)
  close(right,41.4)
  vec(acc(0,right),[-16.7,4,-6.35,34.5])
  close(acc(0,right)[0]+20,3.3)
})
D('10',['10 N','4.8 N','1.56 m/s','0.390 m','1.872 J','47.028 J'],()=>{
  const inertia=5*.2**2/2
  const v=(t:number,f:number)=>2+t*(6-f/5),omega=(t:number,f:number)=>10+t*.20*f/inertia
  const slip=(t:number,f:number)=>v(t,f)-.20*omega(t,f)
  close(rootOf(f=>slip(1,f),0,30),10);assert(10>.15*40)
  const f=.12*40
  close(f,4.8);close(slip(.5,f),1.56)
  close(integrate(t=>slip(t,f),0,.5),.39)
  const delta=2.5*(v(.5,f)**2-4)+.5*inertia*(omega(.5,f)**2-100)
  close(delta,47.028);close(30*integrate(t=>v(t,f),0,.5)-delta,1.872)
})
D('11',['6\\ \\mathrm{rad/s}','-2.88','+2.88','57.6 J','34.56','23.04'],()=>{
  const a=(j:number)=>30-j/.12,b=(j:number)=>-10+j/.18
  const J=rootOf(j=>a(j)-b(j),0,4)
  close(J,2.88);close(a(J),6);close(b(J),6)
  close(integrate(j=>a(j)-b(j),0,J),57.6)
  vec([.06*(30-6)**2,.09*(-10-6)**2],[34.56,23.04])
})
D('12',['=9\\ \\mathrm{rad/s}','-0.480','+1.44 N·m','0.540'],()=>{
  // Principal coordinates at each instant, then an inertial difference quotient.
  const e=(t:number)=>[.8*cos(10*t),.8*sin(10*t),.6]
  const u=(t:number)=>[-.6*cos(10*t),-.6*sin(10*t),.8]
  const w=(t:number)=>add([0,0,10],scale(3,e(t)))
  const H=(t:number)=>add(scale(.06*dot(w(t),e(t)),e(t)),scale(.10*dot(w(t),u(t)),u(t)))
  const h=1e-6,dH=scale(1/(2*h),add(H(h),scale(-1,H(-h))))
  close(dot(w(0),e(0)),9);close(dot(H(0),e(0)),.54)
  vec(dH,[0,-.48,0]);close(dot(dH,w(0)),0)
  vec(cross([0,0,10],scale(.06*3,e(0))),[0,1.44,0])
})
D('13',['−5 s⁻²','36.87','9\\ \\mathrm{s^{-2}}','3\\ \\mathrm{rad/s}'],()=>{
  const g=10,R=.50,w=5
  const acceleration=(a:number)=>dot([w*w*R*sin(a),-g],[cos(a),sin(a)])/R
  const h=1e-5
  const k=(a:number)=>(acceleration(a-h)-acceleration(a+h))/(2*h)
  close(k(0),-5,1e-8)
  for(const s of [1,-1]){
    const a=rootOf(x=>acceleration(x),s*.1,s*1.5)
    close(deg(a),s*36.87,.005);close(k(a),9,1e-8);close(sqrt(k(a)),3,1e-8)
  }
})
D('14',['40√2 N','56.6 N','2 sin(2θ)','2 N·m','1 J'],()=>{
  // Use the total yoke momentum and kinetic energy instead of force arms.
  for(const shift of [PI/2,PI]){
    const speed=(t:number)=>-20*.05*sin(20*t),h=1e-6
    const K=(t:number)=>speed(t)**2+speed(t+shift/20)**2
    const p=(t:number)=>2*(speed(t)+speed(t+shift/20))
    const d=(f:(t:number)=>number,t:number)=>(f(t+h)-f(t-h))/(2*h)
    let bearing=0,torque=0
    for(let i=0;i<360;i++){
      const t=rad(i)/20
      bearing=max(bearing,abs(d(p,t)));torque=max(torque,abs(d(K,t))/20)
      if(shift===PI/2)assert(abs(K(t)-1)<1e-9)
      else assert(abs(K(t)-2*sin(20*t)**2)<1e-9)
    }
    close(bearing,shift===PI/2?40*sqrt(2):0,1e-6)
    close(torque,shift===PI/2?0:2,1e-6)
  }
  close(40*sqrt(2),56.6,.05)
})


M('01',['=2','-12\\ \\mathrm{rad/s}','+12 rad/s','240 mm/s'],()=>{
  // Coordinates are crank angle, absolute roller spin angle and horizontal yoke travel.
  const dy=40*3
  close(3-1,2)
  const spin=rootOf(q=>dy+10*q,-100,100)
  close(spin,-12);close(dy-10*spin,240)
  close(rootOf(q=>dy-10*q,-100,100),12)
})
M('02',['99.30 mm','27.19 mm','195.26°','164.74°','1.185','−22.62, −15.08'],()=>{
  const f=atan2(40,120),n=PI+atan2(40,60),l=20*sqrt(10)+10*sqrt(13),r=20*sqrt(10)-10*sqrt(13)
  close(l,99.30,.005);close(r,27.19,.005)
  const A=(t:number)=>[r*cos(t),r*sin(t)]
  // Follow one oriented circle-intersection branch, independently of endpoint alignment.
  function B(t:number){
    const a=A(t),u=add([90,0],scale(-1,a)),d=hypot(...u)
    const along=(l*l+d*d-50*50)/(2*d)
    const h=sqrt(l*l-along**2);assert(h>0)
    return add(a,scale(along/d,u),scale(h/d,[-u[1],u[0]]))
  }
  vec(A(f),[25.79,8.60],.005);vec(A(n),[-22.62,-15.08],.005)
  vec(B(f),[120,40]);vec(B(n),[60,40])
  for(let j=0;j<360;j++){
    const b=B(rad(j));close(hypot(b[0]-90,b[1]),50)
    assert(b[0]>=60&&b[0]<=120)
  }
  for(const t of [f,n]){
    const h=.00001
    vec(scale(1/(2*h),add(B(t+h),scale(-1,B(t-h)))),[0,0],1e-6)
  }
  close(deg(n-f),195.26,.005);close(360-deg(n-f),164.74,.005)
  close((n-f)/(2*PI-n+f),1.185,.0005)
})
M('03',['−0.60 m/s','−19.2','+12.8','−233.6','+22.4','+7.008','-0.672'],()=>{
  // Relative rigid-link acceleration projected along the horizontal rod.
  for(const [theta,a,force,t] of [[asin(.6),-19.2,-233.6,7.008],[PI-asin(.6),12.8,22.4,-.672]]){
    const pin=[.05*cos(theta),.05*sin(theta),0]
    const z=[0,0,20],v=cross(z,pin),acc=cross(z,v)
    close(v[0],-.6);close(pin[1],.03)
    const rodSpeed=-v[1]/.2
    close(acc[0]-.2*rodSpeed**2,a)
    close(8*a-80,force)
    close(-cross(pin,[-force,0,0])[2],t)
    close(8*a*v[0],80*v[0]+t*20)
  }
})
M('04',['−2.33 N','-24.45','-698.1','28.62°','18.23 N'],()=>{
  // Direct second difference in time about half rise. Test two distinct shaft speeds.
  const lift=(u:number)=>.024*(u-sin(2*PI*u)/(2*PI)),h=.00001
  for(const speed of [5,26]){
    const a=(alpha:number)=>{
      const p=(t:number)=>lift(.5+2/PI*(speed*t+alpha*t*t/2))
      return (p(h)-2*p(0)+p(-h))/(h*h)
    }
    close(a(-800),-24.45,.005);close(.75*a(-800)+16,-2.33,.005)
    close(rootOf(q=>16+.75*a(q),-1000,0),-698.1,.05)
  }
  const ph=atan((lift(.5+h)-lift(.5-h))/(PI*h*(.044+lift(.5))))
  close(deg(ph),28.62,.005);close(16/cos(ph),18.23,.005)
})
M('05',['3.60 m/s','-0.640','+0.800','zero projection'],()=>{
  // Rotate the tooth radii to the two actual positions on a line of action.
  for(const angle of [18,20,22]){
    const n=[sin(rad(angle)),cos(rad(angle)),0],t=cross([0,0,1],n)
    for(const [q,v] of [[-.004,-.64],[0,0],[.005,.80]]){
      const a=add([.03,0,0],scale(q,n)),b=add([-.09,0,0],scale(q,n))
      const va=cross([0,0,120],a),vb=cross([0,0,-40],b)
      const rel=add(va,scale(-1,vb))
      close(dot(rel,n),0);close(dot(rel,t),v)
      if(!q)close(hypot(...va),3.60)
    }
  }
})
M('06',['=18','800\\ \\mathrm{rpm}','560\\ \\mathrm{rpm}','−800 rpm'],()=>{
  const planet=(60-24)/2
  close(planet,18)
  const common=24*1400
  close(common/(24+planet),800);close(common/60,560)
  close(0-common/(24+planet),-800)
  close(24*(1400-800)+60*(560-800),0)
})
M('07',['guide resists the moment','1000 N','800 N','399 MPa','564 MPa','√2'],()=>{
  const def=rootOf(d=>100*max(0,d)+200*max(0,d-6)-1800,0,18)
  close(def,10)
  // The centered load would force equal reactions on a free plate. The
  // guided model instead balances a couple of 200 N times the half-span.
  close(100*def-200*(def-6),200)
  const pressures=[]
  for(const [R,F,p] of [[10,100*def,399],[4,200*(def-6),564]]){
    const w=F/20,a=sqrt(4*w*R/(1e5*PI))
    // Unit-height elliptical strip integrated with x=a sin t.
    const unitArea=integrate(t=>a*cos(t)**2,-PI/2,PI/2)
    const peak=w/unitArea
    close(peak,p,.5);pressures.push(peak)
    close(F,R===10?1000:800)
  }
  close(pressures[1]/pressures[0],sqrt(2));assert(pressures[0]<550&&pressures[1]>550)
})
M('08',['1.974','0.203','2.176 N·m','13.67 J','7.31%','exactly 1 J'],()=>{
  // Resolve a normal and opposing kinetic friction in each unwrapped thread plane.
  function thread(lead:number,sign:number,mu:number){
    const rise=lead,run=.02*PI,h=hypot(rise,run)
    const normal=1000/((run-sign*mu*rise)/h)
    const T=.01*normal*(sign*rise+mu*run)/h
    close(2*PI*T,1000*sign*lead+mu*normal*h)
    return T
  }
  const a=thread(.006,1,.10),b=thread(.005,-1,.1)
  close(a,1.974,.0005);close(b,.203,.0005);close(a+b,2.176,.0005)
  close((a+b)*2*PI,13.67,.005);close(100/(2*PI*(a+b)),7.31,.005)
  close((thread(.006,1,0)+thread(.005,-1,0))*2*PI,1)
})
M('09',['+150 N','−150 N','+0.000500 rad','20 μm','0.000100 m'],()=>{
  // Recover the integration constant from the *right* support and check the entire shaft.
  const M=(x:number)=>150*x-300*max(x-.1,0)+300*max(x-.3,0)
  const slope0=-integrate(x=>(.4-x)*M(x)/1500,0,.4)/.4
  const v=(u:number)=>slope0*u+integrate(x=>(u-x)*M(x)/1500,0,u)
  close(-150*.40+300*.30-300*.10,0)
  close(v(.20),0);close(v(.40),0)
  const slope=slope0+integrate(x=>M(x)/1500,0,.2)
  close(slope,.000500);close(.04*slope*1e6,20);close(.20*slope,.000100)
})
M('10',['1.72','1.694','3.117','1.535','102 MPa','190.5 MPa'],()=>{
  const nominal=35,elastic=2.2*nominal
  const amp=nominal+.60*(elastic-nominal)
  const fatigue=(n:number)=>amp*n/120+60/400-1
  const peak=(n:number)=>max(abs(60+elastic*n),abs(60-elastic*n))
  const a=rootOf(fatigue,0,5),b=rootOf(n=>peak(n)-300,0,5)
  close(amp/nominal,1.72);close(a,1.694,.0005);close(b,3.117,.0005)
  close(1/(1+fatigue(1)),1.535,.0005);close(a*amp,102);close(peak(a),190.5,.05)
  assert(a<b)
})
M('11',['2.387','125.7 N·m','0.806','188.5 N·m','0.0796'],()=>{
  const limit=(x:number)=>.1*(40-.8*x)
  const torque=(q:(x:number)=>number)=>integrate(x=>.020*40*PI*q(x),0,25)
  close(torque(()=>limit(25)),125.7,.05);close(torque(limit),188.5,.05)
  const req=rootOf(f=>torque(()=>f)-150,0,8)
  close(req,2.387,.0005);close(rootOf(x=>limit(x)-req,0,25)/25,.806,.0005)
  close(.1*150/torque(limit),.0796,.00005)
})
M('12',['1.40 kN','2.00 kN','2.68','2.90','2.79 kN','0.120 kN·m'],()=>{
  // Take moments at B and close both remaining force balances.
  for(const [fx,r,answer] of [[1.2,1.6,2.68],[-1.2,2,2.90]]){
    const a=rootOf(a=>-.30*a+.18*3-.05*fx,0,3),b=3-a
    close(a,r);close(b,fx>0?1.4:1)
    const load=(radial:number)=>abs(fx)/radial>.30?.55*radial+1.50*abs(fx):radial
    close(load(a),answer);close(load(1.8),2.79)
  }
  close(.05*2.4,.12)
})
M('13',['15,600','9.71 min','18,145 h','5,161 h','30,000 revolutions'],()=>{
  function usage(t:number){
    let turns=0,used=0
    for(const [duration,n,P] of [[t,800,3],[30-t,200,3],[30-t,800,1],[t,200,1]]){
      const life=1e6*(15/P)**3
      turns+=duration*n
      used+=duration*n/life
    }
    assert(abs(turns-30000)<1e-8)
    return used
  }
  close(1/usage(0),18145,.5);close(1/usage(30),5161,.5)
  close(rootOf(t=>usage(t)*10000-1,0,30),9.71,.005)
  close((usage(1)-usage(0))*1e6*15**3,15600)
})
M('14',['800 and 200 N','0.351','1.710','1.390','9.31 kN','9040 h','12,401 h','13,500 h'],()=>{
  const A:number[]=[],B:number[]=[]
  close(.10*(800-200),60);close(.060*1000,60)
  for(const sense of [1,-1]){
    const gear=[0,sense*1,tan(rad(20))],belt=[0,(800+200)/1000,0]
    const a=add(scale(-.5,gear),scale(.2,belt))
    const b=scale(-1,add(a,gear,belt))
    vec(add(cross([.30,0,0],b),cross([.15,0,0],gear),cross([.36,0,0],belt)),[0,0,0])
    A.push(hypot(...a));B.push(hypot(...b))
  }
  vec(A,[.351,.723],.0005);vec(B,[1.710,.723],.0005)
  // Damage fractions per hour from separate half-hour duty records.
  const life=(C:number,loads=B)=>1/loads.reduce((sum,p)=>sum+15000/(1e6*(C/p)**3),0)
  close(life(9),9040,.5);close(life(10),12401,.5)
  close(rootOf(C=>life(C)-1e4,5,12),9.31,.005)
  close(9/Math.cbrt(life(9)*.03),1.390,.0005)
  close(life(9,[.5*(B[0]+B[1]),.5*(B[0]+B[1])]),13500,5)
  assert(life(9,A)>1e4&&life(9)<1e4&&life(10)>1e4)
})
assert.equal(done.size,rows.length)
assert(proofs>=2*rows.length&&anchors>=2*rows.length)
})
