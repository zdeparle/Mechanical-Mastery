import {useEffect,useState} from 'react'
import {Link} from '../../core/route'
import {calendarLabel,dayAt} from '../../core/study'
import {useVault} from '../../core/vault'
import {problemKey,type WeekEntry} from '../mark'
import {practiceWork} from '../first'
import {planPath} from '../advising/path'
import {defenseFor} from '../advising/model'
import {byWeek,topics} from './queue'
import {plan,trail,recallPath,roundPath} from './record'

export function useToday(){
  const [day,setDay]=useState(()=>dayAt(Date.now()))
  useEffect(()=>{
    let timer:number
    function reset(){
      window.clearTimeout(timer)
      const now=new Date(),end=new Date(now)
      end.setHours(24,0,0,50)
      setDay(dayAt(+now))
      timer=window.setTimeout(reset,Math.max(100,+end-+now))
    }
    reset()
    window.addEventListener('focus',reset)
    document.addEventListener('visibilitychange',reset)
    return ()=>{
      window.clearTimeout(timer)
      window.removeEventListener('focus',reset)
      document.removeEventListener('visibilitychange',reset)
    }
  },[])
  return day
}

export function Reminder({course}:{course?:string}){
  const db=useVault(),today=useToday()
  const {ready,more,waiting,history}=plan(db,course?topics.filter(t=>t.set.course===course):topics,today)
  const count=ready.length+more.length
  if(!count&&!waiting.length&&!history.length)return null
  return <div className="inkline stack-tight">
    <Link href={recallPath}>Practice from memory</Link>
    <small>{count?count+(count===1?' question ready':' questions ready'):waiting[0]?'Next question · '+calendarLabel(waiting[0].due):'All scheduled questions answered or skipped'}{history.length>0?' · '+history.length+' recorded':''}</small>
  </div>
}

export function WeeklyReminder({row}:{row:WeekEntry}){
  const db=useVault(),today=useToday()
  const topic=byWeek.get(row)
  if(!topic)return null
  const last=trail(db,topic).at(-1)
  const work=row.problems.map((_,i)=>practiceWork(db,problemKey(row,i)))
  const complete=work.every(w=>w?.tries)
  const model=defenseFor(row.course,row.id)
  return <div role="note" id="return-practice" className="inkline stack-tight">
    <strong>Practice from memory</strong>
    {!last?<p>After you check problem {topic.anchor} or read its solution, two new problems will appear in your review schedule.</p>:
      last.answer?<p>Both responses are saved. <Link href={roundPath(last)}>Review the second response</Link>.</p>:
        <p>{last.opened?'Your question is still open.':last.due<=today?'Your next question is ready.':'Your next question is scheduled for '+calendarLabel(last.due)+'.'}</p>}
    <Link href={recallPath}>View review schedule</Link>
    {work.some(w=>w?.first==='guided'||w?.first==='miss'||!w?.tries&&w?.reveal)&&
      <Link href={planPath(row.course,row.id)}>Review your methods in the study plan</Link>}
    {complete&&<div className="stack-tight head-rule">
      <Link href={planPath(row.course,row.id)+'#finish-week'}>Finish this week</Link>
      <small>{model??'Take the next step on paper. Derive a relation, explain the model and check your assumptions against the assignment.'}</small>
    </div>}
  </div>
}
