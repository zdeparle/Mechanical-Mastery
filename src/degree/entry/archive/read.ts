import type {Vault} from '../../../core/vault'
import {entryKey,type Response,type Draft,type SubjectCheck} from '../record'
import {originalAnswer} from '../../previous'
import earlier from './earlier.json'

/** Recover the original options and units without evaluating an old entry
 * against new criteria. A follow-up becomes visible only with its own first
 * response, even when records arrive in reverse order during sync. */
export function pastChecks(db:Pick<Vault,'entry'>,row:SubjectCheck,index:number){
  return earlier.flatMap(item=>{
    if(item.course!==row.course||item.index!==index||item.edition===row.skills[index].edition)return []
    const prior={...row,skills:row.skills.map((s,i)=>i===index?item:s)}
    const first=db.entry<Response>(entryKey(prior,index,'initial','answer'))
    return (['initial','followup'] as const).flatMap((stage,j)=>{
      if(j&&!first?.value)return []
      const key=(part:'answer'|'draft'|'hint')=>entryKey(prior,index,stage,part)
      const submitted=j?db.entry<Response>(key('answer')):first
      const draft=db.entry<Draft>(key('draft'))
      const help=db.entry<boolean>(key('hint'))
      const r=submitted?.value
      const record=r?submitted:draft?.value&&(draft.value.entry.trim()||draft.value.confidence)?draft:help?.value?help:undefined
      if(!record)return []
      const task=item.checks[j]
      const entry=r??draft?.value
      const reply=originalAnswer({...task,choices:task.options,reason:'precision'},entry?.entry??'')
      const status=r?.skipped?'Skipped':r?'Your answer':entry?.entry.trim()?'Unsubmitted draft':'No answer saved'
      return [{id:key('answer'),title:item.title,task,stage,at:record.at,status,reply:entry?.entry.trim()?reply:'',
        confidence:entry?.confidence,helped:r?.helped||help?.value===true}]
    })
  }).sort((a,b)=>b.at-a.at)
}
