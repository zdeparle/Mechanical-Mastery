import {test} from 'node:test'
import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import {displayed} from '../../src/degree/choices'
import {answerLabel} from '../../src/degree/paper'
import {evaluate} from '../../src/degree/mark'

test('presentation preserves every choice, label and grading key across devices and earlier submissions',async()=>{
  let adjacent=0,repeated=0
  const counts=[0,0,0,0]
  for(const row of papers.filter(p=>p.current)){
    let previous=-1
    for(const {task:q} of (await row.read()).questions){
      if(q.kind!=='choice')continue
      const order=displayed(q)
      const ids=order.map(({index})=>index)
      assert.equal(new Set(ids).size,q.options.length)
      assert.deepEqual(displayed(structuredClone(q)),order)
      assert.deepEqual(displayed({...q,correct:(q.correct+1)%q.options.length}).map(v=>v.index),ids)
      for(const {option,index} of order){
        assert.equal(option,q.options[index])
        assert.equal(answerLabel(q,String(index)),option.text)
        assert.equal(evaluate(q,String(index)).state,index===q.correct?'correct':'miss')
      }
      const current=ids.indexOf(q.correct)
      counts[current]++
      if(previous>=0){adjacent++;if(previous===current)repeated++}
      previous=current
    }
  }
  // Detect regression to a predictable nonrepeating pattern without
  // enforcing a pattern within a particular sitting or a particular paper.
  assert.ok(adjacent>500)
  assert.ok(repeated/adjacent>.15&&repeated/adjacent<.35)
  const total=counts.reduce((n,c)=>n+c,0)
  assert.ok(counts.every(n=>n/total>.17&&n/total<.33))
})

test('answer length alone does not reliably identify the correct response',async t=>{
  const {weeks}=await import('../../src/degree/editions')
  const {investigations}=await import('../../src/degree/investigations')
  const {readiness}=await import('../../src/degree/readiness')
  for(const [label,files] of [
    ['Study',weeks],
    ['Investigations',investigations],
    ['Prerequisites',readiness],
    ['Exams',papers.filter(p=>p.current)]
  ] as const){
    let n=0,longest=0,shortest=0,expected=0,variance=0
    for(const row of files){
      const data=await row.read()
      const tasks=Array.isArray(data)?data.flatMap(r=>r.checks):'tasks' in data?data.tasks:
        'practice' in data?data.practice:data.questions.map(q=>q.task)
      for(const q of tasks){
        if(q.kind!=='choice')continue
        const sizes=q.options.map(o=>o.text.length)
        const chance=1/sizes.length
        const credit=(len:number)=>sizes[q.correct]===len?1/sizes.filter(s=>s===len).length:0
        n++
        longest+=credit(Math.max(...sizes))
        shortest+=credit(Math.min(...sizes))
        expected+=chance
        variance+=chance*(1-chance)
      }
    }
    // Split ties uniformly. This is an editorial signal across the bank.
    // Item coverage and key validity have separate independent tests.
    assert(n>=100)
    const pct=(s:number)=>(s*100/n).toFixed(1)+'%'
    t.diagnostic(label+' · '+n+' choices · longest '+pct(longest)+' · shortest '+pct(shortest)+' · chance '+pct(expected))
    assert(Math.max(longest,shortest)<expected+3*Math.sqrt(variance),label+' has a length cue. Review the explanations and distractors.')
  }
})
