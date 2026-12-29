import assert from 'node:assert/strict'
import {test} from 'node:test'
import {writeup,empty,summary,assignments,guideKey,copyKey,type Annotation} from '../../src/degree/writing/record'
import {parseArchive,newer,transferable,handInRecord} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'
import {writing} from '../../src/degree/assignments'
import {weeks} from '../../src/degree/editions'
import {workbookKey} from '../../src/degree/mark'
import {courseInventory} from '../../src/degree/inventory'

type Check=boolean|[number,number,number?]
type Proof=(check:(week:number,...pairs:Check[])=>void)=>void

test('each assignment review covers every deliverable, with a checked model for each week',async()=>{
  const distinct=new Set<string>()
  let criteria=0,assignments=0
  assert.deepEqual(new Set(writing.map(g=>g.course)),new Set(weeks.map(r=>r.course)))
  for(const pub of writing){
    const files=await pub.read()
    const calculations:Proof=(await import('./proof/'+pub.course+'.mjs')).default
    const verified=new Set<number>()
    calculations((w,...pairs)=>{
      assert(Number.isInteger(w)&&w>0&&w<=14&&pairs.length>0)
      const tag=pub.course+' '+w
      for(const pair of pairs){
        if(typeof pair==='boolean')assert(pair,tag)
        else{
          const [n,target,tolerance=1e-8]=pair
          assert(Number.isFinite(n)&&Number.isFinite(target)&&Math.abs(n-target)<=tolerance+1e-12,tag+' '+n+' expected '+target+' ±'+tolerance)
        }
      }
      verified.add(w)
    })
    assert.equal(verified.size,14,pub.course)
    for(const [i,item] of pub.items.entries()){
      const row=weeks.find(w=>w.course===pub.course&&w.id===item.week)!
      const {assignment:work}=await row.read()
      const guide=files[i]
      assert.equal(guide.week,row.id)
      assert.equal(item.size,work.deliverables.length)
      assert.equal(guide.criteria.length,item.size)
      for(const sentence of [...guide.criteria,guide.excerpt,guide.diagnosis,guide.revision]){
        assert(!distinct.has(sentence))
        assert(!/\b(TODO|undefined|TBD|NaN)\b/.test(sentence)&&sentence.trim().length>=18)
        distinct.add(sentence)
      }
      assignments++;criteria+=guide.criteria.length
    }
  }
  const counts=courseInventory()
  assert.equal(assignments,weeks.length)
  assert.equal(counts.assignmentGuides,assignments)
  assert.equal(counts.evidencePoints,criteria)
})

const row=weeks.find(r=>r.course==='calc2'&&r.id==='01')!
const info={...writing.find(r=>r.course===row.course)!.items[0],row}
const make=(key:string,value:unknown,at=100)=>({key,rev:'x'+at,at,value})
test('the initial copy survives concurrent versions while current answers and evidence remain editable',()=>{
  const key=copyKey(row),active=workbookKey(row.course,row.id,'notes')
  const draft=make(key,{text:'Use the midpoint.',reviewed:false})
  assert(handInRecord(key))
  assert(!handInRecord(guideKey(info,0)))
  assert(!handInRecord(active))
  const journal:Journal={id:'student',revision:0,entries:[]}
  const sync=(changes:unknown[])=>synchronize(journal,validateBatch({account:journal.id,cursor:0,changes}))
  assert(sync([draft,make(active,'Draft')]).changed)
  assert(!sync([make(key,{text:'Overwrite',reviewed:true},200)]).changed)
  assert(!sync([make(key,{text:'Earlier clock',reviewed:true},50)]).changed)
  assert(sync([make(active,'Weight each strip by its arm.',200)]).changed)
  assert.deepEqual(journal.entries.find(r=>r.entry.key===key)?.entry,draft)
  const rows=journal.entries.map(r=>r.entry)
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:rows})),rows)
  assert(!newer(make(key,draft.value,101),draft))
  for(const input of [
    make(key,null),make(key,{text:'too much'.repeat(2000),reviewed:true}),make(key,{text:'A',reviewed:1}),
    make(guideKey(info,0),{mark:'perfect',evidence:'Force'}),make(guideKey(info,0),{mark:'shown',evidence:'',grade:1}),
    make(guideKey(info),{response:'',revealed:'false'}),make(guideKey(info,0),{mark:'shown',evidence:'A'.repeat(701)})
  ])assert(!transferable(input))
})

test('writing exports contain the learner’s own work and separate the comparison copy from edits',async()=>{
  const guide=(await writing.find(r=>r.course==='calc2')!.read())[0]
  const {assignment:work}=await row.read()
  const entries=new Map<string,unknown>()
  const db={get<T>(key:string){return entries.get(key) as T|undefined}}
  const store=(key:string,value:unknown)=>{
    assert(transferable(make(key,value)),key);entries.set(key,value)
  }
  store(copyKey(row),{text:'Before the review',reviewed:false})
  store(workbookKey(row.course,row.id,'notes'),'After my correction')
  store(guideKey(info),{...empty,response:'Why would the mean load preserve a moment?'})
  const flags:Annotation['mark'][]=['shown','unsure','revise','']
  for(const [i,mark] of flags.entries())store(guideKey(info,i),{mark,evidence:'Page '+(i+1)})
  assert.deepEqual(summary(assignments(db,info)),{shown:1,revisit:2,unread:1})
  const report=writeup(db,row,work,info)
  for(const s of ['Before the review','After my correction','Why would the mean load','Page 3',...work.deliverables])assert(report.includes(s))
  for(const s of [guide.excerpt,guide.diagnosis,guide.revision,...guide.criteria])assert(!report.includes(s))
})
