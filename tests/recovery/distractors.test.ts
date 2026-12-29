import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem,grade,setupId,type Answer,type Item,type Slot} from '../../src/bank'
import {canPreferRecheck,assemble} from '../../src/core/sheets'
import {casebook,direct,recheckPlan,relation} from '../../src/recovery'
import {matchingRule,sameError} from '../../src/recovery/decisions'
import {answer,at,record} from './examples'

type Branch=Slot|`${Slot}*`
const branch=(m:Item)=>m.slot+({alternate:'*',workshop:'+'}[setupId(m).split(':')[1]]??'')
async function all(skill:string,code:Branch) {
  const questions:Item[]=[]
  for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++) {
    const item=await getItem(skill,code.replace('*','') as Slot,seed,form)
    if(branch(item)===code)questions.push(item)
  }
  assert.equal(new Set(questions.map(q=>q.form)).size,2)
  return questions
}
function swap(item:Item,i:number,j:number){
  assert.ok(item.kind==='match'&&Array.isArray(item.key))
  const values=item.key.slice()
  const value=values[i]
  values[i]=values[j]
  values[j]=value
  return values
}
function inputs(item:Item){
  return Array.from(item.stem.matchAll(/\d+(?:\.\d+)?/g),m=>Number(m[0]))
}

// These expectations come from the givens and the intended wrong pairing,
// independent of the error position and of the authored solution text.
type Trial=[skill:string,source:Branch,target:Branch,signal:string,example:(item:Item)=>Answer]
const trials:Trial[]=[
  ['03-02','diagnostic*','mixed','velocity-force',q=>{
    assert.ok(q.kind==='multi')
    const direction=q.stem.includes('moves right')?'right':'left'
    return [q.choices.find(c=>c.label==='Net force points '+direction+'.')!.id]
  }],
  ['03-03','diagnostic*','mixed*','net-work',q=>swap(q,1,2)],
  ['05-03','diagnostic','mixed*','strength-stiffness',q=>swap(q,1,2)],
  ['06-01','debug*','mixed','couple',q=>swap(q,0,1)],
  ['07-01','debug','mixed*','derivative-order',q=>swap(q,1,2)],
  ['07-01','debug*','mixed*','radial',q=>swap(q,0,2)],
  ['07-04','diagnostic*','mixed*','decay',q=>swap(q,0,1)],
  ['08-03','diagnostic','apply','preload',q=>{
    const [preload,force,fraction]=inputs(q)
    return [String(preload+force*fraction),'0']
  }],
  ['10-03','diagnostic','apply','pressure-speed',q=>{
    const [inletSpeed,pressure,height,outletSpeed]=inputs(q)
    return String(pressure-9.81*height+(outletSpeed**2-inletSpeed**2)/2)
  }],
  ['11-02','diagnostic','apply','sign',q=>{
    const [area,surface,air,h]=inputs(q)
    return String(h*area*(air-surface))
  }],
  ...(['concept*','test1'] as const).map((source):Trial=>[
    '11-03',source,'apply','inversion',q=>{
      const [surface,walls,area,emissivity]=inputs(q)
      return String(5.670374419e-8*area*(surface**4-walls**4)/emissivity)
    }
  ]),
  ['11-04','test2','apply','steady',q=>String(inputs(q)[1])],
  ['12-02','concept*','apply','cancellation',q=>{
    const [opening,bound,count,thickness]=inputs(q)
    return String(opening-bound-count*thickness)
  }]
]

