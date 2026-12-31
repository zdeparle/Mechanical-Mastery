import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Diagram} from '../../src/degree/figures/Ink'
import {drawings} from '../../src/degree/timetable/drawings'
import {connections} from '../../src/degree/connections'
import record from './labels.json' with {type:'json'}

const plain=(s:string)=>s.trim().replace(/\s+/g,' ').replace(/[−–]/g,'-')
const decode=(s:string)=>s.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"')

test('each timetable diagram has its own description and uses only a stated dimension or label',t=>{
  const descriptions=new Set<string>()
  assert.deepEqual(Object.keys(drawings).sort(),Object.keys(record).sort())
  let anchors=0
  for(const [id,entry] of Object.entries(record)){
    const [term,w]=id.split('-').map(Number)
    const prompt=plain(connections[term][w-1][1])
    const item=drawings[id]
    assert.equal(item.name,entry.name,id)
    assert(item.description.length>=50&&!descriptions.has(item.description),id)
    descriptions.add(item.description)
    assert(entry.anchors.length>=2,id)
    anchors+=entry.anchors.length
    for(const print of [false,true]){
      const html=renderToStaticMarkup(createElement(Diagram,{item,folio:'Fig. 1',print}))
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
  t.diagnostic(descriptions.size+' diagrams, '+anchors+' labels checked twice')
})
