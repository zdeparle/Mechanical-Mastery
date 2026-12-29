/**
 * A synthetic workload, run locally. Reads the published index only.
 * Never contacts a service, uses a real profile or writes an account.
 * The samples exercise the actual offline import and sync validators.
 */
import {randomUUID} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {type Entry,parseArchive,transferable} from '../src/core/records'
import {batchLimit,maxBody} from '../src/account/protocol'
import {synchronize,validateBatch,type Journal} from '../server/sync'
import {weeks} from '../src/degree/editions'
import {pairedProblems} from '../src/degree/connections/pairs'
import {questionKey} from '../src/degree/connections/record'
import {derivations} from '../src/degree/derivations'
import {formulaKey} from '../src/degree/algebra/record'
import {workbookKey,problemKey} from '../src/degree/mark'
import {sheetKey,earlierSheetKeys} from '../src/degree/review/plan'
import {firstKey} from '../src/degree/first'
import {investigations} from '../src/degree/investigations'
import {labKey} from '../src/degree/labs/record'
import {extended} from '../src/degree/extended'
import {blankStage,caseKey} from '../src/degree/cases/record'
import {entryKey} from '../src/degree/entry/record'
import {readiness} from '../src/degree/readiness'
import {byLesson,stopKey} from '../src/degree/tutorial/record'
import {writing} from '../src/degree/assignments'
import {copyKey,guideKey} from '../src/degree/writing/record'
import {topics} from '../src/degree/recall/queue'
import {slot,startKey} from '../src/degree/recall/record'
import {papers} from '../src/degree/papers'
import {begin,paperKey,handInKey} from '../src/degree/paper'

const words=weeks.flatMap(w=>(w.title+' '+w.question).split(/\s+/))
let state=731
function prose(n:number){
  // Varied engineering vocabulary, no actual student text.
  let out=''
  while(out.length<n){
    state=(Math.imul(state,1664525)+1013904223)>>>0
    out+=words[state%words.length]+' '
  }
  return out.slice(0,n)
}
const rows=new Map<string,Entry>()
const time=Date.UTC(2026,0,1)
function add(key:string,value:unknown){
  const row={key,value,at:time+rows.size*3600000,rev:randomUUID()}
  assert(transferable(row)&&!rows.has(key),key)
  rows.set(key,row)
}
function practice(key:string){
  const original={submitted:'4.85 mm',first:'miss'}
  add(firstKey(key),original)
  add(key,{...original,entry:'3.08 mm',submitted:'3.08 mm',tries:2,help:true,reveal:true})
}
const draft={entry:'15.01',confidence:'unsure'}
const response={...draft,helped:true,skipped:false}
for(const row of weeks){
  row.problems.forEach((_,i)=>practice(problemKey(row,i)))
  const first=prose(1000)
  add(copyKey(row),{text:first,reviewed:false})
  add(workbookKey(row.course,row.id,'notes'),first.slice(0,700)+prose(500))
  add(workbookKey(row.course,row.id,'review'),true)
  add(sheetKey(row.course,row.id,'note'),prose(540))
  for(const old of earlierSheetKeys(row.course,row.id))add(old,prose(540))
  add(workbookKey(row.course,row.id,'sheet-mark'),true)
}
for(const current of pairedProblems)for(const row of [current,...(current.previous??[])]){
  practice(questionKey(row,1))
  practice(questionKey(row,2))
}
for(const row of derivations){
  const q=await row.read()
  add(formulaKey(row,'first'),{entry:q.errors[0].expression,correct:false,guided:false})
  add(formulaKey(row,'hint'),true)
  add(formulaKey(row,'solution'),true)
  add(formulaKey(row,'input'),q.expected)
  add(formulaKey(row,'last'),{entry:q.expected,correct:true,guided:true})
  add(formulaKey(row,'notes'),prose(800))
}
for(const item of byLesson.values())for(const phase of ['start','pause'] as const){
  add(stopKey(item,phase,'draft'),2)
  add(stopKey(item,phase,'response'),{choice:2})
}
for(const guide of writing)for(const item of guide.items){
  const info={...item,row:{course:guide.course,id:item.week}}
  add(guideKey(info),{response:prose(200),revealed:true})
  for(let i=0;i<item.size;i++)add(guideKey(info,i),{mark:'revise',evidence:prose(100)})
}
for(const lab of investigations){
  for(let i=1;i<=lab.tasks;i++)practice(labKey(lab,`q${i}`))
  add(labKey(lab,'prediction'),prose(200))
  add(labKey(lab,'report'),prose(2000))
  for(const s of ['opened','staged','guided','review'] as const)add(labKey(lab,s),true)
  add(labKey(lab,'analysis'),{x:0,y:1,mask:'1'.repeat(lab.rows)})
  // Deliberately reserve two forecasts even for short investigations.
  for(const n of [1,2] as const){
    const text=prose(250)
    add(labKey(lab,`forecast${n}`),text)
    add(labKey(lab,`release${n}`),{text})
  }
}
for(const row of extended){
  add(caseKey(row,'plan'),prose(400))
  add(caseKey(row,'rubric'),{opened:true,checked:[false,true,true],reflection:prose(300)})
  for(const part of ['main','transfer'] as const){
    const stage=blankStage(row[part])
    const entries=stage.entries.map(()=>draft.entry),argument=prose(800)
    add(caseKey(row,part),{...stage,entries,argument,tries:1,first:{entries,argument,guided:false,correct:0},last:entries})
  }
}
for(const c of readiness)for(const i of c.skills.keys())for(const part of ['initial','followup'] as const){
  add(entryKey(c,i,part,'draft'),draft)
  add(entryKey(c,i,part,'hint'),true)
  add(entryKey(c,i,part,'answer'),response)
}
for(const topic of topics){
  add(startKey(topic),{from:time,wait:0,offset:0})
  for(const variant of ['a','b'] as const){
    const r={topic,variant}
    add(slot(r,'draft'),draft)
    add(slot(r,'hint'),true)
    add(slot(r,'opened'),{from:time,offset:0,due:Math.floor(time/86400000)})
    add(slot(r,'answer'),{...response,wait:1,offset:0})
  }
}
for(const pub of papers.filter(p=>p.current)){
  const script=begin(pub,randomUUID(),false,time)
  script.rows.forEach(row=>{row.entry=draft.entry;row.notes=prose(160)})
  add(paperKey(script.id),null)
  add(handInKey(script.id),{...script,observed:time+1000,finished:time+1000})
}

