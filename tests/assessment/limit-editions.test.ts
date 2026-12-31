import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {limits,beforeLimits,limitHistory} from './issueHistory'
import entries from './limit-conversions.json'
import {papers} from '../../src/degree/papers'
import {begin,resolvePaper,resultFor,sealedAt,syntax} from '../../src/degree/paper'
import {evaluate,printedResult} from '../../src/degree/mark'

const cases:Record<string,{rejected:string[],checks:string[][]}>=entries

test('a revised exam preserves questions outside the review, marking keys, display order and every issued drawing',async t=>{
  let questions=0,placements=0,amended=0,wording=0
  const tracked=new Set<string>()
  for(const {id,before,after,slots} of limits){
    const [course,form]=id.split('/')
    const link=id+'-'+after
    assert(!tracked.has(link))
    tracked.add(link)
    const current=resolvePaper(papers,course,form,null)
    assert(current?.current,id)
    const history=limitHistory(current)
    const position=history.findIndex(r=>r.edition===after)
    assert(position>=0&&position<history.length-1,link)
    const live=history[position],past=history[position+1]
    assert(!past.current&&past.edition===before,id)
    const {questions:old,...prior}=await past.read()
    const {questions:revised,...next}=await live.read()
    assert.deepEqual(next,prior,id)
    assert.equal(old.length,revised.length)
    assert.deepEqual(live.drawings?.slots,past.drawings?.slots,id)
    const former=await past.drawings!.read(),active=await live.drawings!.read()
    for(const k of live.drawings!.slots){
      assert.equal(active[k],former[k],id+' drawing '+k)
      placements++
    }
    for(const [i,row] of revised.entries()){
      const a=old[i].task,b=row.task,label=id+'/'+(i+1)
      const spec=slots.find(s=>s.slot===i+1)
      questions++
      if(!spec){
        assert.deepEqual(row,old[i],label)
        continue
      }
      amended++
      assert.equal(old[i].week,row.week,label)
      const keys=new Set([...Object.keys(a),...Object.keys(b)])
      const changed=[...keys].filter(key=>!isDeepStrictEqual(Reflect.get(a,key),Reflect.get(b,key)))
      assert.deepEqual(changed.sort(),spec.fields.slice().sort(),label)
      if(changed.includes('prompt'))wording++
      if(a.kind==='number'){
        assert(b.kind==='number')
        assert.equal(a.unit,b.unit,label)
        if(changed.includes('value')){
          assert.equal(a.value,spec.old,label)
          assert.equal(b.value,spec.next,label)
          assert(Math.abs(a.value-b.value)<Math.abs(b.value)*1e-13,label+' literal correction')
        }
      }else{
        assert(b.kind==='choice')
        assert.equal(a.correct,b.correct,label)
        assert.deepEqual(a.options.map(o=>o.text),b.options.map(o=>o.text),label)
      }
    }
    for(const pub of [past,live]){
      const script=begin(pub,'paper-boundary',true,1_800_000_000_000)
      const exam=await pub.read()
      assert.equal(resolvePaper(papers,course,form,script.id,script),pub)
      for(const [i,{task:q}] of exam.questions.entries()){
        const answer=q.kind==='choice'?String(q.correct):printedResult(q,8)
        assert.equal(syntax(q,answer),'',id+'/'+(i+1))
        script.rows[i].entry=answer
      }
      const done=sealedAt(script,script.deadline+200)
      assert.equal(done.finished,script.deadline)
      assert.equal(resolvePaper(papers,course,form,done.id,done),pub)
      assert.equal(resolvePaper(papers.filter(p=>p!==pub),course,form,done.id,done),undefined)
      assert.equal(resultFor(done,exam).right,exam.questions.length,id)
    }
  }
  assert.deepEqual({count:tracked.size,amended,wording,placements},{count:98,amended:272,wording:33,placements:715})
  t.diagnostic(questions+' questions checked in both editions')
})

