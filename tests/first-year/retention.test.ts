import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {annotationEdition} from '../../scripts/assignment-edition'
import {weeks} from '../../src/degree/editions'
import {writing} from '../../src/degree/assignments'
import {assignments,copyKey,guideKey,writeup} from '../../src/degree/writing/record'
import {workbookKey} from '../../src/degree/mark'
import {handInRecord} from '../../src/core/records'
import type {Week} from '../../src/degree/types'

const ordinary=(a:Week['assignment'],excerpt:string)=>createHash('sha256').update(JSON.stringify([a.title,a.deliverables,excerpt])).digest('hex').slice(0,12)

test('only the two exact ungraded clarifications reuse prior comparison notes',async()=>{
  for(const [course,id,old] of [['calc2','12','770c814d6562'],['physics2','06','e4c4117187b1']]){
    const row=weeks.find(w=>w.course===course&&w.id===id)!
    const {assignment:a}=await row.read()
    const publication=writing.find(w=>w.course===course)!
    const {excerpt}= (await publication.read()).find(g=>g.week===id)!
    const edition=annotationEdition(course,id,a,excerpt)
    const info={...publication.items.find(i=>i.week===id)!,row}
    assert.equal(edition,old)
    assert.equal(edition,info.edition)
    assert.notEqual(ordinary(a,excerpt),old)
    assert.equal(annotationEdition('other',id,a,excerpt),ordinary(a,excerpt))
    assert.equal(annotationEdition(course,'01',a,excerpt),ordinary(a,excerpt))
    for(const revised of [{...a,title:a.title+' v2'},{...a,deliverables:[...a.deliverables].reverse()},{...a,deliverables:a.deliverables.map(s=>s+' Extra check.')}]){
      assert.equal(annotationEdition(course,id,revised,excerpt),ordinary(revised,excerpt))
      assert.notEqual(annotationEdition(course,id,revised,excerpt),old)
    }
    assert.equal(annotationEdition(course,id,a,excerpt+'!'),ordinary(a,excerpt+'!'))
    assert.notEqual(annotationEdition(course,id,a,excerpt+'!'),old)
    assert(handInRecord(copyKey(row)))
    assert(!handInRecord(guideKey(info,0)))
    const saved=new Map<string,unknown>([
      [copyKey(row),{text:'My first calculation',reviewed:false}],
      [workbookKey(course,id,'notes'),'My later notes'],
      [guideKey(info,0),{mark:'revise',evidence:'My alternate interpretation'}]
    ])
    const db={get<T>(name:string){return saved.get(name) as T|undefined}}
    assert.equal(assignments(db,info)[0].mark,'revise')
    const exportText=writeup(db,row,a,info)
    for(const s of [a.clarification,'My first calculation','My later notes','My alternate interpretation']){
      assert(s&&exportText.includes(s))
    }
  }
})

test('the specified alternating bound and the loaded 99% threshold recover the intended figures',async()=>{
  const task=async(c:string,w:string)=>(await weeks.find(row=>row.course===c&&row.id===w)!.read()).assignment
  const series=await task('calc2','12')
  assert.match(series.deliverables[0],/first omitted term/)
  const bound=(n:number)=>40/((n+1)*(n+2))+.0001*n
  assert.equal(Array.from({length:100},(_,n)=>n).find(n=>bound(n)<=.025),43)
  const sum=Array.from({length:43},(_,k)=>40*(-1)**k/((k+1)*(k+2))).reduce((a,b)=>a+b)
  assert(Math.abs(sum-15.462)<=.0043)
  const meter=await task('physics2','06')
  assert.match(meter.deliverables[0],/5 V input.*Then set/)
  assert.match(meter.deliverables[2],/99% of its loaded final voltage/)
  const equivalent=1/(1/60000+1/40000+1/120000),tau=equivalent*10e-9
  const time=-tau*Math.log(1-.99)
  assert(Math.abs(time*1000-.921034)<1e-6)
  assert(Math.abs(equivalent*5/60000*(1-Math.exp(-.0005/tau))-1.529858)<1e-5)
})
