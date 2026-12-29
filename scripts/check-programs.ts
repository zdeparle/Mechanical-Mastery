import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {weeks} from '../src/degree/editions'
import {investigations} from '../src/degree/investigations'
import {papers} from '../src/degree/papers'
import type {Step} from '../src/degree/types'

/** Developer-only checks on the project's own fixed teaching snippets.
 * User input, account records and submitted code are never read here. */
function verify(title:string,steps:Step[]){
  let examples=0
  for(const {program:p} of steps){
    if(!p)continue
    examples++
    const run=spawnSync('python3',['-I','-B','-S','-c',p.source],{timeout:4000,encoding:'utf8',maxBuffer:8192})
    assert.equal(run.status,0,[title,examples,run.error?.message,run.stderr].join(' '))
    assert.equal(run.stdout.replace(/\r?\n$/,''),p.output,title+' example '+examples)
  }
  return examples
}

let count=0,archived=0
for(const row of weeks){
  const {sections,worked,practice,assignment}=await row.read()
  const groups=[...sections.map(r=>r.steps),...worked.map(r=>r.steps),...practice.map(r=>r.solution),assignment.review]
  const examples=verify(row.title,groups.flat())
  if(row.course==='computing')assert(examples>=2,row.title)
  count+=examples
}
for(const row of investigations){
  const lab=await row.read()
  count+=verify(row.title,[...lab.context,...lab.tasks.flatMap(t=>t.solution),...lab.report.review])
}
for(const paper of papers){
  const {questions}=await paper.read()
  const n=verify(paper.title,questions.flatMap(q=>q.task.solution))
  if(paper.current)count+=n
  else archived+=n
}
console.log('Verified',count+archived,'printed results in Python 3.',count,'current and',archived,'from previous exams.')