test('a decimal on the wrong side cannot earn credit from rounding or a change of units',async t=>{
  const complete=new Set<string>(),notes=new Set<string>()
  let conversions=0,limitsChecked=0,diagnostics=0
  for(const live of papers.filter(r=>r.current)){
    const paper=await live.read()
    const past=beforeLimits(live)
    const previous=await past.read()
    for(const [i,{task:q}] of paper.questions.entries()){
      if(q.kind!=='number'||!['specified limit','length limit'].includes(q.context??''))continue
      const label=live.course+'/'+live.id+'/'+(i+1)
      const old=previous.questions[i].task
      assert(old.kind==='number')
      assert(q.limitFeedback,label)
      const help=q.limitFeedback
      limitsChecked++
      for(const message of [help.below,help.above]){
        assert(!notes.has(message),label+' repeated feedback')
        notes.add(message)
      }
      for(const sign of [-1,1]){
        const delta=sign*Math.abs(q.value)*1e-7
        const mark=evaluate(q,String(q.value+delta))
        assert.equal(mark.state,'miss',label)
        assert.equal(mark.note,sign<0?help.below:help.above,label)
      }
      for(const slip of q.slips??[]){
        assert.deepEqual(evaluate(q,String(slip.value)),{state:'miss',note:slip.feedback},label)
        diagnostics++
      }
      if(old.context===q.context)continue
      const item=cases[label]
      assert(item&&!complete.has(label),label)
      complete.add(label)
      for(const entry of item.rejected){
        assert.equal(syntax(q,entry),'',label)
        assert.equal(evaluate(old,entry).state,'correct',label+' previous issue '+entry)
        assert.equal(evaluate(q,entry).state,'miss',label+' new issue '+entry)
      }
      for(const [equivalent,outside,invalid,other] of item.checks){
        assert.equal(syntax(q,equivalent),'',label+' '+equivalent)
        assert.equal(evaluate(q,equivalent).state,'correct',label+' '+equivalent)
        for(const wrong of other?[outside,other]:[outside]){
          assert.equal(syntax(q,wrong),'',label+' '+wrong)
          assert.equal(evaluate(q,wrong).state,'miss',label+' '+wrong)
        }
        assert(syntax(q,invalid),label+' '+invalid)
        assert.equal(evaluate(q,invalid).state,'invalid',label+' '+invalid)
        conversions++
      }
    }
  }
  assert.deepEqual(complete,new Set(Object.keys(cases)))
  assert.equal(complete.size,89)
  assert.equal(limitsChecked,117)
  assert.equal(conversions,865)
  t.diagnostic(notes.size+' responses and '+diagnostics+' existing diagnoses')
})

test('the two senior-design settings enforce the stated service and calibration equations',async()=>{
  const saving=(x:number)=>((75-56)+(68-x))/2
  const angle=(indicated:number)=>(indicated-1.8)*90/(88.2-1.8)
  assert.equal(saving(59),14)
  assert(saving(59.04)<14)
  assert(Math.abs(angle(61.8)-62.5)<1e-12)
  assert(angle(61.802)>62.5)
  for(const [id,entry,correct] of [['final-a','59.04 s','59000 ms'],['mid-b','61.802°','3708 arcmin']]){
    const active=resolvePaper(papers,'capstone2',id,null)!
    const prior=limitHistory(active)[1]
    assert(prior&&!prior.current)
    const old=(await prior.read()).questions[5].task,q=(await active.read()).questions[5].task
    assert.equal(evaluate(old,entry).state,'correct')
    assert.equal(evaluate(q,entry).state,'miss')
    assert.equal(evaluate(q,correct).state,'correct')
    const work=begin(prior,'prior-capstone',true,1_800_000_000_000)
    work.rows[5].entry=entry
    const saved=sealedAt(work,work.deadline)
    assert.equal(resolvePaper(papers,'capstone2',id,saved.id,saved),prior)
    assert.equal(resultFor(saved,await prior.read()).right,1)
  }
})
