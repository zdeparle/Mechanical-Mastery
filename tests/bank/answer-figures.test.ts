import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem,type Answer,type Item} from '../../src/bank'
import {AnswerFigure} from '../../src/ui/answerFigures'

function render(item:Item,value:Answer){
  // A future refactor must not use a hidden value to place an arrow,
  // choose an axis range, or fill in a missing point on a sealed paper.
  const sealed=new Proxy(item,{get(target,key,receiver){
    if(['values','key','errors','hints','solution','omissions','source','params','simulator'].includes(String(key))){
      throw Error('A drawing read the sealed field '+String(key))
    }
    return Reflect.get(target,key,receiver)
  }})
  return renderToStaticMarkup(createElement(AnswerFigure,{item:sealed,value}))
}

test('force drawings place only selected arrows, including parallel and conflicting choices',async()=>{
  const items=await Promise.all([
    getItem('03-01','apply'),getItem('03-01','apply',2),getItem('03-01','exit'),
    getItem('03-01','test1'),getItem('03-01','test1',1,'B'),getItem('04-02','mixed'),
  ])
  for(const item of items){
    assert.ok(item.kind==='fbd')
    assert.equal(render(item,[]),'')
    for(const [i,choice] of item.choices.entries()){
      const isolated=render(item,[choice.id])
      assert.equal(isolated.match(/data-force=/g)?.length,1)
      assert.ok(isolated.includes('data-force="'+(i+1)+'"'))
      const rotation=isolated.match(/rotate\(([-\d.]+)\)/)
      assert.ok(rotation)
      const theta=Number(rotation[1])*Math.PI/180
      assert.ok(Math.abs(Math.cos(theta)-choice.dx)<1e-9)
      assert.ok(Math.abs(-Math.sin(theta)-choice.dy)<1e-9)
    }
    const selected=render(item,item.choices.map(c=>c.id))
    assert.equal(selected.match(/data-force=/g)?.length,item.choices.length)
  }
})

test('only consecutive entries join and the plotted scale follows the typed quantities',async()=>{
  const item=await getItem('06-01','exit')
  assert.ok(item.kind==='sketch')
  assert.equal(render(item,['','','','','']),'')
  const partial=render(item,['0','40000 N mm','','40 N m','0'])
  assert.equal(partial.match(/data-sample=/g)?.length,4)
  assert.equal(partial.match(/<line /g)?.length,2)
  assert.ok(!partial.includes('data-sample="2"'))
  assert.ok(partial.includes('Moment = 40 N·m'))
  assert.ok(!partial.includes('>80<'))
  const all=render(item,['0','40000 N mm','80 N m','40 N m','0'])
  assert.equal(all.match(/<line /g)?.length,4)
  assert.ok(all.includes('>80<'))
  for(const input of ['0','1e300','1e-300']){
    const extreme=render(item,[input,'0','-'+input,'0',input])
    assert.doesNotMatch(extreme,/Infinity|NaN/)
  }
})

test('absolute pressure records use the learner’s reference and never invent a straight gas process',async()=>{
  const item=await getItem('09-02','test2')
  assert.ok(item.kind==='sketch')
  const trace=render(item,['0.2 MPa abs','110 kPa','99 kPa','68 kPa'])
  assert.equal(trace.match(/data-sample=/g)?.length,4)
  assert.ok(trace.includes('Absolute pressure = 200 kPa'))
  assert.doesNotMatch(trace,/<line /)
  const gap=render(item,['0.2 MPa abs','110 kPa gauge','','68 kPa'])
  assert.equal(gap.match(/data-sample=/g)?.length,2)
})
