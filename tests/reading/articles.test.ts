import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {readFile} from 'node:fs/promises'
import {Written} from '../../scripts/reading'
import {skills} from '../../src/course/catalog'
import {getLesson} from '../../src/course/book'
import {readingFor} from '../../src/course/reading'
import {digits} from '../../src/rigs/format'

const markup=(text:string)=>renderToStaticMarkup(createElement('span',{},text)).slice(6,-7)
test('All 48 public articles expose the full guided reasoning without scripts or a film',async()=>{
  assert.equal(skills.length,48)
  for(const {id} of skills){
    const l=await getLesson(id),g=l.guide,r=l.rig
    assert.ok(g,id)
    const manuscript=JSON.parse(await readFile('public'+l.media.companion,'utf8'))
    assert.equal(manuscript.id,id)
    const html=renderToStaticMarkup(createElement(Written,{l}))
    assert.equal(html.match(/<h1>/g)?.length,1,id)
    assert.equal(html.match(/<article /g)?.length,1,id)
    assert.ok(html.includes('<math ')&&html.includes('<annotation encoding="application/x-tex">'+markup(r.formula)),id)
    assert.ok(html.includes('href="/watch/'+id+'"'),id)
    assert.doesNotMatch(html,/<(?:script|input|button|canvas|video)\b|NaN|>undefined<|katex-error|\[object Object\]/)
    assert.ok(html.includes('Input values for each trial'),id)
    for(const control of r.controls)assert.ok(html.includes(markup(control.label)),id+' missing setting '+control.label)
    const w=g.example
    for(const text of [
      r.title,l.title,g.objective,g.encounter,g.investigate,r.sign,r.assumptions,r.symbols,r.derive,r.counterexample,r.limit,
      ...g.explain,w.brief,w.estimate,w.model,...w.steps,w.result,w.check,
      g.finish.prompt,g.finish.hint,g.finish.solution,g.reflect,g.takeaway,...g.glossary.flat(),
      ...[g.prediction,g.reason,g.setup].flatMap(d=>[d.prompt,d.right,d.other,d.why]),
      ...r.sources.flatMap(s=>[s.label,s.url])
    ])assert.ok(text&&html.includes(markup(text)),id+' missing '+text)
    const index=(t:string)=>html.indexOf(markup(t))
    assert.ok(index(g.prediction.prompt)<html.indexOf('<table>')&&html.indexOf('</table>')<html.indexOf('<math '),id)
    const optional=html.indexOf('<summary>Extra practice')
    assert.ok(optional>index(w.check)&&index(g.finish.prompt)>optional&&index(g.setup.prompt)>optional,id)
    assert.ok(index(g.finish.solution)<index(g.reflect)&&index(g.reflect)<index(r.sources[0].label),id)
  }
})

test('Every comparison names each trial, expresses signed values with its actual units, and can be replayed',async t=>{
  let cases=0,cells=0
  const narrative=new Set<string>()
  for(const {id} of skills){
    const l=await getLesson(id),r=l.rig
    const c=readingFor(r)
    const article=renderToStaticMarkup(createElement(Written,{l}))
    assert.ok(!narrative.has(c.interpretation),id)
    narrative.add(c.interpretation)
    assert.ok(article.includes(markup(c.interpretation)),id)
    assert.ok(article.includes('Simulation · '+markup(c.caption)),id)
    assert.equal(article.match(/<th scope="row">/g)?.length,c.rows.length,id)
    assert.equal(new Set(c.rows.map(row=>row.label)).size,c.rows.length,id)
    assert.ok(c.rows.length>=2,id)
    for(const row of c.rows){
      cases++
      assert.ok(row.fraction>=0&&row.fraction<=1,id)
      const replay=r.solve(row.inputs,row.fraction)
      const label=markup(row.label)
      const tr=article.split('<th scope="row">'+label+'</th>')[1]?.split('</tr>')[0]
      assert.ok(tr,id+' trial '+label)
      for(const spec of r.controls){
        const value=row.inputs[spec.key]
        assert.ok(Number.isFinite(value)&&value>=spec.min&&value<=spec.max,id+' '+spec.key)
        const ticks=(value-spec.min)/spec.step
        assert.ok(Math.abs(ticks-Math.round(ticks))<1e-6,id+' '+spec.key+' inaccessible setting '+value)
      }
      for(const m of row.readings){
        cells++
        assert.deepEqual(m,replay.metrics.find(item=>item.key===m.key))
        const unit=m.unit?'\u00a0'+m.unit:''
        assert.ok(tr.includes('<td>'+markup(digits(m.value,m.digits)+unit)+'</td>'),id+' '+label+' '+m.key)
      }
    }
  }
  t.diagnostic(cases+' simulated trials and '+cells+' table readings verified')
})
