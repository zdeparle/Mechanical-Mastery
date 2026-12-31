import assert from 'node:assert/strict'
import type {DesignReview} from '../../src/degree/termReview/design'

type Stage=DesignReview['first']
function near(x:number,y:number,tol=2e-10){
  assert(Number.isFinite(x)&&Math.abs(x-y)<=tol, x+' differs from '+y)
}
function number(stage:Stage,i:number,unit:string,value:number,slips:number[],bound:number){
  const q=stage.tasks[i]
  assert(q.kind==='number')
  assert.equal(q.unit,unit)
  near(q.value,value)
  assert.equal(q.slips?.length,slips.length)
  slips.forEach((v,j)=>near(q.slips![j].value,v))
  assert(Math.max(q.abs,Math.abs(q.value)*(q.rel??0))<=bound)
}
function choice(stage:Stage,i:number,claims:boolean[],word:string){
  const q=stage.tasks[i]
  assert(q.kind==='choice')
  assert.equal(claims.length,q.options.length)
  assert.equal(claims.filter(Boolean).length,1)
  assert.equal(q.correct,claims.indexOf(true))
  assert(q.options[q.correct].text.includes(word),word)
}
function mentions(text:string,...anchors:string[]){
  for(const token of anchors)assert(text.includes(token),'Review no longer says '+token)
}

function press(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'0.0200 kg·m²','100 kPa','1.40','2.00','0.100 V','1.00 kΩ','1.30','1.50 V','2.32635','0.500 rad/s')
  mentions(a.brief,'0.200 L')
  mentions(b.brief,'0.240 L')
  const inertia=.0200,tail=2.32635*.500
  const openCircuit=(input:number)=>input+1000*(input/1000)
  const mean=(input:number)=>openCircuit(input)/.100
  const percentile=(input:number)=>mean(input)-tail
  const wheel=(speed:number)=>.5*inertia*speed**2
  function chamber(liters:number){
    const pv=100*liters
    // Specific internal energy increase of the ideal gas less work by
    // the exterior. A zero-energy start yields r = 1, never a second
    // forward root. For r > 1, dW/dr = pV(r^γ − 1)/r² is positive.
    const work=(r:number,external=1)=>pv*(Math.expm1(.4*Math.log(r))/.4-external*(1-1/r))
    const needed=work(2)
    const boundary=Math.sqrt(2*needed/inertia)
    function ratio(speed:number,outside=1){
      let lo=1,hi=3
      const target=wheel(speed)
      assert(speed>0&&work(lo,outside)<target&&work(hi,outside)>target)
      for(let i=0;i<55;i++){
        const m=(lo+hi)/2
        if(work(m,outside)<target)lo=m
        else hi=m
      }
      near(work(hi,outside),target)
      return hi
    }
    const adequate=(input:number)=>percentile(input)>=boundary
    const low=adequate(1.30),high=adequate(1.50)
    for(const trigger of [1.30,1.50])assert.equal(ratio(percentile(trigger))>=2,adequate(trigger))
    return {work,needed,boundary,ratio,low,high}
  }
  const small=chamber(.2),big=chamber(.24)
  const slow=percentile(1.3),fast=percentile(1.5)
  number(a,0,'rad/s',slow,[1.3/.1-tail,mean(1.3)],.001)
  number(a,1,'J',small.needed,[small.work(2,0),small.work(2,-1)],.002)
  number(a,2,'ratio',small.ratio(slow),[small.ratio(mean(1.3)),small.ratio(slow,0)],.00055)
  choice(a,3,[!small.low&&small.high,!small.low&&!small.high,small.low],'1.30 V')
  assert(25.5-tail<small.boundary&&small.boundary<slow-.001)
  mentions(a.review[1].text,small.boundary.toFixed(3))
  number(b,0,'rad/s',big.boundary,[small.boundary,big.boundary+tail],.001)
  number(b,1,'ratio',big.ratio(fast),[small.ratio(fast),big.ratio(mean(1.5))],.00055)
  choice(b,2,[!big.low&&big.high,big.low,!big.low&&!big.high],'1.50 V')
  assert(mean(1.3)<big.boundary-.001&&fast>big.boundary+.001)
  near(big.needed/small.needed,1.2)
  mentions(b.review[0].text,(wheel(fast)-big.needed).toFixed(3))
  mentions(p.extension,'0.80 J')
  const energy=big.needed+.80
  const v=(Math.sqrt(2*energy/inertia)+tail)*.05
  near(wheel(percentile(v)),energy)
  assert(wheel(percentile(1.46976))<energy&&wheel(percentile(1.46977))>energy)
  assert(1.30<v&&v<1.50)
  mentions(p.extensionNotes[2].text,'1.46976','1.50 V')
  if(p.extensionNotes[2].math){
    mentions(p.extensionNotes[2].text,'1.46977')
    mentions(p.extensionNotes[2].math,v.toFixed(9))
  }
}

