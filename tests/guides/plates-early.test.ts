import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {getLesson} from '../../src/course/book'

// Independent drawing schedule. A worked plate must survive a change to
// the experiment defaults without silently switching to the learner's run.
const captions:Record<string,[string[],string[]]>={
  '01-01':[['0.75 m/s','4 s','3,000','1 mm'],['66 mm/s','1,440','2.60 mm']],
  '01-02':[['1.6 m/s','2 s','120°'],['3.6 mm','9 mm east','8 mm south']],
  '01-03':[['+1.2 m/s','2 s','−0.8 m/s','3 s'],['−12 mm','0 ms','+39 mm','60 ms','+16 mm','160 ms','800 mm/s']],
  '01-04':[['1 m/s','3 s','0.5 m/s','0.7848 m','2.75 m'],['0.54 m','9.81 m/s²','3.06 m/s²','0.36 s']],
  '02-01':[['4 s','−0.75 m','−0.10 m','−0.30 m'],['8.4 µm','168 parts','11.4 µm','285 parts','9 µm','200 parts']],
  '02-02':[['+0.60','−0.20','+0.10 m/s','0.243','0.300','0.356 m'],['6 + 17t³','0.75 s','1.25 s','51.5 mm/s']],
  '02-03':[['1.5 s','+0.60','−0.30','−0.30 m/s'],['24 mm','6 + x²/48','260 mm²']],
  '02-04':[['4 s','2.000 m','0.55 m/s','0.90 m/s'],['0.5 mm','6 mm','2.0 mm','19.2 mm','3 mm']],
  '03-01':[['14 kg','32 N','60°','9 N','2 kg'],['62 N','13 N','225 N']],
  '03-02':[['18 kg','+3.0 m/s','45 N','0.80 s'],['7.5 kg','1.40 m/s','3.6 m/s²','18 N','0.20 s']],
  '03-03':[['16 kg','2.50 m/s','1.25 m','2.00 m','90 W'],['1.40 m/s','0.55 m/s','32 N']],
  '03-04':[['16 kg','1.80 m/s','0.40 s','0.30 m'],['4 kg','2.52 m/s','0.21 s','80 N']],
  '04-01':[['0.25 m','80 N','150°','3 N·m'],['48 mm','36 mm','30 mm right','40 mm up','40 mm right','30 mm up','125 N']],
  '04-02':[['4 m','400 N','5 m'],['420 N','45°','126 N','350 N']],
  '04-03':[['3 m','800 N','2 m'],['0.50 m','1.20 m','400 N','384 N']],
  '04-04':[['200 N','4 m','600 N','3.8 m','2 m','0.45'],['660 N','0.90 m','0.42 m','1 m','0.8T','0.6T','0.50']],
  '05-01':[['175 mm','75 mm²','9.0 kN','175.21 mm'],['84 mm','63 mm','900 microstrain','0.1008 mm','1,900 microstrain']],
  '05-02':[['180 mm','150 GPa','270 MPa','0.32%'],['0.42%','0.35%','120 GPa','264 MPa']],
  '05-03':[['600 mm','90 mm²','200 GPa','180 mm²','70 GPa','0.06 mm','6.90 kN'],['0.153 mm','0.045 mm','11 and 22 kN/mm']],
  '05-04':[['25 mm','15 mm','0.95 m','120 N·m','75 GPa','65 MPa','2°'],['0.40 m','72 N·m','0.60 m','48 N·m','2,000 N·m²','0.70°']],
  '06-01':[['1 m','120 N','0.25 m','0.60 m'],['2.40 m','300 N/m']],
  '06-02':[['30 mm across','4 mm deep','4 mm wide','30 mm from'],['18 × 36 mm','12 × 18 mm','18 to 24 mm']],
  '06-03':[['100 N','1,000 mm','40 mm wide','10 mm high','10 mm wide','40 mm high','0.50 mm'],['1.20 m','192 N','7,200 N·m²','0.75 mm']],
  '06-04':[['2 m','200 GPa','3 kN','40 × 10 mm','20 × 20 mm'],['2.40 m','1.20','2.88 kN·m²']],
}
test('all 48 text equivalents include the actual quantities and directions for the given case',async()=>{
  assert.equal(Object.keys(captions).length,24)
  for(const [id,expected] of Object.entries(captions)){
    const {plates}=await getLesson(id)
    assert(plates)
    for(const [i,draw] of [plates.example,plates.comparison].entries()){
      const s=renderToStaticMarkup(draw()).match(/<figcaption>([^<]+)<\/figcaption>/)?.[1].replace(/\s/g,' ')
      assert(s,id)
      for(const value of expected[i]){
        assert(s.includes(value),id+' drawing '+i+' needs '+value)
      }
    }
  }
})

const close=(a:number,b:number,tol=1e-8)=>assert(Math.abs(a-b)<=tol,a+' vs '+b)
async function inspect(id:string){
  const {guide,rig}=await getLesson(id)
  assert(guide)
  const read=(settings:Record<string,number>,t=1)=>Object.fromEntries(
    rig.solve(rig.normalize({...rig.defaults,...settings}),t).metrics.map(m=>[m.key,m.value]))
  return {read,body:guide.explain.join(' '),caseText:guide.example.steps.join(' ')}
}

