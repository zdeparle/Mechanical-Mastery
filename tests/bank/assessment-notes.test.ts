import assert from 'node:assert/strict'
import test from 'node:test'
import {answerText,comparable,getItem,grade,scenarioId,setupId,type Item} from '../../src/bank'
import {previousNote,printedNote} from '../../src/bank/assessmentNotes'
import {chapterSeconds} from '../../src/bank/blueprint'
import {validPayload} from '../../src/core/payload'
import {withPrior} from '../../src/core/study'
import {skills} from '../../src/course/catalog'
import {answer} from '../recovery/examples'

const forms=['A','B'] as const
const reserved=['diagnostic','test1','test2','exam'] as const
const readings=(s:string)=>(s.match(/\d+(?:\.\d+)?/g)??[]).map(Number)
const solution=(q:Item)=>answerText(q,q.key)
function check(q:Item,value:number,unit:string){
  assert.equal(q.kind,'number')
  assert.equal(grade(q,String(value)+' '+unit).correct,true,q.id+' '+value+' '+unit)
}

// Re-create only the three historical option edits. Keep the original
// choice IDs, ordering and answers, exactly as they would be in a saved test.
function earlier(q:Item){
  const old:Item=JSON.parse(JSON.stringify(q))
  old.assumptions=previousNote(q.id,q.assumptions)
  if(old.id==='04-02-exam'&&old.figure)old.figure.alt='One transducer while the fixture moves slowly.'
  if(old.slot==='test1'||old.slot==='test2'){
    old.seconds=['sketch','design'].includes(q.kind)?150:['number','vector'].includes(q.kind)?90:45
  }
  if(old.kind==='single')for(const c of old.choices){
    if(q.id==='04-02-exam'&&c.label.startsWith('Sum of both reactions,'))c.label='Both supports, '+readings(c.label)[0]+' N total'
    if(q.id==='06-04-exam'&&c.label.startsWith('Use the measured bow'))c.label='Use the measured bow and include moments from the displaced load line.'
    if(q.id==='09-01-test2'&&c.label.startsWith('Keep both time stamps.'))c.label='Keep both time stamps. The probes agree while the gas warms.'
  }
  return old
}

test('the specimen leaves both reference dimensions for the learner, while braking stays rectilinear',async()=>{
  const setups=new Set<string>()
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const specimen=await getItem('05-01','mixed',seed,form)
    const cart=await getItem('03-02','mixed',seed,form)
    assert(specimen.setup)
    setups.add(specimen.setup)
    if(specimen.stem.startsWith('A lab measures')){
      assert.match(specimen.assumptions,/centered axial load/)
      assert.doesNotMatch(specimen.assumptions,/area|cross section|length/i)
    }else{
      if(specimen.setup==='alternate')assert.match(specimen.assumptions,/extension (?:are|as) positive/)
      assert.equal(previousNote(specimen.id,specimen.assumptions),specimen.assumptions)
    }
    assert.match(cart.assumptions,/straight, level track/)
    assert.match(cart.assumptions,/no vertical acceleration/)
    const audit=await getItem('05-01','debug',seed,form)
    if(audit.setup==='primary'){
      assert.match(audit.assumptions,/centered tensile test/)
      assert.doesNotMatch(audit.assumptions,/original|before loading|current area/i)
    }
    for(const q of [cart,specimen,audit]){
      const old=earlier(q)
      assert.equal(printedNote(q.id,old.assumptions),q.assumptions)
      assert.equal(scenarioId(old),scenarioId(q))
      assert.equal(setupId(old),setupId(q))
      assert.ok(comparable(old,q))
      assert.deepEqual(grade(old,old.key),grade(q,q.key))
    }
  }
  assert.deepEqual(setups,new Set(['primary','alternate']))
})

