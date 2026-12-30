import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {transferable} from '../../src/core/records'
import {books} from '../../src/degree/books/editions'
import {courses} from '../../src/degree/catalog'
import {bookPlan} from '../../src/degree/books/library'
import {marginFor,collectMargins} from '../../src/degree/books/noteKeys'
import {validMargin,maxMargin} from '../../src/degree/books/validMargin'

test('each assigned question has distinct notes for the initial argument and the follow-up',async t=>{
  const keys=new Set<string>()
  for(const course of courses){
    for(const r of await bookPlan(course.id)){
      const m=marginFor(course.id,r)
      const ask='ask' in r?r.ask:r.record
      assert.equal(m.question,ask)
      const digest=createHash('sha256').update(JSON.stringify([r.book,books[r.book],r.section,r.focus,ask])).digest('hex').slice(0,12)
      assert.equal(m.key,['coursework',course.id,r.week,'margin-'+digest].join(':'))
      assert.equal(marginFor(course.id,{...r,viewer:r.viewer+1}).work,m.work)
      assert(!m.reference.includes('PDF'))
      for(const key of [m.work,m.change]){
        const value={text:'δ = 0.012 mm',question:ask,reference:m.reference}
        const entry={key,at:234567,rev:'body',value}
        assert(transferable(entry),key)
        assert(transferable({...entry,value:null}),key+' can be cleared')
        assert(!keys.has(key))
        keys.add(key)
      }
    }
  }
  assert.equal(keys.size,952)
  t.diagnostic(keys.size+' independent reading note fields')
})

test('only the printed reference, original question and plain student text travel with a note',()=>{
  const field='margin-0a4b2b1caef0-work'
  const payload={question:'Does extra preload change the alternating shear?',reference:'Section 8',text:'The grip may change.'}
  assert(validMargin(field,payload))
  assert(validMargin(field,{...payload,text:'x'.repeat(maxMargin)}))
  for(const wrong of ['margin','margin-0a4b2b1caef0','margin-0a4b2b1caef0-reviewed',field+'-extra'])assert(!validMargin(wrong,payload))
  for(const wrong of [null,{},[],false,'',1,{...payload,text:'x'.repeat(maxMargin+1)},
    {...payload,text:''},{...payload,text:5},{...payload,question:' '},{...payload,reference:'a'.repeat(241)},
    {...payload,viewer:3},{...payload,blob:'copied data'},{...payload,filepath:'local-copy.pdf'},{...payload,score:2}]){
    assert(!validMargin(field,wrong))
  }
})

test('questions from different editions stay separate even after partial clears',async()=>{
  const item=(await bookPlan('capstone1'))[3]
  const a=marginFor('capstone1',item)
  const b={...a,key:a.prefix+'aaaaaaaaaaaa'}
  const entry=(key:string,text:string|null,question=a.question)=>({key,rev:'x',at:567,
    value:text===null?null:{text,question,reference:a.reference}})
  const sorted=collectMargins(a.key,[
    entry(b.key+'-work','first','previous question'),entry(b.key+'-change','second','previous question'),
    entry(a.work,null),entry(a.change,'current')
  ])
  assert.equal(sorted.length,2)
  assert.equal(sorted[0].current,true)
  assert.equal(sorted[0].change,'current')
  assert.equal(sorted[0].work,'')
  assert.equal(sorted[0].question,a.question)
  assert.equal(sorted[1].question,'previous question')
  assert.equal(sorted[1].work,'first')
  assert.equal(sorted[1].change,'second')
  assert.deepEqual(collectMargins(a.key,[entry(a.work,null),entry(a.change,'  ')]),[])
})
