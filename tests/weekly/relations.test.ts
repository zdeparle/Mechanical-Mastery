import test from 'node:test'
import assert from 'node:assert/strict'
import {separateRelations,setEquation} from '../../src/ui/relations'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'

test('line breaks occur only between complete statements at an authored gap',()=>{
  const limits=String.raw`0.36-(0.08+2b)\ge0.25,\qquad 0.36+(0.08+2b)\le0.55`
  assert.deepEqual(separateRelations(limits),[String.raw`0.36-(0.08+2b)\ge0.25,`,String.raw`0.36+(0.08+2b)\le0.55`])
  const original=setEquation(limits,false)
  const responsive=setEquation(limits,true)
  assert.equal(responsive.match(/<math.*?<\/math>/s)?.[0],original.match(/<math.*?<\/math>/s)?.[0])
  assert.deepEqual(separateRelations(String.raw`x=1,\quad y=2,\quad z=3`),['x=1,','y=2,','z=3'])
  for(const bad of [String.raw`V=(x=1,\quad y=2)`,String.raw`\frac{a=b,\quad b=c}{d}`,
    String.raw`V=3,\qquad \mathrm{m/s}`,String.raw`\begin{aligned}x&=3,\quad y&=4\end{aligned}`,
    String.raw`\left[x=1,\quad y=2\right]`,String.raw`F=\text{if x=1,\qquad y=3}`,String.raw`\alpha=2,\beta=3`,
    String.raw`R=(x=1,\qquad b=2),\quad R=3`]){
    assert.equal(separateRelations(bad),undefined,bad)
    assert.equal(setEquation(bad,true),setEquation(bad,false),bad)
  }
})

test('paired equations on current exams and throughout the weekly reader have a single accessible source',async t=>{
  const values=new Set<string>()
  function visit(x:unknown){
    if(typeof x!=='object'||x===null)return
    for(const [k,v] of Object.entries(x)){
      if(k==='figures'||k==='lines')continue
      if(k==='math'&&typeof v==='string'&&separateRelations(v))values.add(v)
      else if(typeof v==='object')visit(v)
    }
  }
  for(const week of weeks)visit(await week.read())
  for(const p of papers)if(p.current)visit(await p.read())
  let clauses=0
  for(const value of values){
    const html=setEquation(value,true)
    assert.equal(html.match(/<math\b/g)?.length,1,value)
    assert.equal(html.match(/<annotation\b/g)?.length,1,value)
    assert.doesNotMatch(html,/katex-error|<script\b|href=/i,value)
    const n=separateRelations(value)!.length
    assert.equal(html.match(/class="katex-display"/g)?.length,n,value)
    assert(html.includes('<span aria-hidden="true" class="relation-line">'),value)
    clauses+=n
  }
  assert(values.size>100)
  t.diagnostic(values.size+' distinct displays, '+clauses+' visual clauses')
})
