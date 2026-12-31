import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement as el} from 'react'
import {renderToStaticMarkup as html} from 'react-dom/server'
import {Written} from '../../scripts/reading'
import {getLesson} from '../../src/course/book'
import {skills} from '../../src/course/catalog'
import {article} from '../../src/course/handbook'
import {platesFor} from '../../src/course/plates'
import {ReadingArticle} from '../../src/views/ReadingArticle'

const escape=(s:string)=>html(el('span',{},s)).slice(6,-7)

test('worked figures belong to the stated case and are available without scripting',async t=>{
  const captions=new Set<string>()
  for(const {id} of skills){
    const l=await getLesson(id)
    const {guide:g,comparison:c,plates}=l
    assert(g&&c&&plates,id)
    const page=html(el(Written,{l}))
    const first=html(plates.example()),second=html(plates.comparison())
    assert.equal(page.match(/<figure class="worked-plate">/g)?.length,2,id)
    const positions=[
      escape(g.prediction.prompt),escape(g.example.brief),first,escape(g.example.estimate),
      'data-reveal="comparison"',escape(c.scene),second,escape(c.estimate),escape(c.pivot.prompt),
      'data-reveal="comparison-why"',escape(g.finish.prompt),
    ].map(s=>page.indexOf(s))
    assert(positions.every((x,i)=>x>=0&&(!i||x>positions[i-1])),id+' disclosures and reading order')
    for(const [drawing,givens] of [[first,g.example.brief],[second,c.scene]]){
      // One visible text alternative. Screen readers need not interpret
      // the geometry, pronounce tick labels, or repeat the caption.
      assert.match(drawing,/<svg [^>]*aria-hidden="true"[^>]*viewBox="0 0 360 \d+"/)
      assert.doesNotMatch(drawing,/<(?:script|img|image|canvas|video|a|button|input)\b|\bid="|NaN|Infinity|undefined/)
      const caption=drawing.match(/<figcaption>([^<]+)<\/figcaption>/)?.[1]
      assert(caption&&caption.length>50&&/\d/.test(caption),id+' missing a quantitative text equivalent')
      assert(!captions.has(caption),id+' another case needs its own description')
      captions.add(caption)
      assert(!JSON.stringify(article(l)).includes(caption),id+' study aids stay out of search entries')
      for(const d of [g.reason,g.setup,c.pivot]){
        // The changed condition can reuse one of the stated inputs as an
        // answer, for instance A's free thermal growth in 05-03.
        const plain=drawing.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
        for(const words of [d.why,d.right])if(!givens.includes(words))
          assert(!plain.includes(escape(words)),id+' revealed a choice in the drawing')
      }
    }
    // A learner can leave the bench at a different setting. Its latest
    // frame must never overwrite the data on either worked sheet.
    l.rig.solve(l.rig.presets.at(-1)?.values??l.rig.defaults,.38)
    assert.equal(first,html(plates.example()))
    assert.equal(second,html(plates.comparison()))
  }
  assert.equal(captions.size,96)
  t.diagnostic(captions.size+' original diagrams with distinct captions')
})

test('short studies can request the first diagram without fetching a second case',async()=>{
  const lean=await getLesson('06-03',false)
  assert.equal(lean.plates,undefined)
  const short=await getLesson('06-03',false,true)
  assert.equal(short.comparison,undefined)
  assert(short.plates)
  const page=html(el(Written,{l:short}))
  assert.equal(page.match(/<figure class="worked-plate">/g)?.length,1)
  assert(!page.includes('data-reveal="comparison"'))
  for(const id of ['../01-01','06-99','constructor','99-00'])assert.equal(await platesFor(id),undefined)
})

test('a missed or uncertain prediction gets a discriminating clue only on comparison',async()=>{
  for(const {id} of skills){
    const l=await getLesson(id),d=l.guide!.prediction
    for(const firstChoice of [undefined,d.right,d.other,'I don’t know yet']){
      const page=html(el(ReadingArticle,{lesson:l,equation:null,firstChoice,prediction:'Prediction'}))
      const [before,after]=page.split('data-reveal="prediction"')
      assert(!before.includes(escape(d.clue))&&!before.includes(escape(d.why)),id)
      const body=after.split('</details>')[0]
      assert.equal(body.includes(escape(d.clue)),Boolean(firstChoice&&firstChoice!==d.right),id)
      assert(body.includes(escape(d.why)),id)
    }
  }
})