function dye(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'1500 rpm','26-tooth','30-tooth','1.00 cm³','60.0 mm','10.0 mm','0.0100 Pa·s','900 kg/m³','below 50','2h','99 to 101 μm','1 μm','0.660','0.740')
  mentions(a.brief,'100 kPa')
  mentions(b.brief,'200 kPa')
  const gaps=[99,101].flatMap(display=>[-1,1].map(error=>display-error))
  const lo=Math.min(...gaps),hi=Math.max(...gaps)
  number(a,0,'μm',hi,[101,101+2],0)
  const disp=(z:number)=>1500*z/30/1000
  function slot(height:number,kPa:number){
    const h=height*1e-6,width=.06,length=.01,mu=.01
    // Simpson's single panel integrates the quadratic exactly. The wall
    // speeds vanish, leaving four sixths of the mid-plane value.
    const mid=kPa*1000/(2*mu*length)*(h/2)**2
    const avg=4*mid/6
    return {loss:avg*h*width*60000,Re:900*avg*2*h/mu}
  }
  const delivery=(h:number,kPa:number,z:number)=>disp(z)-slot(h,kPa).loss
  const passes=(kPa:number,z:number)=>gaps.every(h=>{
    const Q=delivery(h,kPa,z)
    return Q>=.660&&Q<=.740&&slot(h,kPa).Re<50
  })
  for(const kPa of [100,200]){
    const min=slot(lo,kPa),max=slot(hi,kPa)
    assert(min.Re<max.Re&&max.Re<50)
    near(max.loss/min.loss,(hi/lo)**3)
    near(max.Re/min.Re,(hi/lo)**3)
  }
  const low=(h:number)=>delivery(h,100,20),high=(h:number)=>delivery(h,200,26)
  number(a,1,'L/min',disp(20),[1500*30/20/1000,1.5],.0001)
  number(a,2,'L/min',low(hi),[low(101),low(lo)],.00012)
  const A=passes(100,20),B=passes(100,26)
  choice(a,3,[B,A,!A&&!B],'20 teeth')
  // Displacement can be reported to its disclosed tolerance. Upper and
  // lower delivery bounds, and maximum Re, are reachable at a legal gap.
  assert(low(hi)>.6816&&low(hi)<.6817)
  assert(.660<low(hi)-.0001&&low(lo)+.0001<.740)
  number(b,0,'L/min',high(lo),[high(99),high(hi)],.00012)
  number(b,1,'ratio',slot(hi,200).Re,[slot(hi,100).Re,slot(100,200).Re],.01)
  const C=passes(200,20),D=passes(200,26)
  choice(b,2,[C,!D&&high(100)>=.660&&high(100)<=.740,D],'26 teeth')
  assert(high(lo)>.7352&&high(lo)<.7353)
  assert(slot(hi,200).Re>31.83&&slot(hi,200).Re<31.84)
  assert(high(97)>.740&&high(103)<.660)
  mentions(b.review[1].text,high(97).toFixed(4),high(103).toFixed(4))
  // The two possible delivery limits give unequal inspection guards.
  // A symmetric rule uses the tighter guard at the high-gap end.
  mentions(p.extension,'±2 μm','200 kPa')
  const inverse=(q:number)=>100*Math.cbrt((1.30-q)/.6)
  const left=inverse(.740)+2,right=inverse(.660)-2
  const range=Math.min(100-left,right-100)
  near(high(left-2),.740)
  near(high(right+2),.660)
  near(slot(right+2,200).Re,32)
  assert(range>0&&range<1&&right-100<100-left)
  assert(high(102.17459)>.660&&high(102.17460)<.660)
  assert(high(97.72648)>.740)
  mentions(p.extensionNotes[2].text,'0.17459')
  if(p.extensionNotes[2].math)mentions(p.extensionNotes[2].math,range.toFixed(9))
}

