import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {papers} from '../../src/degree/papers'
import {courses} from '../../src/degree/catalog'
import {books,pages} from '../../src/degree/books/editions'
import {bookPlan} from '../../src/degree/books/library'
import {FurtherStudy} from '../../src/degree/books/FurtherStudy'
import {readingLink} from '../../src/degree/books/readingLink'
import {readingId} from '../../src/degree/reading-id'
import {volumeFor} from '../../src/degree/books/volumes'

test('every marked problem points to its own weekly passage, including changes of book',async t=>{
  let count=0,mixed=0,senior=0
  const anchors=new Set<string>()
  for(const {id:course} of courses){
    const plan=await bookPlan(course)
    for(const p of papers.filter(r=>r.course===course&&r.current)){
      const exam=await p.read()
      for(const [i,{week}] of exam.questions.entries()){
        const mark=course+'/'+p.id+' #'+(i+1)
        const item=plan.find(r=>r.week===week)
        assert(item,mark)
        const project=course==='capstone1'||course==='capstone2'
        const dest='/courses/'+course+'/'+week+'#'+(project?readingId(course,week,0):'textbook')
        assert.equal(readingLink(course,item),dest,mark)
        anchors.add(dest)
        const html=renderToStaticMarkup(createElement(FurtherStudy,{course,item}))
        assert(html.includes('href="'+dest+'"'),mark)
        const [title,,edition]=books[item.book]
        assert(html.includes('<cite>'+title+'</cite> · '+edition+' edition · Section '+item.section+' · '+pages(item)),mark)
        assert(html.includes(project?'Follow the design case':'Try the reading problem'),mark)
        assert.doesNotMatch(html,/file:|blob:|\.pdf|\/Users\//i,mark)
        if(item.book!==volumeFor(course))mixed++
        if(project)senior++
        count++
      }
    }
  }
  assert.equal(anchors.size,476)
  assert.equal(senior,128)
  assert.equal(count,2176)
  assert(mixed>0)
  assert.equal(renderToStaticMarkup(createElement(FurtherStudy,{course:'statics'})),'')
  t.diagnostic(count+' references, '+mixed+' to another book, '+senior+' to the design project')
})
