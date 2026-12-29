import {test} from 'node:test'
import katex from 'katex'
import assert from 'node:assert/strict'
import {transferable,type Entry} from '../../src/core/records'
import {entryKey} from '../../src/degree/entry/record'
import {readiness} from '../../src/degree/readiness'
import {pastChecks} from '../../src/degree/entry/archive/read'
import retired from '../../src/degree/entry/archive/earlier.json'
import past from '../../src/degree/recall/archive/earlier.json'
import {topics} from '../../src/degree/recall/queue'
import {anchorKey,slot,startKey,trail} from '../../src/degree/recall/record'
import {earlierRounds} from '../../src/degree/recall/archive/read'
import {dayAt,DAY} from '../../src/core/study'
import {fresh} from '../../src/degree/mark'

const at=Date.UTC(2026,11,27,5)
function journal(){
  const records=new Map<string,Entry>()
  return {
    entry<T>(key:string){return records.get(key) as Entry<T>|undefined},
    add(key:string,value:unknown,time=at){
      const row={key,value,rev:'history',at:time}
      assert(transferable(row),key)
      records.set(key,row)
    }
  }
}
const answer={entry:'0',confidence:'sure',skipped:false,helped:false}

test('a follow-up from an earlier check requires its own first answer, even across editions',()=>{
  assert(retired.length>=5)
  for(const old of retired){
    const db=journal()
    const current=readiness.find(r=>r.course===old.course)!
    const row={...current,skills:current.skills.map((s,i)=>i===old.index?old:s)}
    assert.notEqual(row.skills[old.index].edition,current.skills[old.index].edition)
    const view=()=>pastChecks(db,current,old.index)
    db.add(entryKey(row,old.index,'followup','answer'),answer,at+2)
    db.add(entryKey(current,old.index,'initial','answer'),answer,at+3)
    assert.deepEqual(view(),[])
    db.add(entryKey(row,old.index,'initial','hint'),true)
    assert(view()[0].helped)
    assert.equal(view().length,1)
    db.add(entryKey(row,old.index,'initial','draft'),{entry:'1',confidence:'unsure'})
    assert.equal(view()[0].status,'Unsubmitted draft')
    assert.equal(view()[0].reply,old.checks[0].options?.[1]??'1')
    db.add(entryKey(row,old.index,'initial','answer'),answer,at+1)
    assert.deepEqual(view().map(item=>item.reply),old.checks.toReversed().map(q=>q.options?.[0]??'0'))
    assert(!db.entry(entryKey(current,old.index,'followup','answer')))
  }
})

test('earlier reviews retain options, timing, hints and original units without filling in the revised pair',()=>{
  assert(past.length>=26)
  for(const old of past){
    const db=journal()
    const live=topics.find(t=>t.set.course===old.course&&t.week===old.week)!
    assert(live.prior?.includes(old.edition))
    const topic={...live,edition:old.edition,prior:undefined}
    const a={topic,variant:'a' as const},b={topic,variant:'b' as const}
    db.add(startKey(topic),{from:at,wait:1,offset:480})
    const later=at+DAY
    db.add(anchorKey(topic),{...fresh,entry:'changed',tries:1,first:'miss',submitted:'1'},at+5*DAY)
    assert.equal(trail(db,live)[0].due,dayAt(at,480)+1)
    db.add(slot(b,'answer'),{...answer,wait:7,offset:480},at+8*DAY)
    assert.deepEqual(earlierRounds(db),[])
    db.add(slot(a,'opened'),{from:at,due:dayAt(at,480)+1,offset:480},later)
    db.add(slot(a,'draft'),{entry:'0',confidence:'unsure'},later)
    assert.equal(earlierRounds(db)[0].label,'Unsubmitted draft')
    db.add(slot(a,'answer'),{...answer,wait:7,offset:480},later+100)
    const active=trail(db,live)
    assert.equal(active.length,1)
    assert.equal(active[0].due,dayAt(later+100,480)+7)
    assert(!active[0].answer&&!active[0].opened)
    assert.deepEqual(earlierRounds(db).map(r=>r.reply),[old.checks[0].options?.[0]??'0'])
    db.add(slot(a,'hint'),true,later+50)
    assert(earlierRounds(db)[0].helped)
    assert.equal(trail(db,live)[0].due,dayAt(later+100,480)+1)
    db.add(slot(b,'opened'),{from:later+100,due:dayAt(later+100,480)+7,offset:480},at+8*DAY-1)
    const rounds=earlierRounds(db)
    assert.equal(rounds.length,2)
    for(const row of rounds){
      const check=old.checks[row.round.variant==='a'?0:1]
      assert.deepEqual(row.task,check)
      if('math' in check&&check.math){
        const markup=katex.renderToString(check.math,{displayMode:true,output:'mathml',throwOnError:true,strict:'error',trust:false})
        assert.match(markup,/<math\b/)
      }
    }
    assert.equal(trail(db,live).length,1)
  }
})
