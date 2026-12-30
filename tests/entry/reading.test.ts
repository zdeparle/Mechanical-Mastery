import {test} from 'node:test'
import assert from 'node:assert/strict'
import {courses,href} from '../../src/degree/catalog'
import {readiness} from '../../src/degree/readiness'
import {books,pages} from '../../src/degree/books/editions'
import {bookPlan} from '../../src/degree/books/library'
import {readingId} from '../../src/degree/reading-id'
import {isDesign} from '../../src/degree/project/brief'
import {assignmentFor} from '../../src/degree/entry/assignment'
import {report,studyPlan} from '../../src/degree/entry/record'

test('each course referral gives the exact assigned section and distinguishes the printed page from the viewer',async()=>{
  let count=0
  for(const c of courses){
    const plan=await bookPlan(c.id)
    for(const item of plan){
      const {week,book,section,viewer,page,end}=item
      const [name,,edition]=books[book]
      const path=href(c.id,week)
      const tag=isDesign(c.id)?readingId(c.id,week,0):'textbook'
      assert.deepEqual(assignmentFor(path),{
        week:c.title+' · Week '+week,
        text:name+' · '+edition+' edition · Section '+section+' · '+pages(item),
        pdf:'PDF '+viewer+(end===page?'':'–'+(viewer+end-page)),
        href:path+'#'+tag
      },path)
      count++
    }
  }
  assert.equal(count,476)
  for(const url of ['/courses','/courses/calc2/00','/courses/capstone1','/lesson/01-01/text','/courses/constructor/10'])
    assert.equal(assignmentFor(url),undefined,url)
})

test('the study plan sends a student back to the earlier course only after the first response',async()=>{
  let found=0,workshop=0
  const distinct=new Set<string>()
  for(const row of readiness){
    for(const entry of await row.read()){
      const closed=studyPlan(row.course,[report(entry)],assignmentFor)
      const skipped=report(entry,{entry:'',confidence:'',helped:false,skipped:true})
      const opened=studyPlan(row.course,[skipped],assignmentFor)
      assert(!closed.includes('PDF '),entry.skill)
      assert(!closed.includes(entry.repair.url),entry.skill)
      assert(opened.includes(entry.repair.url),entry.skill)
      const url=entry.repair.url
      const reading=assignmentFor(url)
      if(url.startsWith('/courses/')){
        assert(reading,entry.skill)
        assert(!closed.includes(reading.href),entry.skill)
        for(const detail of [reading.href,reading.week,reading.pdf,reading.text])assert(opened.includes(detail),entry.skill)
        found++
        distinct.add(url)
      }else{
        assert.equal(reading,undefined)
        assert(!opened.includes('PDF '),entry.skill)
        workshop++
      }
    }
  }
  assert.equal(found,90)
  assert.equal(workshop,12)
  assert.equal(distinct.size,74)
})
