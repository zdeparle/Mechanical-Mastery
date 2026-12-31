import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Diagram} from '../../src/degree/figures/Ink'
import {assignmentFor} from '../../src/degree/entry/assignment'
import {href} from '../../src/degree/catalog'
import {termReviews} from '../../src/degree/termReview'
import {key,history} from '../../src/degree/termReview/record'
import {evaluate,answerGuide} from '../../src/degree/mark'
import {prove as foundations} from './foundations'
import {prove as core} from './core'
import {prove as advanced} from './advanced'
import artwork from './plates.json' with {type:'json'}
import edits from './edits.json' with {type:'json'}
import limits from './limits.json' with {type:'json'}

const plain=(s:string)=>s.trim().replace(/\s+/g,' ').replace(/[−–]/g,'-')
const decode=(s:string)=>s.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"')
const digest=(p:unknown)=>createHash('sha256').update(JSON.stringify(p)).digest('hex').slice(0,12)

test('the first version of every term review and each corrected version stand on their own',async()=>{
  let fields=0
  for(const live of termReviews){
    const id=String(live.term).padStart(2,'0') as keyof typeof edits
    const change=edits[id]
    const earlier=live.previous!.find(o=>o.edition===change.before)!
    assert(earlier)
    const prev=await earlier.read(),p=await live.read()
    const {drawings,...now}=p
    assert(drawings?.a&&drawings.b)
    assert.equal(digest(now),change.after,id)
    assert.equal(digest(prev),change.before,id)
    assert.equal(change.after,live.edition)
    for(const item of [p,prev]) (item.term<=3?foundations:item.term<=6?core:advanced)(item)
    const db={entry:()=>undefined}
    assert.equal(history(db,live,earlier.edition).active.row,earlier)
    assert.equal(history(db,live).active.row,live)
    for(const part of ['plan','first','revision','rubric','extension'] as const)assert.notEqual(key(live,part),key(earlier,part))
    const before=JSON.parse(JSON.stringify(prev)),after=JSON.parse(JSON.stringify(now))
    for(const field of change.fields){
      const parts=field.split('.'),last=parts.pop()!
      const a=parts.reduce((v,k)=>v[k],before),b=parts.reduce((v,k)=>v[k],after)
      assert.notDeepEqual(a[last],b[last],id+' '+field)
      delete a[last]
      delete b[last]
      fields++
    }
    assert.deepEqual(before,after,id)
  }
  assert.equal(fields,77)
})

test('dimensions from the brief appear in both versions of each plate and the reading retains its book',async t=>{
  const descriptions=new Set<string>()
  let anchors=0,subjects=0
  for(const r of termReviews){
    const p=await r.read()
    const mark=artwork.find(i=>i.term===p.term)!
    for(const {course,week} of p.subjects){
      const link=assignmentFor(href(course,week))
      assert(link?.text&&link.href.startsWith(href(course,week)+'#')&&link.pdf,course+' '+week)
      subjects++
    }
    for(const [field,letter] of [['first','a'],['revision','b']] as const){
      const id=p.term+' '+field,item=p.drawings![letter]!,entry=mark[field]
      assert.equal(item.name,entry.name,id)
      assert(item.description.length>=60&&!descriptions.has(item.description),id)
      descriptions.add(item.description)
      const facts=plain([p.lead,...p.givens,p.first.brief,p[field].brief,...p[field].tasks.map(q=>q.prompt)].join(' '))
      assert(entry.anchors.length>=2)
      anchors+=entry.anchors.length
      for(const print of [false,true]){
        const html=renderToStaticMarkup(createElement(Diagram,{item,folio:letter.toUpperCase(),print}))
        assert(!/NaN|Infinity|undefined|xlink|data:image|<a |<script|<style|href=/.test(html),id)
        assert(html.includes('role="img"')&&html.includes('<desc>')&&html.includes('<text '),id)
        assert.equal(html.includes('Enlarge diagram'),!print,id)
        const labels=plain([...html.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map(m=>decode(m[1])).join(' '))
        for(const [given,printed] of entry.anchors){
          assert(given&&facts.includes(plain(given)),id+' missing from problem · '+given)
          assert(printed&&labels.includes(plain(printed)),id+' missing from drawing · '+printed)
        }
      }
    }
  }
  assert.equal(descriptions.size,16)
  assert.equal(subjects,34)
  t.diagnostic(anchors+' matches between visible dimensions and design conditions')
})

test('stated limits reject tiny oversteps, with plausible mistakes and incompatible dimensions tested separately',async()=>{
  let correct=0,changed=0,other=0
  for(const row of limits){
    const {term,index,phase}=row
    assert(phase==='first'||phase==='revision')
    const live=termReviews[term-1]
    const old=(await live.previous![0].read())[phase].tasks[index]
    const q=(await live.read())[phase].tasks[index]
    assert(q.kind==='number'&&old.kind==='number')
    const tag=term+' '+phase+' '+(index+1)+' · '
    for(const input of row.correct){
      assert.equal(evaluate(q,input).state,'correct',tag+input)
      correct++
    }
    for(const input of row.currentlyCorrectThenMiss){
      assert.equal(evaluate(old,input).state,'correct',tag+input+' · prior')
      assert.equal(evaluate(q,input).state,'miss',tag+input)
      assert.match(answerGuide(q),/exact/,tag)
      assert(q.limitFeedback&&q.limitFeedback.above!==q.limitFeedback.below,tag)
      changed++
    }
    for(const input of row.notCorrect){
      assert.notEqual(evaluate(q,input).state,'correct',tag+input)
      other++
    }
  }
  assert.deepEqual([correct,changed,other],[82,39,88])
})
