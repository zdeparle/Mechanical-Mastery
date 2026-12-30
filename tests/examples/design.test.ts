import {test as suite} from 'node:test'
import assert from 'node:assert/strict'
import {examples} from './load'

suite('Manufacturing, machine design and fracture · recompute the third worked example in every week',async()=>{
const subjects=["manufacture","machine","fracture"]
const rows=await examples(subjects,3)
const key=(row:{course:string,week:string})=>row.course+'/'+row.week
const seen=new Set<string>(),titles=new Set<string>()
let embedded=0,comparisons=0
function close(a:number,b:number,tol=1e-9){
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+' ≠ '+b)
  comparisons++
}
function test(id:string,verify:(check:{has:(...parts:string[])=>void,number:(x:number,digits:number)=>void,close:typeof close})=>void){
  const row=rows.find(r=>key(r)===id)
  assert(row&&!seen.has(id),id)
  seen.add(id)
  const example=row.example
  assert(!titles.has(example.title)&&example.steps.length>=3&&example.prompt.length>90&&example.check.length>35,id)
  titles.add(example.title)
  const answers=[...example.steps.flatMap(s=>[s.text,s.math]),example.check].join(' ')
    .replaceAll('−','-').replaceAll('\\,','').replaceAll('{,}','').replace(/[\u202F\u2009]/g,'')
  const has=(...parts:string[])=>parts.forEach(part=>assert(answers.includes(part),id+' missing '+part))
  const number=(x:number,digits:number)=>{
    const text=x.toFixed(digits)
    assert(new RegExp('(?<![.0-9])'+text.replace('.','\\.')+'(?![0-9]|\\.[0-9])').test(answers),id+' missing '+text+' in '+answers.slice(-220))
    embedded++
  }
  try{verify({has,number,close})}catch(e){console.error(id);throw e}
}
test('manufacture/01',({number,has,close})=>{
  const faces=[.009,.015],band=(x:number,d:number)=>[x-d,x+d].flatMap(w=>faces.flatMap(a=>faces.map(b=>w+a+b)))
  const full=band(14.986,.016),narrow=band(14.986,.012)
  number(Math.min(...narrow),3)
  number(Math.max(...narrow),3)
  number((Math.max(...full)-Math.min(...full))*1000,0)
  number((Math.max(...narrow)-Math.min(...narrow))*1000,0)
  assert(Math.min(...full)<14.99&&Math.max(...full)>15.03)
  close(Math.min(...narrow)-14.99,15.03-Math.max(...narrow))
  has('empty interval','14.984','14.988')
})

test('manufacture/02',({number,has,close})=>{
  const area=(r:number)=>Math.PI*r*r+128*Math.PI/r
  for(let i=1;i<=2000;i++)assert(area(i/100)>=area(4)-1e-10)
  close(area(4),48*Math.PI)
  number((64*Math.PI/area(4)/1.2)**2,3)
  number(1.2*Math.sqrt(1.25),3)
  assert(64*Math.PI/area(4)<1.2*Math.sqrt(1.25))
  has('r=h=4','Changing proportions alone')
})

test('manufacture/03',({number,has,close})=>{
  const before=(270000/(20000/20)-180)/240-Math.log(25/20)
  const stress=(h:number)=>180+240*(before+Math.log(25/h))
  const load=(h:number)=>20*stress(h)/h
  close(load(20),270)
  number(before,4)
  number(stress(18),2)
  number(load(18),2)
  number(load(18)-300,2)
  assert(load(18)>325&&load(19)<325)
})

test('manufacture/04',({number,has,close})=>{
  const drift=(d:number)=>.1+36.15*Math.cos((90-d)*Math.PI/180)
  let lo=0,hi=10
  for(let i=0;i<50;i++){const mid=(lo+hi)/2;if(drift(mid)>.5)hi=mid;else lo=mid}
  number(lo,3)
  number(drift(.9),3)
  number(.011*36.15,3)
  assert(drift(.63)<.5&&drift(.64)>.5)
  has('±0.63°')
})

test('manufacture/05',({number,has,close})=>{
  const energy=(h:number)=>(210+360*(h-.05)/.15)/(3000*h)
  number(energy(.1),2)
  number(energy(.2),2)
  const h=(210-360*.05/.15)/(3000-360/.15)
  close(energy(.15),1)
  number(h,3)
  has('90','800')
  assert(energy(.05)>1&&energy(.2)<1)
})

test('manufacture/06',({number,has,close})=>{
  const hz=4000*3/60,t=2*Math.PI*20/(.08*hz)
  number(2*Math.PI*(20-6)/t*60,0)
  number(t,2)
  number(2*Math.PI*20,2)
  number(2*Math.PI*20/((2*Math.PI*14/(960/60))*hz),4)
  close(672/60*t,28*Math.PI)
  has('engagement')
})

test('manufacture/07',({number,has,close})=>{
  const equiv=45+30*(150/100)**3
  number(equiv-45,2)
  number(equiv,2)
  number(14*equiv/2160,3)
  number(15*equiv/2160,3)
  assert.equal(Math.floor(2160/equiv),14)
  close(equiv/2160,13/192)
  has('Fourteen fit')
})

test('manufacture/08',({number,has,close})=>{
  const parallel=80*.982*.8+60*.995*.6,transverse=60*.995*.8-80*.982*.6
  const p=Math.hypot(parallel,transverse)
  const angle=(Math.acos(.8)+Math.asin(transverse/p))*180/Math.PI
  number(p,2)
  number(angle,2)
  number(transverse,3)
  number(transverse/p,5)
  assert(p>=98.5&&p<=99.5&&angle>37.07)
  has('steepens')
})

test('manufacture/09',({number,has,close})=>{
  const solid=.72*1e5
  const h=solid/(.9*98*49)
  number(h,2)
  number(20*Math.cbrt(.8),2)
  assert(.9*98*49*18.2>78e3&&solid===72000)
  close(h*.98*.98/20,.8)
  has('78,000','72,000')
})

test('manufacture/10',({number,has,close})=>{
  const k=[.2,.4].map(t=>750*250/t),d=3000/(k[0]+k[1])
  number(d,5)
  number(k[0]*d/250,0)
  number(k[1]*d/250,0)
  close(k[0]*d,2000)
  close(k[1]*d,1000)
  assert(k[0]*d/250>7&&k[1]*d/250<7)
  has('thinner pad exceeds')
})

test('manufacture/11',({number,has,close})=>{
  const fits=[-1,1].flatMap(x=>[-1,1].map(y=>(12-x-(-4-y))/2))
  const slope=(v:number)=>1000*v/80
  number(slope(Math.min(...fits)),1)
  number(slope(Math.max(...fits)),1)
  number(110*80/1000,1)
  close(4+9-1,12)
  close(4-9+1,-4)
  has('Neither acceptance nor rejection')
})

test('manufacture/12',({number,has,close})=>{
  const max=21/(3*1.33),p=Math.sqrt((6-3.6)*(6+3.6))
  number(max,2)
  number(p,1)
  number(7/p,2)
  number(7/6,2)
  close(Math.hypot(p,3.6),6)
  assert(p<max&&max<6)
})

test('manufacture/13',({number,has,close})=>{
  const flow=72+8,avg=16/flow*60
  const slow=(avg*flow-10*72)/8
  number(avg,0)
  number(slow,0)
  number((10*72+slow*4)/60,0)
  assert(16-8*slow/120<=14.5)
  has('Shipment rate stays')
})

test('manufacture/14',({number,has,close})=>{
  let lo=0,hi=1
  for(let i=0;i<60;i++){const mid=(lo+hi)/2;if((1-.8*mid)**150>.05)lo=mid;else hi=mid}
  number(100*lo,3)
  number(80*lo,3)
  number(100*(1-.8*.02)**150,2)
  close(Math.pow(1-.8*lo,150),.05)
  assert(.8*lo<.02&&lo>.02)
  has('number limits flags')
})

test('machine/01',({number,has,close})=>{
  const schedule=[[160,.4],[-80,.6],[30,1]]
  const load=schedule.reduce((sum,[f,t])=>sum+f*f*t,0)
  const rms=(rest:number)=>Math.sqrt(load/(rest+2))
  let lo=0,hi=5
  for(let j=0;j<60;j++){const a=(lo+hi)/2;if(rms(a)>75)lo=a;else hi=a}
  number(rms(0),2)
  number(hi+2,4)
  number(hi,4)
  const ms=Math.ceil(1000*hi)
  assert(rms((ms-1)/1000)>75&&rms(ms/1000)<=75)
  number(ms,0)
  number(60/(hi+2),2)
  number(60/(ms/1000+2),2)
  number(60/26,4)
  close(load,14980)
  assert(hi>60/26-2)
  has('12,981')
})

test('machine/02',({number,has,close})=>{
  const left=(x:number,m:number)=>(1000*(.3-x)-m)/.3
  number(left(.19,90),1)
  number(left(.2,90),1)
  number(1000-left(.18,0),0)
  close(left(.2,85),50)
  assert(left(.2,90)>0&&left(.2,90)<50)
  has('85','lift-off')
})

test('machine/03',({number,has,close})=>{
  const k=(d:number,n:number)=>80000*d/(8*8**3*n)
  const a=k(3,6),b=k(2,5),rest=(75-3*a)/(a+b)
  number(a,3)
  number(b,3)
  number(3*a,2)
  number(rest,2)
  number(rest+3,2)
  number((rest+3)*a,2)
  number(rest*b,2)
  close((rest+3)*a+rest*b,75)
  assert((24-3)>(16+2))
})

test('machine/04',({number,has,close})=>{
  const screen=(s:number,age:number)=>{
   const low=15*(3+s-age),high=low+60
   return [low,12-age-high/15,1.4*((high-low)/240+(high+low)/420)]
  }
  const passed=[0,1.25,2].filter(s=>[0,2].every(age=>{const [a,b,u]=screen(s,age);return a>=30&&b>=3&&u<=1}))
  assert.deepEqual(passed,[1.25])
  number(screen(1.25,2)[0],2)
  number(screen(1.25,2)[1],2)
  number(screen(1.25,0)[2],3)
  close(screen(1.5,0)[2],1)
  has('1.50')
})

test('machine/05',({number,has,close})=>{
  const stroke=(force:number)=>force/180+force/420
  const force=(dx:number)=>dx/stroke(1)
  number(11-force(.012),3)
  number(force(.055),3)
  number(11+force(.055-.012),3)
  number(stroke(5),5)
  number((stroke(5)+.012)/.00055,0)
  close(stroke(16.418-11),.043)
  assert(stroke(5)+.012<.055)
})

test('machine/06',({number,has,close})=>{
  const travel=12*.003,frame=12*.002,bolt=(travel-frame)/(.006-.002)
  number(travel-frame,3)
  number(12-bolt,2)
  number(bolt/12,2)
  close(1/(.003-.002)-1/(.006-.002),750)
  close(9/(1-bolt/12),12)
  has('1000','250')
})

test('machine/07',({number,has,close})=>{
  const pts=[[30,0],[-15,30],[-15,-30]]
  const f=pts.map(([x,y])=>[400-10*y,-200+10*x])
  close(f[0][1],100)
  close(f.reduce((v,a)=>v+a[0],0),1200)
  close(f.reduce((v,a)=>v+a[1],0),-600)
  const M=pts.reduce((m,[x,y],i)=>m+x*f[i][1]-y*f[i][0],0)
  number(M,0)
  for(const x of [0,20])number((-600*x-M)/1200,2)
  number(pts.reduce((s,[x,y])=>s+x*x+y*y,0),0)
})

test('machine/08',({number,has,close})=>{
  const end=(sgn:number,k:number,bias:number)=>bias+sgn*(.02+40/k)
  const span=(k:number,bias=0)=>end(1,k,bias)-end(-1,k,bias)
  number(span(2000,.021),3)
  number(40/(.065/2-.02),0)
  number(.065-2*40/2000,3)
  close(span(3200),.065)
  assert(span(3199)>.065)
})

test('machine/09',({number,has,close})=>{
  let a=0,b=0
  for(let i=0;i<80;i++){a=b/2+600/150;b=.9*a+300/150}
  number(a,2)
  number(b,2)
  close(150*(.1*a+.5*b),900)
  assert(a<10&&b>10)
  has('900 J')
})

test('machine/10',({number,has,close})=>{
  const J=.75/125
  const duration=80/60,theta=duration*80/2,loss=35*J*theta,E=.5*J*80**2,brake=(E-loss)/theta
  const table=2*(E-.5*.0012*80**2)/(80/5)**2
  number(table,3)
  number(-brake,3)
  number(-brake*80,0)
  number(E,1)
  number(loss,1)
  number(E-loss,1)
  close((.75-.21)/J,90)
  close(-.21/J,-35)
})

test('machine/11',({number,has,close})=>{
  const m=(x:number)=>Math.hypot(675*x-900*Math.max(0,x-.1),300*x-1200*Math.max(0,x-.3))
  number(m(.1),2)
  number(m(.3),2)
  number(Math.hypot(67.5,90),1)
  close(m(.4),0)
  close(Math.max(...Array.from({length:4001},(_,i)=>m(i/10000))),m(.3))
  assert(m(.3)<100)
  has('second wheel')
})

test('machine/12',({number,has,close})=>{
  const bounds=(s:number)=>[-.005,.005].flatMap(a=>[-.005,.005].map(b=>8.225+a-(s+b)))
  for(const s of [8,8.05]){const values=bounds(s);number(Math.min(...values),3);number(Math.max(...values),3);assert(values.some(g=>g<.17||g>.23))}
  const worst=(n:number)=>.1/(2*(n-1))+.01
  number(worst(4)-.01,5)
  assert(worst(3)>.03&&worst(4)<.03)
  const maxStep=2*(.030-.010)
  number(maxStep,3)
  assert.equal(1+Math.ceil(.100/maxStep),4)
  has('four sizes')
})

test('machine/13',({number,has,close})=>{
  const contrast=[-2,2].flatMap(a=>[-2,2].flatMap(b=>[-2,2].flatMap(c=>[-2,2].map(d=>31+d-(37+b+18+c-42-a)))))
  number(Math.min(...contrast),0)
  number(Math.max(...contrast),0)
  number(37+18-42,0)
  assert(13+6<31-2)
  has('swap order reversed','-13')
})

test('machine/14',({number,has,close})=>{
  const trials=[20,24,28].map(mm=>{
   const w=600/mm,t=.6/4,theta=w*t/2
   return {mm,w,T:(.5*9*.6**2+6*.5*.6*t+.5*.004*w*w)/theta}
  })
  assert.deepEqual(trials.filter(a=>a.w<=26&&a.T<=1.7).map(a=>a.mm),[24])
  number(trials[1].T,3)
  number(trials[2].T,3)
  number(600/26,2)
  number(1000*Math.sqrt(.004*4/42),2)
  close(trials[1].w,25)
})

test('fracture/01',({number,has,close})=>{
  const phases=(step:number)=>Array.from({length:20},(_,k)=>(k*step)%20)
  const old=phases(10),fresh=phases(7)
  assert(!old.some(x=>x>=3&&x<5))
  assert.equal(new Set(fresh).size,20)
  for(let u=0;u<200;u++)assert(fresh.some(x=>(x-u/10+20)%20<2))
  number(fresh[11],0)
  number(fresh[12],0)
  close(84-4*20,4)
  has('77 ms','84 ms','1 ms')
})

test('fracture/02',({number,has,close})=>{
  const n=18000/80*Math.sqrt(3)/2,t=18000/80*.5
  const axial=n+t*t/n
  number(n,2)
  number(t,2)
  number(axial,2)
  number(18000/axial,2)
  assert(axial>250&&Math.hypot(n,t)<250)
  close(Math.hypot(n,t)*80,18000)
})

test('fracture/03',({number,has,close})=>{
  const unit=Math.sqrt(Math.PI/200)
  const mean=99*unit,halfRange=49.2*unit
  number(mean-halfRange,2)
  number(mean+halfRange,2)
  number(165*unit,2)
  number(mean,2)
  assert(mean+halfRange<19&&165*unit>19)
  close((mean+halfRange+mean-halfRange)/2,mean)
})

test('fracture/04',({number,has,close})=>{
  const C=(x:number)=>.01+.0016*x+.0002*x*x
  const rate=(x:number,fixed:boolean)=>{
   const E=(d:number)=>fixed ? .5*.06**2/C(d) : -.5*6*6*C(d)
   const h=(x===0?1:-1)*1e-4
   return (3*E(x)-4*E(x+h)+E(x+2*h))/(2*h*1e-3*.012)
  }
  number(rate(0,true),0)
  number(rate(.1,false),0)
  number(rate(.1,true),0)
  number(.06/C(.1),2)
  assert(rate(.1,true)<2440&&rate(.1,false)>2440)
  close(rate(0,true),rate(0,false),1e-7)
  has('2440')
})

test('fracture/05',({number,has,close})=>{
  const util=(x:number)=>1.5*(x-.2*x)/2/210+1.8*(x+.2*x)/2/630
  const max=1/util(1)
  number(max,2)
  number(max*1.8,2)
  number(.6*max,2)
  number(1.08*max,2)
  number(.6*max/210*100,1)
  number(1.08*max/630*100,1)
  assert(max*1.8<450)
  close(util(max),1)
})

test('fracture/06',({number,has,close})=>{
  const fixture=.004*6,elastic=6000*12/(12*200000),plastic=.108-fixture-elastic
  const life=(dx:number)=>(.18*24/dx)**2/2
  number(fixture,3)
  number(elastic,3)
  number(plastic,3)
  number(plastic/24,5)
  number(life(plastic),0)
  number(life(plastic+fixture),0)
  close(fixture+elastic+plastic,.108)
})

test('fracture/07',({number,has,close})=>{
  const speed=1e-11*14**3
  const achieved=(n:number)=>1.15*80*Math.sqrt(Math.PI*(.003+n*speed))
  let left=0,right=1e6
  for(let j=0;j<65;j++){const m=(left+right)/2;if(achieved(m)>14)right=m;else left=m}
  number((.003+speed*left)*1e3,3)
  number(14*80/achieved(0),2)
  number(14*80/achieved(.006/speed),2)
  assert.equal(Math.round(left),159296)
  has('159,296','2.744')
  close(achieved(left),14)
})

test('fracture/08',({number,has,close})=>{
  const overlaps=[]
  for(let both=0;both<=1000;both++){
   const a=150-both,b=100-both,neither=1000-both-a-b
   if(Math.min(a,b,neither)>=0)overlaps.push(both)
  }
  assert.equal(overlaps.length,101)
  number(100*Math.max(...overlaps)/1000,0)
  number(100*20/150,2)
  number(100*.15*.1,2)
  assert(overlaps.some(x=>x>20)&&overlaps.some(x=>x<=20))
  has('paired study')
})

test('fracture/09',({number,has,close})=>{
  let h=0
  const ds=500
  for(let i=0;i<1e4;i++){
   const dh=(y:number)=>.00002*(300-1000*y)*ds/(2000*100)
   h+=dh(h+dh(h)/2)
  }
  number(h,4)
  number(300-1000*h,2)
  number(.00002*300*5e6/(2000*100),3)
  close(h,.3*(1-Math.exp(-.5)))
  assert(h<.13&&300-1000*h>0)
})

test('fracture/10',({number,has,close})=>{
  const first=1/6,second=(1-first)/4,last=1-first-second
  const hours=10*first+30*second+50*last
  number(hours,2)
  close(second,5/24)
  close(last,5/8)
  assert(hours<40)
  has('5/24','5/8')
})

test('fracture/11',({number,has,close})=>{
  const S=(x:number)=>(Math.exp(-x/2000)+Math.exp(-x/500))/2
  const h=(x:number)=>3*Math.log(S(x))-4*Math.log(S(x+.5))+Math.log(S(x+1))
  number(S(1000)*100,2)
  number(Math.exp(-.5)/(2*S(1000)),4)
  number(h(1000),6)
  number(h(0),5)
  assert(h(0)>h(1000)&&h(1000)>.0005)
  close(h(1e5),.0005,1e-7)
})

test('fracture/12',({number,has,close})=>{
  let connected=0,basic=0,bypass=0
  for(let state=0;state<32;state++){
   const bits=[1,2,4,8,16].map(mask=>!!(state&mask))
   const [a,b,c,d,link]=bits
   const p=[.95,.9,.95,.9,.8].reduce((v,r,i)=>v*(bits[i]?r:1-r),1)
   const direct=a&&b||c&&d
   if(direct||link&&(a||c)&&(b||d))connected+=p
   if(direct)basic+=p
   if(link&&(a||c)&&(b||d))bypass+=p
  }
  number(connected,6)
  number(basic,6)
  number(bypass/.8,6)
  number(connected*100,2)
  number(connected-basic,5)
  assert(connected>.985&&connected-.985<.001)
})

test('fracture/13',({number,has,close})=>{
  const p=.005
  const lost=(q:number)=>p*(.04+.96*.2)+(1-p)*q
  let lo=0,hi=.01
  for(let i=0;i<50;i++){const m=(lo+hi)/2;if(lost(m)>p)hi=m;else lo=m}
  number(lost(.004)*1e5,0)
  number(lost(.004)*100,3)
  number((lost(.004)-p)*100,3)
  number(lost(0)*100,3)
  number(lo*100,5)
  assert(lost(.004)>p)
  close((p-lost(0))*1e5,384)
})

test('fracture/14',({number,has,close})=>{
  const response=(a:number,f:number)=>3*(f+.045+.0009*a*a)
  const depth=(travel:number,f:number)=>{
   let lo=0,hi=6
   for(let i=0;i<50;i++){const mid=(lo+hi)/2;if(response(mid,f)>travel)hi=mid;else lo=mid}
   return hi
  }
  const vals=[.222,.228].flatMap(t=>[.012,.014].map(f=>depth(t,f)))
  number(Math.min(...vals),3)
  number(Math.max(...vals),3)
  number(5-Math.max(...vals),3)
  number(response(5,.012),4)
  assert(response(5,.012)>.228)
  close(response(Math.max(...vals),.012),.228)
})
assert.equal(rows.length,seen.size)
assert(embedded>rows.length&&comparisons>0)
})
