import {ArrowUpRight} from 'lucide-react'
import {Link} from '../core/route'
import {useVault} from '../core/vault'
import {courses,href} from './catalog'
import {weeks} from './editions'
import {problemKey,workbookKey,type Work} from './mark'

/** No completion flag inferred from a visit or a revealed solution. Use only
 * records that belong to the current problem edition and active profile. */
export function StudyRecord({course}:{course?:string}){
  const db=useVault()
  const started=courses.filter(c=>!course||c.id===course).flatMap(c=>{
    let tried=0,first=0,assignments=0,at=-1,back='',label=''
    let revision='',reviewName=''
    for(const w of weeks){
      if(w.course!==c.id)continue
      const path=href(c.id,w.id)
      const assignment=db.entry<string>(workbookKey(c.id,w.id,'notes'))
      if(assignment?.value?.trim()){
        assignments++
        if(assignment.at>at){
          at=assignment.at
          back=path+'#assignment'
          label='Week '+w.id+' · Assignment'
        }
      }
      for(const index of w.problems.keys()){
        const entry=db.entry<Work>(problemKey(w,index))
        const work=entry?.value
        if(!entry||!work)continue
        const target=path+'#problem-'+(index+1)
        const name='Week '+w.id+' · Problem '+(index+1)
        if(work.tries){
          tried++
          if(work.first==='met')first++
          else if(!revision){revision=target;reviewName=name}
        }
        if((work.entry.trim()||work.tries)&&entry.at>at){
          at=entry.at
          back=target
          label=name
        }
      }
    }
    return back?[{c,tried,first,assignments,at,back,label,revision,reviewName}]:[]
  }).sort((a,b)=>b.at-a.at)
  if(!started.length)return null
  return <section className="stack head-rule" aria-labelledby="study-record-title">
    <h2 id="study-record-title">Your coursework</h2>
    {started.map(({c,tried,first,assignments,back,label,revision,reviewName})=><div key={c.id} className="stack-tight">
      {!course&&<h3><Link href={href(c.id)}>{c.title}</Link></h3>}
      <small>{tried} {tried===1?'problem':'problems'} tried · {first} correct on the first try without help · {assignments} {assignments===1?'assignment':'assignments'} started</small>
      <div className="actions"><Link href={back}>Return to {label} <ArrowUpRight size={16}/></Link>
        {revision&&revision!==back&&<Link href={revision}>Revisit {reviewName}</Link>}</div>
    </div>)}
    {started.some(r=>r.revision&&r.revision!==r.back)&&<small>Revisit a problem you first missed or solved with help. Corrections keep the original attempt on record.</small>}
  </section>
}
