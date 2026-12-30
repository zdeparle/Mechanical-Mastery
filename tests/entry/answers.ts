// Independent prospective answers in question order. Each true flag corresponds to a choice in its authored order.
// For numerical questions include each targeted mistake in its authored order.
const num=(right:number,...slips:number[])=>({right,slips})
const eq=(a:number,b:number)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a),Math.abs(b))
const derivative=(f:(x:number)=>number,x:number)=>(f(x+1e-5)-f(x-1e-5))/2e-5
const integrate=(f:(x:number)=>number,a:number,b:number)=>{let s=0; for(let i=0;i<2000;i++)s+=f(a+(b-a)*(i+.5)/2000);return s*(b-a)/2000}
const agree=(options:number[],target:number)=>options.map(x=>eq(x,target))
const one=(i:number)=>[0,1,2].map(j=>i===j)
const pi=Math.PI,deg=pi/180,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,sqrt=Math.sqrt
type Proof=ReturnType<typeof num>|boolean[]
export const proofs:Record<string,Proof[]>={
  calc2:[
    num(derivative(u=>(3-u)*(1+2*u)**2,1),-((1+2)**2),2*4*3,-9+2*2*3),
    agree([1,0,-1],derivative(u=>(2+u)*Math.exp(-u/2),0)),
    num(integrate(t=>6-4*t,0,4),40-2*4,integrate(t=>Math.abs(6-4*t),0,4),4*2),
    agree([-9,-3,9],integrate(x=>-6*x,2,1)),
    num(72*deg,36*deg,360*deg),
    [(u:number)=>(1-cos(6*u))/2,(u:number)=>(1+cos(6*u))/2,(u:number)=>(1-cos(3*u))/2].map(f=>[0,pi/6,pi/3,.08].every(u=>eq(f(u),sin(3*u)**2)))
  ],
  physics1:[
    num(derivative(t=>2*t*t-7*t+3,1),2-7,Math.abs(-3)),
    // Passing through every mark allows x=22-40t+2sin(20πt), which reverses locally and has a nonconstant derivative.
    [derivative(t=>22-40*t+2*sin(20*pi*t),.3)<0,eq(derivative(t=>22-40*t+2*sin(20*pi*t),.3),-40),eq((6-14)/.2,-40)],
    [[-4,6.93],[-6.93,4],[4,6.93]].map(([x,y])=>Math.abs(x-8*cos(120*deg))<.005&&Math.abs(y-8*sin(120*deg))<.005),
    num(125*sin(Math.atan2(-12,9)),125*.8,125*.6),num(18+7,18-18,18-7),
    // Velocity v=(-sin θ,cos θ). At θ=0 its derivative is leftward.
    [[0,0],[-1,0],[0,1]].map(([x,y])=>eq(x,derivative(t=>-sin(t),0))&&eq(y,derivative(cos,0)))
  ],
  computing:[
    num(3.6e-3/60*1e6,3.6e3,3.6/60),agree([.4*1000/60,.4/1000*60,.4*1000*60],24e3),
    [(r:number)=>(r-41)/4,(r:number)=>(41-r)/4,(r:number)=>(41-r)/12].map(f=>f(41)===0&&f(29)===3),
    num((260-80)/12,260-80,260/12),
    num(Array.from({length:49},(_,i)=>i/40).at(-1)!,49/40,48*25),
    [[2,3,4,5],[2,3,4,5,6],[3,4,5,6]].map(indices=>indices.join() === [0,1,2,3,4,5,6,7].filter(i=>i/5>=.4&&i/5<1.2).join())
  ],
  graphics:[
    [[34,69],[18,53],[18,61]].map(([a,b])=>a+8===26&&b+8===61),
    num(125-32-28,28+32,125-32),
    num((2*19-26)/2,19-26,26/2),
    agree([2,8,4],(24-10)-(24-14)),
    [hyp(40,30)===50,40===Number(50),40===hyp(40,30)],num(hyp(2*18,15),2*18+15,2*18)
  ],
  statics:[
    [['head','cable'],['head','cable'],['head','head']].map(acting=>acting.every(b=>b==='head')),
    num((3*9.8+14)+5*9.8,8*9.8,3*9.8+14),
    num(.13*50*sin(Math.atan2(-40,-30)-Math.atan2(50,120)),-(4.8+1.5),4.8-1.5,-3300),
    [30,60,180].map(a=>eq(sin(a*deg),.5)),
    [[0,90],[-18,108],[45,45]].map(([a,b])=>eq(a+b,90)&&eq(b,90*1.2)),
    num(180/2+120/6,180/2+120*5/6,120/6)
  ],
  calc3:[
    num(derivative(x=>12-3*sqrt(x-1),5),-3,4/-3),
    [eq(derivative(y=>y*y/4,0),0),eq(derivative(u=>2*u,0),0),eq(hyp(derivative(u=>2*u,0),0),0)],
    agree([pi/4,7*pi/4,3*pi/4],Math.atan2(4,-4)),
    num(integrate(r=>r*pi/3,4,10),6**2*pi/6,100*pi/6),
    num(integrate(x=>x*(2+x),0,6)/integrate(x=>2+x,0,6),6/2,2*6/3),
    [(40-16)/8,(40-16)/6,(40+16)/10].map(x=>eq(6*x+16,40))
  ],

  linear:[
    // Verify each proposed equation pair on the unique coefficient solution p=−5/7, q=17/7.
    [[-10+17,5+51],[-10-17,-5+51],[-10+17,5+51]].map(([a,b],i)=>a===(i===2?56:7)&&b===(i===2?7:56)),
    num((4-(-5))/3,4-3,3+1),
    num((22-2*14)/3,(14-5)/3,-2*3),
    [(s:number)=>[1+s,3-2*s],(s:number)=>[5-4*s,1+2*s],(s:number)=>[5-4*s,3+2*s]].map(f=>[0,1].every(s=>f(s)[0]+2*f(s)[1]===7)),
    // x² and 3x² cannot be told apart by the third possible reading.
    [[1,3],[-2,-6],[0,0]].map(([a,b])=>a===b),
    num((11+1)/(2*3),(11+1)/3,(11+1)/2)
  ],
  chemistry:[
    num(4*.045*1e3,4*.045,.045*1e3),
    agree([1,-1,0],Math.sign((12-2)/.5-12/.6)),
    [6,5,7.25].map(x=>eq(60-2.5*(x-4),55)),
    num((3*820+796)/4,(820+796)/2,820+24/4),
    num(Math.min(...[-2,2].flatMap(i=>[-2,2].map(j=>24815+i-(24789+j)))),24815-24789,24815-24789-2),
    [[20,19],[25-20,24-19],[25/20,24/19]].map(([a,b])=>a===b)
  ],
  diffeq:[
    num(derivative(t=>t*t+3*(5-3*(t-2)),2),2*2,-3*3),
    agree([-2,6,-6],derivative(t=>Math.exp(-2*(-3*t)),0)),
    [[0,10],[3,13],[3,3]].map(([a,b])=>a===b),
    num(33+integrate(t=>2*t+1,4,1),4*4+4-2,33+18),
    num((7+3)/2,(7-3)/2,7+3),
    // Substitute A=5−2B. Only 10=11 is impossible.
    [10!==Number(11),10!==Number(10),5+0!==5]
  ],
  physics2:[
    [[20,0],[0,0],[10,0]].map(([x,y])=>eq(x,10*(cos(pi/3)+cos(-pi/3)))&&eq(y,10*(sin(pi/3)+sin(-pi/3)))),
    num(hyp(9,2)*cos(Math.atan2(2,9)-Math.atan2(6,-8)),9*(-8)+2*6,6),
    num(45*4/9,45*2/3,45*9/4),[2,4,.5].map(k=>eq(4/(k*k),1)),
    num(.8*(2*.6-4*.8),2*.6-4*.8,1.6),
    // A uniform vector (1,2,3), oblique to every face of a coordinate-aligned unit cube.
    agree([6*sqrt(14),0,1],1-1+2-2+3-3)
  ],
  solids:[
    num(12-17,17-12,12),
    // Cut forces in +x,−x and outward normals on the right piece in −x.
    [[-1,1],[1,1],[-1,-1]].map(([f,sign])=>1+f===0&&-f===sign),
    [[2,8],[4,4],[4,16]].map(([a,b])=>a===2*2&&b===2*2**3),
    num(200*60**3/12,.0000036*1e6,.0000036*1e9),
    num(260*sin(Math.acos(-100/260)),260-100,100),
    // F=(3,4), n=(0,1), then −n. The two tangential vectors are both (3,0).
    [[-4,-3],[-4,3],[4,-3]].map(([n,x])=>n===-4&&x===3)
  ],
  materials:[
    agree([-1,0,1],Math.sign(1/(2*cos(20*deg))-1/(2*cos(60*deg)))),
    num(hyp(720,720*12/5),720,720*12/5),
    num(18*70/(18*70+42*30),18/(18+42),18/30),
    agree([.5,2/3,1/3],20/(20+10)),
    num(cos(pi/4),cos(Math.atan(sqrt(2))),1/2),
    [[1,0,1],[-1,-1,0],[1,-1,1]].map(([a,b])=>a+b===0)
  ],
  dynamics:[
    num(derivative(t=>(3-2*t)**2/4,0),1.5,3),
    // Point trace (cos(t),sin(t)) at 0 provides a nonzero vertical velocity, and d(x²+y²)/dt restricts vx.
    [false,eq(derivative(cos,0),0)&&!eq(derivative(sin,0),0),false],
    [[12,-5],[-5,12],[-12,5]].map(([x,y])=>5*x+12*y===0&&5*y-12*x>0&&hyp(x,y)===13),
    num(hyp(15,40)*cos(Math.atan2(40,15)-Math.atan2(-.6,.8)),15*.8+40*.6,15*.6+40*.8),
    num(-75*80/1000,75*.08,0),
    [[0,3],[30,0],[0,0]].map(([f,m])=>f===0&&eq(m,30*.05+30*.05))
  ],
  thermo:[
    num((500+80)/.005/1000,80/5,100-80/5),agree([3,-3,0],(140-97)-(140-100)),
    [50,323.15,596.3].map(c=>eq((c+273.15)/(25+273.15),2)),
    num(160+45*160/300,45*160/300,(45+273.15)*160/300),
    num(integrate(x=>20+12*x*x,0,2),2*(20+68)/2,4*2**3),
    agree([12,-12000,-12],400*(-3e-2))
  ],
  numerical:[
    // Error scaled by reference requires a finite nonzero denominator.
    [Number.isFinite(.003/Number(0)),eq(Math.abs(.003-0),.003),eq(.003/Number(0),0)],
    num((250-244)/250*100,(250-244)/250,-6/250*100),
    num((10-4)-3,7-10,1-2*3+1),
    [false,false,[[6,0],[0,3]].every(([x,y])=>x+2*y===6&&3*x+6*y===18)],
    agree([4-.25*8,4/1.5,4*Math.exp(-.5)],4/2),
    num([0,.2].reduce((v,t)=>v+.2*(v+t),1),1+.4,1.2**2)
  ],
  circuits:[
    num(-(1.5+2.5),1.5+2.5,2.5-1.5),
    agree([-6,6,-8],(-2*4)-(-2*1)),
    num(integrate(t=>8*t/6,0,6)-2*5,24+10,8*6-10),[3,-3,-19].map(i=>11+i===8),
    [(t:number)=>9+3*Math.exp(-3*t),(t:number)=>9-3*Math.exp(-t/3),(t:number)=>9+3*Math.exp(-t/3)].map(f=>f(0)===12&&[0,1].every(t=>eq(3*derivative(f,t)+f(t),9))),
    // Locate 6 V directly by a bisection search instead of taking logs.
    num((()=>{let lo=0,hi=4;for(let i=0;i<55;i++){const x=(lo+hi)/2;if(10-8*Math.exp(-x/4)<6)lo=x;else hi=x}return lo})(),4,4*Math.log(.5))
  ],
  statistics:[
    num((118+121+120+119)/40-12,(2+1+1)/40,-2/10),
    [false,Math.abs(-3)+1+2===0,-3+1+2===0],
    agree([9,12,7.2],[10,0,12,14].reduce((a,b)=>a+b/4,0)),
    num(42+(48-42)/6,210/5,(210+36)/6),
    num(1/Array.from({length:200},(_,i)=>.75**i).reduce((a,b)=>a+b,0),.75,4),
    agree([1/16,1/8,1/4],Array.from({length:100},(_,i)=>.5**(4+i)).reduce((a,b)=>a+b,0))
  ],
  fluids:[
    num((170*12)-(95*12),170*12,75*.012),
    agree([1.5,2.25,1.25],(pi*15**2)/(pi*10**2)),
    // a=2,b=3,y=4
    agree([2+2*3*4,3*4,2*3*4],derivative(y=>2*7+3*y*y,4)),
    num(derivative(y=>8-500*y*y,.04),-1e3*40,8-500*.04**2),
    num(110/Math.E+integrate(t=>4*Math.exp(-(12-t)/12),0,12),110/Math.E,110+12*(4-110/12)),
    [43,49,31].map(v=>eq((67-v)**2,(91-v)*(55-v)))
  ],
  mechanisms:[
    [20,60,95].map(d=>eq(Math.abs((d*d+55**2-35**2)/(2*d*55)),1)),
    num(40-95+62,95-62,95+62-40),
    num((20*70000/400+12*180000/400)*.2,20*70000/400*.2,32*125000/400*.2),
    [[true,false],[false,true],[true,true]].map(([x,y])=>x===(300*45/80000>=.18)&&y===(300*80/120000>=.18)),
    agree([0,2,1],1),
    num(35+80,160-45-35,45+35+80)
  ],
  measure:[
    num(40-(40.06+40.04+40.05)/3,.05,40.06-40.04),
    // Enumerate independent errors of ±1 around b=2.
    [[.5,.25],[2,1/16],[2,.25]].map(([m,v])=>{const obs=Array.from({length:16},(_,k)=>[1,2,4,8].reduce((s,i)=>s+((k&i)?1:3)/4,0));return eq(m,obs.reduce((s,x)=>s+x/16,0))&&eq(v,obs.reduce((s,x)=>s+(x-2)**2/16,0))}),
    agree([3,-3,1],29-(8+6*3)),
    num((11-1)/(4-0),52/20,3/2),
    num(6-6*2/3-(6-6*1/2),3-2,6/3),
    [2,1,.5].map(r=>eq(r*.4,4/(4+6)))
  ],
  manufacture:[
    num(Math.min(...[812,820].flatMap(d=>[805,815].map(t=>d-t)))/100,8.12-8.05,8.2-8.05),
    agree([.04,.08,.057],2*5.04-10),
    agree([20,72.8,44],100*(144-100)/100),
    num(3.24*pi/4,2.7*1.2*pi,pi*.5**2*1.2),
    // Number of varying setups, unique ring IDs and cutting times
    [30,1,1].map(n=>n>1),
    num((3*12.02+11.96+11.98+12)/6,(12.02+11.96+11.98+12)/4,(11.96+11.98+12)/3)
  ],
  heat:[
    [0,360,180].map(p=>(p-180)*10===0),
    num((90-65)*.06,65*.06,5.4+65*.06),
    num(.35*(58-52)/6*1000,-.35e3,2*.35e3),
    // Fixed spacing 1 m and a +1 K difference.
    agree([1,3,-1],(20+2)-(19+2)),
    [[1,1],[-1,1],[1,-1]].map(([a,b])=>a<0&&b>0),
    num(.04*(3*500-200),60+8,(500-200)*.16)
  ],
  vibrations:[
    num(-derivative(x=>60-200*x-500*x*x,.2),200,-400),
    // A nearby positive displacement under U=−x² has positive force, hence the point is unstable.
    [false,-derivative(x=>-x*x,.01)>0,false],
    [.8<Math.SQRT1_2,eq(.8,Math.SQRT1_2),.8>Math.SQRT1_2],
    num((.025**2*1200/3)*(.5*3*.2**2+.5*1200*.01**2),.5*(3*.1**2+1200*.015**2),0),
    num(5+2,(5+2)*3,5-2),
    [[-2,2],[1,0],[1,2]].map(([x,y])=>(2*x+y)*y===(x+2*y)*x)
  ],
  controls:[
    // compare output command before and after +1 unit in sensor voltage
    [[5-3,5-4],[3-5,4-5],[5,5]].map(([a,b])=>b<a),num((3-.25)*2,3*2,3.25*2),
    num((3-4.5)*4,-4.5*4,1.5*4),
    // acceleration step has a continuous piecewise quadratic position and piecewise linear velocity.
    [false,Math.abs(4-0)>0,false],
    num(3*(5/(3+.25)),5*4*3,5),
    // u−0.5y=3, y=2u. Consistency would require 0=3.
    [false,false,3!==Number(0)]
  ],
  machine:[
    num((10*3+30*2)/5,(10*3+30)/4,(10+30)/2),
    [300,200,400].map(w=>w*40===500*10+100*30),
    agree([.3,.1,.2],(10-4)-(9.9-4.1)),
    num((3800-3160-50)/200,(38-31.6)/2,(38-31.6+.5)/2),
    num(1200+35,1200,1200-35),
    [[1.98,2.04]].flatMap(([lo,hi])=>[lo<=2&&hi>2,lo>2,hi<=2])
  ],
  fea:[
    num(6e3*.5/(75e-6*200e9)*1000,80/2e5,.2*1000),
    [1/2,2,1].map(k=>eq(1/k+1/k,1)),
    // k₁=1,k₂=4,Δ=1
    [[1,4],[.5,2],[1,1]].map(([a,b])=>a===b),
    num(15/(1+6/4),15/(1+4/6),15/2),
    num((17-12)*8,17*8,(17+12)*8),
    // Each end requires its own spring force magnitude. They disagree.
    [30!==Number(20),eq(30,20),eq(30,20)]
  ],
  mechatronics:[
    num(6*(2400-2050)/(2400-1800),-350/100,(2050-1800)/100),
    [(n:number)=>((n+25)-(120+25))/400,(n:number)=>(n+25-120)/425,(n:number)=>(n+25-(120-25))/400].map(f=>f(120)===0&&f(520)===1),
    [(t:number)=>cos(200*pi*t),(t:number)=>sin(50*pi*t),(t:number)=>sin(200*pi*t)].map(f=>Array.from({length:50},(_,i)=>i/100).every(t=>eq(f(t),0))),
    num(240/400*3,240/400*2,240/400),
    num(4+Array.from({length:100},(_,k)=>k<40?.05:-.02).reduce((a,b)=>a+b,0),.8,4+.1*(50-20)/2),
    // e0=5 → e1=−3 → e2=1.8
    [Math.abs(-3)>5,Math.abs(1.8)<3&&(-3)*1.8<0,eq(1.8,0)]
  ],
  energy:[
    num((85*2-10*2)/3,85-10,(85+10)/1.5),
    [140,160,640].map(h=>1*100+3*180===4*h),
    agree([(18-4)/4,4/18,18/4],1+14/4),
    num(100*(1-175/250),175/250*100,250-175),
    num(Math.min(60*1.2,60*.8),60*1.2,95-35),
    [36,20,52].map(t=>3*(t-28)===24)
  ],
  practice:[
    agree([12,-1.2,0],(120*8-108*9)/10),
    num(540/8*10/9*10,540/.9,540/.8),
    num(Array.from({length:1000},(_,i)=>i).find(n=>240+9*n===840+5*n)!,840/4,240/4),
    agree([6,12,9],(360+6*120)/120),
    // Coverage is over repeated intervals for one true mean. Individual observations and second-sample means have additional variation.
    one(0),
    num(sqrt(36*(18/36)**2),18/36,18)
  ],
  capstone1:[
    num(2*30/(10*(600/20-7-8)),.3/(3-1.5),(.3-.3)/3),
    // Continuous, stationary ends imply strict inequality and trapezoid with .2 s ramps supplies a counterexample to a fixed 400 peak.
    [false,250*(1-.2)===200,250===Number(400)],
    // Resolution in both space and time matters for a localized transient.
    [[false,true],[true,false],[true,true]].map(([space,time])=>space&&time),
    num((18*5+7*(32-22))/100,18*5/100,(18*5-70)/100),
    num(55-(-1.5),55-1.5,55),
    [-.1,.1,0].map(x=>eq(.1+x,0))
  ],
  robotics:[
    agree([30,-30,110],Math.atan2(sin(40*deg-70*deg),cos(40*deg-70*deg))/deg),
    num(120*cos(pi/3)+80*cos(pi),120*cos(pi/3)+80*cos(4*pi/3),60+80),
    num(derivative(t=>.2*cos(-3*t)-.15*sin(-3*t),0),-3*.15,3*hyp(.2,.15)),
    [[1,0],[-1,-1],[0,1]].map(([a,b])=>eq(derivative(t=>hyp(2+a*t,b*t),0),0)),
    ['-128,128','128','-128'].map(list=>Array.from({length:257},(_,i)=>i-128).filter(k=>(30+k+256)%256===158).join()===list),
    num(Array.from({length:79},(_,i)=>i-39).find(k=>(9+k+1024)%1024===1017)!,1017-9,1024-1008)
  ],
  aero:[
    num(1.15*8*4,1.15*8**2,1.15*8/2),
    agree([2/3,5/9,4/9],(6*6)/(9*9)),
    [1,2,.5].map(scale=>eq(scale*.5/.5,1)),
    num(4000*75/15,4*75/1.5e-5,.000015/.3),
    num(.5*(integrate(x=>10+100*x,0,.2)+integrate(x=>45-75*x,.2,.6)),10,.6*.5*40/3),
    agree([.5,1,3],integrate(()=>2,0,.5))
  ],
  fracture:[
    num(((2*14+58)-(-58))/2,58-14,2*14+58+58),
    // Example extrema −10,30 shifted to 15,55
    [[0,25,0],[25,0,25],[25,0,0]].map(([m,r,a])=>m===(15+55)/2-10&&r===(55-15)-40&&a===(55-15)/2-20),
    // Distinct IDs make both a specimen A local peak claim and a specimen B load claim unsupported.
    one(0),
    num(9e3/(18e-3*.005)/1e6,9e3/120,9e3/30),
    num(100*(6/(4+6)),100*6/120,100*6/200),
    // Cohorts with 2400 A and 60 other shafts would give the same counts but lower A risk.
    [eq(24/2400,.8),eq(24/30,.8),24/2400>6/60]
  ],
  capstone2:[
    [[.2,39.8],[0,39.6],[0,40]].map(([lo,hi])=>eq(hi-lo,99*.4)&&eq(40-hi,lo)),
    num(Array.from({length:400},(_,i)=>i/4).filter(x=>x<=75).length,75/.25,75/.25-1),
    num(-240*(108-100)/10,-240*(108-106)/10,240*(108-100)/10),
    [[170,190],[130,170],[110,130]].map(([a,b])=>a+40===1650-1500&&b+20===1650-1500),
    ['suspected','documented','later pass'].map(rule=>rule==='documented'),
    num(Array.from({length:46},(_,i)=>i).filter(i=>i>=7&&i<46-4-8).length,46-7-4,46-4-8)
  ],
}
