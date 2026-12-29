import {ArrowUpRight} from 'lucide-react'
import {Link} from '../core/route'
import {useVault} from '../core/vault'
import {courses,href} from './catalog'
import {investigations} from './investigations'
import {labKey,labUrl} from './labs/record'
import {extended} from './extended'
import {caseKey,caseUrl,type StageWork} from './cases/record'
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
    let labTried=0,labFirst=0,reports=0
    for(const row of investigations){
      if(row.course!==c.id)continue
      const path=labUrl(row)
      const title='Week '+row.week+' · Investigation'
      for(const part of ['prediction','report'] as const){
        const note=db.entry<string>(labKey(row,part))
        if(!note?.value?.trim())continue
        if(part==='report')reports++
        if(note.at>at){
          at=note.at
          back=path+'#'+part
          label=title+' '+part
        }
      }
      for(let i=1;i<=row.tasks;i++){
        const e=db.entry<Work>(labKey(row,`q${i}`))
        const w=e?.value
        if(!e||!w)continue
        const link=path+'#problem-'+i
        const name=title+' problem '+i
        if(w.tries){
          labTried++
          if(w.first==='met')labFirst++
          else if(!revision){revision=link;reviewName=name}
        }
        if((w.entry.trim()||w.tries)&&e.at>at){
          at=e.at
          back=link
          label=name
        }
      }
    }
    let parts=0,independent=0
    for(const row of extended){
      if(row.course!==c.id)continue
      const url=caseUrl(row),name='Week '+row.week+' · Extended problem'
      const plan=db.entry<string>(caseKey(row,'plan'))
      if(plan?.value?.trim()&&plan.at>at){
        at=plan.at
        back=url+'#plan'
        label=name+' · Plan'
      }
      for(const part of ['main','transfer'] as const){
        const record=db.entry<StageWork>(caseKey(row,part)),work=record?.value
        if(!record||!work)continue
        const target=url+'#'+part,title=name+' '+(part==='main'?'A':'B')
        if(work.first){
          parts++
          if(!work.first.guided&&work.first.correct===row[part])independent++
          else if(!revision){revision=target;reviewName=title}
        }
        if((work.first||work.argument.trim()||work.entries.some(v=>v.trim()))&&record.at>at){
          at=record.at
          back=target
          label=title
        }
      }
    }
    return back?[{c,tried,first,assignments,labFirst,labTried,reports,parts,independent,at,back,label,revision,reviewName}]:[]
  }).sort((a,b)=>b.at-a.at)
  if(!started.length)return null
  return <section className="stack head-rule" aria-labelledby="study-record-title">
    <h2 id="study-record-title">Your coursework</h2>
    {started.map(({c,tried,first,assignments,labFirst,labTried,reports,parts,independent,back,label,revision,reviewName})=><div key={c.id} className="stack-tight">
      {!course&&<h3><Link href={href(c.id)}>{c.title}</Link></h3>}
      <small>{tried} {tried===1?'problem':'problems'} tried · {first} correct on the first try without help · {assignments} {assignments===1?'assignment':'assignments'} started</small>
      {(labTried>0||reports>0)&&<small>Investigations · {labTried} tried · {labFirst} correct on the first try without help · {reports} {reports===1?'report':'reports'} started</small>}
      {parts>0&&<small>Extended problems · {parts} {parts===1?'part':'parts'} checked · {independent} fully correct on the first try without help</small>}
      <div className="actions"><Link href={back}>Return to {label} <ArrowUpRight size={16}/></Link>
        {revision&&revision!==back&&<Link href={revision}>Revisit {reviewName}</Link>}</div>
    </div>)}
    {started.some(r=>r.revision&&r.revision!==r.back)&&<small>Revisit a problem you first missed or solved with help. Corrections keep the original attempt on record.</small>}
  </section>
}
