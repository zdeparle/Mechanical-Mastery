import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {papers} from '../../src/degree/papers'
import {examPlates,PaperDiagram,type Plates} from '../../src/degree/figures/PaperDiagram'
import {courseInventory} from '../../src/degree/inventory'
import {checkDiagram} from '../../scripts/check-static-books'
import ledger from '../../scripts/paper-figures.json'

const render=(plates:Plates,slot:number)=>renderToStaticMarkup(createElement(PaperDiagram,{plates,slot}))

test('an issued drawing appears at its own question and only in the right edition',async t=>{
  let current=0,drawings=0,archived=0
  const expected=new Map(Object.entries(ledger))
  for(const pub of papers){
    const key=pub.course+'/'+pub.id+'-'+pub.edition
    const slots=expected.get(key)
    const table=await examPlates(pub)
    assert.deepEqual(pub.drawings?.slots,slots,key)
    assert.deepEqual(Object.keys(table).map(Number),slots??[],key)
    if(!slots)continue
    assert(expected.delete(key)&&slots.length,key)
    if(pub.current){current++;drawings+=slots.length}
    else archived+=slots.length
    const exam=await pub.read()
    for(let i=1;i<=exam.questions.length;i++){
      const label=key+' #'+i
      const body=render(table,i)
      const item=table[i]
      if(!slots.includes(i)){
        assert.equal(body,'',label)
        continue
      }
      assert(item&&item.name.trim()&&item.description.trim().length>=32,label)
      checkDiagram(body,label)
      assert.equal((body.match(/<svg\b/g)??[]).length,1,label)
      assert.equal((body.match(/<summary\b/g)??[]).length,1,label)
      assert(body.includes('Fig. '+i+'</span>'),label)
      assert.match(body,/<svg [^>]*role="img" aria-label="[^"]+" focusable="false">/,label)
      assert.match(body,/<div class="plate-paper" role="group" aria-label="[^"]+" tabindex="0">/,label)
      assert.match(body,/<summary>Enlarge diagram/,label)
      assert.doesNotMatch(body,/<(?:a|input|button|iframe|audio|video|animate|use|style)\b|(?:href|src|onclick)=|url\(|worked solution|correct answer/i,label)
    }
  }
  assert.equal(expected.size,0)
  const total=courseInventory()
  assert.equal(total.examDrawings,drawings)
  assert.equal(total.illustratedPapers,current)
  assert(drawings>=974)
  assert.equal(current,papers.filter(p=>p.current).length)
  t.diagnostic(drawings+' drawings on '+current+' current forms, '+archived+' archived')
})

test('a slow or missing figure never substitutes a drawing from an adjacent question',async()=>{
  const paper=papers.find(p=>p.current&&p.course==='machine'&&p.id==='final-a')!
  const available=await examPlates(paper)
  assert.match(render(available,6),/25\.64 ± 0\.03/)
  assert.doesNotMatch(render(available,6),/15 (μm|micrometers)|0\.015 mm/)
  assert.match(render({6:null},6),/role="status">Loading the diagram/)
  assert.equal(render({6:null},7),'')
  const failed=await examPlates({...paper,drawings:{slots:[6,12],read:async()=>{throw Error('offline')}}})
  assert.deepEqual(failed,{6:false,12:false})
  assert.equal(render(failed,7),'')
  for(const n of [6,12]){
    assert.match(render(failed,n),/role="status">The diagram is unavailable/)
    assert.doesNotMatch(render(failed,n),/<svg/)
  }
  assert.deepEqual(await examPlates({...paper,drawings:undefined}),{})
})
