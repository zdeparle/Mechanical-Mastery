import test from 'node:test'
import assert from 'node:assert/strict'
import {courses} from '../../src/degree/catalog'
import {citations} from '../../src/degree/books/citations'
import {bookPlan} from '../../src/degree/books/library'
import {readingLink} from '../../src/degree/books/readingLink'
import {citedBooks,findReadings,indexLink,indexQuery,lookupTarget,shortBook} from '../../src/degree/books/findReading'

test('each assigned page and its scan coordinate lead back to the actual chapter',async t=>{
  const addresses=new Set<string>()
  let checked=0
  for(const {id} of courses){
    const plan=await bookPlan(id)
    for(const r of plan){
      const href=readingLink(id,r)
      assert(!addresses.has(href))
      addresses.add(href)
      const section=findReadings({book:r.book,by:'section',at:r.section})
      assert(section.some(s=>s.href===href),href+' '+r.section)
      for(let page=r.page;page<=r.end;page++){
        const printed={book:r.book,by:'page',at:String(page)} as const
        const scan={book:r.book,by:'pdf',at:String(r.viewer+page-r.page)} as const
        const result=findReadings(printed)
        assert.deepEqual(result,findReadings(scan),href)
        assert(result.some(v=>v.href===href),href)
        for(const ref of [printed,scan]){
          const url=new URL(indexLink(ref),'https://example.invalid')
          assert.equal(url.hash,'#book-index')
          assert.deepEqual(indexQuery(url.searchParams),ref)
        }
        checked++
      }
    }
  }
  assert.equal(citedBooks.length,14)
  assert.equal(new Set(citedBooks.map(shortBook)).size,citedBooks.length)
  assert.equal(addresses.size,476)
  assert.equal(citations.length,addresses.size)
  t.diagnostic(checked+' page pairs, '+addresses.size+' chapter links')
})

test('a chapter includes subsections without including similar numbers',()=>{
  const lookup=(at:string)=>findReadings({book:'shigley',by:'section',at})
  assert.equal(lookup('').length,92)
  assert.deepEqual(lookup('8.2'),lookup('8–2'))
  assert.deepEqual(lookup('8.2'),lookup('8 - 2'))
  assert.deepEqual(lookup('8.2'),lookup('\u00a7 8‑2'))
  assert.deepEqual(lookup('8.2').map(r=>r.course),['statics','mechanisms'])
  for(const chapter of ['1','8','13']){
    const rows=lookup(chapter)
    assert(rows.length)
    assert.deepEqual(rows,lookup('').filter(r=>r.section.split('–')[0]===chapter))
  }
  assert.deepEqual(lookup('1-1'),lookup('').filter(r=>r.section==='1–1'))
  const design=lookup('8-1').find(r=>r.course==='capstone1')!
  assert.equal(design.page,422)
  assert(design.href.startsWith('/courses/capstone1/04#idea-'))
  for(const [, ,book,section] of citations){
    const parent=section.split('.').slice(0,2).join('.')
    if(parent===section)continue
    assert(findReadings({book,by:'section',at:parent}).some(r=>r.section===section))
  }
})
test('only a verified book and a page or section can enter a lookup URL',()=>{
  for(const bad of ['-4','1.2','-1.2','0','8e2','4/5','1:35','page 14','?x=1','77#other']){
    assert.equal(lookupTarget('pdf',bad),null)
    assert.throws(()=>indexLink({book:'stewart',by:'page',at:bad}))
  }
  for(const bad of ['4.','2.3.4.5','x','A.3#books','4–','<input>','1&name']){
    assert.equal(lookupTarget('section',bad),null)
  }
  assert.equal(lookupTarget('section','a.4'),'A.4')
  assert.equal(lookupTarget('page',' 0080 '),'80')
  assert.equal(indexLink({book:'white',by:'section',at:'8–3'}),'/courses?book=white&by=section&at=8.3#book-index')
  assert.throws(()=>indexLink({book:'ugural',by:'section',at:'1'}))
})
