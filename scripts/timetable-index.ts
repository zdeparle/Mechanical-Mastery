import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {connections} from '../src/degree/connections'
import {terms,weekId,weeksInTerm} from '../src/degree/catalog'

// Prompts, explanations and labels travel together. Typography, artwork
// and further reading can change without separating a learner's notes.
export function indexTimetable(write:boolean){
  const editions:Record<string,string>={}
  for(let term=1;term<=terms.length;term++){
    assert.equal(connections[term].length,weeksInTerm)
    for(const [i,row] of connections[term].entries()){
      const id=weekId(term-1)+'-'+weekId(i)
      assert(row[0].length<=140&&row[1].length<=1400&&row.every(s=>s.trim()),id)
      editions[id]=createHash('sha256').update(JSON.stringify(row)).digest('hex').slice(0,12)
    }
  }
  const path='src/degree/timetable/editions.json'
  const body=JSON.stringify(editions,null,2)+'\n'
  assert.equal(new Set(Object.values(editions)).size,terms.length*weeksInTerm)
  if(write)writeFileSync(path,body)
  else assert.equal(readFileSync(path,'utf8'),body,'Refresh the timetable question index.')
  console.log({timetableQuestions:Object.keys(editions).length})
}
