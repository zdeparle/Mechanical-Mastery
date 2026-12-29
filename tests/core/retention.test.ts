import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,type Item,type Slot} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {assemble,recallPlan,freshItem} from '../../src/core/sheets'
import {DAY,dayAt,progress,reviewSlot,summary,evidenceFor,type Attempt} from '../../src/core/study'

const t0=Date.UTC(2026,10,3,14)
const clock=(d:number)=>({now:()=>t0+d*DAY,day:(t:number)=>dayAt(t,0)})
const entry=(item:Item,d:number,data:Partial<Attempt>={}):Attempt=>{
  const at=t0+d*DAY,id=[item.id,item.form,item.seed,d].join('-')
  return {id,question:id,item,answer:item.key,grade:grade(item,item.key),hints:0,reveal:false,try:1,
    confidence:'',at,day:dayAt(at,0),session:'study-'+Math.floor(d),activity:'lesson',...data}
}
const seed=(skill:string,slot:Slot,n=0)=>getItem(skill,slot,n,'A')
const start=async(skill:string)=>[entry(await seed(skill,'concept'),0),entry(await seed(skill,'apply'),.001)]
const rail='06-03'

test('changing numbers on the same engraver cannot earn retention, sizing a different bridge can',async()=>{
  const a=await seed(rail,'transfer',0),b=await seed(rail,'transfer',1),c=await seed(rail,'transfer',2)
  assert.equal(setupId(a),setupId(c))
  assert.notEqual(setupId(a),setupId(b))
  assert.notEqual(scenarioId(a),scenarioId(c))
  const history=[...await start(rail),entry(a,2,{hints:1}),entry(c,8)]
  assert.equal(progress(rail,history,[],clock(9)).state,'Independent')
  assert.equal(reviewSlot(progress(rail,history,[],clock(9))),'transfer')
  const used=await freshItem({skill:rail,slot:'transfer'},history,4)
  assert.equal(setupId(used),setupId(b))
  const retained=progress(rail,[...history,entry(used,9)],[],clock(9))
  assert.equal(retained.state,'Retained')
  assert.equal(retained.retained,t0+9*DAY)
})

test('every course skill can recover from a supported transfer without repeating the same setup',async()=>{
  for(const {id} of skills){
    const first=await seed(id,'transfer')
    const history=[...await start(id),entry(first,2,{reveal:true})]
    const book=evidenceFor(history,[],clock(8))
    const plan=recallPlan(id,book)
    assert.equal(plan.items[0].slot,'transfer',id)
    const sheet=await assemble(plan,history,'review-'+id,t0+8*DAY)
    const item=sheet.questions[0].item
    assert.notEqual(setupId(item),setupId(first),id)
    const result=progress(id,[...history,entry(item,8)],[],clock(9))
    assert.equal(result.state,'Retained',id)
    assert.equal(result.families.length,3)
  }
})

test('same family across different setups remains one family and exposure at equal timestamps counts',async()=>{
  const a=await seed(rail,'transfer'),b=await seed(rail,'transfer',1)
  assert.equal(progress(rail,[entry(a,0),entry(b,8)],[],clock(8)).state,'In progress')
  const first=entry(a,8,{id:'first',reveal:true}),second=entry(await seed(rail,'transfer',2),8,{id:'second'})
  const rows=[...await start(rail),second,first]
  assert.equal(progress(rail,rows,[],clock(8)).state,'Independent')
  assert.deepEqual(summary(evidenceFor([...rows,...rows],[],clock(8))),summary(evidenceFor(rows,[],clock(8))))
})

test('a depleted review family falls through to an unused practice case, never a reserved test',async()=>{
  const all=await start(rail)
  let n=0
  for(const form of ['A','B'] as const)for(let i=0;i<20;i++){
    all.push(entry(await getItem(rail,'mixed',i,form),.1+(n++)/1000,{hints:1}))
  }
  const p=recallPlan(rail,evidenceFor(all,[],clock(3)))
  p.items[0].slot='mixed'
  const sheet=await assemble(p,all,'review-after-full',t0+3*DAY)
  const chosen=sheet.questions[0].item
  assert(['concept','apply','debug','exit'].includes(chosen.slot))
  assert(!all.some(a=>scenarioId(a.item)===scenarioId(chosen)))
})

test('a simultaneous reveal on another device rules out evidence regardless of which id sorts first',async()=>{
  const apply=await seed(rail,'apply')
  for(const [correct,opened] of [['a','z'],['z','a']]){
    const results=progress(rail,[
      entry(await seed(rail,'concept'),0),
      entry(apply,1,{id:correct}),
      entry(apply,1,{id:opened,reveal:true}),
    ],[],clock(1))
    assert.equal(results.state,'In progress')
    assert.equal(results.eligible.length,1)
  }
})

test('getting help or guessing on a due check reserves tomorrow without claiming a successful interval',async()=>{
  const init=await start(rail)
  for(const event of [{hints:1},{reveal:true},{confidence:'guess' as const}]){
    const assisted=entry(await seed(rail,'mixed'),1,{activity:'review',...event})
    const rows=[...init,assisted]
    const e=progress(rail,rows,[],clock(1))
    assert.equal(e.state,'Independent')
    assert.equal(e.due,false)
    assert.equal(e.dueDay,dayAt(t0,0)+2)
    assert.equal(e.reviewIndex,0)
    assert.equal(e.repair,undefined)
    assert.equal(e.checkAgain,assisted)
    assert.equal(progress(rail,rows,[],clock(2)).due,true)
    const clean=entry(await seed(rail,'debug'),2,{activity:'review'})
    const back=progress(rail,[...rows,clean],[],clock(2))
    assert.equal(back.dueDay,dayAt(t0,0)+4)
    assert.equal(back.reviewIndex,1)
    assert.equal(back.checkAgain,undefined)
  }
})

test('two answers in the same exam cannot show recovery from feedback that arrived after submission',async()=>{
  const miss=entry(await seed(rail,'test1'),1,{id:'a',activity:'chapter',
    grade:{status:'incorrect',correct:false,score:0,feedback:'Check the span.'}})
  const win=entry(await seed(rail,'test2'),1,{id:'b',activity:'chapter'})
  const book=evidenceFor([miss,win],[],clock(2))
  assert.equal(book[rail].repair,miss)
  assert.equal(summary(book).recovered,0)
  const next=entry(await seed(rail,'mixed'),2,{activity:'repair'})
  const after=evidenceFor([win,miss,next],[],clock(2))
  assert.equal(after[rail].repair,undefined)
  assert.equal(summary(after).recovered,1)
})
