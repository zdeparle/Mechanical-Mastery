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
  for(const t of [1,2,3,4,5,6])assert.equal(connections[t].length,weeksInTerm)
  for(const rows of Object.values(connections))for(const [title,prompt,solution] of rows){
    assert(title.trim()&&prompt.length>=60&&solution.length>=50,title)
  }
  const titles=Object.values(connections).flat().map(c=>c[0])
  assert.equal(titles.length,new Set(titles).size)
})
test('study plans separate prior help, first attempts and unfinished entries',()=>{
  assert.deepEqual(progress([undefined,{...fresh,entry:'1'}]),{next:0,revise:-1,attempted:0,first:0})
  assert.deepEqual(progress([{...fresh,first:'met',tries:1},{...fresh,first:'guided',tries:2},{...fresh,reveal:true}]),
    {next:2,revise:1,attempted:2,first:1})
  assert.deepEqual(progress([{...fresh,first:'miss',tries:3}]),{next:-1,revise:0,attempted:1,first:0})
})
