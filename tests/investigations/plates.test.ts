import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Diagram} from '../../src/degree/figures/Ink'
import {investigations} from '../../src/degree/investigations'
import illustrated from './illustrated.json' with {type:'json'}

test('each setup figure names what the student can know before opening the readings',async()=>{
  const pending=new Map(Object.entries(illustrated))
  const descriptions=new Set<string>()
  for(const row of investigations){
    const lab=await row.read(),id=row.course+'/'+row.week
    const current=pending.get(id),item=lab.drawing
    assert(current,id+' · missing setup figure registry entry')
    assert(item,id)
    pending.delete(id)
    assert.equal(current.edition,row.edition,id)
    assert.equal(item.name,current.name,id)
    assert(item.description.length>=60&&!descriptions.has(item.description),id)
    descriptions.add(item.description)
    const setup=[lab.title,lab.question,lab.predict,...lab.context.flatMap(t=>[t.text,t.math??''])]
    assert(current.anchors.length>=2)
    let first=''
    for(const print of [false,true]){
      const html=renderToStaticMarkup(createElement(Diagram,{item,folio:'Fig. 1',print}))
      assert(!/NaN|Infinity|undefined|xlink|data:image|<a |<script|<style|href=/.test(html),id)
      assert(html.includes('role="img"')&&html.includes('<desc>')&&html.includes('<text '),id)
      assert.equal(html.includes('Enlarge diagram'),!print,id)
      const svg=html.match(/<svg .+?<\/svg>/s)?.[0]
      assert(svg,id)
      const description=svg.match(/<desc>(.+?)<\/desc>/s)?.[1]
      assert(description&&svg.includes('aria-label="'+description+'"'),id+' · same description for screen readers and print')
      if(print)assert.equal(svg,first,id+' · same diagram in print')
      else first=svg
      const labels=[...html.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map(m=>m[1]
        .replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"'))
      for(const [phrase,printed] of current.anchors){
        assert(phrase&&setup.some(s=>s.includes(phrase)),id+' · '+phrase)
        assert(printed&&labels.some(s=>s.includes(printed)),id+' · '+printed)
      }
    }
  }
  assert.deepEqual([...pending.keys()],[])
  assert.equal(descriptions.size,Object.keys(illustrated).length)
})
