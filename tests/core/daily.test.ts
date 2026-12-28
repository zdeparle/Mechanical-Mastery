import {test} from 'node:test'
import assert from 'node:assert/strict'
import {skills} from '../../src/course/catalog'
import {getLesson} from '../../src/course/book'
import {readingFor} from '../../src/course/reading'
import {dayPlan,makeDay,ongoing,updateTask,dayLink} from '../../src/core/daily'
import {transferable} from '../../src/core/records'
import {evidenceFor} from '../../src/core/study'

test('available time bounds the review queue and preserves a whole session with one investigation',()=>{
  const book=evidenceFor([])
  for(const e of Object.values(book)){e.due=true;e.dueDay=1;e.last=1}
  for(const n of [5,15,30]){
    const plan=dayPlan(book,n,'build')
    assert.equal(plan.filter(s=>s.kind==='trial').length,1)
    assert.equal(plan.filter(s=>s.kind==='recall').length,n===5?1:n===15?2:3)
    assert.equal(plan.filter(s=>s.kind==='mix').length,n===5?0:1)
    assert.equal(plan.filter(s=>s.kind==='quiz').length,n===30?1:0)
    assert(plan.every(s=>s.minutes>0))
    assert.equal(plan.reduce((a,t)=>a+t.minutes,0),n)
    const m=makeDay('id',plan,'build',2)
    assert.equal(dayLink(m).minutes,n)
    let now=m
    for(let i=0;i<plan.length;i++){
      assert.equal(ongoing(now),i)
      assert.equal(updateTask(now,i-1,{status:'done'}),now)
      assert.equal(now.finished,0)
      now=updateTask(now,i,{status:i===0?'skipped':'done'},22)
      assert(transferable({key:'agenda:id',rev:'r1',at:23,value:now}))
    }
    assert.equal(ongoing(now),-1)
    assert.equal(now.finished,22)
    assert(!dayPlan(book,n,'build',undefined,false).some(s=>s.kind==='recall'))
  }
})
test('a daily investigation uses two or more meaningful computed cases for all 48 machines',async()=>{
  const book=evidenceFor([])
  for(const s of skills){
    const plan=dayPlan(book,5,'refresh',{id:s.id,name:s.title,minutes:15,route:'/lab/'+s.id,detail:''})
    assert.equal(plan[0].skills[0],s.id)
    const lesson=await getLesson(s.id)
    const {rows}=readingFor(lesson.rig)
    assert(rows.length>=2,s.id)
    assert.equal(rows.length,new Set(rows.map(r=>r.label)).size,s.id)
    assert(new Set(rows.map(r=>JSON.stringify(r.readings))).size>=2,s.id)
  }
  assert.equal(dayPlan(book,15,'foundations')[0].skills[0],'01-01')
  assert.equal(dayPlan(book,15,'build')[0].skills[0],'06-03')
  assert.equal(dayPlan(book,30,'refresh',{id:'08-01',route:'/session/123456789',minutes:5,name:'Test',detail:''})[0].skills[0],'01-01')
})
