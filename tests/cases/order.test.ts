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
