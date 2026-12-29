import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,scenarioId,answerText} from '../../src/bank'
import {summary,withPrior} from '../../src/core/study'
import {casebook,recoverySummary,relation,shortlist} from '../../src/recovery'
import {answer,record} from './examples'

test('blank, incomplete, uncertain, opened and correctly guessed responses are not mistakes',async()=>{
  const m=await getItem('04-01','apply')
  const rows=[answer(m,0,{answer:''}),answer(m,1,{answer:'30 kg'}),answer(m,2,{unsure:true}),
    answer(m,3,{reveal:true}),answer(m,4,{confidence:'guess'}),answer(m,5,{hints:1,answer:''})]
  const book=record(rows)
  assert.equal(rows[1].grade.status,'invalid')
  assert.deepEqual(casebook(book),[])
  assert.deepEqual(recoverySummary(book),{missed:0,checked:0,regressed:0,certain:0,repeated:0})
})

test('the wrench preserves the exact first answer, wrong revision and eventual assisted correction',async()=>{
  const m=await getItem('04-01','apply')
  const a=answer(m,0,{answer:'30 Nm',confidence:'sure'})
  const b=answer(m,.001,{question:a.question,tries:2,answer:'−15 N·m'})
  const c=answer(m,.002,{question:a.question,tries:3,answer:'+15000 N mm',hints:1})
  const book=record([b,c,a,a])
  const [second,first]=casebook(book)
  assert.equal(first.a.id,a.id)
  assert.equal(second.a.id,b.id)
  assert.equal(first.a.grade.pattern,'projection')
  assert.equal(second.a.grade.pattern,'sign')
  assert.equal(answerText(second.original!.item,second.original!.answer),'30 Nm')
  assert.equal(second.revision?.answer,'+15000 N mm')
  assert.equal(first.practice?.id,c.id)
  assert.equal(second.fresh,false)
  assert.equal(first.status,'open')
  assert.equal(second.status,'open')
  assert.equal(first.repeated,undefined)
  assert.deepEqual(recoverySummary(book),{missed:1,checked:0,regressed:0,certain:1,repeated:0})
  assert.equal(casebook(record([b]))[0].original,undefined,'never reconstruct a missing first answer')
})

test('an unrelated success, a smaller response, a marked guess and a revealed version leave the step open',async()=>{
  const m=await getItem('04-01','apply')
  const a=answer(m,0,{error:'projection'})
  const correct=answer(await getItem('04-01','concept'),1)
  const smaller=answer(await getItem('04-01','diagnostic'),2)
  const next=await getItem('04-01','debug')
  const rows=[a,correct,smaller,answer(next,3,{confidence:'guess'}),answer(next,4),
    answer(m,5),answer(await getItem('04-01','apply',1),6,{hints:1}),
    answer(await getItem('04-01','apply',2),7,{prior:'question'}),
    answer(await getItem('04-01','apply',3),8,{question:a.question})]
  const book=record(rows),entry=casebook(book)[0]
  assert.ok(book[m.skill].eligible.some(x=>x.id===correct.id))
  assert.equal(relation(a,smaller.item),'related')
  assert.equal(relation(a,correct.item),'skill')
  assert.equal(entry.status,'open')
  assert.equal(entry.success,undefined)
  assert.equal(entry.related?.id,smaller.id)
  assert.equal(recoverySummary(book).checked,0)
})

test('a repeated projection clue needs distinct unguessed first attempts, with both examples available',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{answer:'30 N m',confidence:'sure'})
  const sameFamily=answer(await getItem('04-01','apply',1),1,{error:'projection'})
  const m=await getItem('04-01','debug')
  assert(!casebook(record([a,sameFamily])).some(e=>e.repeated))
  for (const trial of [answer(m,1,{error:'projection',hints:1}),answer(m,1,{error:'projection',tries:2}),
    answer(m,1,{error:'projection',confidence:'guess'}),answer(m,1,{error:'projection',prior:'question'})]){
    assert(!casebook(record([a,trial])).some(e=>e.repeated))
  }
  const b=answer(m,1,{error:'projection'})
  const [second,first]=casebook(record([a,b]))
  assert.equal(second.repeated?.id,a.id)
  assert.equal(first.repeated?.id,b.id)
  const c=answer(await getItem('04-01','apply',1),2)
  const book=record([c,b,a])
  assert.equal(relation(a,c.item),'task')
  assert.equal(relation(b,c.item),'step')
  assert.equal(casebook(book)[0].success?.id,c.id)
  assert.deepEqual(recoverySummary(book),{missed:2,checked:2,regressed:0,certain:1,repeated:2})
})