function roller(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'6.00 Hz','0.100','0.500 mm','0.80 at 4 Hz','0.50 at 6 Hz','0.90 at 8 Hz','0.100–3.000 mm','20.0 °C','100.0 °C','0.0500 s','82.0–95.0 °C')
  mentions(a.brief,'1.000 mm')
  mentions(b.brief,'1.500 mm')
  function settings(rate:number,sensitivity:number){
    const omega=2*Math.PI*rate
    // Choose normalized mass. Both stiffness and applied force scale
    // with it, so response is independent of this arbitrary choice.
    const m=1,k=m*(2*Math.PI*6)**2,c=.2*Math.sqrt(m*k),F=.500*k
    const open=F/Math.hypot(k-m*omega**2,c*omega)
    const X=open*sensitivity
    const heat=(portion:number)=>20-80*Math.expm1(-portion/(rate*.050))
    const T=heat(.5)
    const margin=(mean:number)=>Math.min(mean-X-.100,3-mean-X)
    const qualifies=(mean:number)=>margin(mean)>=0&&T>=82&&T<=95
    return {rate,open,X,T,full:heat(1),margin,qualifies}
  }
  const low=settings(4,.80),mid=settings(6,.50),high=settings(8,.90)
  const best=(mean:number)=>Math.max(...[low,mid,high].filter(x=>x.qualifies(mean)).map(x=>x.rate))
  number(a,0,'°C',high.T,[high.full,120-high.T],.02)
  number(a,1,'mm',low.X,[low.open,2*low.X],.0006)
  number(a,2,'mm',mid.X,[mid.open,.500*.50],.0005)
  choice(a,3,[4,6,8].map(r=>best(1)===r),'4 Hz')
  assert(mid.X-.0005>1&&low.margin(1)>.0006&&high.margin(1)>0&&high.T+.02<82)
  number(b,0,'mm',mid.margin(1.5),[1.5-mid.X,mid.margin(1)],.0002)
  number(b,1,'°C',mid.T,[mid.full,120-mid.T],.02)
  choice(b,2,[8,6,4].map(r=>best(1.5)===r),'6 Hz')
  mentions(b.review[0].text,mid.margin(1.5).toFixed(3),(mid.T-82).toFixed(2))
  assert(mid.margin(1.5)<3-1.5-mid.X)
  assert(1.5-mid.X-.1501<.100&&1.5-mid.X-.1499>.100)
  const allowable=Math.min(1.5-.100,3-1.5)
  const gain=allowable/mid.X
  near(100*(gain-1),12)
  near(1.5-mid.X*gain,.100)
  near(1.5+mid.X*gain,2.900)
  assert(1.5-mid.X*(gain+1e-6)<.100)
  mentions(p.extensionNotes[2].text,'12%','0.100','2.900')
}

export function prove(p:DesignReview){
  switch(p.term){
    case 4:return press(p)
    case 5:return dye(p)
    case 6:return roller(p)
    default:throw Error('Expected a design review in terms 4–6')
  }
}