test('a clarified instrument, span or option preserves earlier exposure and saved grading',async t=>{
  const notes=new Set<string>(),choices=new Set<string>()
  let changed=0
  for(const {id} of skills)for(const slot of reserved)for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem(id,slot,seed,form)
    const old=earlier(q)
    const wording=old.kind==='single'&&q.kind==='single'&&q.choices.some((c,i)=>c.label!==old.choices[i].label)
    if(wording)choices.add(q.id)
    if(old.assumptions!==q.assumptions){
      notes.add(q.id)
      assert.equal(printedNote(q.id,old.assumptions),q.assumptions)
      assert.equal(printedNote(q.skill+'-transfer',old.assumptions),old.assumptions)
      assert.equal(previousNote(q.skill+'-transfer',q.assumptions),q.assumptions)
    }else if(!wording)continue
    const label=q.id+' '+form+seed
    changed++
    assert.equal(scenarioId(old),scenarioId(q),label)
    assert.equal(setupId(old),setupId(q),label)
    assert.ok(comparable(old,q),label)
    const row=answer(old,0)
    assert.equal(validPayload('answer:'+row.id,row),true,label)
    assert.equal(row.grade.correct,true,label)
    assert.equal(withPrior(answer(q,1),[row]).prior,'question',label)
    assert.equal(withPrior(answer(q,1),[answer(old,0,{reveal:true})]).prior,'question',label)
    for(const e of old.errors){
      const result=grade(q,e.answer)
      assert.equal(result.correct,false,label)
      assert.equal(result.pattern,e.pattern,label)
    }
    const physicalChange={...q,assumptions:q.assumptions+' A second load also acts.'}
    assert.notEqual(scenarioId(physicalChange),scenarioId(q),label)
  }
  assert.equal(notes.size,63)
  assert.deepEqual([...choices].sort(),['04-02-exam','06-04-exam','09-01-test2'])
  t.diagnostic(notes.size+' families with revised assumptions, '+changed+' deliveries with revised assumptions or options')
})

test('the two chapter papers estimate the same work, independently of response widget',async()=>{
  const totals=[720,735,780,750,750,885,765,915,840,870,855,810]
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const seconds=totals.map(()=>0)
    for(const {id} of skills)for(const slot of ['test1','test2'] as const){
      const q=await getItem(id,slot,seed,form)
      assert.equal(q.seconds,chapterSeconds(id,slot))
      if(q.kind==='design')assert.equal(q.seconds,150)
      seconds[Number(id.slice(0,2))-1]+=q.seconds
    }
    assert.deepEqual(seconds,totals)
  }
  assert.ok(chapterSeconds('08-01','test2')>chapterSeconds('05-02','test2'))
  assert.ok(chapterSeconds('08-04','test2')>chapterSeconds('08-04','test1'))
  assert.throws(()=>chapterSeconds('01-05','test1'),RangeError)
  assert.throws(()=>chapterSeconds('13-01','test2'),RangeError)
})

test('the chart spans the supports and the load is recoverable at either end',async()=>{
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem('04-02','exam',seed,form)
    assert.match(q.assumptions,/first reading.*over the pin.*last.*over the roller/)
    assert.ok(q.figure?.kind==='plot')
    assert.equal(q.figure.alt,'Recorded reaction at three load positions.')
    const points=q.figure.points
    const [x0,start]=points[0],[span,end]=points.at(-1)!
    assert.equal(x0,0)
    assert.ok(span>0&&start!==end)
    const load=Math.max(start,end)
    const right=start===0
    for(const [x,value] of points){
      const other=load-value
      const roller=right?value:other
      assert.equal(roller*span,load*x)
      assert.ok(value>=0&&other>=0)
      // Without the last support position a longer beam and a larger load
      // could generate all of the same right-reaction readings.
      if(right)assert.equal(value*(1.5*span),1.5*load*x)
    }
    assert.equal(solution(q),(right?'Right':'Left')+' support, '+load+' N load')
    assert.match(q.solution,new RegExp('span is '+span+' m'))
    assert.match(q.errors.find(e=>e.pattern==='equilibrium')!.clue,/constant at every position/)
  }
})