test('track a later setback on the specific step and retain both answers after a personal resolution',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const b=answer(await getItem('04-01','debug'),1)
  const c=answer(await getItem('04-01','apply',1),2,{error:'projection'})
  const other=answer(await getItem('04-01','apply',1),2,{error:'sign'})
  const d=answer(await getItem('04-01','apply',2),3)
  assert.equal(casebook(record([a,b,other])).find(e=>e.a.id===a.id)?.status,'checked')
  const book=record([a,b,c])
  const before=JSON.stringify(book),old=summary(book)
  const [latest,original]=casebook(book,new Set([a.id]))
  assert.equal(original.resolved,true)
  assert.equal(latest.resolved,false)
  for(const entry of [latest,original]){
    assert.equal(entry.status,'regressed')
    assert.equal(entry.success?.id,b.id)
    assert.equal(entry.setback?.id,c.id)
  }
  assert.equal(recoverySummary(book).regressed,2)
  assert.equal(JSON.stringify(book),before)
  assert.deepEqual(summary(book),old)
  assert.ok(casebook(record([a,b,c,d])).every(e=>e.status==='checked'&&e.success?.id===d.id))
})

test('a sealed paper has no within-paper recovery, and a later conflicting batch remains inconclusive',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const success=answer(await getItem('04-01','debug'),0)
  assert.equal(casebook(record([a,success]))[0].status,'open')
  const other=answer(await getItem('04-01','apply',1),1,{error:'projection'})
  const sameTime={...success,at:other.at,day:other.day}
  for(const rows of [[a,other,sameTime],[sameTime,other,a]]){
    const entry=casebook(record(rows)).find(e=>e.a.id===a.id)!
    assert.equal(entry.status,'mixed')
    assert.equal(entry.success?.id,sameTime.id)
    assert.equal(entry.setback?.id,other.id)
    assert.equal(recoverySummary(record(rows)).checked,0)
  }
})

test('a partial construction with no specific clue requires another drawing of the same task',async()=>{
  const m=await getItem('03-01','apply')
  const a=answer(m,0,{answer:(m.key as string[]).slice(0,1)})
  const b=answer(await getItem('03-01','exit'),1)
  const shuffled=answer(await getItem('03-01','apply',1,'B'),2)
  const c=answer(await getItem('03-01','apply',0,'B'),3)
  assert.equal(a.grade.status,'partial')
  assert.equal(a.grade.pattern,undefined)
  assert.equal(casebook(record([a,b]))[0].cause,'unknown')
  assert.equal(casebook(record([a,b]))[0].status,'open')
  assert.equal(scenarioId(m),scenarioId(shuffled.item))
  assert.equal(casebook(record([a,b,shuffled]))[0].status,'open')
  assert.notEqual(scenarioId(m),scenarioId(c.item))
  assert.equal(casebook(record([a,b,c]))[0].status,'checked')
  const old={...a,grade:{...a.grade,pattern:'retired-signal'}}
  assert.equal(casebook(record([old,b,c]))[0].cause,'unknown')
  assert.equal(casebook(record([old,b,c]))[0].status,'open')
})

test('rollback keeps later records readable but ineligible and preserves known earlier exposure after time catches up',async()=>{
  const m=await getItem('04-01','apply'),n=await getItem('04-01','debug')
  const a=answer(m,0,{error:'projection'})
  const shown=answer(n,8,{reveal:true}),early=withPrior(answer(n,6),[shown])
  const fresh=answer(await getItem('04-01','apply',1),9)
  const saved=[a,shown,early,fresh]
  assert.equal(early.prior,'question')
  assert.equal(earliest().status,'future')
  assert.equal(shortlist([earliest()]).length,0)
  function earliest(){return casebook(record(saved,-1))[0]}
  for(const d of [0,6,8])assert.equal(recoverySummary(record(saved,d)).checked,0)
  assert.equal(recoverySummary(record(saved,9)).checked,1)
  const simultaneous=answer(n,8)
  assert.equal(casebook(record([a,simultaneous,shown]))[0].status,'open')
})

test('a shared old error tag alone cannot equate swept volume with pressure reference or gauge length with area',async()=>{
  const a=answer(await getItem('09-01','apply'),0,{error:'reference'})
  const pressure=await getItem('09-01','debug')
  const b=answer(pressure,1,{error:'reference'})
  assert.equal(relation(a,pressure),'skill')
  const [gauge,stroke]=casebook(record([a,b]))
  assert.equal(gauge.step,'Gauge and absolute pressure')
  assert.equal(stroke.step,'Initial and swept volume')
  assert.equal(gauge.repeated,undefined)
  assert.equal(stroke.repeated,undefined)
  assert.equal(casebook(record([a,answer(pressure,1)]))[0].status,'open')
  const length=answer(await getItem('05-01','concept'),0,{error:'reference'})
  const area=answer(await getItem('05-01','debug'),1,{error:'reference'})
  const again=answer(await getItem('05-01','mixed'),2,{error:'reference'})
  const entries=casebook(record([length,area,again]))
  assert.equal(entries[2].repeated,undefined)
  assert.equal(entries[1].repeated?.id,again.id)
  assert.equal(entries[0].repeated?.id,area.id)
})

