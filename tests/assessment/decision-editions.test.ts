import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {renderToStaticMarkup} from 'react-dom/server'
import {decisions,limitHistory} from './issueHistory'
import {papers} from '../../src/degree/papers'
import {displayed} from '../../src/degree/choices'
import {begin,resolvePaper,resultFor,sealedAt} from '../../src/degree/paper'
import {evaluate,printedResult} from '../../src/degree/mark'
import type {Drawing} from '../../src/degree/figures/Ink'

const copy=({lines,...caption}:Drawing)=>({...caption,lines:renderToStaticMarkup(lines)})
test('ten clarified exam decisions keep their original questions, drawings and scores on earlier attempts',async()=>{
  const redrawn:string[]=[],changedKeys:string[]=[]
  let questions=0,edits=0
  assert.equal(new Set(decisions.map(r=>r.id)).size,10)
  for(const {id,before,after,slots} of decisions){
    const [course,form]=id.split('/')
    const current=resolvePaper(papers,course,form,null)
    assert(current?.current,id)
    const history=limitHistory(current)
    const index=history.findIndex(p=>p.edition===after)
    assert(index>=0,id)
    const a=history[index+1],b=history[index]
    assert(!a.current&&a.edition===before,id)
    assert.deepEqual(a.drawings?.slots,b.drawings?.slots,id)
    const from=await a.drawings!.read(),to=await b.drawings!.read()
    for(const k of a.drawings!.slots){
      const prior=copy(from[k]!),next=copy(to[k]!)
      if(isDeepStrictEqual(prior,next))continue
      assert.notEqual(prior.description,next.description,id)
      assert.notEqual(prior.lines,next.lines,id)
      redrawn.push(id+'/'+k)
    }
    const {questions:old,...info}=await a.read()
    const {questions:revised,...next}=await b.read()
    assert.deepEqual(info,next,id)
    assert.equal(old.length,revised.length,id)
    for(const [i,row] of revised.entries()){
      const spec=slots.find(s=>s.slot===i+1)
      const label=id+'/'+(i+1)
      questions++
      if(!spec){assert.deepEqual(old[i],row,label);continue}
      edits++
      assert.equal(old[i].week,row.week,label)
      const x=old[i].task,y=row.task
      const keys=[...new Set([...Object.keys(x),...Object.keys(y)])]
      assert.deepEqual(keys.filter(k=>!isDeepStrictEqual(Reflect.get(x,k),Reflect.get(y,k))).sort(),spec.fields,label)
      if(x.kind==='choice'){
        assert(y.kind==='choice')
        assert.equal(y.correct,x.correct,label)
        assert.deepEqual(displayed(y).map(o=>o.index),displayed(x).map(o=>o.index),label)
      }else{
        assert(y.kind==='number')
        assert.equal(y.unit,x.unit)
        assert.equal(y.abs,x.abs)
        for(const slip of y.slips??[])assert.deepEqual(evaluate(y,String(slip.value)),{state:'miss',note:slip.feedback},label)
        if(x.value===y.value)continue
        changedKeys.push(label)
        assert.equal(x.value,spec.old)
        assert.equal(y.value,spec.next)
        const angle=Math.PI/6
        const deviation=Math.hypot(4*Math.sin(angle),2000*Math.cos(angle)*0.0015)
        assert(Math.abs(deviation-y.value)<1e-11)
        for(const [q,right,wrong] of [[x,'4 mm','3.279 mm'],[y,'3.279 mm','4 mm']] as const){
          assert.equal(evaluate(q,right).state,'correct',label)
          assert.equal(evaluate(q,wrong).state,'miss',label)
        }
      }
    }
    for(const pub of [a,b]){
      const script=begin(pub,'decisions-'+pub.edition,true,1_800_000_000_000)
      const exam=await pub.read()
      for(const [i,{task:q}] of exam.questions.entries())script.rows[i].entry=q.kind==='choice'?String(q.correct):printedResult(q,8)
      assert.equal(resolvePaper(papers,course,form,script.id,script),pub)
      const done=sealedAt(script,script.deadline+1000)
      assert.equal(resolvePaper(papers,course,form,done.id,done),pub)
      assert.equal(resolvePaper(papers.filter(p=>p!==pub),course,form,done.id,done),undefined)
      assert.equal(resultFor(done,exam).right,exam.questions.length,id)
    }
  }
  assert.deepEqual([questions,edits],[192,10])
  assert.deepEqual(redrawn.sort(),['measure/final-b/8','statics/final-a/11'])
  assert.deepEqual(changedKeys,['statistics/mid-b/10'])
})