test('match each claim to its observation and the scope of the model',async()=>{
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const column=await getItem('06-04','exam',seed,form)
    if(column.stem.includes('initial bow')){
      assert.match(column.assumptions,/straight line between the two pinned ends/)
      assert.match(solution(column),/update each moment arm.*fixed load line/)
      assert.match(column.solution,/P e/)
      assert.doesNotMatch(solution(column),/displaced load line/)
    }
    const motion=await getItem('07-04','diagnostic',seed,form)
    if(motion.stem.includes('fixed amplitude')){
      assert.match(motion.assumptions,/Any damping force is viscous/)
      assert.equal(solution(motion),'ζ = 0')
    }
    const gas=await getItem('09-01','test2',seed,form)
    if(gas.figure?.kind==='table'){
      const [[,west0,east0],[,west1,east1]]=gas.figure.rows
      if(west0===east0){
        assert.equal(west1,east1)
        assert.ok(Number(west1)>Number(west0))
        assert.match(solution(gas),/agree at each sample.*readings rise/)
      }else{
        assert.ok(west1!==east1&&west0===west1&&east0===east1)
        assert.match(solution(gas),/difference between positions.*both recorded times/)
      }
    }
  }
})

test('recover speed, tray force and cycle work from the printed data in both representations',async()=>{
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const slope=await getItem('02-01','diagnostic',seed,form)
    assert.doesNotMatch(slope.assumptions,/Use seconds/)
    assert.equal(solution(slope),slope.stem.includes('milliseconds')?'mm/ms':'mm/s')

    const motor=await getItem('02-03','test2',seed,form)
    assert.match(motor.assumptions,/linearly.*immediately to zero/)
    const [a,b,c]=readings(motor.stem)
    const [travel,rise,cruise]=motor.figure?[a,b,c]:[b,1,a]
    check(motor,travel/(rise/2+cruise),'m/s')

    const tray=await getItem('03-01','test2',seed,form)
    assert.match(tray.assumptions,/anchored to a separate frame.*clear of the tray/)
    if(tray.figure?.kind==='table'){
      const [[,weight],[,strap]]=tray.figure.rows
      assert.match(strap,/down/)
      check(tray,parseFloat(weight)+parseFloat(strap),'N')
      assert.equal(grade(tray,String(parseFloat(weight))).correct,false)
    }else{
      const [weight,strap]=readings(tray.stem)
      assert.match(tray.stem,/upward/)
      check(tray,weight-strap,'N')
    }

    const cycle=await getItem('09-03','test1',seed,form)
    assert.match(cycle.assumptions,/absolute gas pressure.*Work by the gas is positive/)
    const [lo,hi,p,q]=readings(cycle.stem)
    const points=cycle.figure?.kind==='table'?cycle.figure.rows.map(([,v,p])=>[Number(v),Number(p)]):
      [[lo,p],[hi,p],[hi,q],[lo,q]]
    const work=points.reduce((sum,[v,p],i)=>{
      const [v2,p2]=points[(i+1)%points.length]
      return sum+(v2-v)*(p+p2)/2
    },0)
    check(cycle,work,'J')
    assert.equal(grade(cycle,String(-work)).correct,false)
  }
})

test('separate the ambient offset from convection and check both faces at the stock limit',async()=>{
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const plate=await getItem('11-02','test1',seed,form)
    assert.match(plate.assumptions,/average h stay fixed.*steady convection/)
    const [area,p1,t1,p2,t2]=readings(plate.stem)
    const points=plate.figure?.kind==='plot'?plate.figure.points:[[t1,p1],[t2,p2]]
    const [low,first]=points[0],[high,last]=points.at(-1)!
    const h=(last-first)/(area*(high-low))
    const room=low-first/(area*h)
    for(const [surface,power] of points)assert.ok(Math.abs(h*area*(surface-room)-power)<1e-8)
    check(plate,h,'W/(m²·K)')

    const blank=await getItem('12-03','test2',seed,form)
    assert.match(blank.assumptions,/share a center plane.*total width/)
    const [finished,stock,variation]=blank.figure?.kind==='table'?
      readings(blank.figure.rows[0].join(' ')):readings(blank.stem)
    const nominal=finished+2*stock+variation
    check(blank,nominal,'mm')
    for(const delta of [-variation,0,variation]){
      assert.ok((nominal+delta-finished)/2>=stock-1e-9)
    }
    const tooSmall=nominal-0.001
    assert.ok((tooSmall-variation-finished)/2<stock)
    assert.equal(grade(blank,String(tooSmall)).correct,false)
  }
})
