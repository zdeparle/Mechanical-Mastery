import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {bookPlan} from '../../src/degree/books/library'
import {courses} from '../../src/degree/catalog'
import {reviews} from '../../src/degree/reviews'
import {studyProgress} from '../../src/degree/StudyRecord'
import {courseRecord} from '../../src/degree/record/track'
import {createHash} from 'node:crypto'
import {selectRange,selectPages,printedPages,sheetKey,sheetPath,earlierSheetKeys} from '../../src/degree/review/plan'
import type {Review} from '../../src/degree/review/schema'
import {transferable,parseArchive,type Entry} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'

test('each study question maps to one real week and the exact reading in its lesson',async()=>{
  const prompts=new Set<string>()
  for(const b of reviews){
    const pages=await b.read()
    const plan=await bookPlan(b.course)
    assert.equal(pages.length,14)
    for(const [i,page] of pages.entries()){
      const spot=b.course+'/'+page.week
      const w=weeks.find(s=>s.course===b.course&&s.id===page.week)!
      const lesson=await w.read()
      assert.equal(Number(page.week),i+1)
      const {passage,...extra}=page.reference
      assert.deepEqual(extra,{...lesson.readings[page.reading-1],lesson:lesson.title},spot)
      const {book,section,page:start,end,week}=plan[i]
      assert.equal(week,page.week)
      assert.deepEqual(passage,{book,section,page:start,end},spot)
      assert(!prompts.has(page.question),spot)
      assert(!lesson.practice.some(p=>p.prompt===page.question),spot)
      prompts.add(page.question)
    }
  }
  assert.deepEqual(reviews.map(sheet=>sheet.course),courses.map(course=>course.id))
  assert.equal(prompts.size,14*courses.length)
})

for(const b of reviews)test(b.course+' · independent checks and ranges in print',async()=>{
  const proof:Review[]=(await import('./proof/'+b.course+'.ts')).default
  const pages=await b.read()
  assert.equal(proof.length,14)
  for(const [i,ref] of proof.entries()){
    assert.equal(ref.week,pages[i].week)
    assert(ref.rationale.trim().length>=20)
    for(const [value,target,tol] of ref.quantities??[]){
      const limit=tol??1e-8*Math.max(1,Math.abs(target))
      assert([value,target,limit].every(Number.isFinite)&&limit>=0)
      assert(Math.abs(value-target)<=limit,ref.week+' '+value+' outside '+target+' ±'+limit)
    }
  }
  const marks=new Set(['01','06','14'])
  for(const range of ['all','midterm','second','marked'] as const){
    const url=new URL(sheetPath(b.course,'',range),'https://example.org')
    assert.equal(selectRange(url.searchParams),range)
    const items=selectPages(pages,range,marks)
    const target=range==='all'?pages:range==='marked'?[pages[0],pages[5],pages[13]]:range==='midterm'?pages.slice(0,7):pages.slice(7)
    assert.deepEqual(items,target)
    for(const answers of [false,true]){
      const groups=printedPages(items,answers)
      assert.equal(groups.length,Math.ceil(target.length/(answers?2:3)))
      assert.deepEqual(groups.flat(),target)
    }
  }
  assert.equal(selectRange(new URLSearchParams('set=constructor')),'all')
  assert.deepEqual(selectPages(pages,'marked',new Set()),[])
})

test('a note stays with its question and a mark stays with its week across editions',async()=>{
  let old=0
  for(const b of reviews)for(const page of await b.read()){
    const week=page.week
    const current=sheetKey(b.course,week,'note')
    const original='coursework:'+b.course+':'+week+':sheet-note'
    const former=earlierSheetKeys(b.course,week)
    assert.equal(former.length,page.earlier?.length??0)
    const keys=[current,...former]
    assert.equal(new Set(keys).size,keys.length)
    assert(keys.includes(original))
    assert.equal(sheetKey(b.course,week,'mark'),original.replace('sheet-note','sheet-mark'))
    const questions=[page.question,...page.earlier??[]]
    assert.equal(new Set(questions).size,keys.length)
    const changes=keys.map((key,i)=>{
      if(key!==original)assert.equal(key,original+'-'+createHash('sha256').update(questions[i]).digest('hex').slice(0,12))
      return {key,value:'Personal work for '+questions[i],at:12+i,rev:'revision'+i}
    })
    assert(changes.every(transferable))
    assert(!transferable({...changes[0],key:original+'-abcdefg12345'}))
    assert(!transferable({...changes[0],value:'x'.repeat(2401)}))
    if(!former.length)continue
    old+=former.length
    const journal:Journal={id:'sheet',revision:0,entries:[]}
    assert(synchronize(journal,validateBatch({account:journal.id,cursor:0,changes})).changed)
    const entries=journal.entries.map(r=>r.entry)
    assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries})),entries)
    for(const [i,key] of keys.entries())assert.equal(entries.find(e=>e.key===key)?.value,changes[i].value)
  }
  assert(old>=125)
})

test('notes and marks transfer, reopen and remain separate from assessed work',()=>{
  const course=courses[0],key=sheetKey(course.id,'03','note'),flag=sheetKey(course.id,'03','mark')
  const make=(key:string,value:unknown,at:number):Entry=>({key,value,at,rev:'r'+at})
  const rows=[make(key,'Show that both expressions have the same units.',1),make(flag,true,2)]
  const journal:Journal={id:'study',revision:0,entries:[]}
  const update=(changes:Entry[])=>synchronize(journal,validateBatch({account:journal.id,cursor:0,changes}))
  assert(rows.every(transferable))
  assert(update(rows).changed)
  assert(update([make(flag,false,3),make(key,'Revised note',4)]).changed)
  const entries=journal.entries.map(r=>r.entry)
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries})),entries)
  const db={
    get<T>(key:string){return entries.find(r=>r.key===key)?.value as T|undefined},
    entry<T>(key:string){return entries.find(r=>r.key===key) as Entry<T>|undefined}
  }
  assert.equal(db.get(key),'Revised note')
  assert.equal(db.get(flag),false)
  const record=courseRecord(db,course,{active:[],finished:[]},1)
  assert.equal(record.set.tried+record.checked+record.written+record.decisions,0)
  const [resume]=studyProgress(db,course.id)
  assert.equal(resume.back,sheetPath(course.id,'03'))
  assert.equal(resume.tried+resume.assignments+resume.first+resume.decisions,0)
  assert.equal(studyProgress(db,courses[1].id).length,0)
  for(const wrong of [1,{},false,'a'.repeat(2401),{grade:100}])assert(!transferable(make(key,wrong,3)))
  for(const wrong of ['true',1,[],{}])assert(!transferable(make(flag,wrong,3)))
  for(const bad of [key.replace(':03:',':15:'),key+'-grade',key+':mark'])assert(!transferable(make(bad,'test',4)))
})
