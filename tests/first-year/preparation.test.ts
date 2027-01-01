import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import katex from 'katex'
import {weeks} from '../../src/degree/editions'
import {findCourse} from '../../src/degree/catalog'
import {report,studyPlan} from '../../src/degree/entry/record'
import {readiness} from '../../src/degree/readiness'
import {derivations} from '../../src/degree/derivations'
import {evaluate,printedResult} from '../../src/degree/mark'
import {modelFor} from '../../src/degree/figures/model'
import {WeekReading,ReadinessReading} from '../../scripts/course-reading'
import {checkDiagram} from '../../scripts/check-static-books'

// One row per course. Four opening checks, then one for each remaining
// week. Recompute from the printed givens, independently of the rubric.
const checks:Record<string,number[]>={
  calc2:[
    16*2,6/-8,8-27,2*Math.PI/8,
    -2*(0-1),Math.sqrt((13+5)*(13-5)),
    12/(-1-2),Math.sqrt(4*.01),3*(5-3),(-4*3+2)/4,
    (6*2)/-4,Math.atan2(-2,-2)+2*Math.PI,
    Array.from({length:7},(_,n)=>3**(-n)).findIndex(f=>f<1/81),
    27/(1-1/3)-27-9,1/5-1/4,-4+2,36/(4*3*2*1)
  ],
  physics1:[
    (6-6*2)*2,4+2*(-2+4*1+10)/6,-35/Math.hypot(7,24),2*(-5-3)/2,
    (25+Math.sqrt(25**2-4*5*20))/10,30*(6/10),-2*Math.log(.25),
    8-3*4,-2*3,.4*5-.2*30/2,(180/60)*2*Math.PI*.04,
    -(.25*12+.50*4),1.2e3/(10e-3*8e-3)/1e6,(30/200)*30,-(2*5*5),
    4*(Math.sin(-6e-6)-Math.sin(6e-6))/2e-6,2*Math.PI*.00075/(1/400)
  ],
  physics2:[
    (26*12-13*5)/Math.hypot(12,5),24*9*3/36,-4*3,6*.2*Math.sqrt(3)/2,
    2*Math.PI*.25*2,-(2*(-1)+5*2),48e-6/80e-6,
    .25*(6-8),-4*Math.log(.2),3*(-4)-0*2,-Math.PI*2,
    .8*.25*Math.cos(2*Math.PI/3),Math.hypot(5,-12),Math.sqrt(100/2),
    1/(1/-12-1/24),2*Math.PI*(2*100/500),.6/(.40/1000)
  ]
}

test('51 optional rehearsal calculations, including a line element, before the three starting subjects',async()=>{
  const prompts=new Set<string>()
  for(const [key,values] of Object.entries(checks)){
    const course=findCourse(key)!
    const entries=await readiness.find(r=>r.course===key)!.read()
    const plain=render(createElement(ReadinessReading,{course,entries}))
    const before=studyPlan(key,entries.map(entry=>report(entry)))
    const after=studyPlan(key,entries.map(entry=>report(entry,{entry:'',skipped:true,helped:false,confidence:''})))
    const paths=new Set<string>()
    for(const [i,entry] of entries.entries()){
      assert(after.includes(entry.repair.related+' · '+entry.repair.url))
      for(const p of entry.repair.preparation??[]){
        assert(p.opening)
        assert.equal(p.opening.skill,i+1)
        assert.equal(p.opening.course,key)
        const path=p.opening.path
        assert(!before.includes(path)&&after.includes(path))
        assert.equal(path,'/courses/'+key+'/01#warm-up-'+p.opening.slug)
        paths.add(path)
      }
    }
    assert.equal(paths.size,4)
    let i=0
    for(const row of weeks.filter(w=>w.course===key)){
      const u=await row.read(),warm=u.preparation
      assert(warm)
      assert.equal(warm.length,row.id==='01'?4:1)
      if(row.id==='01'){
        assert(entries.every(e=>e.repair.preparation?.length&&e.repair.related))
        assert.deepEqual(entries.flatMap(e=>e.repair.preparation),warm)
        for(const item of warm)assert(plain.includes(item.practice.prompt))
      }
      for(const p of warm){
        const q=p.practice,tag=key+'/'+u.id+' '+p.title
        assert(!prompts.has(q.prompt),tag)
        prompts.add(q.prompt)
        assert(!u.practice.some(q2=>q2.prompt===q.prompt)&&!entries.some(e=>e.checks.some(q2=>q2.prompt===q.prompt)),tag)
        assert(p.example.length>=2&&p.example.some(s=>s.math),tag)
        for(const s of p.example)if(s.math)katex.renderToString(s.math,{strict:'error',throwOnError:true})
        assert(Math.abs(q.value-values[i++])<2e-8,tag)
        for(const s of [printedResult(q),q.value+' '+q.unit]){
          assert.equal(evaluate(q,s).state,'correct',tag)
        }
        assert.equal(evaluate(q,'').state,'invalid',tag)
        assert.equal(evaluate(q,String(-q.value)).state,'miss',tag)
      }
    }
    assert.equal(i,17)
  }
  assert.equal(prompts.size,51)
})

test('both written tasks have named figures in every week, including printed givens and a guarded derivation edition',async()=>{
  const alts=new Set<string>()
  for(const row of weeks.filter(w=>checks[w.course])){
    const course=findCourse(row.course)!
    const unit=await row.read()
    const problem=await derivations.find(d=>d.course===row.course&&d.week===row.id)!.read()
    const current=modelFor(unit,problem)
    assert(current&&unit.figures?.assignment)
    assert.equal(modelFor(unit,{week:row.id,edition:'unknown'}),undefined)
    assert.equal(modelFor(unit,{week:'00',edition:problem.edition}),undefined)
    const html=render(createElement(WeekReading,{course,unit,problem}))
    assert(!html.includes('katex-error')&&!html.includes('Check the warm-up'))
    for(const p of unit.preparation!){
      assert(html.includes(p.practice.prompt)&&html.includes(p.practice.check))
      if(p.opening)assert.equal(html.split('id="warm-up-'+p.opening.slug+'"').length,2)
    }
    for(const [id,image] of [['derive',current],['assignment',unit.figures.assignment]] as const){
      assert(image.description.length>55&&!alts.has(image.description),image.name)
      alts.add(image.description)
      const section=html.split('id="'+id+'"')[1].split('</section>')[0]
      const markup=section.split('<figure class="engineering-plate">')[1].split('</figure>')[0]
      checkDiagram(markup,image.name)
      assert(markup.includes('<title>'+image.name+'</title>')&&markup.includes('aria-label="'+image.description+'"'),image.name)
      assert(!markup.includes(problem.expected)&&!markup.includes(problem.check)&&!markup.includes('solution'),image.name)
      if(id==='derive'){
        assert(section.indexOf('<figure')<section.indexOf('Formula hint'))
        assert(!section.split('Formula hint')[0].includes(problem.check))
      }
    }
  }
  assert.equal(alts.size,84)
})
