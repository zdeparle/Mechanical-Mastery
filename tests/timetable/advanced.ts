import assert from 'node:assert/strict'
import {connections} from '../../src/degree/connections'
const {abs,sqrt,min,max,hypot,sin,cos,PI,exp,log}=Math
type Report=[number,number,string?]
export function checkAdvanced(){
const report:Record<string,{evidence:string[],check:string}>={}
const close=(x:number,y:number,t=1e-9)=>assert(abs(x-y)<t,x+' and '+y)
function verify(id:string,values:Report[],check:string){
 const [t,w]=id.split('-').map(Number),record=connections[t][w-1]
 const evidence=values.map(([v,p,u])=>v.toFixed(p).replace('-','−')+(u?' '+u:''))
 for(const part of evidence)assert(record[2].includes(part),id+' missing '+part)
 assert(!report[id]);report[id]={evidence,check}
}
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const total=(a:number[])=>a.reduce((x,v)=>x+v,0)
const sign=[-1,1]
// Term seven. Quantities are kept in the units of the stated label.
{
 const wattHours=(s:number)=>total(seq(8).map(i=>i?s:80))
 const required=(140-wattHours(0))/(wattHours(1)-wattHours(0))
 close(wattHours(required),140)
 assert(wattHours(8.57)<=140&&wattHours(8.58)>140)
 verify('07-01',[[wattHours(0),0,'Wh'],[wattHours(9)-80,0,'Wh'],[wattHours(9)-140,0,'Wh'],[required,2,'W']],
 'Seven standby hours. The largest hundredth-watt setting is 8.57 W. An 8.58 W target would exceed the allowance by 0.06 Wh.')
}
{
 const right=400*.95,left=400-right
 const samples=(ms:number)=>seq(4).map(i=>ms+2*i).filter(v=>v<3.1)
 const phases=seq(2000).map(i=>samples(i/1000).length)
 assert(left<25&&samples(1.9).length===1)
 assert(min(...phases)===1&&max(...phases)===2)
 verify('07-02',[[left,0,'N'],[1.9+2,1,'ms']],
 'Balance about the left pad first. One valid sample phase sees one low value, another sees two. Instantaneous sampling does not guarantee detection.')
}
{
 const stress=1000/25,elong=stress/200000*400,step=8/(100*4)
 const inferred=sign.flatMap(i=>sign.map(j=>5*step-(j-i)*step/2))
 close(min(...inferred),elong)
 close(5*step,elong+step)
 const shift=Math.round(elong/step)
 for(let i=-100;i<100;i++)assert(Math.floor(i/100+shift)-Math.floor(i/100)===shift)
 verify('07-03',[[elong,3,'mm'],[step,3,'mm'],[5*step,3,'mm']],
 'The nominal strain is 0.0002. Independent half-count endpoint errors permit a one-count difference. A fixed floor quantizer translated by four whole pitches cannot add the fifth count.')
}
{
 const cold=.300,warm=cold*(1+23e-6*10),shift=(warm-cold)*1e6
 const gross=sign.map(i=>abs(shift+i*25))
 assert(min(...gross)<80&&max(...gross)>80)
 verify('07-04',[[shift,0,'µm'],[max(...gross),0,'µm'],[80-shift,0,'µm']],
 'The adverse sign exceeds the 80 µm limit. A sign chosen after measurement would be a different test.')
}
{
 const price=.04,full=700*14,penalty=2700*2
 const energy=total(seq(3400).map(i=>i<700?14:-2))
 close(energy,full-penalty)
 verify('07-05',[[full,0,'kWh'],[penalty,0,'kWh'],[energy,0,'kWh'],[price*energy,0,'dollars'],[250-price*energy,0,'dollars']],
 'Treat both rates as changes in fuel input at the same useful output. The undiscounted yearly saving is smaller than the annual charge.')
}
{
 const L=.3,P=60,EI=900
 // Virtual work by integration of the real and virtual bending moments.
 const d=1e3*L/2*total([-1,1].map(i=>P*(L/2*(1-i/sqrt(3)))**2/EI))
 const power=(dt:number)=>P*.20/dt/.75
 assert(d>.5&&power(1)<20&&power(2)<20)
 verify('07-06',[[d,2,'mm'],[power(1),0,'W'],[power(2),0,'W']],
 'In the slender linear beam model, the two steady lifts impose identical bending. The 75% efficiency applies at both speeds.')
}
{
 const input=(75-16)*.4,V=Math.sqrt(24**2+2*input/.1)
 const excess=(V-30)*(V+30)*.1/2
 close(input-excess,.1*(30**2-24**2)/2)
 assert(V>30)
 verify('07-07',[[input,1,'J'],[input-excess,1,'J'],[excess,1,'J']],
 'Treating the bus as closed except for the listed transfers gives a final voltage of about 32.37 V. Positive net power keeps the rise monotonic.')
}
{
 const length=360,delta=length*(1+.00045)-length,travel=delta+.05
 assert(delta<.2&&travel>.2)
 verify('07-08',[[delta,3,'mm'],[travel,3,'mm']],
 'With the reference point fixed, the change in this length is the relevant component of displacement. Rigid translation would otherwise be unobservable.')
}
{
 const need=seq(100).map(i=>i<20)
 const cost=(fix:number,diagnostic:number)=>total(need.map(v=>diagnostic+(v?fix:0)))/need.length
 const wait=cost(2400,0),test=cost(600,140)
 assert(test<wait&&wait<600)
 verify('07-09',[[wait,0,'dollars'],[test,0,'dollars'],[wait-test,0,'dollars']],
 'In 100 equally weighted cases with 20 corrections required, testing is cheapest. The untreated outcomes all require the same service.')
}
{
 const input=6/2.5,power=(9-6)+input
 const heat=6+5-input
 close(9-heat,power-5)
 verify('07-10',[[input,1,'kW'],[power,1,'kW'],[power-5,1,'kW']],
 'Under the electrical allowance, the resistance stage can supply only 2.6 kW. The 8.6 kW total heating output falls short.')
}
{
 const sensitive=8*.2*(24-12),wet=2.45e6/(1e3/.020)
 assert(wet>40&&12<15)
 verify('07-11',[[sensitive,1,'W'],[wet,0,'W'],[sensitive+wet,1,'W']],
 'Condensation alone exceeds capacity. The displayed total uses the same sensible coefficient in both environments.')
}
{
 const finish=(extra:number)=>seq(15).find(h=>h>=5+extra&&h>=4)!+3
 assert(finish(0)<9&&finish(3)>9)
 verify('07-12',[[finish(0),0,'h'],[finish(3),0,'h']],
 'Starting both tasks immediately gives the earliest completion. The mechanical change consumes the initial one-hour margin and two more hours.')
}
{
 const observed=.30,approach=.12+observed/10,offset=(.18-approach)/5*1000
 close(offset,6)
 assert(connections[7][12][2].includes('Six milliseconds earlier'))
 const sync=observed+10*offset/1000*5
 verify('07-13',[[approach,2,'mm'],[sync,2,'kN'],[observed,2,'kN']],
 'Invert the recorded force first. Exactly the largest permitted time shift accounts for the observation. This demonstrates consistency only.')
}
{
 let value=0
 for(let i=0;i<4;i++)value=(value+250)/1.05
 const k=700/.080,required=900/.095
 assert(value>720&&k<required)
 verify('07-14',[[value,2,'dollars'],[value-720,2,'dollars'],[900/k,3,'mm']],
 'A backward cash-flow recurrence confirms the positive present value. The zero-intercept stiffness implied by the load test is insufficient at the design load.')
}

// Term eight
{
 const length=[300,180],fixed=80
 const radius=(q:number)=>hypot(length[0]+length[1]*cos(q),length[1]*sin(q))
 const near=radius(PI),far=radius(0)
 const station=(base:number)=>fixed-base
 const couple=(base:number)=>4*station(base)/1000
 assert(station(0)<near&&station(-50)>near&&station(-50)<far)
 close(couple(-50)-couple(0),4*.05)
 for(const [id,table]of [['08-01',connections[8][0]]]as const){
  const radii=[near,far]
  for(const v of radii)assert(table[2].includes(v+' mm'),id)
 }
 verify('08-01',[[station(-50),0,'mm'],[couple(0),2],[couple(-50),2,'N·m']],
 'The inner reach, outer reach and sign of the moment follow from folded and extended geometry and the stationary reference force. The new origin increases moment by 0.20 N·m.')
}
{
 const project=(u:number,v:number)=>u*cos(PI/2)-v*sin(PI/2)
 const values=sign.flatMap(i=>sign.map(j=>project(.30+i*.06,-.20+j*.06)))
 assert(min(...values)<.25&&max(...values)>.25)
 verify('08-02',[[project(.30,-.20),2,'mm'],[min(...values),2],[max(...values),2,'mm']],
 'The camera y axis points along negative drawing x. The acceptable interval ends inside the measurement interval, leaving the result unresolved.')
}
{
 const F=180*.12,M=F*180,stress=M/240
 const slices=120,integrated=total(seq(slices).map(()=>180*.12/slices*180))/240*2.3
 close(integrated,stress*2.3)
 verify('08-03',[[F,1,'N'],[M,0,'N·mm'],[stress,1,'MPa'],[integrated,2,'MPa']],
 'Treat the specified section modulus as the basis for the concentration factor. The elastic notch estimate alone cannot qualify an existing crack.')
}
{
 const y=(s:number,e:number)=>280*sin(s)+120*sin(s+e)
 const delta=1e-6
 const dy=(s:number,e:number,a:number,b:number)=>(y(s+a*delta,e+b*delta)-y(s-a*delta,e-b*delta))/(2*delta)
 const first=[dy(0,0,1,0),dy(0,0,0,1)],second=[dy(0,PI/2,1,0),dy(0,PI/2,0,1)]
 close(first[0],400,1e-6);close(first[1],120,1e-6);close(second[0],280,1e-6);close(second[1],0,1e-6)
 assert(hypot(400,.36)>400)
 verify('08-04',[[.36/first[0],4,'rad'],[.36/first[1],3,'rad']],
 'Centered differences of finite-angle forward kinematics confirm the two first-order alternatives and the vertical sensitivity at an elbow bend of 90°. The measured y component does not specify exact x.')
}
{
 const relative=exp(5*(log(60)-log(48)))
 close(relative,3125/1024)
 verify('08-05',[[relative,2]],'The loading frequency, feature and reversal convention are identical. The given life law supports a relative life only.')
}
{
 const sigma=.025,bound=2.5,request=.1
 const speed=max(...seq(181).map(i=>sigma*bound*cos(i*PI/180)))
 const required=sqrt(request*request/(sigma*sigma))
 assert(required>bound)
 verify('08-06',[[speed,4,'m/s'],[required,0,'rad/s']],
 'Parameterize the norm bound by angular direction. A nonzero orthogonal component reduces the component available to the command, including any null-space velocity.')
}
{
 const ratios=[sqrt(1+.44),exp(1.5*log(1+.44))]
 close(ratios[1],ratios[0]**3)
 verify('08-07',[[ratios[0],2],[ratios[1],3],[(ratios[1]-1)*100,1]],'For a fixed crack size, load range follows peak lift for cycles from zero. A 44% drag rise is not a 44% lift rise.')
}
{
 const ranges=sign.flatMap(i=>sign.map(j=>.36+(.18+.02*i)-.04*j))
 assert(min(...ranges)<.50&&max(...ranges)>.5)
 verify('08-08',[[.36+.18,2,'mm'],[min(...ranges),2],[max(...ranges),2,'mm']],
 'With no narrower error model, compatible actual values lie on both sides of 0.50 mm even for repeated identical readings.')
}
{
 const L=.015*3.6
 const t=[.06,.12].map(f=>L/(.24-f))
 assert(t[0]<.35&&t[1]>.35)
 verify('08-09',[[.24-.06,2],[.24-.12,2,'N·m'],[t[0],2],[t[1],2,'s']],
 'Use the angular impulse required from rest and constant net torque. Any actual breakaway or changing load would require a new model.')
}
{
 const flux=8*.050*1.2,area=flux/(1.2*10),drag=1.2*(area*10**2-.050*8**2)
 close(area,.04);close(drag,.96)
 const driven=1.2*1.5,available=(2.5-drag)/1.2
 assert(available<1.5)
 verify('08-10',[[drag,2,'N'],[driven,1,'N'],[driven+drag,2,'N'],[available,2,'m/s²']],
 'A matched streamtube uses a smaller inlet area. Net steady axial momentum flux gives the drag, then a separate constant-load model tests the slide.')
}
{
 const gaps=[0,.7].flatMap(p=>[0,1.2].map(c=>1.8-p-c))
 assert(max(...gaps)>0&&min(...gaps)<0&&1.8-.7>0)
 verify('08-11',[[min(...gaps),1,'mm']],'At the closest point, a permissible combination of the two encroachments admits contact. The original cable trials cannot exclude it.')
}
{
 const cases=500*100*100
 const lost=100*100+499
 close(lost/cases,.0020998)
 assert(100*100>499)
 verify('08-12',[[lost/cases,7],[100*lost/cases,3]],'Among five million equally weighted states, a failed supply disables both sensors in ten thousand. Both fail despite power in another 499 states.')
}
{
 const s=2,halfTrack=.20
 const yaw=(1.01-1)*s/(2*halfTrack)
 const mean=2.01
 close(mean+halfTrack*yaw,2.02);close(mean-halfTrack*yaw,2)
 assert(yaw>.03)
 verify('08-13',[[mean+halfTrack*yaw,2,'m'],[mean-halfTrack*yaw,2,'m'],[yaw,2,'rad']],
 'Reconstruct both signed wheel paths from their mean and half-track. Increasing the right path produces positive net yaw. The time history is unspecified.')
}
{
 const k=2.4/36,T=.18*k*64+.22,demand=k*64
 assert(T<1.1&&.18*demand+.22<1.1)
 verify('08-14',[[demand,3,'N'],[T,3,'N·m']],
 'Use the unrounded force and the same perpendicular radius. The joint passes the torque comparison. The unexplained mark remains a separate unresolved observation.')
}
assert.equal(Object.keys(report).length,28)
return report
}
