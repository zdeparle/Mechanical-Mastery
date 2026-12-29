import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {getItem} from '../../src/bank'
import {casebook,recoverySummary} from '../../src/recovery/cases'
import {pairedAnswers,milestones} from '../../src/core/learningChanges'
import type {Attempt} from '../../src/core/study'
import {answer,record} from '../recovery/examples'

const checks=(rows:Attempt[])=>pairedAnswers(casebook(record(rows)))
test('one later angle answer appears once and stays attached to the most recent comparable miss',async()=>{
  const one=answer(await getItem('04-01','apply'),0,{answer:'30 Nm'})
  const two=answer(await getItem('04-01','apply',1),.1,{error:'projection'})
  const win=answer(await getItem('04-01','debug'),.2)
  const values=[one,two,win]
  const before=JSON.stringify(values)
  const book=record(values)
  const notes=casebook(book,new Set([two.id]))
  assert.equal(recoverySummary(book,notes).checked,2)
  const expected=pairedAnswers(notes)
  assert.equal(expected.length,1)
  assert.equal(expected[0].before.id,two.id)
  assert.equal(expected[0].after.answer,win.answer)
  assert.equal(expected[0].sameSetup,false)
  assert(expected[0].step)
  assert.deepEqual(pairedAnswers(notes.toReversed()),expected)
  assert.deepEqual(checks([...values,win,one].reverse()),expected)
  assert.equal(JSON.stringify(values),before)
  const fresh=answer(await getItem('04-01','apply',2),2)
  assert.equal(checks([one,fresh])[0].sameSetup,true)
})

test('an earlier partial answer can be compared without naming a suspected error',async()=>{
  const original=await getItem('03-01','apply')
  const a=answer(original,0,{answer:(original.key as string[]).slice(0,1)})
  const b=answer(await getItem('03-01','apply',0,'B'),1)
  assert.equal(a.grade.status,'partial')
  const [pair]=checks([a,b])
  assert.equal(pair.step,undefined)
  assert.deepEqual(pair.before.answer,a.answer)
  assert.equal(pair.after.id,b.id)
})

test('an uncertain guess, support, an exposed solution, a conflicting batch and a later setback stay out',async()=>{
  const before=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const other=await getItem('04-01','debug')
  const win=answer(other,1)
  const loss=answer(await getItem('04-01','apply',1),2,{error:'projection'})
  for(const rows of [
    [{...before,confidence:'guess' as const},win],[{...before,hints:1},win],
    [before,answer(other,1,{confidence:'guess'})],[before,answer(other,1,{hints:1})],
    [before,answer(other,.25,{reveal:true}),win],[before,answer(other,1,{prior:'question'})],
    [before,answer(other,0)],[before,answer(other,2),loss],[before,win,loss],
    [before,answer(await getItem('04-01','concept'),1)],[before,answer(other,20)],
  ])assert.deepEqual(checks(rows),[])
  const later=answer(await getItem('04-01','apply',2),3)
  const [pair]=checks([loss,later,before,win])
  assert.equal(pair.before.id,loss.id)
  assert.equal(pair.after.id,later.id)
})

test('a pair from a submitted test can establish independence together without implying recovery',async()=>{
  const id='06-03'
  const concept=answer(await getItem(id,'concept'),0)
  const applied=answer(await getItem(id,'apply'),0)
  const other=answer(await getItem(id,'apply',1),1)
  const retained=answer(await getItem(id,'transfer'),7)
  const get=(...rows:Attempt[])=>milestones(record(rows)[id])
  assert.deepEqual(get(concept),{})
  assert.deepEqual(get(applied,other),{})
  const result=get(retained,other,applied,concept)
  assert.equal(result.independent?.applied.id,applied.id)
  assert.equal(result.independent?.other.id,concept.id)
  assert.equal(result.retained?.id,retained.id)
  assert.equal(get(applied,concept,{...retained,session:applied.session}).retained,undefined)
  assert.equal(get(applied,concept,{...retained,prior:'setup'}).retained,undefined)
  assert.equal(get(applied,concept,{...retained,hints:1}).retained,undefined)
})
