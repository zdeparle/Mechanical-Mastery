import assert from 'node:assert/strict'
import {begin,sealedAt,resultFor} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import {evaluate,record,fresh} from '../../src/degree/mark'
import type {Exercise} from '../../src/degree/types'

export const exact=(q:Exercise)=>String(q.kind==='number'?q.value:q.correct)
export const wrong=(q:Exercise)=>String(q.kind==='number'?q.slips?.[0]?.value??q.value+Math.max(2,q.abs*10,Math.abs(q.value)*5):(q.correct+1)%q.options.length)
export function checked(q:Exercise,pass:boolean){
  const entry=pass?exact(q):wrong(q)
  const answer=evaluate(q,entry)
  assert.equal(answer.state,pass?'correct':'miss',q.prompt)
  return record({...fresh,entry},answer)
}
export async function controls(at:number,current=true){
  const pub=papers.find(p=>p.current===current&&p.course==='controls'&&p.id==='final-a')!
  const issued=begin(pub,'personalrun98',false,at-500000)
  const exam=await pub.read()
  const i=exam.questions.findIndex(q=>q.week==='11')
  assert(i>=0)
  for(const [j,{task}] of exam.questions.entries()){
    issued.rows[j].entry=i===j?wrong(task):exact(task)
    issued.rows[j].confidence='sure'
    issued.rows[j].notes='Private calculation'
  }
  const examLog=sealedAt(issued,at)
  assert.equal(resultFor(examLog,exam).right,19)
  return {pub,exam,i,examLog}
}