test('new distractors test a single decision across every generated form and seed',async t=>{
  let pairs=0,deliveries=0
  for(const [skill,source,target,tag,example] of trials){
    const originals=await all(skill,source),targets=await all(skill,target)
    const label=skill+' '+source+' → '+target+' '+tag
    const candidates=targets.map(q=>{
      const value=example(q),wrong=answer(q,1,{answer:value,activity:'repair'})
      assert.equal(wrong.grade.pattern,tag,label+' '+q.stem+' '+value)
      assert.ok(['incorrect','partial'].includes(wrong.grade.status))
      assert.ok(grade(q,q.key).correct)
      assert.ok(q.errors.some(e=>e.clue===wrong.grade.feedback))
      if(q.kind==='match'){
        assert.equal(wrong.grade.score,1/3)
        assert.equal(grade(q,(value as string[]).slice(1)).status,'invalid')
      }
      return {q,wrong}
    })
    for(const original of originals){
      const miss=answer(original,0,{error:0})
      assert.equal(miss.grade.pattern,tag,label)
      const selected=await recheckPlan(casebook(record([miss])),[miss])
      assert.ok(selected)
      assert.ok(direct(selected.picks[0].relation),label)
      const issued=(await assemble(selected.plan,[miss],'check',at(1))).questions[0].item
      assert.equal(branch(issued),target,label)
      const later=answer(issued,1,{activity:'repair'})
      assert.equal(casebook(record([miss,later]))[0].status,'checked')
      deliveries++
      for(const {q,wrong} of candidates){
        assert.ok(canPreferRecheck(q,[miss]),label)
        assert.ok(direct(relation(miss,q)),label)
        assert.ok(sameError(miss,wrong),label)
        assert.equal(matchingRule(miss,q)?.clue,wrong.grade.feedback)
        if(q.kind!==original.kind)assert.ok(!direct(relation(wrong,original)),label+' must preserve the response demand')
        pairs++
      }
    }
  }
  t.diagnostic(pairs+' seed/form pairs and '+deliveries+' actual notebook deliveries')
})

test('the application of a temperature rise is useful feedback but cannot close an inverse fit problem',async()=>{
  const directCases=await all('12-01','transfer')
  for(const q of directCases){
    const [initial,opening,guide,frameCoefficient,guideCoefficient,final]=inputs(q)
    assert.equal(initial,20)
    const wrong=1000*(opening-guide)+final*(opening*frameCoefficient-guide*guideCoefficient)/1000
    const g=grade(q,String(wrong))
    assert.equal(g.pattern,'reference')
    assert.match(g.feedback,/20 °C/)
    assert.equal(g.status,'incorrect')
    for(const form of ['A','B'] as const){
      const a=answer(await getItem('12-01','test2',q.seed,form),0,{error:0})
      assert.equal(a.grade.pattern,g.pattern)
      assert.ok(!direct(relation(a,q)))
      assert.equal(casebook(record([a,answer(q,1)]))[0].status,'open')
    }
  }
})

test('the roller can distinguish two partial assignments and leaves a double reversal unclassified',async()=>{
  for(const q of await all('07-01','mixed*')){
    const ambiguous=grade(q,swap(q,0,1))
    assert.equal(ambiguous.status,'partial')
    assert.equal(ambiguous.pattern,undefined)
    assert.match(grade(q,swap(q,1,2)).feedback,/steady speed/)
    assert.match(grade(q,swap(q,0,2)).feedback,/zero speed/)
    assert.equal(grade(q,[...new Set(swap(q,1,2))].slice(0,1)).status,'invalid')
    const source=await getItem('07-01','debug',q.seed,q.form)
    const tag=source.errors[0].pattern!
    const other=tag==='radial'?swap(q,1,2):swap(q,0,2)
    assert.ok(!sameError(answer(source,0,{error:0}),answer(q,1,{answer:other})))
  }
})

test('initial compression, excess temperature and kinetic head have distinct checks even when labels are similar',async()=>{
  for(const q of await all('08-03','apply')){
    const a=answer(await getItem('08-03','diagnostic',q.seed,q.form),0,{error:'preload'})
    const increment=answer(q,1,{error:1})
    const noClamp=answer(q,1,{error:3})
    assert.equal(increment.grade.pattern,noClamp.grade.pattern)
    assert.ok(!sameError(a,increment))
    assert.ok(sameError(a,noClamp))
    const previous={...q,errors:q.errors.filter(e=>e.clue!==noClamp.grade.feedback)}
    assert.ok(!direct(relation(a,previous)),'an old version lacking the response rule stays adjacent')
    assert.equal(relation(increment,previous),'task','the prior load-increment rule still has a direct counterpart')
  }
  const cooling=await getItem('11-04','apply')
  const final=answer(await getItem('11-04','diagnostic'),0,{error:'steady'})
  assert.ok(!direct(relation(final,cooling)))
  const pressure=await getItem('10-03','apply')
  const climb=answer(pressure,1,{error:'sign'})
  const increasingSpeed=answer(await getItem('10-03','diagnostic'),0,{error:'pressure-speed'})
  assert.ok(!sameError(increasingSpeed,climb))
})
