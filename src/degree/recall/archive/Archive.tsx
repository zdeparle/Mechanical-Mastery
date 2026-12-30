import {Link,shortDate} from '../../../core/route'
import {Back,Tag} from '../../../ui/base'
import {Equation} from '../../../ui/formula'
import {useVault} from '../../../core/vault'
import {findCourse,href} from '../../catalog'
import {volumeFor} from '../../books/volumes'
import {reviewPath,roundPath} from '../record'
import {earlierRounds,type EarlierRound} from './read'

function name(row:EarlierRound){
  return findCourse(row.topic.set.course)!.title+' · Week '+row.topic.week+' · '+(row.round.variant==='a'?'First return':'Second return')
}

export function EarlierList({subject}:{subject?:string}){
  const db=useVault()
  const rows=earlierRounds(db).filter(r=>!subject||r.topic.set.course===subject)
  if(!rows.length)return null
  return <section className="stack head-rule">
    <h2>Earlier versions</h2>
    <p>These questions changed after you opened them. We kept your entries separately from the current schedule.</p>
    {rows.map(row=><Link href={roundPath(row.round,subject)} key={row.id}>{name(row)} · {shortDate(row.at)}</Link>)}
  </section>
}

export function EarlierResponse({row,subject}:{row:EarlierRound,subject?:string}){
  const {topic,task,label,reply,reason}=row
  return <article className="page narrow flow degree reader" data-volume={subject?undefined:volumeFor(topic.set.course)}>
    <Back href={reviewPath(subject)}>Practice from memory</Back>
    <Tag>Earlier version · {shortDate(row.at)}</Tag>
    <h1>{name(row)}</h1>
    <div className="stack">
      <p className="inkline">{reason}</p>
      <h2>Original question</h2>
      <p>{task.prompt}</p>
      {'math' in task&&task.math&&<Equation value={task.math}/>}
      {task.options?<ul>{task.options.map(o=><li key={o}>{o}</li>)}</ul>:<p>{task.label}{task.unit?' ('+task.unit+')':''}</p>}
      <h2>{label}</h2>
      {reply&&<p className="original-reply">{reply}</p>}
      {row.confidence&&<small>{row.confidence==='sure'?'Felt sure':'Felt unsure'}</small>}
      {row.helped&&<small>Hint opened</small>}
      <p>This entry stays on file without a new mark. Use the current question for practice.</p>
      <Link href={href(topic.set.course,topic.week)+'#problem-'+topic.anchor}>Return to the lesson problem</Link>
      <Link href={reviewPath(subject)}>View the current schedule</Link>
    </div>
  </article>
}
