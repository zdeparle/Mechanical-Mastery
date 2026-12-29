import {test} from 'node:test'
import assert from 'node:assert/strict'
import {extended} from '../../src/degree/extended'
import {caseUrl,caseFor,caseKey,blankStage,marks,checkStage,changed,helped,available,initialReview,myWork} from '../../src/degree/cases/record'
import {validPayload} from '../../src/core/payload'
import {evaluate} from '../../src/degree/mark'
import {findStudy} from '../../src/degree/discovery'
import {blocks} from '../../src/degree/term'
import {findCourse} from '../../src/degree/catalog'
import {courseInventory} from '../../src/degree/inventory'

for(const row of extended){
  test('extended problem and independent calculations · '+row.course+' '+row.week,async()=>{
    const course=findCourse(row.course)!
    const path=caseUrl(row)
    assert.equal(findStudy(row.title)[0]?.href,path)
    assert.equal(caseFor(row.course,row.week),row)
    assert.ok(blocks(course.term,Number(row.week)).some(b=>b.extended===row))
    const problem=await row.read()
    const mod:typeof import('./calc2')=await import('./'+row.course)
    const values=mod.answers[row.week]()
    let k=0
    for(const stage of [problem.main,problem.transfer]){
      const entries=stage.tasks.map(q=>{
        if(q.kind==='choice'){
          q.options.forEach((o,i)=>assert.equal(evaluate(q,String(i)).note,o.feedback))
          return String(q.correct)
        }
        const reference=values[k++]
        assert.ok(Number.isFinite(reference),q.prompt)
        const input=String(reference)+' '+q.unit
        assert.equal(evaluate(q,input).state,'correct',q.prompt+' · '+input)
        for(const slip of q.slips??[]){
          const mark=evaluate(q,slip.value+' '+q.unit)
          assert.equal(mark.state,'miss',q.prompt)
          assert.equal(mark.note,slip.feedback,q.prompt)
        }
        return input
      })
      const part=stage===problem.main?'main':'transfer'
      const work=checkStage(stage,{...blankStage(row[part]),entries})
      assert.equal(work.first?.correct,row[part])
      assert.equal(work.first?.guided,false)
      assert.equal(validPayload(caseKey(row,part),work),true)
    }
    assert.equal(k,values.length)
  })
}
test('extended problems are counted separately and issued in pairs',()=>{
  const inventory=courseInventory()
  assert.equal(inventory.extendedCases,inventory.caseSubjects*2)
  assert.equal(inventory.extendedCases,extended.length)
  assert.equal(inventory.caseTasks,extended.reduce((n,r)=>n+r.main+r.transfer,0))
  for(const r of extended){
    const other=caseFor(r.course,r.week==='14'?'07':'14')!
    assert.ok(other&&caseKey(other,'main')!==caseKey(r,'main'))
    assert.ok(caseKey({...r,edition:'ab'.repeat(6)},'main')!==caseKey(r,'main'))
  }
})
const row=caseFor('calc2','07')!
const empty=blankStage(row.main)
const valid={...empty,argument:'Take moments.',entries:['998.125 g','0.531732 m','0']}
test('a stage reports no partial grade, preserves first evidence and cannot turn an edit into an attempt',async()=>{
  const {main:s}=await row.read()
  for(const entry of ['1 N','', '2x','NaN']){
    const bad={...valid,entries:[entry,...valid.entries.slice(1)]}
    assert.equal(marks(s,bad.entries)[0].state,'invalid')
    assert.equal(checkStage(s,bad),bad)
    assert.equal(available(bad),false)
  }
  const wrong=checkStage(s,{...valid,entries:['768 g','531.732 mm','0']})
  assert.equal(wrong.first?.correct,2)
  assert.equal(wrong.first?.guided,false)
  assert.equal(available(wrong),true)
  const editing={...wrong,argument:'Sketch the arc.',entries:valid.entries,viewed:true}
  assert.ok(changed(editing)&&helped(editing))
  const right=checkStage(s,editing)
  assert.equal(right.first?.correct,2)
  assert.equal(right.first?.argument,'Take moments.')
  assert.equal(right.first?.entries[0],'768 g')
  assert.equal(right.first?.guided,false)
  assert.equal(right.tries,2)
  assert.equal(changed(right),false)
  assert.equal(checkStage(s,right),right)
  assert.equal(checkStage(s,{...right,argument:'Changed'}).tries,2)
  assert.equal(marks(s,right.last).filter(m=>m.state==='correct').length,3)
  assert.equal(checkStage(s,{...valid,hints:[false,true,false]}).first?.guided,true)
  assert.equal(checkStage(s,{...valid,viewed:true}).first?.guided,true)
  assert.equal(checkStage(s,valid,true).first?.guided,true)
  assert.equal(available({...empty,viewed:true}),true)
})

test('sync checks exact payload shape, attempt lengths and consistency before accepting work',async()=>{
  const k=caseKey(row,'main')
  const validWork=checkStage((await row.read()).main,valid)
  assert.ok(validPayload(k,empty)&&validPayload(k,validWork))
  for(const change of [
    {tries:-1},{tries:0},{viewed:'true'},{first:undefined},{first:null},{last:['1','2']},{last:['1','2','0']},
    {argument:'1'.repeat(5001)},{hints:[false,true]},{entries:['a','b','c','d']},{entries:['0'.repeat(101),'2','0']},
    {first:{...validWork.first,correct:4}},{first:{...validWork.first,correct:2.5}},{first:{...validWork.first,guided:null}},
    {first:{...validWork.first,entries:['1','2',' ']}},{grading:'pretend'}
  ])assert.equal(validPayload(k,{...validWork,...change}),false)
  for(const key of [k+'extra',k.replace('07:','01:'),k.replace('main3','main2'),k.replace(row.edition,'aaa'),caseKey(row,'transfer')]){
    assert.equal(validPayload(key,validWork),false)
  }
  assert.equal(validPayload(caseKey(row,'plan'),'a'.repeat(2400)),true)
  assert.equal(validPayload(caseKey(row,'plan'),'a'.repeat(2401)),false)
  const review=caseKey(row,'rubric')
  assert.ok(validPayload(review,initialReview))
  assert.ok(validPayload(review,{...initialReview,opened:true,reflection:'One point.'}))
  for(const change of [{opened:1},{reflection:'Changed'},{opened:true,reflection:'q'.repeat(4001)},{checked:[false,true,false]},{checked:[0,0,0]}])
    assert.equal(validPayload(review,{...initialReview,...change}),false)
})
test('student text contains their own work, never an unrevealed solution or a hidden changed brief',async()=>{
  const p=await row.read()
  const b=blankStage(row.transfer)
  const original=myWork(row,p,'My estimate',valid,b,initialReview)
  assert.ok(original.includes('My estimate')&&original.includes('998.125 g')&&!original.includes(p.transfer.brief))
  const first=checkStage(p.main,valid)
  const updated=myWork(row,p,'',{...first,argument:'Revised',entries:['750 g','0.531732 m','0']},b,initialReview)
  for(const s of ['998.125 g','750 g','Take moments.','Revised',p.transfer.brief])assert.ok(updated.includes(s))
  for(const s of [...p.rubric,...p.main.review.map(step=>step.text),...p.transfer.review.map(step=>step.text),
    ...p.main.tasks.map(t=>t.hint),...p.transfer.tasks.map(t=>t.check)])assert.ok(!updated.includes(s))
})
