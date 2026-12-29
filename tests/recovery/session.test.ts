import test from 'node:test'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem,scenarioId,type Item} from '../../src/bank'
import {vault} from '../../src/core/vault'
import {response,type Sheet} from '../../src/core/sheets'
import type {Activity,Attempt} from '../../src/core/study'
import {sameResponse} from '../../src/core/exposure'
import {answer,at} from './examples'

// Render the real sheet with process-local storage. Nothing is submitted,
// persisted to a user profile or replaced by a simulated coach.
test('coaching on a saved practice sheet respects history and sealed assessments',async t=>{
  const hooks=registerHooks({load(url,context,next){
    if(url.endsWith('.css'))return {shortCircuit:true,format:'module',source:''}
    return next(url,context)
  }})
  const local=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{value:undefined,configurable:true})
  t.after(()=>{
    hooks.deregister()
    if(local)Object.defineProperty(globalThis,'localStorage',local)
    else Reflect.deleteProperty(globalThis,'localStorage')
  })
  const {Session}=await import('../../src/views/Session')
  const page=async (m:Item,rows:Attempt[],current?:Attempt,kind:Activity='lesson')=>{
    await vault.clear()
    const id='checking',q=response(m)
    if(current){
      const a={...current,question:id+'-0'}
      Object.assign(q,{first:a,graded:a,answer:a.answer,tries:a.try,confidence:a.confidence,hints:a.hints})
      rows=[...rows,a]
    }
    for(const r of rows)assert.ok(vault.put('answer:'+r.id,r))
    const s:Sheet={id,version:2,title:'A saved sheet',kind,form:'A',started:at(0),deadline:0,
      origin:'',returnTo:'',index:0,review:false,finished:0,questions:[q]}
    assert.ok(vault.put('sheet:'+id,JSON.parse(JSON.stringify(s))))
    const before=vault.evidenceSnapshot()
    const markup=renderToStaticMarkup(createElement(Session,{id}))
    assert.equal(vault.evidenceSnapshot(),before)
    return markup
  }
  await t.test('only an earlier fresh miss at the same decision prompts a detour, even in one session',async()=>{
    const prior=answer(await getItem('03-01','debug',0,'B'),1,{error:0})
    const m=await getItem('03-01','apply')
    const current=answer(m,1.01,{error:2})
    assert.equal(prior.session,current.session)
    assert.notEqual(prior.grade.pattern,current.grade.pattern)
    assert.match(await page(m,[prior],current),/Check the prerequisite/)
    for(const row of [{...prior,at:current.at},{...prior,at:current.at+1},
      {...prior,confidence:'guess' as const},{...prior,hints:1},{...prior,try:2},
      {...prior,prior:'question' as const}]){
      const markup=await page(m,[row],current)
      assert.match(markup,/Try a short repair/)
      assert.doesNotMatch(markup,/Check the prerequisite|fit the same possible error/)
    }
    for(const row of [answer(m,1.1,{error:0}),answer(m,1.1,{error:2,hints:1}),
      answer(m,1.1,{error:2,confidence:'guess'}),answer(m,1.1,{error:2,tries:2})])
      assert.doesNotMatch(await page(m,[prior],row),/Check the prerequisite|fit the same possible error/)
  })
  await t.test('the same broad tag on two different decisions cannot trigger a detour',async()=>{
    const a=answer(await getItem('10-03','exam'),1,{error:'work'})
    const m=await getItem('10-03','debug')
    const b=answer(m,2,{error:'work'})
    assert.equal(a.grade.pattern,b.grade.pattern)
    assert.doesNotMatch(await page(m,[a],b),/Check the prerequisite|fit the same possible error/)
  })
  await t.test('a repeat in the opening skill offers help without inventing a prerequisite',async()=>{
    const earlier=answer(await getItem('01-01','test1'),1,{error:'time-base'})
    const m=await getItem('01-01','exit')
    assert.equal(m.prerequisites.length,0)
    const markup=await page(m,[earlier],answer(m,2,{error:'time-base'}))
    assert.match(markup,/fit the same possible error/)
    assert.match(markup,/Try a short repair/)
    assert.doesNotMatch(markup,/prerequisite/i)
  })
  await t.test('reusable answers and identical questions get separate practice notices',async()=>{
    const m=await getItem('01-01','debug')
    const variant=await getItem('01-01','debug',2)
    assert.notEqual(scenarioId(m),scenarioId(variant))
    assert.ok(sameResponse(m,variant))
    const past=answer(m,1,{reveal:true})
    assert.match(await page(m,[past]),/This problem has appeared before/)
    assert.match(await page(variant,[past]),/this decision in the same setup/)
    const correct=await page(variant,[past],answer(variant,2))
    assert.match(correct,/this decision in the same setup/)
    assert.match(correct,/Practice with support or a repeated case/)
    const later={...past,at:at(3)}
    const earned=await page(variant,[later],answer(variant,2))
    assert.match(earned,/First try without help/)
    assert.doesNotMatch(earned,/can’t add fresh evidence/)
    assert.match(await page(variant,[later],answer(variant,2,{prior:'question'})),/can’t add fresh evidence/)
    const changed=await getItem('04-01','apply',1)
    const hint=answer(await getItem('04-01','apply'),1,{hints:1,answer:''})
    assert.ok(!sameResponse(hint.item,changed))
    assert.doesNotMatch(await page(changed,[hint]),/can’t add fresh evidence/)
    assert.match(await page(changed,[hint],answer(changed,2)),/First try without help/)
  })
  await t.test('diagnostics and both test modes disclose neither coach nor exposure state before hand-in',async()=>{
    for(const [activity,slot] of [['placement','diagnostic'],['chapter','test2'],['cumulative','exam']] as const){
      const m=await getItem('04-01',slot)
      const prior=answer(m,1,{error:0})
      const markup=await page(m,[prior],undefined,activity)
      assert.ok(markup.includes(m.stem.slice(0,10)))
      assert.doesNotMatch(markup,/Ask the coach|Check answer|Show solution|can’t add fresh evidence|prerequisite|Try a short repair/)
      assert.ok(!markup.includes(prior.grade.feedback))
    }
  })
})
