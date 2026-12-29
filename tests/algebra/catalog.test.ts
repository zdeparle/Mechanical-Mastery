import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import katex from 'katex'
import {courses} from '../../src/degree/catalog'
import {deriveAt,derivations} from '../../src/degree/derivations'
import {compareFormula} from '../../src/degree/algebra/check'
import {readFormula} from '../../src/degree/algebra/reader'
import {substitute} from '../../src/degree/algebra/polynomial'
import {dimension} from '../../src/degree/algebra/dimension'
import {formulaKey,formulaPath} from '../../src/degree/algebra/record'
import {transferable} from '../../src/core/records'

test('each Calculus II and Physics I week and at least four weeks of every other course teach a derivation',()=>{
  assert.equal(derivations.length,156)
  assert.equal(new Set(derivations.map(formulaPath)).size,156)
  for(const course of courses){
    const items=derivations.filter(q=>q.course===course.id)
    assert.equal(items.length,['calc2','physics1'].includes(course.id)?14:4,course.id)
    for(const q of items){
      assert.equal(deriveAt(course.id,q.week),q)
      assert(transferable({key:formulaKey(q,'input'),value:'',at:1,rev:'first'}))
    }
  }
})

for(const {id} of courses)test(id+' · both physical cases, two equivalent forms and targeted mistakes for every formula',async()=>{
  const examples:{week:string,equivalent:string}[]=JSON.parse(readFileSync('tests/algebra/fixtures/'+id+'.json','utf8'))
  assert.equal(examples.length,derivations.filter(q=>q.course===id).length)
  for(const example of examples){
    const place=id+'/'+example.week
    const row=deriveAt(id,example.week)!
    const q=await row.read()
    assert.equal(q.edition,row.edition)
    assert.equal(q.title,row.title)
    assert.notEqual(example.equivalent,q.expected)
    assert.equal(q.samples.length,2)
    assert.equal(q.errors.length,2)
    for(const raw of [q.expected,example.equivalent]){
      const result=compareFormula(q,raw)
      assert.equal(result.state,'correct',place+' '+raw)
      assert.equal(result.note,q.check)
      assert(result.tex)
      katex.renderToString(result.tex,{throwOnError:true,strict:'error',trust:false})
      const expression=readFormula(raw,q.variables)
      assert.deepEqual(expression.dim,dimension(q.unit),place)
      for(const {values,result:expected} of q.samples){
        const number=substitute(expression.value,values)
        assert(Number.isFinite(number))
        assert(Math.abs(number-expected)<=2e-8*Math.max(1e-12,Math.abs(expected)),place+' '+number+' vs '+expected)
      }
    }
    for(const {expression,why} of q.errors){
      const result=compareFormula(q,expression)
      assert.equal(result.state,'miss',place+' '+expression)
      assert.equal(result.note,why)
      assert.notEqual(result.note,q.check)
      assert(!result.note.includes(q.expected),place)
    }
    for(const raw of ['-('+q.expected+')','2*('+q.expected+')']){
      const opposite=compareFormula(q,raw)
      assert.equal(opposite.state,'miss',place)
      assert.equal(opposite.reason,'calculation',place)
    }
  }
})
