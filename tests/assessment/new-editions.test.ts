import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {beforeLimits,beforeRevision,revisions} from './issueHistory'
import {papers} from '../../src/degree/papers'
import {resolvePaper,resultFor,begin,sealedAt,syntax} from '../../src/degree/paper'
import {evaluate} from '../../src/degree/mark'

test('the public list and a saved sitting resolve different editions of every revised paper',async()=>{
  assert.equal(new Set(revisions.map(row=>row.id)).size,revisions.length)
  assert.equal(new Set(revisions.flatMap(row=>[row.before,row.after])).size,revisions.length*2)
  let replacements=0,limits=0,choices=0
  for(const {id,before,after,slots} of revisions){
    const [course,form]=id.split('/')
    const live=resolvePaper(papers,course,form,null)
    assert(live?.current,id)
    const today=beforeLimits(live)
    assert.equal(today.edition,after,id)
    const previous=beforeRevision(live)
    assert(previous&&!previous.current&&previous.edition===before,id)
    const {questions:old,...a}=await previous.read()
    const {questions:fresh,...b}=await today.read()
    assert.deepEqual(a,b,id)
    assert.equal(old.length,fresh.length,id)
    assert.deepEqual(slots.map(s=>s.slot),old.flatMap((v,i)=>isDeepStrictEqual(v,fresh[i])?[]:[i+1]),id)
    for(const {slot,fields,old:from,next} of slots){
      const label=id+' #'+slot
      const {task:q,week}=old[slot-1]
      const {task:r,week:w}=fresh[slot-1]
      assert.equal(week,w,label)
      assert.equal(q.kind,r.kind,label)
      const x:Record<string,unknown>={...q},y:Record<string,unknown>={...r}
      const keys=[...new Set([...Object.keys(x),...Object.keys(y)])].sort()
      assert.deepEqual(fields,keys.filter(k=>!isDeepStrictEqual(x[k],y[k])),label)
      if(q.kind==='number'&&r.kind==='number'){
        assert.equal(q.unit,r.unit,label)
        assert.deepEqual(q.discrete,r.discrete,label)
        assert.equal(q.unitWords,r.unitWords,label)
        if(fields.includes('context')){
          assert(q.abs>0&&!q.context&&!q.discrete,label)
          assert(r.context==='specified limit'||r.context==='length limit',label)
          assert(r.abs===0&&!r.rel&&!r.discrete,label)
          limits++
        }else{
          assert.deepEqual([q.context,q.abs,q.rel],[r.context,r.abs,r.rel],label)
        }
        if(fields.includes('value')){
          assert.equal(q.value,from,label)
          assert.equal(r.value,next,label)
          assert.notEqual(from,next,label)
          assert.equal(evaluate(q,String(from)).state,'correct',label)
          assert.equal(evaluate(r,String(from)).state,'miss',label)
          assert.notEqual(q.prompt,r.prompt,label)
          replacements++
        }else{
          assert.equal(from,undefined,label)
          assert.equal(next,undefined,label)
        }
        for(const slip of r.slips??[]){
          const grade=evaluate(r,String(slip.value))
          assert.equal(grade.state,'miss',label)
          assert.equal(grade.note,slip.feedback,label)
        }
      }else{
        assert(q.kind==='choice'&&r.kind==='choice')
        assert.equal(q.correct,r.correct,label)
        assert.equal(q.options.length,r.options.length,label)
        assert.equal(new Set(r.options.map(o=>o.text)).size,r.options.length,label)
        for(const [j,o] of r.options.entries()){
          assert.deepEqual(evaluate(r,String(j)),{state:j===r.correct?'correct':'miss',note:o.feedback},label)
        }
        choices++
      }
    }
    for(const pub of [previous,today]){
      const open=begin(pub,'edition-review',true,1_800_000_000_000)
      const exam=await pub.read()
      for(const [i,{task:q}] of exam.questions.entries()){
        const entry=String(q.kind==='number'?q.value:q.correct)
        assert.equal(syntax(q,entry),'',id)
        open.rows[i].entry=entry
      }
      assert.equal(resolvePaper(papers,course,form,open.id,open),pub,id)
      const done=sealedAt(open,open.deadline+100)
      assert.equal(done.finished,open.deadline)
      assert.equal(resolvePaper(papers,course,form,done.id,done),pub,id)
      assert.equal(resolvePaper(papers.filter(p=>p!==pub),course,form,done.id,done),undefined,id)
      assert.equal(resultFor(done,exam).right,exam.questions.length,id)
    }
  }
  assert.deepEqual({replacements,limits,choices},{replacements:31,limits:14,choices:62})
})
