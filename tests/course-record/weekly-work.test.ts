import test from 'node:test'
import assert from 'node:assert/strict'
import {courses} from '../../src/degree/catalog'
import {dayAt,DAY} from '../../src/core/study'
import {problemKey,workbookKey} from '../../src/degree/mark'
import {weeks} from '../../src/degree/editions'
import {courseRecord} from '../../src/degree/record/track'
import {finishWeek} from '../../src/degree/record/plan'
import {decisionKey,noDecision} from '../../src/degree/project/evidence'
import {fieldNotes} from '../../src/degree/field'
import {key as fieldKey} from '../../src/degree/field/progress'
import {formulaKey} from '../../src/degree/algebra/record'
import {deriveAt} from '../../src/degree/derivations'
import {goalSummary} from '../../src/degree/advising/choose'
import {checked} from './goal'
import {Learner,now} from './recovery'

async function completeSet(db:Learner,course:string,id:string,at=now){
  const row=weeks.find(w=>w.course===course&&w.id===id)!
  for(const [i,task] of (await row.read()).practice.entries())db.put(problemKey(row,i),checked(task,true),at+i)
}

test('all 476 completed sets have a route into the matching written work, including scheduled labs and papers',()=>{
  const totals={weeks:0,formulae:0,written:0,labs:0,notebooks:0,projects:0,exams:0,pairs:0,links:0}
  const prompts=new Set<string>()
  const db=new Learner()
  for(const course of courses){
    const book=courseRecord(db,course,{active:[],finished:[]},dayAt(now))
    let defenses=0
    for(const row of book.rows){
      assert(!finishWeek(book,row))
      const set={...row.set,tried:row.set.total}
      const review=finishWeek(book,{...row,set})!
      assert.equal(review.week,row.row.id)
      totals.weeks++
      const links=new Set(review.items.map(i=>i.path))
      assert.equal(links.size,review.items.length)
      for(const path of links)assert(!path.includes('?paper='))
      if(links.has(row.report.path))totals.written++
      if(row.formula&&links.has(row.formula.path))totals.formulae++
      if(row.lab&&links.has(row.lab.path))totals.labs++
      if(row.field&&links.has(row.field.path))totals.notebooks++
      if(row.project&&links.has(row.project.path))totals.projects++
      if(row.pair&&links.has(row.pair.path))totals.pairs++
      if(links.has('/courses/'+course.id+'#exams')){
        assert(['07','14'].includes(row.row.id))
        totals.exams++
      }
      for(const link of row.links)if(links.has(link.path+'#problem-1'))totals.links++
      if(review.model){
        defenses++
        prompts.add(review.model)
      }
    }
    assert.equal(defenses,1,course.id)
  }
  assert.equal(prompts.size,courses.length)
  assert.deepEqual(totals,{weeks:476,formulae:476,written:476,labs:136,notebooks:34,projects:28,exams:68,pairs:68,links:68})
  assert.equal(db.data.size,0)
})

test('a read review is not a draft, and a due check or a chosen destination stays available',async()=>{
  const db=new Learner()
  await completeSet(db,'calc2','07')
  db.put(workbookKey('calc2','07','review'),true,now+120)
  const first=await db.plan('calc2')
  assert.equal(first.primary.path,'/courses/calc2/08')
  const handoff=first.finish!
  assert.equal(handoff.week,'07')
  assert(handoff.items.some(t=>t.path==='/courses/calc2/07#assignment'&&t.action.includes('Write')))
  assert.equal(first.book.written,0)
  assert(handoff.items.some(t=>t.action==='Choose a midterm'))
  const selected=await db.plan('calc2',now,undefined,'05')
  assert.equal(selected.primary.path,'/courses/calc2/05')
  assert(!selected.finish)
  const due=await db.plan('calc2',now+DAY,undefined,'07')
  assert.match(due.primary.path,/^\/courses\/recall/)
  assert.equal(due.alternate?.path,'/courses/calc2/07')
  assert.equal(due.finish?.week,'07')
  const saved=goalSummary(due.book,due)
  assert.match(saved,/Finish week 07/)
  assert.match(saved,/Choose a midterm/)
})

test('the most recent full set leads to local work at week 14 and drafts take precedence without leaking their text',async()=>{
  const c='capstone2'
  const db=new Learner()
  const list=weeks.filter(r=>r.course===c)
  for(const [i,r] of list.entries())await completeSet(db,c,r.id,now+i*100)
  const last=await db.plan(c)
  assert.equal(last.primary.path,'/courses/'+c+'/14#derive')
  assert(last.finish?.items.some(t=>t.action==='Choose a final'))
  const state=last.book.rows[13].project!
  assert(last.finish?.items.some(t=>t.path===state.path))
  const note={...noDecision,basis:'Private scanner evidence',decision:'Retest',next:'Check the second revision'}
  db.put(decisionKey(c,'14'),note,now+3000)
  const partial=await db.plan(c)
  assert.equal(partial.primary.path,state.path)
  assert(!goalSummary(partial.book,partial).includes(note.basis))
  db.put(decisionKey(c,'14'),{...note,version:'B'},now+4000)
  const ready=await db.plan(c)
  assert(!ready.finish?.items.some(t=>t.path===state.path))
  db.put(workbookKey(c,'14','notes'),'A private argument',now+5000)
  const written=await db.plan(c)
  assert.equal(written.primary.path,'/courses/'+c+'/14#assignment')
  assert(!goalSummary(written.book,written).includes('private argument'))
})

test('an unfinished field notebook returns to the active edition and the right part of the comparison',async()=>{
  const course='physics1'
  const publication=fieldNotes.find(r=>r.course===course)!
  const db=new Learner()
  await completeSet(db,course,publication.week)
  db.put(fieldKey(publication,'argument'),'Private field argument',now+2000)
  const selected=await db.plan(course)
  const path='/courses/physics1/field-notes#argument'
  assert.equal(selected.primary.path,path)
  assert(selected.finish!.items.some(i=>i.path===path))
  assert(!goalSummary(selected.book,selected).includes('Private field argument'))
})

test('formula support must precede the check, including out-of-order writes and a later look at the solution',async()=>{
  const formula=await deriveAt('physics2','07')!.read()
  const response={entry:formula.expected,correct:true,guided:false}
  for(const at of [-10,10]){
    const db=new Learner()
    db.put(formulaKey(formula,'first'),response)
    db.put(formulaKey(formula,'solution'),true,now+at)
    const s=await db.plan(formula.course)
    assert.equal(s.book.derivedFirst,at>0?1:0)
    assert.equal(s.signal?.source,at>0?undefined:'formula')
  }
})
