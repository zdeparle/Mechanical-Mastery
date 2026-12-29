import {test} from 'node:test'
import assert from 'node:assert/strict'
import {transferable,parseArchive,handInRecord,newer,type Entry} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {labKey} from '../../src/degree/labs/record'
import {firstKey,practiceEntry,practiceWork,singleAnswer,saveFirst} from '../../src/degree/first'
import {fresh,problemKey,type Work} from '../../src/degree/mark'
import {previous} from '../../src/degree/previous'

const row=weeks.find(w=>w.course==='physics1'&&w.id==='01')!
const slot=problemKey(row,0)
const answered:Work={...fresh,first:'miss',submitted:'+2.50 m/s²',entry:'−250 cm/s²',tries:1}
function memory(){
  const rows=new Map<string,Entry>()
  function entry<T>(key:string){return rows.get(key) as Entry<T>|undefined}
  function put(key:string,value:unknown){
    const stamp=rows.size+1
    const r={key,value,at:stamp,rev:'see'+stamp}
    if(!transferable(r)||!newer(r,rows.get(key)))return false
    rows.set(key,r)
    return true
  }
  return {rows,put,entry}
}
test('a correction saves what was checked, including the original units and sign',()=>{
  const db=memory()
  db.put(slot,answered)
  saveFirst(db,slot,answered)
  assert.deepEqual(db.entry(firstKey(slot))?.value,{submitted:'+2.50 m/s²',first:'miss'})
  const revised:Work={...answered,submitted:answered.entry,tries:2}
  db.put(slot,revised)
  saveFirst(db,slot,revised)
  assert.deepEqual(practiceWork(db,slot),revised)
  assert.deepEqual(db.entry(firstKey(slot))?.value,singleAnswer(answered))
  assert.equal(db.put(firstKey(slot),{submitted:'−2.5',first:'met'}),false)
  assert.equal(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[...db.rows.values()]})).length,2)
})
test('legacy attempts never misrepresent edits or later answers as first checks',()=>{
  assert.equal(singleAnswer({...fresh,entry:'123'}),undefined)
  assert.equal(singleAnswer({...answered,tries:2}),undefined)
  assert.equal(singleAnswer({...answered,submitted:''}),undefined)
  const db=memory()
  db.put(slot,{...answered,tries:3})
  saveFirst(db,slot,{...answered,tries:3})
  assert.equal(db.entry(firstKey(slot)),undefined)
  assert.equal(practiceWork(db,slot)?.first,'miss')
})
test('a first check arriving separately protects the record without overwriting an edit',()=>{
  const db=memory()
  const earlier={...answered,first:'guided' as const}
  saveFirst(db,slot,earlier)
  assert.equal(practiceWork(db,slot)?.entry,answered.submitted)
  assert.equal(practiceEntry(db,slot)?.key,slot)
  db.put(slot,{...fresh,entry:'new draft'})
  assert.deepEqual(practiceWork(db,slot),{...earlier,entry:'new draft'})
  db.put(slot,{...answered,first:'met',submitted:'-2.5'})
  assert.equal(practiceWork(db,slot)?.first,'guided')
  assert.equal(practiceWork(db,slot)?.submitted,'-2.5')
  assert.equal(practiceWork(db,slot)?.entry,answered.entry)
  const other=slot.replace(/[0-9a-f]{12}$/,'eeeeeeeeeeee')
  assert.equal(practiceWork(db,other),undefined)
  assert.equal(previous(db,other,[slot.slice(-12)])[0].value.first,'guided')
})
test('every published weekly and investigation problem accepts a separate first answer',()=>{
  const keys=weeks.flatMap(row=>row.problems.map((_,i)=>problemKey(row,i)))
  for(const row of investigations)for(let i=1;i<=row.tasks;i++)keys.push(labKey(row,`q${i}`))
  const entries=keys.map(key=>({key:firstKey(key),at:1,rev:'first',value:singleAnswer(answered)}))
  assert.equal(new Set(entries.map(e=>e.key)).size,entries.length)
  for(const e of entries){
    assert(handInRecord(e.key))
    assert(transferable(e),e.key)
    assert(!transferable({...e,value:null}))
  }
  const r=entries[0]
  for(const value of [{...r.value,first:'open'},{...r.value,submitted:'  '},{...r.value,entry:'4'},{...r.value,submitted:'2'.repeat(101)}])
    assert(!transferable({...r,value}))
  assert(!transferable({...r,key:firstKey('coursework:physics1:01:notes')}))
  assert(!transferable({...r,key:firstKey('coursework:calc2:14:lab-000000000000-q6')}))
})
