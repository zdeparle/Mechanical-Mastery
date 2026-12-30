import a from '../../src/degree/assess/fracture/mid-a'
import b from '../../src/degree/assess/fracture/mid-b'
import c from '../../src/degree/assess/fracture/final-a'
import d from '../../src/degree/assess/fracture/final-b'
import {C,N,integral as I,root as R,verify,exp,PI,sqrt} from './reference'
const crackK=(y:number,s:number,aMM:number)=>y*s*sqrt(PI*aMM/1000)
const km=(times:number[],fail:number[],horizon:number)=>{
 let product=1
 for(const t of new Set(fail))if(t<=horizon){
   const risk=times.filter(v=>v>=t).length,events=fail.filter(v=>v===t).length
   product*=(risk-events)/risk
 }
 return product
}
const survival=(age:number)=>exp(-(age**2)/1e6)
verify('fracture',a,[
 C(2,'Intersections of uncertainty intervals permit either ordering.'),
 N(Math.max(...[11000,13000].flatMap(f=>[42,50].map(A=>f/A)))),
 N(crackK(1.12,130,5/2)),N(40**2*1000/200*(1-.3**2)),
 C(0,'A matched notched and finished specimen curve already includes those features.'),
 N(R(n=>n*500/20000+n*7500/300000-1,0,40)),
 N(I(l=>1/(6e-5*l),.5,2)),N((12*60-90)*16*2),
 C(3,'The observed bands may support chronology but need calibration for actual cycle counts.'),
 N(R(a=>crackK(1.2,155,a)-25,2,8)),
 C(1,'Fixed extension has stored energy proportional to inverse compliance and falling load.'),
 N(300*(1e5/1e4)**(Math.log(.5)/Math.log(100))),
])
verify('fracture',b,[
 N(Math.min(...[3,3.4].flatMap(i=>[.4,.6].map(j=>51.6+j-54+i)))),
 C(1,'The reference is between 150 MPa gross and 400 MPa reduced stress.'),
 N(R(a=>18*sqrt(a/2)-27,1,6)),N(.5*300**2*.4e-6/(.010*.001)),
 C(0,'The second record is a 100 MPa shift with identical half-range.'),
 N((.012-720/180000)*5e5),N(I(a=>1/(2e-11*(100*Math.sqrt(Math.PI*a))**4),.002,R(a=>100*Math.sqrt(Math.PI*a)-12,.002,.005))),
 C(3,'Independent bracket and specimen measurements discriminate the two motions.'),
 N(15600/(20*6-7*6)),N(R(r=>36/sqrt(2*PI*r/1000)-480,.1,2)),
 C(
   ((d) => d('LHHL', 2.5) > d('HLLH', 2.5) && d('LHHL', 4) === d('HLLH', 4))((s: string, n: number) =>
     [...s].reduce((u, c, i) => u + Math.max(0, Math.min(1, n - i)) * (c === 'H' ? 4 : 1), 0)
   )
     ? 2
     : -1,
   'Scale damage by 8000. The first two cycles contribute five in each history. The partial cycles add one half to A and two to B. Both finish at ten.'
 ),
 N(R(s=>s*(1-100/500)-90*(1+.6*(2-1)),0,300)),
])
let vote=0
for(let b=0;b<8;b++){
 const working=b.toString(2).split('').filter(v=>v==='1').length
 if(working>=2)vote+=.92**working*.08**(3-working)
}
verify('fracture',c,[
 N(100*24/860),C(1,'Integral material loss cannot localize a maximum depth by itself.'),
 N(100*km([10,12,12,20,20,25,25,25],[10,20,20],20)),N(R(t=>.84**((t/320)**1.6)-.60,320,900)),
 C(0,'The missing interval can contribute anywhere from zero to 8000 loaded cycles.'),
 N(100*vote),N((18-.35*18)*1000/(60-15)),C(3,'The matched strain response is a different endpoint from a failure on a full mission.'),
 N(crackK(1.15,200,3)),C(1,'A terminal force supports a final mechanism without proving initiation.'),
 N(.5*(.25*4)**2*(1/.25-1/.40)),
 C(2,'Among 100 locations, 55 lie in both views, 25 only in the first and 15 only in the second. Five of the 20 outside the first are outside both.'),
 N(R(s=>s*(1-45/450)-(135+45)/2,0,200)),
 N(2e-5*100*3000/(1.5e9*.0002)*1e6),
 C(0,'At 900 reversals the plastic-to-elastic ratio is exactly 30 divided by 30.'),
 N(R(m=>3*m-400,0,200)),N((15**3)/(10**3)),
 C(3,'The time powers in the hazard law are negative 0.3 and positive one respectively.'),
 N(R(p=>12+48*(1-p/100)-21,0,100)),N(R(n=>1800+(n-8000)*.24-3000,8000,16000)),
])
verify('fracture',d,[
 C(0,'Sizing error conditional on detection cannot be recovered from frequency of calls alone.'),
 N(exp(-6000/550)/exp(-6000/500)),N(12*(750+115)),N(100*(.9-.72)/.9),
 C(2,'At 600 hours B has accumulated 4/9 of a hazard unit while A has accumulated one. The hazard integrals coincide again at 1350 hours.'),
 N(R(w=>9000/(5*w)-360,1,10)),N(R(p=>(1-p/100)*(1-.10*.20)-.931,0,100)),
 C(3,'An opening already calibrated against gross nominal stress should not receive a second adjustment.'),
 N(100*Array.from({length:256},(_,i)=>i.toString(2).replaceAll('0','').length).filter(k=>k>=6).length/256),C(1,'For a negative call sensitivity and likelihood run in opposite directions.'),
 N(R(k=>(k*1e6)**2/72e9-2000,0,100)),N(100*720/(720+552)),
 C(2,'Physical compatibility of endpoint convention and starting crack state is essential.'),
 N(100*(1-km([3,7,9,4,5,12],[3,7,9],7))),N(4000*(1/200000+1/20000)),
 C(0,'The time to first interruption is independent of subsequent repair duration.'),
 N(R(k=>k-.25*k-12,1,30)),
 C(3,'Only crossed matched exposures separate the distance and humidity contributions.'),
 N(100*survival(900)/survival(500)),N(100/(1+(.75/.25)*(.8/.2)*(.15/.90))),
])
