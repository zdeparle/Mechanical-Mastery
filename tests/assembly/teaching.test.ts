import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import katex from 'katex'
import {setEquation} from '../../src/ui/relations'
import {Diagram,type Drawing} from '../../src/degree/figures/Ink'
import {driveList} from '../../src/degree/books/design'
import {readingId} from '../../src/degree/reading-id'
import {pages} from '../../src/degree/books/editions'
import {
  brief,designPrompts,explainDesign,explainTrial,givens,method,rule,trialPrompts,
} from '../../src/degree/project/assembly/content'
import {
  bearings,checkOrder,conditions,defaultSelection,drives,inspect,observe,shafts,solve,
} from '../../src/degree/project/assembly/model'
import {budgetPlate,setupPlate,stressPlate,trialPlate} from '../../src/degree/project/assembly/plates'

function figure(d:Drawing){
  const html=renderToStaticMarkup(createElement(Diagram,{item:d,folio:'AX'}))
  assert(html.includes('aria-label="'+d.description+'"'))
  assert(html.includes('<title>'+d.name+'</title>'))
  assert(html.includes('<desc>'+d.description+'</desc>'))
  assert(html.includes('role="img"'))
  assert(html.includes('Enlarge diagram'))
  assert(!/(?:NaN|Infinity|undefined|<image|<a |<script|<foreignObject|href=)/i.test(html))
  const print=renderToStaticMarkup(createElement(Diagram,{item:d,folio:'AX',print:true}))
  assert(!print.includes('Enlarge diagram'))
  const svg=(s:string)=>s.match(/<svg [\s\S]*?<\/svg>/)?.[0]
  assert.equal(svg(html),svg(print))
  return html
}

test('weekly references and equations support the exact AX calculations',()=>{
  assert.match(brief,/separate simulated assembly/)
  assert.match(brief,/D1.+B3/)
  const prose=givens.map(g=>g.text).join(' ')
  for(const q of ['50 mm/s','30 N','36 N','5 mm','50 N','1,500 N/mm','80%','2.4 W','0.115 N·m',
    '30 and 90 mm','160 mm','200 GPa','77 GPa','240 MPa','450 MPa','100 MPa',
    '550 N','850 N','14 and 12 µm','6 µm','80 µm','12,000 h'])assert(prose.includes(q),q)
  assert.deepEqual(Object.keys(rule),[...checkOrder])
  const citations=new Set<string>()
  let equations=0
  for(const section of method){
    assert(section.steps.length>=3&&section.readings.length>0)
    for(const ref of section.readings){
      const match=ref.href.match(/^\/courses\/(capstone[12])\/(\d\d)#(idea-\d+)$/)
      assert(match,ref.href)
      const [,course,week,anchor]=match
      assert.equal(anchor,readingId(course,week,0))
      const item=driveList[course][Number(week)-1]
      assert.equal(item.book,'shigley')
      assert(ref.label.includes('§'+item.section+' · '+pages(item)))
      citations.add(ref.href)
    }
    for(const step of section.steps){
      if(!step.math)continue
      katex.renderToString(step.math,{strict:'error',throwOnError:true,displayMode:true})
      const equation=setEquation(step.math,true)
      assert(equation.includes('<math ')&&!equation.includes('katex-error'))
      equations++
    }
  }
  assert(citations.size>=9)
  assert(equations>=12)
  assert.equal(designPrompts.length,3)
  assert.equal(trialPrompts.length,3)
})

test('every load and selection plots the same labels in the study and printed copies',()=>{
  const drawings=new Set<string>()
  for(const shaft of shafts)for(const drive of drives)for(const bearing of bearings)for(const condition of conditions){
    const s={shaft,drive,bearing}
    const r=solve(s,condition),o=observe(s,condition)
    const setup=setupPlate(s,condition)
    const question=figure(setup)
    assert(question.includes('Ø'+shaft+' mm'))
    assert(question.includes(drive+' teeth'))
    assert(question.includes('>'+r.pullN+' N<'))
    assert(setup.description.includes(bearing+' bearings'))
    assert(!/guarded|reserve|clears|failed|measured|trial reading|signed interval|reaction/i.test(question))
    const forces=figure(stressPlate(r))
    assert(forces.includes('+'+r.reactionAN+' N'))
    assert(forces.includes('−'+Math.abs(r.reactionBN)+' N'))
    assert(forces.includes('+'+r.bendingMPa.toFixed(2)))
    const budget=figure(budgetPlate(r))
    assert(budget.includes(r.guardUm.toFixed(2)))
    assert(budget.includes((r.marginUm<0?'−':'+')+Math.abs(r.marginUm).toFixed(2)+' µm'))
    const trial=figure(trialPlate(r,o))
    assert(trial.includes('−'+Math.abs(o.readingUm)+' ± 6'))
    assert(trial.includes(o.trial))
    assert(trial.includes('−'+Math.abs(r.predictedLowUm).toFixed(2)+' to −'+Math.abs(r.predictedHighUm).toFixed(2)))
    assert(!/undefined|NaN|Infinity/.test([...explainDesign(r),...explainTrial(r,o)].join(' ')))
    drawings.add(question)
  }
  assert.equal(drawings.size,24)
})

test('a different load, or even the same hardware at an earlier load, cannot stand in for this trial',()=>{
  const {scan,drag}=inspect(defaultSelection)
  const trial=observe(defaultSelection)
  const other=observe({...defaultSelection,shaft:14})
  for(const [r,o] of [[scan,trial],[drag,other]] as const){
    assert.throws(()=>trialPlate(r,o),RangeError)
    const text=explainTrial(r,o).join(' ')
    assert(text.includes(o.trial)&&text.includes(r.trial))
  }
  assert.match(explainTrial(drag,trial).join(' '),/rating life/)
  const suspect={shaft:14,drive:25,bearing:'heavy'} as const
  const evidence=explainTrial(solve(suspect,'drag'),observe(suspect)).join(' ')
  assert.match(evidence,/2\.41 µm/)
  assert.match(evidence,/cannot identify the bearing/)
})
