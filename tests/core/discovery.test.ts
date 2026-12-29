import {test} from 'node:test'
import assert from 'node:assert/strict'
import {findStudy} from '../../src/degree/discovery'
import {weeks} from '../../src/degree/editions'
import {topics} from '../../src/degree/topics'
import {courses} from '../../src/degree/catalog'

test('the public index reaches current weeks and specific passages by title and common course names',()=>{
  for(const [q,path] of [
    ['physics 1','/courses/physics1'],['CalCulus 2','/courses/calc2'],['Taylor series','/courses/calc2/14'],
    ['winding-drive','/courses/computing/14#assignment'],['an update order','/courses/computing/12#example-1'],
    ['CHP','/courses/thermo/14'],['steam tables','/courses/thermo/02'],['Hall Petch','/courses/materials/04'],
    ['CST triangle','/courses/fea/08'],['tuned mass damper','/courses/vibrations/11'],['RK4','/courses/numerical/10'],
    ['op-amp','/courses/circuits/11'],['Wheatstone','/courses/circuits/12'],['Cpk','/courses/manufacture/12'],
    ['analytical IK','/courses/robotics/05'],['Routh-Hurwitz','/courses/controls/05'],
    ['Couette','/courses/fluids/08'],['NPSH','/courses/fluids/12'],['spectral leakage','/courses/measure/07'],
    ['LMTD','/courses/heat/12'],['Sherwood','/courses/heat/13'],['EVPI','/courses/practice/09'],
    ['bead slowing down','/courses/physics1/lab-02'],['calculus 2 pulse investigation','/courses/calc2/lab-01'],
    ['Kutta Joukowski','/courses/aero/05'],['angle of attack','/courses/aero/06'],
    ['capstone 1','/courses/capstone1'],['capstone 2','/courses/capstone2'],['Abbe','/courses/capstone1/08'],
    ['PDR','/courses/capstone1/07'],['CDR','/courses/capstone1/14'],['TRR','/courses/capstone2/07'],
    ['root cause analysis','/courses/capstone2/11'],['trigger rate','/courses/capstone1/04'],
    ['SVD','/courses/linear/13'],['gd&t','/courses/graphics'],['check the hidden screw seat','/courses/graphics/03#assignment']
  ])assert.equal(findStudy(q)[0]?.href,path,q)
  assert.deepEqual(findStudy('   '),[])
  assert.deepEqual(findStudy('<>'),[])
  assert(!findStudy('physics I').some(r=>r.course==='physics2'))
})
test('each listed reading comes from a public unit, with no assessment or submission text',async()=>{
  assert.equal(topics.length,weeks.length)
  assert.deepEqual(topics.map(t=>t[0]+'/'+t[1]),weeks.map(w=>w.course+'/'+w.id))
  for(const [i,entry] of topics.entries()){
    const w=weeks[i],u=await w.read()
    assert.deepEqual(entry,[w.course,w.id,u.title,u.question,u.sections.map(s=>s.title),u.worked.map(e=>e.title),u.assignment.title,...(u.onPaper?[u.onPaper.title]:[])])
  }
  const available=new Set(weeks.map(w=>w.course))
  for(const c of courses){
    if(!available.has(c.id))continue
    const results=findStudy(c.title)
    assert(results.some(r=>r.href==='/courses/'+c.id),c.title)
    assert(results.every(r=>!r.href.includes('?paper=')&&!r.href.includes('/final-')&&!r.href.includes('/mid-')))
    assert.equal(new Set(results.map(r=>r.href)).size,results.length)
  }
})
