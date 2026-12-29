import {useVault} from '../../../core/vault'
import {shortDate} from '../../../core/route'
import {Fold} from '../../../ui/base'
import type {SubjectCheck} from '../record'
import {pastChecks} from './read'

export function EarlierCheck({row,index}:{row:SubjectCheck,index:number}){
  const db=useVault()
  const work=pastChecks(db,row,index)
  if(!work.length)return null
  return <Fold title="Earlier prerequisite check">
    <div className="stack">
      <p>The revised check asks for an exact count. Your previous responses stay here with their original questions and units.</p>
      {work.map(({id,at,status,task,stage,reply,confidence,helped})=><section className="head-rule stack-tight" key={id}>
        <h3>{stage==='initial'?'First question':'Follow-up'} · {shortDate(at)}</h3>
        <p>{task.prompt}</p>
        {task.options?<ul>{task.options.map(o=><li key={o}>{o}</li>)}</ul>:<p>{task.label}{task.unit?' ('+task.unit+')':''}</p>}
        <strong>{status}</strong>
        {reply&&<p className="original-reply">{reply}</p>}
        {confidence&&<small>{confidence==='sure'?'Felt sure':'Felt unsure'}</small>}
        {helped&&<small>Hint opened</small>}
      </section>)}
    </div>
  </Fold>
}
