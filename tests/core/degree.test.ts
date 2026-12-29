import {test} from 'node:test'
import assert from 'node:assert/strict'
import {courses,findCourse,terms,weeksInTerm,weekId} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {fresh,problemKey,workbookKey,evaluate,record,type Work} from '../../src/degree/mark'
import {transferable} from '../../src/core/records'
import {validPayload} from '../../src/core/payload'
import {skillFor} from '../../src/course/catalog'

test('mechanical engineering begins with Calc II and calculus-based mechanics, with no circular prerequisites',()=>{
  assert.deepEqual(courses.slice(0,2).map(c=>c.id),['calc2','physics1'])
  assert.equal(terms.length,8)
  assert(terms.every((_,i)=>courses.some(c=>c.term===i+1)))
  for(const c of courses)for(const req of c.prerequisites)assert(findCourse(req)!.term<c.term)
  for(const id of ['calc2','physics1'])assert(weeks.filter(w=>w.course===id).length>=3)
})
test('each listed week opens its own problem set and valid response keys',async()=>{
  const all=new Set<string>()
  for(const c of courses){
    const rows=weeks.filter(row=>row.course===c.id)
    assert(rows.length<=weeksInTerm)
    for(const [i,row] of rows.entries()){
      const u=await row.read()
      assert.equal(u.title,row.title)
      assert.equal(u.id,weekId(i))
      assert.equal(u.practice.length,row.problems.length)
      if(u.workshop)assert(skillFor(u.workshop))
      for(const [j,task] of u.practice.entries()){
        const key=problemKey(row,j)
        assert(!all.has(key))
        all.add(key)
        const entry=task.kind==='choice'?String(task.correct):String(task.value)
        const work=record({...fresh,entry},evaluate(task,entry))
        assert.equal(work.first,'met')
        assert(transferable({key,value:work,at:1000,rev:'test'}))
        assert.equal(work.tries,1)
        assert.equal(record(work,evaluate(task,entry)),work)
        assert.equal(record({...fresh,help:true,entry},evaluate(task,entry)).first,'guided')
        assert.equal(record({...fresh,reveal:true,entry},evaluate(task,entry)).first,'guided')
      }
    }
  }
})
test('work remains separate by course and week, first misses survive revision and bad units cost no attempt',async()=>{
  const row=weeks.find(x=>x.course==='physics1'&&x.id==='01')!
  const [task]=(await row.read()).practice
  const save=(entry:string,before:Work=fresh)=>record({...before,entry},evaluate(task,entry))
  const malformed=save('7 kg')
  assert.equal(malformed.first,'open')
  assert.equal(malformed.tries,0)
  const wrong=save('-2.75',malformed)
  assert.equal(wrong.first,'miss')
  const fixed=save('-2500 mm/s²',wrong)
  assert.equal(fixed.first,'miss')
  assert.equal(fixed.tries,2)
  assert.equal(evaluate(task,fixed.submitted).state,'correct')
  assert.equal(validPayload(problemKey(row,0),{...fixed,tries:0}),false)
  assert.equal(validPayload(problemKey(row,0),{...fixed,entry:['x']}),false)
  assert(validPayload(workbookKey('calc2','01','notes'),'Add the end reactions.'))
  assert(!validPayload(workbookKey('calc2','00','notes'),'invalid week'))
  assert(!validPayload(workbookKey('calc2','01','review'),1))
  assert(!validPayload(workbookKey('calc2','01','notes'),'a'.repeat(12001)))
  assert(!validPayload(workbookKey('calc2','01','notes:more'),'suffix'))
})
