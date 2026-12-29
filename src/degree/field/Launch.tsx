import {Link} from '../../core/route'
import {useVault} from '../../core/vault'
import {Tag} from '../../ui/base'
import {fieldNotes} from './index'
import {history,sources} from './progress'

export function FieldLink({course,week,companion,compact}:{course:string,week?:string,companion?:string,compact?:boolean}){
  const db=useVault()
  const live=fieldNotes.find(r=>r.course===course)
  if(!live||week&&week!==live.week||companion&&companion!==live.companion)return null
  const {recent}=history(db,live)
  const r=recent.row
  const label=recent.at<0?'Field notes':'Continue field notes'
  if(compact)return <Link href={recent.resume}>{label} · {r.title}</Link>
  const action=r.origin==='simulation'?'Collect readings in the simulation':r.origin==='paper'?'Build a small model on paper':'Take a set of observations'
  return <section id="field-notes" className="head-rule stack-tight">
    <Tag>{label} / {sources[r.origin]} / Week {r.week}</Tag>
    <h2><Link href={recent.resume}>{r.title}</Link></h2>
    <p>{action}. Compare {r.size} rows, check your reasoning and see whether a new condition changes the decision.</p>
  </section>
}
