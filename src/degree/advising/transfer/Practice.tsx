import {lazy} from 'react'
import {Link,shortDate} from '../../../core/route'
import {useVault} from '../../../core/vault'
import {calendarLabel} from '../../../core/study'
import {Back,Tag} from '../../../ui/base'
import {FirstAttempt} from '../../entry/Question'
import {planReply} from '../../recall/record'
import {useToday} from '../../recall/Reminder'
import {planPath} from '../path'
import {methods} from './catalog'
import {field,practicePath,progress,response} from './record'
import type {Application,Method} from './types'
import '../../entry/entry.css'
import '../../recall/recall.css'

type Props={goal?:string,edition:string}
function Exercise({method,sheet,goal,edition}:Props&{method:Method,sheet:Application[]}){
  const db=useVault(),today=useToday()
  const parent=planPath(method.course,goal)+'#applications'
  const result=progress(db,method,sheet,today)
  const index=method.editions.indexOf(edition)
  const round=result.attempts[index]??result.next
  const {reply}=response(db,method,edition)
  if(round?.edition!==edition||round.opened===undefined)return <article className="page narrow stack">
    <Back href={parent}>Study plan</Back>
    <p>Waiting for an earlier part of this practice set. Finish syncing or restoring the profile to see your response.</p>
  </article>
  const {task,drawing}=sheet[index]
  const next=result.attempts[index+1]??result.next
  const clean=round.verified&&round.state==='correct'
  return <article className="page narrow flow degree reader readiness recall">
    <header className="stack">
      <Back href={parent}>Study plan</Back>
      <Tag>Week {method.week} / Application {index+1} of {sheet.length}</Tag>
      <h1>{method.title}</h1>
      {round.early&&<small>Opened before the scheduled date</small>}
    </header>
    <section className="stack head-rule">
      <FirstAttempt task={task} drawing={drawing} field={part=>field(method,edition,part)} reply={reply}
        prepare={answer=>{
          const saved=planReply(task,answer,new Date().getTimezoneOffset())
          return result.fresh?saved:{...saved,wait:1}
        }}/>
    </section>
    {reply&&<section className="stack head-rule">
      <Tag>Review / Week {method.week}</Tag>
      <h2>{clean?'Check your reasoning':'Rebuild the model'}</h2>
      <p>{method.repair.why}</p>
      <Link href={method.repair.path}>{method.repair.title}</Link>
      <small>First opened {shortDate(round.opened)} · {reply.skipped?'Skipped':'Checked'} {shortDate(round.answered!)}</small>
      {next?.opened!==undefined?<Link href={practicePath(method,next.edition,goal)}>
        {next.answered!==undefined?'Review':'Continue'} application {next.index+1}
      </Link>:next?<p>{next.due<=today?'The next question is ready.':'A different application is scheduled for '+calendarLabel(next.due)+'.'}</p>:
        <p>You have used every application in this set. Your responses remain available for review.</p>}
      <Link href={parent}>Return to your study plan</Link>
    </section>}
  </article>
}

const issued=new Map(methods.map(method=>[method,lazy(async()=>{
  const sheet=await method.read()
  return {default:(props:Props)=><Exercise {...props} method={method} sheet={sheet}/>}
})]))

export default function Practice({method,...props}:Props&{method:Method}){
  const Page=issued.get(method)!
  return <Page {...props}/>
}