const archive=JSON.stringify({app:'mechanical-mastery',schema:2,entries:[...rows.values()]})
const saved=parseArchive(archive)
assert.equal(saved.length,rows.size)
const journal:Journal={id:'local-study-check',revision:0,entries:[]}
let batches=0
for(let i=0;i<saved.length;i+=batchLimit){
  const changes=saved.slice(i,i+batchLimit)
  const upload={account:journal.id,cursor:journal.revision,changes}
  assert(Buffer.byteLength(JSON.stringify(upload))+256<maxBody)
  const {result}=synchronize(journal,validateBatch(upload))
  assert.equal(result.acknowledged.length,changes.length)
  batches++
}
const raw=Buffer.from(JSON.stringify(journal)),stored=gzipSync(raw,{level:6})
// Leave room for the account header. See server/account.ts for the limits.
assert(raw.length+8192<24*1024**2&&stored.length+8192<4*1024**2)
const recovered=new Set<string>()
let cursor=0,downloads=0
do{
  const {result}=synchronize(journal,{account:journal.id,cursor,changes:[]})
  assert(result.cursor>cursor)
  cursor=result.cursor
  downloads++
  for(const entry of result.changes){
    assert(!recovered.has(entry.key)&&rows.get(entry.key)?.rev===entry.rev)
    recovered.add(entry.key)
  }
  if(!result.more)break
}while(cursor<journal.revision)
assert.equal(recovered.size,rows.size)
console.log({weeks:weeks.length,crossCourseQuestions:pairedProblems.length*2,derivations:derivations.length,guidedAssignments:writing.reduce((n,r)=>n+r.items.length,0),reviewPairs:topics.length,guidedExamples:byLesson.size,records:rows.size,
  archiveBytes:Buffer.byteLength(archive),journalBytes:raw.length,compressedBytes:stored.length,batches,downloads})