test('the signed projection and the edited camera move use the intervals stated in the explanation',async()=>{
  const {body,read}=await inspect('01-02')
  for(const angle of [30,90,120]){
    const east=1.2*Math.sin((90-angle)*Math.PI/180)
    close(read({speed:1.2,angle}).vx,east)
    if(angle!==90)assert(body.includes(east.toFixed(2).replace('-','−')+' m/s'))
  }
  const cut=await inspect('02-01')
  // The first positive ramp ends at t=1. The only turn in the edit is
  // one third of a second into the ramp from +0.30 to −0.60 m/s.
  const x1=-1.2+.90/2,x2=x1+(.90+.30)/2,x3=x2+(.30-.60)/2
  const xmax=x2+.30/3/2
  const r=cut.read({origin:-1.2,v1:.90,v2:.30,v3:-.60,duration:4,window:2})
  close(r.average,(x3-x1)/2)
  close(r.speed,((xmax-x1)+(xmax-x3))/2)
  close(xmax,-.10)
  assert(cut.caseText.includes(r.speed.toFixed(3)+' m/s'))
})

test('the two constant brakes and two pulse profiles agree with the new intermediate readings',async()=>{
  const power=await inspect('03-03')
  for(const stroke of [.80,1.60]){
    const t=2*stroke/2
    const energy=12*2**2/2
    const peak=2*energy/t
    close(power.read({mass:12,speed:2,stroke}).peak,peak)
    assert(power.body.includes(String(peak)))
  }
  const pulse=await inspect('03-04')
  for(const profile of [1,3]){
    const d=pulse.read({mass:16,speed:1.8,profile,duration:.4},.5)
    // Independent trapezoid area over the first 0.20 s.
    const magnitude=(profile===1?0+144:144+72)*.2/2
    close(d.impulse,-magnitude)
    close(d.velocity,1.8-magnitude/16)
  }
})

test('the signed couple and first-limit comparisons reproduce the directions printed in the guide',async()=>{
  const handle=await inspect('04-01')
  for(const angle of [30,150,-30]){
    const sense=angle>0?1:-1
    for(const couple of [0,-5])
      close(handle.read({length:.30,force:100,angle,couple}).M,100*.15*sense+couple)
  }
  assert(handle.body.includes('−20 N·m'))
  const base=await inspect('04-04')
  for(const mu of [.30,.40,.50]){
    const test=base.read({position:3.6,load:600,height:2,push:500,mu})
    const push=Math.min(800*mu,(200*2+600*.4)/2)
    close(test.left,800-(600*3.6+200*2+push*2)/4)
  }
  assert(base.body.includes('240 N with 40 N'))
})

test('the slotted tie and hollow section checks reproduce the two revised design comparisons',async()=>{
  const ties=await inspect('05-03')
  for(const slack of [0,.05]){
    // Equate the common travel calculated independently at both ends.
    const kA=200*80/500,kB=70*160/500
    const B=(6/kA-slack)/(1/kA+1/kB)
    const result=ties.read({load:6,slack,areaA:80,areaB:160,length:500})
    close(B,result.B)
    close((6-B)/kA,slack+B/kB)
    assert(ties.body.includes(B.toFixed(2)+' kN'))
  }
  const drive=await inspect('05-04')
  for(const [outer,bore] of [[20,0],[25,60]]){
    const r=outer/2,r0=r*bore/100
    const J=Math.PI*(r**4-r0**4)/2
    const stress=100000*r/J
    const angle=stress/80000*800/r*180/Math.PI
    const read=drive.read({outer,bore,length:.80,torque:100,modulus:80})
    close(read.twist,angle)
    close(read.stress,stress)
    assert(drive.body.includes(angle.toFixed(2)+'°'))
    assert(drive.body.includes(stress.toFixed(2)))
  }
})

test('the camera position plot and the deflected shape answer different questions',async()=>{
  const {body}=await inspect('06-03')
  const {rig}=await getLesson('06-03')
  assert(body.includes('Sag under a moving load')&&body.includes('Deflection along the rail'))
  // Centered point load on a prismatic simply supported rail. Integrate
  // M/EI to the center from the symmetric half with zero center slope.
  const length=1000,P=100,E=200000
  for(const [b,h] of [[40,10],[10,40]]){
    const I=b*h**3/12
    const centerSag=P/2*(length/2)**3/(3*E*I)
    close(centerSag,h===10?3.125:.1953125)
    const a=length/4
    const cameraSag=P*a*a*(length-a)**2/(3*E*I*length)
    const middleSag=P*a/(12*E*I)*(3*length**2/4-a*a)
    assert(cameraSag<middleSag)
    const solved=rig.solve({...rig.defaults,edge:Number(h===40),position:.25},1)
    const local=solved.metrics.find(m=>m.key==='sag')
    const shape=solved.plots.find(p=>p.title==='Deflection along the rail')?.series.find(s=>s.label==='Current shape')
    const center=shape?.points.find(([x])=>x===.5)
    assert(local&&center)
    close(local.value,cameraSag)
    close(center[1],middleSag)
  }
})
