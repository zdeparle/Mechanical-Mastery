import assert from 'node:assert/strict'
import {test} from 'node:test'
import {terms,weeksInTerm} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import {connections} from '../../src/degree/connections'
import {fresh} from '../../src/degree/mark'
import {blocks,readTerm,termUrl,progress} from '../../src/degree/term'

test('all 112 timetable views point once to each available unit and current paper',()=>{
  const ids:string[]=[],forms:string[]=[]
  for(let term=1;term<=terms.length;term++)for(let week=1;week<=weeksInTerm;week++){
    const url=new URL(termUrl(term,week),'https://example.org')
    assert.deepEqual(readTerm(url.searchParams),{term,week})
    const plan=blocks(term,week)
    assert(plan.length>=4)
    for(const row of plan){
      if(!row.unit){assert(!row.path&&!row.exams.length);continue}
      ids.push(row.path!)
      assert.equal(Number(row.unit.id),week)
      for(const pub of row.exams){
        assert.equal(week,pub.id.startsWith('mid-')?7:14)
        forms.push(row.course.id+'/'+pub.id)
      }
    }
  }
  assert.deepEqual(ids.sort(),weeks.map(w=>'/courses/'+w.course+'/'+w.id).sort())
  assert.deepEqual(forms.sort(),papers.filter(p=>p.current).map(p=>p.course+'/'+p.id).sort())
  for(const query of ['term=0&week=15','term=3e0&week=-1','term=-3&week=+6','term=9&week=NaN'])
    assert.deepEqual(readTerm(new URLSearchParams(query)),{term:1,week:1})
  for(let t=1;t<=terms.length;t++)assert.equal(connections[t].length,weeksInTerm)
  for(const rows of Object.values(connections))for(const [title,prompt,solution] of rows){
    assert(title.trim()&&prompt.length>=60&&solution.length>=50,title)
  }
  const titles=Object.values(connections).flat().map(c=>c[0])
  assert.equal(titles.length,terms.length*weeksInTerm)
  assert.equal(titles.length,new Set(titles).size)
  assert.equal(new Set(Object.values(connections).flat().map(c=>c[1])).size,titles.length)
})

// Verify a numerical consequence of each short case, using the printed
// precision of the solution. A changed week order should trigger review.
function reports(term:number,week:number,value:number,places:number,unit=''){
  const [title,,answer]=connections[term][week-1]
  const text=value.toFixed(places).replace('-','−')+(unit?' '+unit:'')
  assert.ok(answer.includes(text),title+' should report '+text)
}
test('term seven ties load, energy and life-cycle decisions to the stated engineering budgets',()=>{
  reports(7,1,(140-80)/7,2,'W')
  reports(7,2,400-400*.95,0,'N')
  reports(7,2,1.9+2,1,'ms')
  reports(7,3,1000*.4/(25e-6*200e9)*1000,3,'mm')
  reports(7,4,80-23*.300*10,0,'µm')
  reports(7,5,250-.04*(700*14-2700*2),0,'dollars')
  reports(7,6,1000*60*.30**3/(3*900),2,'mm')
  reports(7,7,(75-16)*.4-.1*(30**2-24**2)/2,1,'J')
  reports(7,8,.050+360*450e-6,3,'mm')
  reports(7,9,Math.min(600,.20*2400)-(.20*600+140),0,'dollars')
  reports(7,10,6/2.5+9-6,1,'kW')
  reports(7,11,8*.20*(24-12)+.020e-3*2.45e6,1,'W')
  reports(7,12,Math.max(5+3,4)+3,0,'h')
  reports(7,13,10*(.18-5*.006-.12),2,'kN')
  const present=[1,2,3,4].reduce((net,year)=>net+250/1.05**year,-720)
  reports(7,14,present,2,'dollars')
  reports(7,14,.080*900/700,3,'mm')
})
test('term eight connects local models to end-to-end verification and the limits of the evidence',()=>{
  reports(8,1,4*(.08+.05),2,'N·m')
  reports(8,2,.30*Math.cos(Math.PI/2)+.20*Math.sin(Math.PI/2)+.06,2,'mm')
  reports(8,3,2.3*180*.12*.18*1000/240,2,'MPa')
  reports(8,4,.36/120,3,'rad')
  reports(8,5,(48/60)**-5,2)
  reports(8,6,.025*2.5,4,'m/s')
  reports(8,7,1.44**1.5,3)
  reports(8,8,.36+.18+.02+.04,2,'mm')
  reports(8,9,3.6*.015/(.24-.12),2,'s')
  reports(8,10,1.2*.05*8*(10-8),2,'N')
  reports(8,11,1.8-.7-1.2,1,'mm')
  reports(8,12,1-(1-.002)*(1-.01**2),7)
  reports(8,13,2*.01/.40,2,'rad')
  reports(8,14,.22+.18*2.4*(8/6)**2,3,'N·m')
})
test('study plans separate prior help, first attempts and unfinished entries',()=>{
  assert.deepEqual(progress([undefined,{...fresh,entry:'1'}]),{next:0,revise:-1,attempted:0,first:0})
  assert.deepEqual(progress([{...fresh,first:'met',tries:1},{...fresh,first:'guided',tries:2},{...fresh,reveal:true}]),
    {next:2,revise:1,attempted:2,first:1})
  assert.deepEqual(progress([{...fresh,first:'miss',tries:3}]),{next:-1,revise:0,attempted:1,first:0})
})
