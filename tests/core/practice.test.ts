import test from 'node:test'
import assert from 'node:assert/strict'
import {blueprint,contrastFor,practiceOptions,isPracticeSlot,practiceProfile} from '../../src/bank/blueprint'
import {skills,chapters} from '../../src/course/catalog'
import {getItem,grade} from '../../src/bank'
import {assemble,examPlan,mixPlan} from '../../src/core/sheets'
import {dayAt,evidenceFor,type Attempt} from '../../src/core/study'
import {dayComparison,selectPractice} from '../../src/core/practice'
import {makeDay,dayPlan} from '../../src/core/daily'
import {transferable} from '../../src/core/records'

const book=evidenceFor([])
const related=(id:string)=>[id,...contrastFor(id).map(p=>p.skill)]
const now=1798578000000
test('all practice menus cost what they say and respect the issued families, time, topic and selected levels',async()=>{
  const pools=[[],...skills.map(s=>[s.id]),...chapters.map(c=>c.lessons.map(s=>s.id)),skills.map(s=>s.id)]
  for(const pool of pools)for(const minutes of [5,15,30])for(const level of [0,1,2,3])for(const only of level?[true,false]:[false]){
    const plan=mixPlan(book,minutes,pool,level,false,now,only)
    const s=await assemble(plan,[],'practice',now)
    const q=s.questions.map(row=>row.item)
    assert(q.length>0&&q.length<=24)
    assert.equal(s.deadline,0)
    assert.deepEqual(q.map(({slot,skill})=>({slot,skill})),plan.items)
    assert.equal(blueprint(q).seconds,plan.seconds)
    assert.equal(q.filter(i=>!level||i.difficulty===level).length,plan.matched)
    assert(plan.seconds<=minutes*60)
    assert(q.every(i=>isPracticeSlot(i.slot)&&(!pool.length||pool.includes(i.skill))))
    assert.equal(new Set(q.map(i=>i.id)).size,q.length)
    assert.equal(s.brief?.level,level)
    assert.equal(s.brief?.budget,minutes)
    if(level){
      assert(q.slice(0,plan.matched).every(i=>i.difficulty===level))
      if(only)assert(q.every(i=>i.difficulty===level))
    }
    if(q.length<24&&pool.length){
      for(const skill of pool)for(const o of practiceOptions(skill)){
        if(only&&level&&o.difficulty!==level||q.some(i=>i.slot===o.slot&&i.skill===skill))continue
        assert(plan.seconds+o.seconds>minutes*60)
      }
    }
    if(s.brief?.question){
      const [a,b]=q
      assert(contrastFor(a.skill).some(p=>p.skill===b.skill&&p.slot===a.slot&&p.otherSlot===b.slot&&p.reason===s.brief?.question))
    }
    assert(transferable({key:'sheet:practice',value:s,rev:'rev',at:now}))
  }
})
test('a promised comparison uses the authored slots and a revised sheet keeps its original instructions',async()=>{
  for(const {id} of skills){
    const pool=related(id)
    const plan=mixPlan(book,5,pool)
    assert(plan.brief.question,id)
    assert.equal(plan.items[0].skill,id)
    const day=dayComparison(id,pool.slice(1))
    assert.equal(day.items[0].skill,id)
    assert(contrastFor(id).some(p=>p.reason===day.why))
    assert(day.minutes<=5)
    assert(day.items.reduce((sum,r)=>sum+practiceProfile(r.skill,r.slot).seconds,0)<=day.minutes*60)
    const after=dayComparison(id,pool.slice(1),true)
    assert.equal(after.items.find(r=>r.skill===id)?.slot,'mixed','avoid a just-issued quiz family')
  }
  const items=['06-03','05-04'].map(skill=>({...book[skill],last:now}))
  const mixed=Object.assign({},book,Object.fromEntries(items.map(e=>[e.skill,e])))
  const day=makeDay('session',dayPlan(mixed,15,'build'),'build')
  assert(day.tasks.at(-1)?.slots?.length===2)
  assert(transferable({key:'agenda:session',rev:'v1',at:now,value:day}))
  const bad=JSON.parse(JSON.stringify(day))
  bad.tasks.at(-1).slots[1]='exam'
  assert(!transferable({key:'agenda:session',rev:'v1',at:now,value:bad}))
})
test('previously seen setups give way to untried families and a recent mistake stays first',async()=>{
  const id='06-03'
  const initial=selectPractice(book,5,[id])
  const item=await getItem(id,initial.requests[0].slot)
  const answer=item.errors[0].answer
  const a:Attempt={item,answer,id:'wrong',question:'first',activity:'lesson',at:now-5,day:0,session:'a',hints:0,reveal:false,try:1,confidence:'sure',grade:grade(item,answer)}
  const b=evidenceFor([a],[{skill:'02-04',at:now,kind:'entered'}],{now:()=>now,day:dayAt})
  const revised=selectPractice(b,5,[id])
  assert.notEqual(revised.requests[0].slot,item.slot)
  assert.equal(selectPractice(b,5).requests[0].skill,id)
  assert.match(selectPractice(b,5).brief.reason,/recent miss/)
  assert.deepEqual(selectPractice(b,5),selectPractice(b,5))
  assert.throws(()=>selectPractice(b,NaN))
  assert.throws(()=>selectPractice(b,15,[],4))
  await assert.rejects(assemble({...mixPlan(b,5),items:[{skill:id,slot:'exam'}]},[],'reserved'))
})
test('both cumulative forms balance effort, reasoning and demand in each half without sharing a skill',async()=>{
  const seen=new Set<string>()
  for(const form of ['A','B'] as const){
    const plan=examPlan(form,true)
    const issued=await assemble(plan,[],'exam-'+form,now)
    const rows=issued.questions.map(q=>q.item)
    assert.equal(issued.deadline-now,3600000)
    for(const [i,half] of [rows.slice(0,12),rows.slice(12)].entries()){
      const profile=blueprint(half)
      assert.deepEqual(profile.purpose,{concept:3,calculation:3,model:3,interpretation:3})
      assert.equal(profile.seconds,i?1155:1125)
      assert.deepEqual(profile.difficulty,i?{1:2,2:6,3:4}:{1:2,2:7,3:3})
      assert.equal(Object.keys(profile.chapters).length,12)
      for(const item of half){
        assert(!seen.has(item.skill))
        assert.equal(item.slot,'exam')
        seen.add(item.skill)
      }
    }
  }
  assert.equal(seen.size,48)
})
