import {test} from 'node:test'
import assert from 'node:assert/strict'
import {investigations} from '../../src/degree/investigations'
import {csv,readSelection} from '../../src/degree/labs/record'
import {viewAt} from '../../src/degree/labs/sequence'
import {labReport} from '../../src/degree/labs/report'
import {assignmentFor} from '../../src/degree/entry/assignment'
import {href} from '../../src/degree/catalog'

test('a personal report can be read offline without disclosing any reserved observation or worked answer',async()=>{
  let reports=0,held=0,exercises=0,observations=0
  for(const row of investigations){
    const lab=await row.read()
    const selection={x:0,y:lab.record.columns.length-1,mask:'1'+'0'.repeat(row.rows-2)+'1'}
    const answers=lab.tasks.map((q,i)=>q.kind==='number'?'my answer '+i:'0')
    const notes={prediction:'private prediction',report:'private report',replies:[{text:'private forecast'}],answers,selection}
    const source=assignmentFor(href(row.course,row.week))!
    for(let i=0;i<=row.trials;i++){
      const v=viewAt(row,lab,i)
      const file=csv(v.table)
      assert(!file.includes('private'))
      if(v.pending.length){
        assert(!v.reportReady)
        assert.throws(()=>labReport(row,lab,v,notes),/remaining comparisons/)
        held++
        continue
      }
      const copy=labReport(row,lab,v,notes)
      assert(v.reportReady&&v.seen.length===row.trials)
      assert.equal(readSelection(v.table,selection).mask,selection.mask)
      for(const part of [notes.prediction,notes.report,lab.report.brief,row.edition,lab.question,lab.predict,
        lab.record.method,source.href,source.text,source.pdf,file.trim().replaceAll('\r\n','\n'),'Rows · 1, '+row.rows]){
        assert(copy.includes(part),row.title+' · '+part.slice(0,40))
      }
      if(lab.drawing)assert(copy.includes(lab.drawing.description))
      if(v.seen.length)assert(copy.includes('private forecast'))
      for(const step of lab.context)assert(copy.includes(step.text))
      for(const [j,q] of lab.tasks.entries()){
        assert(copy.includes(q.prompt))
        assert(copy.includes(q.kind==='number'?answers[j]:q.options[0].text))
        exercises++
      }
      // Sentinel content guards against an accidental spread of graded objects.
      const tainted={...lab,report:{...lab.report,review:[{text:'private key'}]}}
      const attempt={...v,problems:v.problems.map(p=>({...p,task:p.task&&{...p.task,hint:'private key',
        check:'private key',solution:[{text:'private key'}]}}))}
      assert.equal(labReport(row,tainted,attempt,notes),copy)
      assert(!copy.includes('undefined'))
      assert(!labReport(row,lab,v,{replies:[],answers:[],report:''}).includes('My table selection'))
      observations+=v.table.rows.reduce((n,r)=>n+r.length,0)
      reports++
    }
  }
  assert.deepEqual({reports,held,exercises,observations},{reports:136,held:130,exercises:546,observations:3798})
})
