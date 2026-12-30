import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {readiness} from '../../src/degree/readiness'
import {recallSets} from '../../src/degree/returns'
import {Diagram,type PairDrawings} from '../../src/degree/figures/Ink'
import type {Exercise} from '../../src/degree/types'
import ledger from './illustrated.json' with {type:'json'}

const plain=(s:string)=>s.trim().replace(/\s+/g,' ').replace(/[−–]/g,'-')
const decode=(s:string)=>s.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"')

test('each illustrated return uses its own givens, edition and visible labels in both reading and print',async()=>{
  const pending=new Map(Object.entries(ledger))
  const descriptions=new Set<string>()
  let seen=0
  function check(slot:string,edition:string,pair:{checks:Exercise[],drawings?:PairDrawings}){
    const art=pair.drawings
    if(art)assert(Object.keys(art).length&&Object.keys(art).every(v=>v==='a'||v==='b'),slot)
    for(const [j,q] of pair.checks.entries()){
      const variant=j?'b':'a',id=slot+variant
      const item=art?.[variant],entry=pending.get(id)
      seen++
      if(!entry){assert.equal(item,undefined,id+' has no drawing');continue}
      pending.delete(id)
      assert(item,id)
      assert.equal(edition,entry.edition,id)
      assert.equal(item.name,entry.name,id)
      assert(item.description.length>=60&&!descriptions.has(item.description),id)
      descriptions.add(item.description)
      const prompt=plain(q.prompt+' '+(q.math??''))
      assert(entry.anchors.length,id)
      for(const print of [false,true]){
        const html=renderToStaticMarkup(createElement(Diagram,{item,folio:variant.toUpperCase(),print}))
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
  for(const row of readiness){
    for(const [index,problem] of (await row.read()).entries())check(row.course+'/E'+(index+1),row.skills[index].edition,problem)
  }
  for(const row of recallSets){
    for(const [i,pair] of (await row.read()).entries())check(row.course+'/'+pair.week,row.items[i].edition,pair)
  }
  assert.equal(seen,1156)
  assert.deepEqual([...pending.keys()],[])
  assert.equal(descriptions.size,Object.keys(ledger).length)
})
