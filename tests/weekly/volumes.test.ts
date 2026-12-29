import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {courses} from '../../src/degree/catalog'
import {bookPlan} from '../../src/degree/books/library'
import {bookTotals} from '../../src/degree/books/totals'
import {Opening,WeekHeading} from '../../src/degree/books/Opening'
import {volumes,volumeFor} from '../../src/degree/books/volumes'
import {Frontispiece} from '../../src/degree/books/Frontispiece'
import {books,pages} from '../../src/degree/books/editions'
import {checkDiagram} from '../../scripts/check-static-books'

test('every course has an original frontispiece and uses a book on its reading list',async()=>{
  assert.deepEqual(Object.keys(volumes).sort(),courses.map(c=>c.id).sort())
  assert.equal(new Set(Object.values(volumes)).size,bookTotals.assignedBooks)
  const drawings=new Set()
  for(const course of courses){
    const volume=volumeFor(course.id)!
    const key=books[volume]
    const plan=await bookPlan(course.id)
    assert(plan.some(r=>r.book===volume))
    const graphic=renderToStaticMarkup(createElement(Frontispiece,{subject:course.id}))
    assert(graphic.startsWith('<svg')&&graphic.includes('aria-hidden="true"'))
    checkDiagram(graphic,course.id)
    assert(!drawings.has(graphic),'Repeated course drawing '+course.id)
    drawings.add(graphic)
    const header=renderToStaticMarkup(createElement(Opening,{course,weeks:'14 weeks'}))
    assert(header.includes(graphic)&&header.includes(key[0])&&header.includes(key[2]+' edition'),course.id)
    for(const check of plan){
      const chapter=renderToStaticMarkup(createElement(WeekHeading,{
        course,unit:{id:check.week,title:'Question',question:'Test',drive:'record' in check?{source:check}:undefined},
        check:'record' in check?undefined:check
      }))
      assert(chapter.includes(books[check.book][0])&&chapter.includes(pages(check)),course.id+'/'+check.week)
      assert(chapter.includes('href="#'+('record' in check?'idea-5':'textbook')+'"'))
    }
  }
  for(const id of ['capstone1','capstone2','senior-design'])assert.equal(volumeFor(id),'shigley')
  for(const id of ['','constructor','toString','__proto__','recall','term-2','nonexistent'])assert.equal(volumeFor(id),undefined)
})

test('malformed numeric paths are rejected while a caption can refer to nanocoulombs or infinity',()=>{
  checkDiagram('<svg aria-label="Negative three nanocoulombs"><title>Infinity</title><path d="M0 13"/></svg>','charge')
  for(const invalid of ['<image href="x"/>','<sCript>','<foreignObject>','<path d="M0 NaNL2 3"/>','<g transform="rotate(undefined)"/>','<line x2="Infinity"/>']){
    assert.throws(()=>checkDiagram(invalid,'bad geometry'))
  }
})
