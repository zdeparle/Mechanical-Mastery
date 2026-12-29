import {test} from 'node:test'
import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import {verified} from './reference'

// Import only the test suite for each subject that has current forms.
// Calculations, quadrature and conceptual checks live outside the client.
for(const id of new Set(papers.filter(p=>p.current).map(p=>p.course))){
  test(id+' exam keys agree with a separate solution for every question',async()=>{
    await import('./'+id+'.ts')
    const current=papers.filter(p=>p.current&&p.course===id)
    for(const publication of current){
      const exam=await publication.read()
      assert(verified.has(exam),publication.title+' lacks a separate calculation')
    }
  })
}
