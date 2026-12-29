import {test} from 'node:test'
import assert from 'node:assert/strict'
import {begin,resultFor,syntax,answerLabel,sealedAt,due,handInKey,paperKey} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import type {Exercise} from '../../src/degree/types'
import {validPayload} from '../../src/core/payload'
import {transferable,newer,parseArchive,type Entry} from '../../src/core/records'
import {synchronize,type Journal} from '../../server/sync'

const id='paper-id-001',started=1700000000000
const key=(q:Exercise)=>String(q.kind==='choice'?q.correct:q.value)
const hidden=(q:Exercise)=>new Proxy(q,{get(t,k){
  if(['hint','value','correct','slips','check','solution'].includes(String(k)))throw Error('Revealed '+String(k))
  if(k==='options'&&q.kind==='choice')return q.options.map(o=>new Proxy(o,{get(v,l){if(l==='feedback')throw Error('Revealed feedback');return Reflect.get(v,l)}}))
  return Reflect.get(t,k)
}})

test('all live and former assessment papers are unique and can be marked only after hand-in',async()=>{
  assert(papers.length>=4)
  const seen=new Set<string>()
  for(const pub of papers){
    const doc=await pub.read()
    const open=begin(pub,id,true,started)
    assert(!seen.has(pub.edition))
    seen.add(pub.edition)
    assert.throws(()=>resultFor(open,doc))
    assert.equal(open.deadline-started,pub.minutes*60000)
    assert(!due(open,open.deadline-1))
    assert(due(open,open.deadline))
    assert.equal(open.rows.length,doc.questions.length)
    for(const [i,{task:q}] of doc.questions.entries()){
      const expected=key(q),read=hidden(q)
      assert.equal(syntax(read,expected),'')
      assert.equal(syntax(read,''),'')
      assert(syntax(read,'not-a-unit'))
      assert(answerLabel(read,expected).length>0)
      const trial=q.kind==='choice'?String((q.correct+1)%q.options.length):
        q.discrete==='ten-square-mm'?'990':'999'
      assert.equal(syntax(read,trial),'')
      if(q.kind==='number'&&q.discrete==='ten-square-mm')assert.match(syntax(read,'999'),/multiples of 10/)
      open.rows[i].entry=expected
    }
    assert(validPayload(paperKey(id),open))
    const closed=sealedAt(open,open.deadline+100000)
    assert.equal(closed.finished,open.deadline)
    assert.equal(sealedAt(closed,started),closed)
    assert(validPayload(handInKey(id),closed))
    const scored=resultFor(closed,doc)
    assert.equal(scored.right,pub.length)
    assert.equal(scored.weeks.length,doc.id.startsWith('mid')?7:14)
    assert.deepEqual(scored.targets,[])
    assert.equal(scored.mistakes+scored.empty+scored.guesses,0)
  }
})
test('a blank, a certain miss and a correct guess stay separate in review',async()=>{
  const pub=papers.find(p=>p.course==='calc2'&&p.id==='mid-a')!
  const exam=await pub.read()
  const open=begin(pub,id,false,started)
  open.rows[0].entry='2776 mN·s'
  open.rows[0].confidence='guess'
  open.rows[1].entry='200 W'
  open.rows[1].confidence='sure'
  open.rows[2].entry='19 ft'
  const report=resultFor(sealedAt(open,started+1000),exam)
  assert.equal(report.right,1)
  assert.equal(report.guesses,1)
  assert.equal(report.mistakes,1)
  assert.equal(report.marks[2].mark.state,'invalid')
  assert.equal(report.empty,pub.length-3)
  assert.equal(report.targets[0],'02')
  assert.equal(report.targets.length,7)
  assert.equal(due(open,started+999999999),false)
})
test('course exports contain answers and an immutable edition ID. The first accepted paper survives a divergent client.',()=>{
  const pub=papers[0]
  const sheet=begin(pub,id,true,started)
  const entry:Entry={key:handInKey(id),value:sealedAt(sheet,started+5),at:started+5,rev:'server'}
  const other={...entry,value:sealedAt(sheet,started+2),at:started+2,rev:'offline'}
  assert(transferable(entry))
  assert(!transferable({...entry,value:null}))
  assert(!transferable({...entry,value:sheet}))
  assert(!transferable({...entry,key:'coursegrade:different-paper'}))
  assert(!transferable({...entry,value:{...sheet,finished:started,observed:started+1}}))
  assert(!validPayload(paperKey(id),{...sheet,index:200}))
  assert(!validPayload(paperKey(id),{...sheet,deadline:started+100}))
  assert(!validPayload(paperKey(id),{...sheet,rows:sheet.rows.slice(1)}))
  assert(!validPayload(paperKey(id),{...sheet,rows:sheet.rows.map(r=>({...r,notes:'x'.repeat(2601)}))}))
  assert(newer(other,entry))
  const db:Journal={id:'A',revision:0,entries:[]}
  const sync=(e:Entry)=>synchronize(db,{account:'A',cursor:db.revision,changes:[e]})
  assert(sync(entry).changed)
  assert(!sync(other).changed)
  assert.equal(db.entries[0].entry.rev,'server')
  const copy=JSON.stringify({app:'mechanical-mastery',schema:2,entries:[entry]})
  assert(!/solution|correct|prompt|hint/.test(copy))
  assert.deepEqual(parseArchive(copy),[entry])
})
