import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Written} from '../../scripts/reading'
import {getLesson} from '../../src/course/book'
import {bridgeFor} from '../../src/course/bridges'
import {skills} from '../../src/course/catalog'
import {article,parseHandbook,workedCases} from '../../src/course/handbook'
import {validPayload} from '../../src/core/payload'
import {getItem,slots} from '../../src/bank'

const escape=(s:string)=>renderToStaticMarkup(createElement('span',{},s)).slice(6,-7)

test('all 48 worked cases are complete on paper and searchable without exposing their solutions',async()=>{
  const lessons=await Promise.all(skills.map(s=>getLesson(s.id)))
  const records=parseHandbook(lessons.map(article))
  const seen=new Set<string>()
  for(const l of lessons){
    const c=l.comparison
    assert(c&&l.guide)
    assert.equal(c.id,l.id)
    assert.equal((await getLesson(l.id,false)).comparison,undefined)
    const html=renderToStaticMarkup(createElement(Written,{l}))
    const text=[c.title,c.scene,c.estimate,...c.steps,c.check,c.pivot.prompt,c.pivot.clue,c.pivot.right,
      c.pivot.other,c.pivot.why,c.source.label,c.source.url]
    for(const line of text){
      assert(line.trim()&&html.includes(escape(line)),l.id+' missing '+line)
      assert(!/\b(?:TODO|undefined|NaN|lorem ipsum)\b/i.test(line),l.id+' · '+line)
    }
    assert.equal(html.match(/id="case"/g)?.length,1)
    assert(html.includes('data-reveal="comparison-why"'))
    const next=workedCases(c.title,records)
    assert.equal(next.length,1,l.id)
    assert.equal(next[0].href,'/lesson/'+l.id+'/text#case')
    if(c.connection)assert(html.includes('href="/lesson/'+c.connection+'/text#model"'))
    for(const text of [c.title,c.scene,c.pivot.prompt,c.pivot.why]){
      assert(!seen.has(text),'Duplicate case '+l.id)
      seen.add(text)
    }
    const excerpt=JSON.stringify(records.find(r=>r.id===l.id))
    for(const s of [c.scene,c.pivot.prompt,c.pivot.why,c.estimate])assert(!excerpt.includes(s),l.id)
    for(const d of [l.guide.prediction,l.guide.setup,l.guide.reason])assert.notEqual(c.pivot.prompt,d.prompt)
    for(const slot of slots)for(const form of ['A','B'] as const)for(const seed of [0,1,2,3,4]){
      const m=await getItem(l.id,slot,seed,form)
      assert.notEqual(m.stem,c.scene)
      assert.notEqual(m.stem,c.pivot.prompt)
      assert.notEqual(m.solution,c.pivot.why)
    }
  }
  assert.equal(workedCases('',records).length,0)
  assert.equal(workedCases('worked case',records).length,48)
  assert.equal(workedCases('stitches',records)[0]?.id,'01-01')
  assert.equal(workedCases('hot window',records)[0]?.id,'11-03')
  for(const key of ['__proto__','toString','99-01','02-05','../01-01'])await assert.rejects(bridgeFor(key))
})

test('saved decisions have a known lesson and revision, and retain the original choice through a retry',()=>{
  const key='worked:01-01:1'
  const base={answer:'b',original:'',hint:false,locked:false,tries:0}
  const first={...base,original:'b',locked:true,tries:1}
  const again={...first,locked:false,answer:'',hint:true}
  const done={...again,answer:'a',locked:true,tries:2}
  for(const value of [base,first,again,done])assert(validPayload(key,value))
  for(const k of ['worked:01-01','worked:../04:1','worked:01-05:1','worked:09-02:2','worked:01-01:1:more'])assert(!validPayload(k,done))
  for(const v of [{...first,answer:''},{...done,locked:false},{...done,tries:3},{...first,answer:'a'},
      {...first,original:''},{...first,grade:'correct'},{...base,answer:'other'},{...base,locked:true}]){
    assert(!validPayload(key,v))
  }
})
