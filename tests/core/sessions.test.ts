import {test} from 'node:test'
import assert from 'node:assert/strict'
import {assemble,chapterPlan,examPlan,expired,finish,hasResponse,mixPlan,nextProbe,placementPlan,quizPlan,response,score,secondsLeft} from '../../src/core/sheets'
import {evidenceFor} from '../../src/core/study'
import {parseArchive,validEntry} from '../../src/core/records'
import {skills,chapters} from '../../src/course/catalog'
import {getItem,grade} from '../../src/bank'
import {Vault} from '../../src/core/vault'
import type {Response} from '../../src/core/sheets'

test('a test is fixed at issue time, uses a wall deadline and grades one hand-in',async()=>{
  const at=1797770000000
  const s=await assemble(chapterPlan('06','A',true,20),[],'beam-design',at)
  const q=s.questions[7]
  assert.equal(q.item.kind,'design')
  assert(!hasResponse(q))
  q.answer=['25']
  q.flag=true
  assert(hasResponse(q))
  assert.equal(s.deadline-at,1200000)
  assert.equal(secondsLeft(s,s.deadline-1),1)
  assert(!expired(s,s.deadline-1))
  assert(expired(s,s.deadline))
  const copy=JSON.parse(JSON.stringify(s))
  const result=finish(copy,'abc',s.deadline+42000)
  assert.equal(result.at,s.deadline)
  assert.equal(result.reason,'expired')
  assert.equal(result.seconds,1200)
  const grades=score(result.rows)
  assert.equal(grades.correct,1)
  assert.equal(grades.empty,7)
  assert.equal(result.rows[7].item.version,q.item.version)
  assert.equal(result.rows[7].item.stem,q.item.stem)
  const a=new Vault()
  assert(a.put('submit:'+s.id,result))
  assert(!a.put('submit:'+s.id,finish(s,'xyz',s.deadline+90000)))
  assert.equal(a.list('submit:').length,1)
})
test('cumulative forms sample complementary skills and stay separate from practice',async()=>{
  const forms=await Promise.all((['A','B'] as const).map(f=>assemble(examPlan(f),[],'form-'+f)))
  assert.equal(new Set(forms.flatMap(s=>s.questions.map(q=>q.item.skill))).size,48)
  for(const s of forms){
    assert.equal(s.questions.length,24)
    for(const c of chapters)assert.equal(s.questions.filter(q=>q.item.skill.startsWith(c.id+'-')).length,2)
    for(const p of ['concept','model','calculation','interpretation'])assert.equal(s.questions.filter(q=>q.item.purpose===p).length,6)
    assert.deepEqual(s.questions.map(q=>q.item.slot),Array(24).fill('exam'))
    assert(validEntry({key:'sheet:'+s.id,value:s,rev:'1',at:1234}))
  }
  const book=evidenceFor([])
  for(const s of skills){
    const sheet=await assemble(mixPlan(book,30,[s.id],3),[],'mix')
    assert.equal(new Set(sheet.questions.map(q=>q.item.id)).size,5)
    assert(sheet.questions.every(q=>!['exam','test1','test2','diagnostic','transfer'].includes(q.item.slot)))
    assert.equal(sheet.questions[0].item.difficulty,3)
  }
})
test('adaptive probes visit unseen skills, stop between six and twelve, and do not infer wins for gaps',async()=>{
  const paths:string[][]=[]
  for(const rate of [0,1,.5]){
    const s=await assemble(placementPlan(),[],'find')
    for(let i=0;i<14;i++){
      const q=s.questions.at(-1)!
      if(rate===1||rate===.5&&i%2===0)q.answer=q.item.key
      else q.unsure=true
      const id=nextProbe(s.questions)
      if(!id)break
      s.questions.push(response(await getItem(id,'diagnostic')))
    }
    const ids=s.questions.map(q=>q.item.skill)
    paths.push(ids)
    assert(ids.length>=6&&ids.length<=12)
    assert.equal(new Set(ids).size,ids.length)
    const book=evidenceFor(finish(s,'find',s.started+1000).rows)
    assert(Object.values(book).every(e=>!e.retained&&!e.independent))
    if(rate===0)assert(Object.values(book).every(e=>e.state==='New'))
  }
  assert.notDeepEqual(paths[0],paths[1])
})
test('quiz has three checks and a separate exit task',async()=>{
  for(const skill of skills){
    const q=await assemble(quizPlan(skill.id),[],'sample')
    assert.deepEqual(q.questions.map(q=>q.item.slot),['concept','apply','debug','exit'])
    assert(q.questions.every(a=>!hasResponse(a)&&grade(a.item,a.item.key).correct))
  }
})
test('JSON roundtrip keeps stable records and rejects prototype keys',()=>{
  const db=new Vault()
  db.put('note:01-01',{id:'01-01',title:'Belt',text:'Compare methods',route:'/lesson/01-01'})
  const restored=new Vault()
  const data=parseArchive(JSON.stringify(db.export()))
  assert.equal(restored.merge(data),1)
  assert.equal(restored.merge(data),0)
  assert.deepEqual(restored.list('note:'),db.list('note:'))
  assert(!validEntry({key:'note:1',rev:'5',at:4,value:JSON.parse('{"__proto__":{"a":true}}')}))
  assert.throws(()=>parseArchive('{"app":"another","schema":2,"entries":[]}'))
})
