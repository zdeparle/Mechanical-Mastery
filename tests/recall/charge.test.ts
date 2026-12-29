import assert from 'node:assert/strict'
import {test} from 'node:test'
import {topics} from '../../src/degree/recall/queue'
import {earlierRounds} from '../../src/degree/recall/archive/read'
import {slot,trail} from '../../src/degree/recall/record'
import {evaluate} from '../../src/degree/mark'
import {transferable,type Entry} from '../../src/core/records'

const current=topics.find(t=>t.set.course==='computing'&&t.week==='11')!
const prior={...current,edition:'70db727e3330'}
test('integrated current accepts charge, never temperature',async()=>{
  const pair=(await current.set.read()).find(t=>t.week===current.week)!
  const q=pair.checks[0]
  assert(q.kind==='number'&&q.unit==='coulomb')
  const actual=(2-2)*.5/2+(-2+6)*(2.5-.5)/2
  assert.equal(q.value,actual)
  assert.notEqual(current.edition,prior.edition)
  for(const input of ['4','4 C','4 coulombs','4000 mC','4 A·s'])assert.equal(evaluate(q,input).state,'correct',input)
  for(const input of ['277.15 K','4 °C','4 A','4 J'])assert.equal(evaluate(q,input).state,'invalid',input)
})
test('a previous charge result remains readable without giving credit or releasing the second question',()=>{
  const map=new Map<string,Entry>()
  const db={entry<T>(key:string){return map.get(key) as Entry<T>|undefined}}
  const save=(key:string,value:unknown)=>{
    const e={key,value,rev:'sample',at:125}
    assert(transferable(e))
    map.set(key,e)
  }
  const a={topic:prior,variant:'a' as const},b={topic:prior,variant:'b' as const}
  const reading={from:32,due:0,offset:0}
  const old={entry:'277.15 K',confidence:'sure',helped:false,skipped:false,offset:0,wait:7}
  save(slot(b,'opened'),reading)
  save(slot(b,'answer'),{...old,entry:'2'})
  assert.equal(earlierRounds(db).length,0)
  save(slot(a,'opened'),reading)
  save(slot(a,'draft'),{entry:'4 A',confidence:''})
  assert.deepEqual(earlierRounds(db).map(r=>r.reply),['4 A'])
  save(slot(a,'answer'),old)
  const rows=earlierRounds(db)
  assert.equal(rows.length,2)
  assert.equal(rows.find(t=>t.round.variant==='a')?.reply,'277.15 K')
  assert.match(rows.find(t=>t.round.variant==='b')!.reply,/15 L under the stated interpolation/)
  assert.equal(trail(db,current).length,0)
})
