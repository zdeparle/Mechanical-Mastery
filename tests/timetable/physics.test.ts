import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {connections} from '../../src/degree/connections'
import {prove} from './foundations'
import {checkCore} from './core'
import {checkAdvanced} from './advanced'
import {exerciseKey,noteId} from '../../src/degree/timetable/notes'

test('each week states the independently computed quantities with the correct units and precision',t=>{
  const foundations=prove(connections)
  const middle=checkCore()
  const last=checkAdvanced()
  const solved=new Set([...Object.keys(foundations),...middle.keys(),...Object.keys(last)])
  for(let term=1;term<=8;term++)for(let week=1;week<=14;week++){
    const row=connections[term][week-1],id=noteId(term,week)
    assert(solved.delete(id),id)
    const digest=createHash('sha256').update(JSON.stringify(row)).digest('hex').slice(0,12)
    assert.equal(exerciseKey(term,week),'termnote:'+id+':'+digest,id)
  }
  assert.equal(solved.size,0)
  const words=Object.values(foundations).flatMap(r=>r.claims).length+
    [...middle.values()].flatMap(r=>r.visible).length+Object.values(last).flatMap(r=>r.evidence).length
  t.diagnostic('112 exercises · '+words+' checks in the printed solutions')
})
