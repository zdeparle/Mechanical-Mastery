import test from 'node:test'
import assert from 'node:assert/strict'
import {investigations} from '../../src/degree/investigations'
import {viewAt} from '../../src/degree/labs/sequence'

const get=(course:string,week:string)=>investigations.find(row=>row.course===course&&row.week===week)!
function near(actual:number,wanted:number,tol=1e-11){
  assert(Math.abs(actual-wanted)<tol,String(actual)+' vs '+wanted)
}

test('coasting after two opposing drive pulses retains momentum even at zero drive impulse',async()=>{
  const row=get('diffeq','06'),lab=await row.read()
  assert.equal(row.edition,'dee2f68da8ad')
  const samples=lab.record.rows
  const c=3,m=c/Math.log(samples[1][2]/samples[2][2])
  // Step through each constant input. Integrate displacement over the
  // interval independently of the momentum relation used in the lesson.
  let v=0,x=0,drive=0,drag=0
  for(let i=0;i<samples.length-1&&samples[i][0]<3;i++){
    const [time,F]=samples[i],dt=samples[i+1][0]-time,steady=F/c
    const decay=Math.exp(-dt*c/m)
    const travel=steady*dt+(v-steady)*(1-decay)*m/c
    x+=travel
    drive+=F*dt
    drag-=c*travel
    v=steady+(v-steady)*decay
    near(v,samples[i+1][2],.005)
  }
  near(drive,0)
  near(v,-.75)
  near(drag,-3.24606384200017)
  near(m*v,drive+drag)
  near(x,1.08202128066672)
  near(3+Math.log(x/.05)*m/c,7.435656968553416)
  const review=lab.report.review.map(s=>s.text).join(' ')
  assert.match(lab.question,/drive applies/)
  assert.match(review,/−0.750 m\/s, compared with a recorded −0.749 m\/s/)
  assert.match(review,/−3\.246 N·s/)
  assert(!review.includes('zero total force impulse'))
})

test('shared dwell samples have a different error bound from an independently measured voltage zero',async()=>{
  const lab=await get('physics2','09').read()
  const rows=lab.record.rows,turns=80
  const flux=(errors:number[],extra=0)=>{
    const v=rows.map((r,i)=>r[1]+errors[i])
    const dwell=rows.flatMap(([t],i)=>t===4||t===6?[v[i]]:[])
    assert.equal(dwell.length,2)
    const zero=(dwell[0]+dwell[1])/2+extra
    return -rows.slice(1).reduce((sum,[time],i)=>
      sum+(time-rows[i][0])*((v[i]+v[i+1])/2-zero),0)/turns
  }
  near(flux(rows.map(()=>0)),0)
  near(flux(rows.map(()=>0),.05),.00625)
  const worst=(all:boolean)=>{
    let bound=0
    // A linear combination reaches an extreme at a corner. Refit the
    // offset from the perturbed record on each pass, including the dwell.
    for(let mask=0;mask<2**rows.length;mask++){
      const errors=rows.map(([time],j)=>all||time===4||time===6?((mask&(1<<j)) ? .05 : -.05):0)
      bound=Math.max(bound,Math.abs(flux(errors)))
    }
    return bound
  }
  near(worst(false),.00421875)
  near(worst(true),.0084375)
  assert(worst(false)<.005&&worst(true)>.005)
  const review=lab.report.review.map(s=>s.text).join(' ')
  for(const limit of ['0.00625','0.00422','0.00844'])assert(review.includes(limit))
})

test('the inspection setup does not disclose the measured step and the two anchor locations stay distinct',async()=>{
  const row=get('graphics','13'),lab=await row.read()
  assert.equal(row.title,'A recessed pad on a tilting fixture')
  assert.equal(row.title,lab.title)
  const setup=[lab.title,lab.question,lab.predict,lab.drawing?.description,...lab.context.map(s=>s.text)].join(' ')
  assert.doesNotMatch(setup,/eighty|80\s*(?:μm|microm)/iu)
  const brace=get('linear','14')
  assert.equal(brace.edition,'44fdde3f3df8')
  const frame=await brace.read()
  assert(frame.context.some(s=>s.text.includes('left location is the left base pin')))
  assert(viewAt(brace,frame,0).pending.length>0)
})

test('meeting a minimum time can require rounding up a feeder dimension or cycle duration',async()=>{
  const feeder=await get('manufacture','02').read()
  const heat=feeder.report.review.map(s=>s.text).join(' ')
  assert(32*2.3452**2<176&&32*2.3453**2>176)
  assert(heat.includes('175.99882')&&heat.includes('176.01383'))
  const stop=await get('physics1','05').read()
  const condition=stop.report.review.map(s=>s.text).join(' ')
  assert(.41842*1.90<.795&&.41843*1.90>.795)
  assert(condition.includes('0.41842')&&condition.includes('0.41843'))
})
