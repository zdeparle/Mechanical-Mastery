import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createElement,Fragment} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {MathCard} from '../../src/refresh/Card'
import {loadMath,mathTitles} from '../../src/refresh/catalog'
import type {MathExercise} from '../../src/refresh/catalog'
import {blankMath} from '../../src/refresh/schema'
import type {MathDraft} from '../../src/refresh/schema'

function card(m:MathExercise,patch:Partial<MathDraft>={}){
  return createElement(MathCard,{exercise:m,draft:{...blankMath,...patch},save:()=>assert.fail('A read cannot write a draft')})
}
const html=(m:MathExercise,patch:Partial<MathDraft>={})=>renderToStaticMarkup(card(m,patch))
const text=(markup:string)=>markup.replace(/<[^>]*>/g,' ').replaceAll('&amp;','&').replaceAll('&#x27;',"'")

test('All exercises begin with a worked example and hide the unrequested solution, feedback and hint',async()=>{
  for (const id of Object.keys(mathTitles)){
    const m=await loadMath(id)
    const initial=html(m), before=text(initial)
    assert.ok(before.includes(m.title) && before.includes(m.connection))
    assert.ok(before.includes(m.prompt) && before.includes(m.example))
    assert.ok(m.steps.every(step=>before.includes(step)))
    assert.ok(!before.includes(m.hint) && !before.includes(m.solution) && !before.includes(m.verify))
    assert.ok(!before.includes(m.scale))
    assert.ok(!m.mistakes.some(([,message])=>before.includes(message)))
    assert.ok(!initial.includes(m.reference.url))
    assert.match(initial,/<h3\b/)
    assert.doesNotMatch(initial,/<(?:h1|h2|details|summary|canvas|img|video|svg)\b/)
    assert.equal(initial.match(/<form\b/g)?.length,2)
    assert.equal(initial.match(/type="submit"/g)?.length,2)
    assert.equal(initial.match(/<label\b/g)?.length,2)
    assert.equal(initial.match(/role="status"/g)?.length,2)
    assert.equal(initial.match(/aria-expanded="false"/g)?.length,2)
    const hint=text(html(m,{hint:true}))
    assert.ok(hint.includes(m.hint) && !hint.includes(m.solution))
    const estimated=text(html(m,{estimate:String(m.answer),estimated:true}))
    assert.ok(estimated.includes(m.scale) && !estimated.includes(m.verify))
    const wrong=text(html(m,{answer:String(m.mistakes[0][0]),checked:true}))
    assert.ok(wrong.includes(m.mistakes[0][1]) && !wrong.includes(m.solution))
    const solution=html(m,{solution:true})
    assert.ok(text(solution).includes(m.solution) && text(solution).includes(m.verify))
    assert.ok(solution.includes(m.reference.url))
  }
})

test('Each embedded copy has unique accessible labels and disclosure targets',async()=>{
  const m=await loadMath('06-03')
  const markup=renderToStaticMarkup(createElement(Fragment,null,card(m),card(m,{solution:true})))
  const ids=Array.from(markup.matchAll(/\bid="([^"]+)"/g),m=>m[1])
  assert.ok(ids.length>=14)
  assert.equal(new Set(ids).size,ids.length)
  const refs=Array.from(markup.matchAll(/aria-(?:controls|describedby|labelledby)="([^"]+)"/g),m=>m[1])
  assert.equal(refs.length,10)
  for(const id of refs.flatMap(ref=>ref.split(' '))) assert.ok(ids.includes(id),id)
})

test('Saved support flags never assert correctness and text is escaped',async()=>{
  const m=await loadMath('07-01')
  const bad=html(m,{answer:'<script>alert(1)</script>',checked:true})
  assert.doesNotMatch(bad,/<script\b/)
  assert.match(bad,/aria-invalid="true"/)
  assert.match(bad,/scientific notation/)
  assert.doesNotMatch(bad,/Within tolerance/)
  const exact=text(html(m,{answer:'−210 rpm',checked:true}))
  assert.ok(exact.includes(m.verify))
  assert.ok(!exact.includes(m.solution))
})
