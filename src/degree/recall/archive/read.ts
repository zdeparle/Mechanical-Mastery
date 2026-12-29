import type {Vault} from '../../../core/vault'
import type {Draft} from '../../entry/record'
import {topics} from '../queue'
import {roundId,slot,trail} from '../record'
import earlier from './earlier.json'

/** A superseded question is read only. A prior unit error cannot validate
 * evidence for its replacement. Do not expose an unseen second question. */
export function earlierRounds(db:Pick<Vault,'entry'>){
  return earlier.flatMap(old=>{
    const current=topics.find(t=>t.set.course===old.course&&t.week===old.week)
    if(!current||current.edition===old.edition)return []
    const archived={...current,edition:old.edition,anchor:old.anchor,prior:undefined}
    return trail(db,archived).flatMap(r=>{
      if(!r.opened)return []
      const task=old.checks[r.variant==='a'?0:1]
      const draft=db.entry<Draft>(slot(r,'draft'))?.value
      const text=r.answer?.value.entry??draft?.entry??''
      const label=r.answer?.value.skipped?'Skipped':r.answer?'Your answer':text?'Unsubmitted draft':'No answer saved'
      const reply=!text?'':task.options?task.options[Number(text)]??'Choice unavailable':text
      return [{id:roundId(r),topic:current,round:r,reason:old.reason,
        at:r.answer?.at??r.opened.at,task,label,reply,confidence:r.answer?.value.confidence??draft?.confidence,
        helped:r.answer?.value.helped||db.entry<boolean>(slot(r,'hint'))?.value===true}]
    })
  }).sort((a,b)=>b.at-a.at)
}
export type EarlierRound=ReturnType<typeof earlierRounds>[number]
