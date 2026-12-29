import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import type {Attempt} from '../../src/core/study'
import {validPayload} from '../../src/core/payload'
import {skills} from '../../src/course/catalog'
import {alternatives,guideFor,emptyProbe,resumeProbe} from '../../src/course/coach'
import type {Probe,ProbeState} from '../../src/course/coach'
import {ProbeQuestion,RepairProbe} from '../../src/views/Coach'

const html=(probe:Probe,reply:ProbeState)=>renderToStaticMarkup(
  createElement(ProbeQuestion,{attemptId:'guest-a7',probe,reply,set:()=>assert.fail('Rendering tried to write a response')})
)
const values=['a','b','?'] as const

test('Selection is optional and reversible until explicitly checked. No answer signal or worked reading appears early.',async()=>{
  for(const {id} of skills){
    const guide=await guideFor(id)
    assert(guide,id)
    for(const p of guide.probes){
      const start=emptyProbe(p)
      const blank=html(p,start)
      assert(blank.includes('<legend>'+p.question+'</legend>'),p.id)
      assert.equal(blank.match(/type="radio"/g)?.length,3,p.id)
      assert.match(blank,/<button[^>]*disabled=""[^>]*>Compare my reasoning/)
      assert(!blank.includes('checked=""'))
      assert(!blank.includes(p.explanation))
      assert(!blank.includes(p.next))
      assert.doesNotMatch(blank,/<a |<summary>|<strong>|class="inkline|role="status"|data-correct|value="a"|value="b"/)
      for(const choice of values){
        const entry={...start,choice}
        const selected=html(p,entry)
        assert.equal(selected.match(/checked=""/g)?.length,1)
        assert.doesNotMatch(selected,/disabled|<strong>|<summary>|role="status"|<a /)
        assert(!selected.includes(p.explanation))
        const checked=html(p,{...entry,checked:true})
        assert.equal(checked.match(/disabled=""/g)?.length,3)
        assert(checked.includes('<strong>'+p.right+'</strong>'))
        assert.equal(checked.includes('That fits. <strong>'),choice==='a')
        assert.equal(checked.includes('Compare your prediction with the result. <strong>'),choice==='b')
        assert(checked.includes(p.explanation))
        assert(checked.includes(p.next))
        assert(checked.includes('href="/lesson/'+id+'?step=explain"'))
        assert(checked.includes('href="/lab/'+id+'"'))
        assert.match(checked,/Try the comparison again/)
        assert.match(checked,/Check a simulated reading/)
        assert.doesNotMatch(checked,/href="[^/]|<canvas|<video|<audio|<img|data-correct/)
      }
    }
  }
})

test('A reply belongs to one prompt. Selection order is stable and restored state cannot silently change the meaning.',async()=>{
  for(const {id} of skills){
    const guide=await guideFor(id)
    assert(guide,id)
    for(const p of guide.probes){
      const base=emptyProbe(p)
      const key='coach:'+p.skill+':attempt-42'
      const a=alternatives('trial-1',p),b=alternatives('trial-2',p)
      assert.deepEqual(a,alternatives('trial-1',p))
      assert.equal(a[0].value,b[1].value)
      assert.equal(a[2].value,'?')
      assert.equal(a.find(c=>c.value==='a')?.label,p.right)
      assert.equal(a.find(c=>c.value==='b')?.label,p.other)
      assert(validPayload(key,base),key)
      for(const choice of values)for(const checked of [false,true]){
        const reply={...base,choice,checked}
        assert.deepEqual(resumeProbe(p,reply),reply)
        assert(validPayload(key,reply))
      }
      for(const stale of [undefined,null,{}, {...base,checked:true}, {...base,choice:'x'}, {...base,choice:'a',checked:1},
        {...base,choice:'b',checked:true,probe:p.id+'-old'}]){
        assert.deepEqual(resumeProbe(p,stale as ProbeState),base)
      }
      assert(!validPayload(key,{...base,checked:true}))
      assert(!validPayload(key,{...base,choice:'unknown'}))
      assert(!validPayload('coach:99-01:attempt-42',base))
      assert(!validPayload('coach:'+p.skill+':',base))
    }
  }
})

test('No follow-up in a blank, invalid or correct attempt',()=>{
  for(const status of ['unanswered','correct','invalid']){
    const attempt={grade:{correct:status==='correct',status}} as Attempt
    assert.equal(renderToStaticMarkup(createElement(RepairProbe,{attempt})),'')
  }
})
