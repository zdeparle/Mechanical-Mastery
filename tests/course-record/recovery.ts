import assert from 'node:assert/strict'
import {dayAt} from '../../src/core/study'
import {type Entry,transferable} from '../../src/core/records'
import {findCourse} from '../../src/degree/catalog'
import {papers} from '../../src/degree/papers'
import {begin,sealedAt,resultFor} from '../../src/degree/paper'
import type {Response} from '../../src/degree/entry/record'
import {courseRecord,type ExamLog} from '../../src/degree/record/track'
import {choose} from '../../src/degree/advising/choose'
import {findings} from '../../src/degree/advising/findings'
import {exact} from './goal'

export const now=Date.UTC(2027,2,9,12)
export const reply=(entry:string,patch:Partial<Response>={}):Response=>({
  entry,confidence:'sure',helped:false,skipped:false,...patch
})

export class Learner{
  data=new Map<string,Entry>()
  entry<T>(key:string){return this.data.get(key) as Entry<T>|undefined}
  get<T>(key:string){return this.data.get(key)?.value as T|undefined}
  put(key:string,value:unknown,at=now){
    const item={key,value,at,rev:'attempt-'+(this.data.size+1)}
    assert(transferable(item),key)
    this.data.set(key,item)
    return true
  }
  async plan(id:string,at=now,log:ExamLog={active:[],finished:[]},week?:string){
    const before=JSON.stringify([...this.data])
    const book=courseRecord(this,findCourse(id)!,log,dayAt(at))
    const report=await findings(this,book,week)
    assert(!report.missing)
    assert.equal(JSON.stringify([...this.data]),before,'reading the plan must not enroll a learner or edit their evidence')
    return {book,report,...choose(book,report,week)}
  }
}

export async function fieldsPaper(at:number,miss=true){
  const pub=papers.find(p=>p.current&&p.course==='physics2'&&p.id==='final-a')!
  const issued=begin(pub,miss?'arcexercise01':'arcexercise02',false,at-500000)
  const paper=await pub.read()
  for(const [index,{task}] of paper.questions.entries()){
    issued.rows[index].entry=miss&&index===0?'0':exact(task)
    issued.rows[index].confidence='sure'
    issued.rows[index].notes='Private field calculation'
  }
  const script=sealedAt(issued,at)
  assert.equal(resultFor(script,paper).right,miss?19:20)
  return script
}
