import {test as describeCase} from 'node:test'
import {strict as assert} from 'node:assert'
import {analyze,methods,readCell,type Activity,type Kind} from '../../src/degree/field/analysis'
import {review} from '../../src/degree/field/review'
import {references} from './references'
import {weeks} from '../../src/degree/editions'
import {findCourse} from '../../src/degree/catalog'
import {investigations} from '../../src/degree/investigations'
import {fieldNotes} from '../../src/degree/field'
import {verifyRigs} from './rigs'

describeCase('All student examples agree with independent calculations and the eight decision rules',async()=>{
const loaded=await Promise.all(fieldNotes.map(r=>r.read()))
const activities=loaded.map(r=>r.activity),fixtures=loaded.map(r=>r.example)
const topics=weeks.map(w=>({course:w.course,week:w.id,term:findCourse(w.course)!.term}))
const studies=investigations.map(s=>({...s,n:s.rows,taskCount:s.tasks,trial:s.trials}))
const unique=(xs:string[])=>Array.from(new Set(xs)).sort()
assert.equal(activities.length,34)
assert.equal(unique(activities.map(r=>r.title)).length,34)
assert.deepEqual(unique(activities.map(a=>a.course)),unique(topics.map(r=>r.course)))
assert.deepEqual(unique(Object.keys(references)),unique(activities.map(r=>r.course)))
assert.deepEqual(unique(activities.map(a=>a.analysis)),unique(Object.keys(methods)))
assert.equal(studies.length,136)
assert.equal(studies.reduce((n,s)=>n+s.n,0),1018)
assert.equal(studies.reduce((n,s)=>n+s.taskCount,0),546)
assert.equal(studies.filter(s=>s.trial).length,121)
assert.equal(studies.filter(s=>s.trial===2).length,9)
const near=(x:number,y:number,why:string)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-10*Math.max(1,Math.abs(y)),why+' got '+x+' expected '+y)
function compare(actual:number[],reference:number[],why:string){
 assert.equal(actual.length,reference.length,why)
 actual.forEach((v,i)=>near(v,reference[i],why+' column '+(i+1)))
}
let samples=0,cells=0,results=0,branches=0
const terms=new Set<number>()
for(const [i,a] of activities.entries()){
 const id=a.course
 const f=fixtures[i]
 assert.equal(id,f.course)
 assert.equal(f.origin,'synthetic')
 assert(a.origin==='observed'||a.origin==='paper'||a.origin==='simulation')
 assert.equal(a.origin==='simulation',!!a.rig)
 const w=topics.find(r=>r.course===id&&r.week===a.week)
 const lab=studies.find(r=>r.course===id&&r.week===a.companion)
 assert(w&&lab,id)
 terms.add(w.term)
 assert(a.decision.endsWith('?'),id)
 for(const t of [a.title,a.decision,a.collect,a.hold,a.calculate,a.interpret,a.check,a.repeat,a.limitation,f.note]){
  assert(t.trim()===t&&t.length>10&&!/\s{2}|[:;$]|TODO/.test(t),id+' '+t)
  assert(!/\b(camera|photograph|upload|photo|video|shop online|purchase|buy|wire up|build a|your phone|your name|password|e-?mail|https?)\b/i.test(t),id+' '+t)
 }
 assert(a.size>=3&&a.size<=6&&a.size===f.rows.length)
 assert(a.columns.length>=methods[a.analysis].inputs&&a.columns.length<=4)
 assert.equal(unique(a.columns.map(c=>c.name)).length,a.columns.length)
 for(const c of a.columns)assert(c.name&&c.unit&&Number.isFinite(c.min)&&Number.isFinite(c.max)&&c.max>=c.min&&(!c.step||c.step>0))
 const reference=references[id]()
 assert.equal(f.rows.length,reference.rows.length,id)
 const snapshot=JSON.stringify(f.rows)
 for(const [j,row] of f.rows.entries()){
  samples++
  assert.equal(row.length,a.columns.length)
  compare(row,reference.rows[j],id+' row '+(j+1))
  for(const [k,x]of row.entries()){
   assert.equal(readCell(String(x)),x)
   cells++
   for(const bad of [NaN,Infinity,-Infinity,a.columns[k].min-1,a.columns[k].max+1]){
    const malformed=f.rows.map(r=>r.slice())
    malformed[j][k]=bad
    assert.throws(()=>analyze(a,malformed),RangeError,id)
   }
   const parseStep=a.columns[k].step
   if(parseStep&&a.columns[k].max>a.columns[k].min){
    const malformed=f.rows.map(r=>r.slice())
    malformed[j][k]=a.columns[k].min+parseStep/2
    assert.throws(()=>analyze(a,malformed),RangeError,id)
   }
  }
 }
 compare(f.expected,reference.result,id)
 const {calculation,notes}=review(a,f.rows)
 assert.deepEqual(notes,[],id+' unexpected prompts')
 compare(calculation.result,reference.result,id)
 assert.equal(calculation.outcome,f.outcome,id)
 for(const arr of calculation.readings)assert.equal(arr.length,methods[a.analysis].row.length)
 results+=calculation.result.length
 assert.deepEqual(analyze(a,[...f.rows].reverse()).result,calculation.result,id)
 assert.equal(snapshot,JSON.stringify(f.rows))
 assert.throws(()=>analyze(a,f.rows.slice(1)),RangeError,id)
 assert.throws(()=>analyze(a,[...f.rows,[]]),RangeError,id)
 assert.throws(()=>analyze(a,f.rows.map(r=>r.slice(1))),RangeError,id)
 assert.throws(()=>analyze(a,Array(a.size)),RangeError,id)
}
assert.equal(terms.size,8)
for(const s of ['',' ','+','−','12.','-0.00000000001','1e3','5 mm','12,3','2/3','##','NaN','Infinity','=A1','1.3\n2.4'])assert.throws(()=>readCell(s),RangeError,s)
for(const [s,x] of [['−.5',-.5],[' 0 ',0],['+1.5',1.5],['.000000001',1e-9],['0002.03',2.03]] as const)assert.equal(readCell(s),x)

const synthetic=(kind:Kind,limit:number,rows:number[][])=>{
 const columns=Array.from({length:methods[kind].inputs},(_,j)=>({name:'Input '+j,unit:'counts',min:-100,max:100}))
 return analyze({size:rows.length,columns,analysis:kind,limit},rows)
}
function test(kind:Kind,T:number,rows:number[][],expected:number[],outcome:string) {
 const r=synthetic(kind,T,rows)
 compare(r.result,expected,kind)
 assert.equal(r.outcome,outcome,kind)
 branches++
 return r
}
test('spread',.2,[[.1],[.2],[.3]],[.2],'within')
test('spread',.2,[[.1],[.2],[.300000001]],[.200000001],'outside')
test('gain',.1,[[.2,.3],[.7,.8],[.1,.2]],[.1],'within')
test('gain',.1,[[.2,.3],[.7,.8],[.1,.199999999]],[.099999999],'outside')
test('rate',.3,[[1,.3],[.7,.21],[3,.1]],[.3],'within')
test('rate',.3,[[1,.3],[.7,.210000001],[3,.1]],[.210000001/.7],'outside')
test('budget',.3,[[.1,1],[.1,.5],[.1,1.5]],[.3],'within')
test('budget',.3,[[.1,1],[.1,.5],[.1,1.500000001]],[.3000000001],'outside')
test('error',.2,[[.1,.3],[-.1,.1],[.9,.7]],[.2],'within')
test('error',.2,[[.1,.3],[-.1,.1],[.9,.699999999]],[.200000001],'outside')
test('balance',0,[[.3,.1,.2],[.7,.9,-.2],[4,2,2]],[0],'within')
test('balance',0,[[.3,.1,.2],[.7,.9,-.2],[4,2,2.000000001]],[1e-9],'outside')
test('bound',1,[[.9,.1],[.5,.1],[.8,.1]],[.8,1],'within')
test('bound',1,[[.9,.1],[.5,.1],[1.1,.1]],[1,1.2],'open')
test('bound',1,[[.9,.1],[.5,.1],[1.100000001,.1]],[1.000000001,1.200000001],'outside')
test('bound',1,[[.5,.5],[.9,0],[.8,.4]],[.9,1.2],'open')
test('screen',0,[[0,0],[0,0],[1,1]],[0],'within')
test('screen',0,[[0,0],[0,0],[0,0]],[0],'open')
test('screen',0,[[1,1],[1,1],[1,1]],[0],'open')
const split=test('screen',0,[[0,1],[1,0],[1,1]],[2],'outside')
assert.deepEqual(split.stats,{misses:1,falseCalls:1,positives:2,negatives:1})
for(const [kind,bad] of [['rate',[0,1]],['rate',[-1,1]],['bound',[1,-.1]],['screen',[1,2]]] as const)
 assert.throws(()=>synthetic(kind,1,[[...bad],[1,1],[1,1]]),RangeError,kind)
function guard(id:string,row:number,col:number,x:number){
 const a=activities.find(v=>v.course===id) as Activity
 const data=fixtures.find(v=>v.course===id)!.rows.map(r=>r.slice())
 data[row][col]=x
 const v=review(a,data)
 assert(v.notes.length>0,id+' missing review note')
}
guard('chemistry',0,0,107)
guard('materials',0,0,1)
guard('statics',0,0,1)
guard('capstone1',0,1,4)
guard('fracture',0,0,10)
guard('robotics',0,0,0)
guard('statistics',1,0,2)
guard('calc3',2,1,1)
guard('fluids',2,0,51)
guard('thermo',0,0,15)
assert.deepEqual([samples,cells,results,branches],[128,386,38,20])
})

describeCase('All simulation examples use available controls and reproduce the displayed end readings',async()=>{
 const loaded=await Promise.all(fieldNotes.map(r=>r.read()))
 const {models,points,modelEvaluations}=await verifyRigs(loaded.map(r=>r.activity),loaded.map(r=>r.example))
 assert.deepEqual([models,points,modelEvaluations],[11,749,1026])
})
