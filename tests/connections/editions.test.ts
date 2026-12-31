import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Diagram} from '../../src/degree/figures/Ink'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {casePath,questionKey,publishedPair,versionPath} from '../../src/degree/connections/record'
import type {LinkRow,Pair} from '../../src/degree/connections/types'
import {answerGuide,evaluate} from '../../src/degree/mark'
import edits from './edits.json' with {type:'json'}
import artwork from './illustrated.json' with {type:'json'}
import limits from './limits.json' with {type:'json'}

const pairs=new Map(pairedProblems.map(r=>[r.from+'-to-'+r.to,r]))
const plain=(s:string)=>s.trim().replace(/\s+/g,' ').replace(/[−–]/g,'-')
const decode=(s:string)=>s.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"')
async function printed(r:LinkRow){
  const p=await r.read()
  const result={...p}
  delete result.drawings
  assert.equal(createHash('sha256').update(JSON.stringify(result)).digest('hex').slice(0,12),r.edition)
  return result
}

test('both questions stay with their own edition and only reviewed fields change',async()=>{
  for(const row of pairs.values()){
    const paths=new Set<string>()
    for(const q of [row,...(row.previous??[])]){
      await printed(q)
      assert.equal(publishedPair(row,q.edition),q)
      assert.equal(versionPath(row,q),casePath(row)+(q===row?'':'?edition='+q.edition))
      for(const i of [1,2] as const){
        const key=questionKey(q,i)
        assert(!paths.has(key),key)
        paths.add(key)
      }
    }
  }
  for(const [id,edit] of Object.entries(edits)){
    const r=pairs.get(id)!
    assert.equal(r.edition,edit.after,id)
    const prev=publishedPair(r,edit.before)!
    const before=await printed(prev),after=await printed(r)
    const copy=(p:Pair)=>structuredClone(p) as unknown as Record<string,unknown>
    const old=copy(before),now=copy(after)
    for(const path of edit.keys){
      const fields=path.split('.'),key=fields.pop()!
      const parent=(node:Record<string,unknown>)=>fields.reduce((p,k)=>p[k] as Record<string,unknown>,node)
      const l=parent(old),h=parent(now)
      assert.notDeepEqual(l[key],h[key],id+' '+path)
      delete l[key]
      delete h[key]
    }
    assert.deepEqual(old,now,id)
  }
})

test('a course pair identifies its own visible dimensions on screen and on paper',async t=>{
  type Label={name:string,anchors:string[][]}
  type Mark={edition:string,figures:Partial<Record<'recall'|'apply',Label>>}
  const pending=new Map<string,Mark>(Object.entries(artwork))
  const descriptions=new Set<string>()
  let anchors=0
  for(const [id,r] of pairs){
    const p=await r.read(),record=pending.get(id)
    assert.equal(!!record,!!p.drawings,id)
    if(!record)continue
    pending.delete(id)
    assert.equal(record.edition,r.edition,id)
    for(const [field,stage] of [['recall','a'],['apply','b']] as const){
      const item=p.drawings?.[stage]
      const entry:Label|undefined=record.figures[field]
      assert.equal(!!entry,!!item,id+' '+stage)
      if(!entry||!item)continue
      assert.equal(item.name,entry.name,id)
      assert(item.description.length>=60&&!descriptions.has(item.description),id+' '+stage)
      descriptions.add(item.description)
      assert(entry.anchors.length>=2,id)
      anchors+=entry.anchors.length
      const prompt=plain(p.setup+' '+p[field].prompt)
      for(const print of [false,true]){
        const html=renderToStaticMarkup(createElement(Diagram,{item,folio:stage.toUpperCase(),print}))
        assert(!/NaN|Infinity|undefined|xlink|data:image|<a |<script|<style|href=/.test(html),id)
        assert(html.includes('role="img"')&&html.includes('<desc>')&&html.includes('<text '),id)
        assert.equal(html.includes('Enlarge diagram'),!print,id)
        const labels=plain([...html.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map(m=>decode(m[1])).join(' '))
        for(const [given,printed] of entry.anchors){
          assert(given&&prompt.includes(plain(given)),id+' missing from problem · '+given)
          assert(printed&&labels.includes(plain(printed)),id+' missing from drawing · '+printed)
        }
      }
    }
  }
  assert.deepEqual([...pending.keys()],[])
  t.diagnostic(descriptions.size+' drawings, '+anchors+' links between givens and labels')
})

test('an exact limit accepts unit changes and distinguishes a nearby result',async t=>{
  let same=0,revised=0,other=0
  for(const [tag,probes] of Object.entries(limits)){
    const [id,field]=tag.split('/')
    assert(field==='recall'||field==='apply')
    const row=pairs.get(id)!,q=(await row.read())[field]
    const earlier=publishedPair(row,edits[id as keyof typeof edits].before)!
    const was=(await earlier.read())[field]
    assert(q.kind==='number'&&was.kind==='number',tag)
    assert.equal(q.value,was.value)
    assert.equal(q.unit,was.unit)
    assert.equal(q.abs,0,tag)
    assert.equal(q.rel??0,0,tag)
    assert.match(answerGuide(q),/exact/,tag)
    assert(q.limitFeedback&&q.limitFeedback.above!==q.limitFeedback.below,tag)
    for(const s of probes.correct){
      assert.deepEqual(evaluate(q,s),{state:'correct',note:q.check},tag+' '+s)
      same++
    }
    const comments=new Set<string>()
    for(const s of probes.currentlyCorrectThenMiss){
      assert.equal(evaluate(was,s).state,'correct',tag+' earlier '+s)
      const result=evaluate(q,s)
      assert.equal(result.state,'miss',tag+' '+s)
      comments.add(result.note)
      revised++
    }
    for(const s of probes.notCorrect){
      const result=evaluate(q,s)
      assert.notEqual(result.state,'correct',tag+' '+s)
      if(result.state==='miss')comments.add(result.note)
      other++
    }
    for(const hint of [q.limitFeedback.below,q.limitFeedback.above])assert(comments.has(hint),tag+' · '+hint)
  }
  t.diagnostic(same+' valid answers, '+revised+' changed decisions, '+other+' rejected alternatives')
})
