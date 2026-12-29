import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {evaluate} from '../../src/degree/mark'
import {readingId} from '../../src/degree/reading-id'
import {books} from '../../src/degree/books/editions'
import {topics} from '../../src/degree/topics'

// Independent computations from the givens. Use work per trip, cycles,
// equilibrium, compatibility or a second choice of units when possible.
const checks:[string,number,number,string][]=[
 ['W',22*.6/8/.8,1,'Peak torque'],
 ['',Math.min(132,216)/48,2,'A model'],
 ['N',26-(26-17)/3*1.5,0,'Drag has'],
 ['μm',3000/(2400/2),2,'Approach'],
 ['rpm',.1*60/(.005*24),0,'Hold'],
 ['N',(.9/.025)/Math.cos(Math.PI/9)*Math.sin(Math.PI/9),1,'The tangential'],
 ['N',84-84*250/400,2,'Both bearing'],
 ['μm',7+24*.6**3*1e6/(48*70e9*6e-8),0,'When the common'],
 ['μm',.025*.64/(80e9*1e-9/.2)*1e6,1,'At the head'],
 ['μm',.6*(4*23-3*11),1,'The two axial'],
 ['J',.5*(6+.002*(30/.4)**2)*.4**2,0,'The total dissipated'],
 ['μm',18010-18004,2,'Revise'],
 ['μm',64/4,1,'Compare joint'],
 ['',260/Math.hypot(70,40*Math.sqrt(3)),2,'Recover'],
 ['rpm',20*540/60,1,'The original output'],
 ['μm',15+(400-150)*(15-6)/150,2,'No. Measure'],
 ['N·mm',.04*(.01*50/40e-6)*(2*Math.PI*.01*.02)*.01*1000,0,'Measure the shaft'],
 ['GPa',800*.12/(12e-6*40e-6)/1e9,1,'The same extension'],
 ['N/mm',80e9*.002**4/(8*.02**3*8)/1e3,2,'Inspect the mode'],
 ['kN',5+3/(1+400/100)-3,0,'Remove the tensile'],
 ['h',(2.4/.60)**3*1e6/(400*60),1,'0.81'],
 ['MPa',3.6*.006/(Math.PI*.006**4/4)/1e6,0,'A constant bending'],
 ['MPa',168/(.012*.004*.10)/1e6,2,'Examine surface'],
 ['',1/((180-20)/400+(20+180)/1000),0,'2.0, since'],
 ['MPa',840/(.020*.035*2)/1e6,1,'A map'],
 ['W',(18*12/.75-18*12)/30,0,'Only after'],
 ['MPa',8/(.02/2*.016*.0025)/1e6,2,'The average bearing'],
 ['μm',30*(1/1.5e6+.02**2*.16/(80e9*1.2e-9))*1e6,1,'Record the conditional']
]
const rows=weeks.filter(w=>/^capstone[12]$/.test(w.course))
test('the full drive sequence leads both scanner courses while issued prompts keep their positions',async()=>{
  const chapters=new Set<number>()
  assert.equal(rows.length,28)
  assert.equal(checks.length,rows.length)
  for(const [i,row] of rows.entries()){
    const w=await row.read()
    const passage=w.drive!.source
    assert.equal(passage.book,'shigley')
    assert.equal(books[passage.book][2],'11th')
    assert.equal(passage.viewer,passage.page+21)
    assert(passage.page>0&&passage.end>=passage.page&&passage.end<1013&&passage.end-passage.page<=3)
    chapters.add(Number(passage.section.split('–')[0]))
    assert.equal(row.id,String(i%14+1).padStart(2,'0'))
    assert.equal(w.practice.length,6)
    assert.equal(w.worked.length,4)
    assert.equal(row.examples,w.worked.length)
    assert.equal(new Set(row.problems).size,6)
    const entry=topics.find(t=>t[0]===row.course&&t[1]===w.id)!
    assert.equal(entry[4][0],w.sections[0].title)
    assert.notEqual(readingId(row.course,row.id,0),'idea-1')
    assert(w.drive!.record.length>45)
    const plate=w.figures?.['problem-5']
    assert(plate&&plate.lines&&plate.description.length>65)
  }
  assert.deepEqual(Array.from(chapters).sort((a,b)=>a-b),Array.from({length:20},(_,i)=>i+1))
})
for(const [i,[unit,expected,choice,meaning]] of checks.entries()){
  const row=rows[i]
  test(row.course+' '+row.id+' · compute the drive result and check the judgment separately',async()=>{
    const u=await row.read(),q=u.practice[4],d=u.practice[5]
    assert(q.kind==='number'&&d.kind==='choice')
    assert.equal(q.unit,unit)
    assert(Math.abs(q.value-expected)<Math.max(1,Math.abs(expected))*1e-10)
    const answer=Number(expected.toPrecision(13))+' '+unit
    assert.equal(evaluate(q,answer).state,'correct',answer)
    assert.equal(evaluate(q,'0').state,'miss')
    assert.equal(evaluate(q,'1 mol').state,'invalid')
    const slip=q.slips![0]
    assert.deepEqual(evaluate(q,String(slip.value)),{state:'miss',note:slip.feedback})
    assert.equal(d.correct,choice)
    assert(d.options[choice].text.startsWith(meaning))
    assert.equal(evaluate(d,String(choice)).state,'correct')
    for(const o of d.options)assert(o.feedback.length>=34,o.feedback)
  })
}