test('the same signal separates shear from moment, Darcy from dynamic pressure and statistical from hard bounds',async()=>{
  const cases=[
    ['06-01','sign','apply','exit'],
    ['09-01','sign','debug','transfer'],
    ['09-02','absolute','apply','debug'],
    ['10-03','factor','debug','transfer'],
    ['12-02','uncertainty','apply','test2'],
    ['12-04','uncertainty','exit','test1']
  ] as const
  for (const [skill,error,slot,second] of cases) {
    const a=answer(await getItem(skill,slot),0,{error})
    const b=answer(await getItem(skill,second),1,{error})
    assert.equal(a.grade.pattern,b.grade.pattern)
    const [secondEntry,firstEntry]=casebook(record([a,b]))
    assert.notEqual(secondEntry.step,firstEntry.step)
    assert.equal(secondEntry.repeated,undefined)
    assert.equal(firstEntry.repeated,undefined)
    assert.equal(casebook(record([a,answer(b.item,1)]))[0].status,'open')
    assert.equal(casebook(record([b,answer(a.item,2)]))[0].status,'open')
  }
})

test('a generic numerical sign or scale slip can be rechecked on another instance of that setup alone',async()=>{
  for(const [input,signal] of [['-8','sign'],['8000','scale']]) {
    const a=answer(await getItem('02-02','apply'),0,{answer:input})
    assert.equal(a.grade.pattern,signal)
    assert.ok(a.item.errors.every(e=>e.pattern!==signal))
    const b=answer(await getItem('02-02','exit'),1,{answer:signal==='scale'?'12000':'-12'})
    assert.equal(b.grade.pattern,signal)
    assert.ok(casebook(record([a,b])).every(e=>!e.repeated))
    const c=answer(await getItem('02-02','apply',1),2)
    assert.equal(relation(a,c.item),'task')
    assert.equal(relation(b,c.item),'skill')
    const [other,matched]=casebook(record([a,b,c]))
    assert.equal(other.status,'open')
    assert.equal(matched.success?.id,c.id)
    const pressure=answer(await getItem('02-02','transfer'),0,{answer:'-5600'})
    assert.equal(pressure.grade.pattern,'scale')
    assert.equal(relation(pressure,await getItem('02-02','transfer',1)),'related')
    assert.equal(relation(pressure,await getItem('02-02','transfer',2)),'task')
  }
})

test('an untagged pressure rate and a film deposition time stay separate even in a shared transfer family',async()=>{
  const a=answer(await getItem('02-02','transfer'),0,{answer:'-6.1'})
  assert.equal(a.grade.status,'incorrect')
  assert.equal(a.grade.pattern,undefined)
  const film=answer(await getItem('02-02','transfer',1),1)
  const pressure=answer(await getItem('02-02','transfer',2),2)
  assert.equal(film.item.id,pressure.item.id)
  assert.equal(casebook(record([a,film]))[0].status,'open')
  assert.equal(casebook(record([a,film,pressure]))[0].status,'checked')
})

test('future-dated revisions retain the original response without advancing the evidence',async()=>{
  const m=await getItem('04-01','apply')
  const a=answer(m,1,{answer:'30 N m'})
  const b=answer(m,2,{answer:'-15 N m',question:a.question,tries:2})
  const book=record([b,a],0)
  const [revision,first]=casebook(book)
  assert.equal(revision.original?.id,a.id)
  assert.equal(first.revision?.id,b.id)
  assert.equal(revision.status,'future')
  assert.equal(first.status,'future')
  assert.equal(recoverySummary(book).missed,0)
  assert.equal(casebook(record([a,b],1))[1].revision,undefined)
  assert.equal(recoverySummary(record([a,b],2)).missed,1)
})

test('an old tag without the corresponding stored rule cannot supply a diagnosis or match another task',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const other=await getItem('04-01','debug')
  a.item.errors=a.item.errors.filter(e=>e.pattern!=='projection')
  const b=answer(other,1,{error:'projection'})
  const [recent,older]=casebook(record([a,b]))
  assert.equal(older.cause,'unknown')
  assert.equal(older.repeated,undefined)
  assert.equal(recent.repeated,undefined)
  assert.equal(casebook(record([a,answer(other,1)]))[0].status,'open')
})
