import {ArrowUpRight} from 'lucide-react'
import {Link} from '../core/route'
import {useVault,type Vault} from '../core/vault'
import {copyKey,type Copy} from './writing/record'
import {courses,href} from './catalog'
import {investigations} from './investigations'
import {labKey,labUrl} from './labs/record'
import {extended} from './extended'
import {caseKey,caseUrl,caseProgress,copyUrl,type StageWork} from './cases/record'
import {previous} from './previous'
import {readiness} from './readiness'
import {entryKey,entryLink,type Draft,type Response} from './entry/record'
import {Reminder} from './recall/Reminder'
import {weeks} from './editions'
import {earlierSheetKeys,sheetPath,sheetKey} from './review/plan'
import {recordPath} from './record/path'
import {problemKey,workbookKey} from './mark'
import {guidedAt,exampleProgress,exampleId} from './tutorial/record'
import {practiceEntry} from './first'
import {pairedProblems} from './connections/pairs'
import {connectionProgress} from './connections/record'
import {deriveAt} from './derivations'
import {formulaProgress} from './algebra/record'

/** No completion flag inferred from a visit or a revealed solution. Use only
 * records that belong to the current problem edition and active profile. */
export function studyProgress(db:Pick<Vault,'entry'|'get'>,course?:string){
  return courses.filter(c=>!course||c.id===course).flatMap(c=>{
    let decisions=0,passedOver=0
    let tried=0,first=0,assignments=0,at=-1,back='',label=''
    let revision='',reviewName='',older=0,previousLink='',lastEarlier=-1
    function includeOld(slot:string,former:string[]|undefined,target:string){
      const records=previous(db,slot,former)
      if(!records.length)return
      older+=records.length
      if(records[0].at>lastEarlier){lastEarlier=records[0].at;previousLink=target}
      if(records[0].at>at){at=records[0].at;back=target;label='work from an earlier edition'}
    }
    const check=readiness.find(row=>row.course===c.id)
    let sampled=0,skipped=0,followed=0
    if(check)for(const i of check.skills.keys()){
      for(const stage of ['initial','followup'] as const){
        const answer=db.entry<Response>(entryKey(check,i,stage,'answer'))
        const draft=db.entry<Draft>(entryKey(check,i,stage,'draft'))
        const hint=db.entry<boolean>(entryKey(check,i,stage,'hint'))
        if(stage==='followup'&&!db.get(entryKey(check,i,'initial','answer')))continue
        if(answer?.value){
          if(stage==='initial'){sampled++;if(answer.value.skipped)skipped++}
          else if(!answer.value.skipped)followed++
        }
        const opened=answer?.value?answer:
          draft?.value&&(draft.value.entry.trim()||draft.value.confidence)&&draft.at>(hint?.at??-1)?draft:hint
        if(opened?.value&&opened.at>at){
          at=opened.at
          back=entryLink(c.id,i,stage)
          label='Prerequisites · Skill '+(i+1)+(stage==='followup'?' follow-up':'')
        }
      }
    }
    for(const w of weeks){
      if(w.course!==c.id)continue
      const path=href(c.id,w.id)
      const notes=[sheetKey(c.id,w.id,'note'),...earlierSheetKeys(c.id,w.id)].map(key=>db.entry<string>(key))
      const saved=db.entry<boolean>(sheetKey(c.id,w.id,'mark'))
      const reviewedAt=Math.max(...notes.map(n=>n?.value?.trim()?n.at:-1),saved?.value?saved.at:-1)
      if(reviewedAt>at){
        at=reviewedAt
        back=sheetPath(c.id,w.id)
        label='Week '+w.id+' · Study sheet'
      }
      const formula=deriveAt(c.id,w.id)
      if(formula){
        const progress=formulaProgress(db,formula)
        if(progress.at>at){
          at=progress.at
          back=progress.path
          label='Week '+w.id+' · '+formula.title
        }
      }
      const tutorial=guidedAt(c.id,w.id)
      if(tutorial){
        const result=exampleProgress(db,tutorial)
        decisions+=result.tried
        passedOver+=result.skipped
        if(result.at>at){
          at=result.at
          back=path+'#'+exampleId(tutorial.example)
          label='Week '+w.id+' · Guided example'
        }
      }
      const assignment=db.entry<string>(workbookKey(c.id,w.id,'notes'))
      const earlier=db.entry<Copy>(copyKey(w))
      const changed=Math.max(assignment?.value?.trim()?assignment.at:-1,earlier?.value?.text.trim()?earlier.at:-1)
      if(changed>=0){
        assignments++
        if(changed>at){
          at=changed
          back=path+'#assignment'
          label='Week '+w.id+' · Assignment'
        }
      }
      for(const index of w.problems.keys()){
        if(w.former?.[index+1])includeOld(problemKey(w,index),w.former[index+1],path+'#problem-'+(index+1))
        const entry=practiceEntry(db,problemKey(w,index))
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
      for(const n of [1,2] as const){
        const locked=db.entry<{text:string}>(labKey(row,`release${n}`))
        const draft=db.entry<string>(labKey(row,`forecast${n}`))
        const current=locked?.value?locked:draft?.value?.trim()?draft:undefined
        if(current&&current.at>at){
          at=current.at
          back=path+'#forecast'
          label=title+(locked?.value?' comparison':' forecast')
        }
      }
      for(let i=1;i<=row.tasks;i++){
        if(row.former?.[i])includeOld(labKey(row,`q${i}`),row.former[i],path+'#problem-'+i)
        const e=practiceEntry(db,labKey(row,`q${i}`))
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
    for(const live of extended){
      if(live.course!==c.id)continue
      const {editions,stages}=caseProgress(db,live)
      const name='Week '+live.week+' · Extended problem'
      const address=(row:typeof live)=>editions.length>1?copyUrl(row):caseUrl(row)
      for(const {part,checked,independent:earned,review} of stages){
        if(checked)parts++
        if(earned)independent++
        if(review&&!revision){
          revision=address(review)+'#'+part
          reviewName=name+' '+(part==='main'?'A':'B')
        }
      }
      for(const row of editions){
        const url=address(row)
        const plan=db.entry<string>(caseKey(row,'plan'))
        if(plan?.value?.trim()&&plan.at>at){
          at=plan.at
          back=url+'#plan'
          label=name+' · Plan'
        }
        for(const {part} of stages){
          const record=db.entry<StageWork>(caseKey(row,part)),work=record?.value
          if(!record||!work)continue
          if((work.first||work.argument.trim()||work.entries.some(v=>v.trim())||work.viewed||work.hints.some(Boolean))&&record.at>at){
            at=record.at
            back=url+'#'+part
            label=name+' '+(part==='main'?'A':'B')
          }
        }
      }
    }
    let paired=0,pairedFirst=0
    for(const pair of pairedProblems){
      if(pair.to!==c.id)continue
      const progress=connectionProgress(db,pair)
      paired+=progress.checked
      pairedFirst+=progress.first
      const {recent}=progress
      if(recent.at>at){
        at=recent.at
        back=progress.position
        label=recent.row.title+' · Problem '+(recent.latest+1)
      }
    }
    return back?[{c,paired,pairedFirst,older,previousLink,decisions,passedOver,sampled,skipped,followed,tried,first,assignments,labFirst,labTried,reports,parts,independent,at,back,label,revision,reviewName}]:[]
  }).sort((a,b)=>b.at-a.at)
}
export function StudyRecord({course}:{course?:string}){
  const db=useVault()
  const started=studyProgress(db,course)
  if(!started.length)return null
  return <section className="stack head-rule" aria-labelledby="study-record-title">
    <h2 id="study-record-title">Your coursework</h2>
    <Reminder course={course}/>
    {started.map(({c,paired,pairedFirst,older,previousLink,decisions,passedOver,sampled,skipped,followed,tried,first,assignments,labFirst,labTried,reports,parts,independent,back,label,revision,reviewName})=><div key={c.id} className="stack-tight">
      {!course&&<h3><Link href={href(c.id)}>{c.title}</Link></h3>}
      {older>0&&<small>Earlier editions · {older} saved {older===1?'record':'records'}{previousLink!==back&&<> · <Link href={previousLink}>View most recent</Link></>}</small>}
      {sampled>0&&<small>Prerequisites · {sampled} of 3 recorded · {skipped} skipped · {followed} follow-ups tried</small>}
      <small>{tried} {tried===1?'problem':'problems'} tried · {first} correct on the first try without help · {assignments} {assignments===1?'assignment':'assignments'} started</small>
      {(decisions+passedOver>0)&&<small>Guided examples · {decisions} {decisions===1?'decision':'decisions'} tried · {passedOver} skipped</small>}
      {(labTried>0||reports>0)&&<small>Investigations · {labTried} tried · {labFirst} correct on the first try without help · {reports} {reports===1?'report':'reports'} started</small>}
      {paired>0&&<small>Across courses · {paired} checked · {pairedFirst} correct on the first try without help</small>}
      {parts>0&&<small>Extended problems · {parts} {parts===1?'part':'parts'} checked · {independent} fully correct on the first try without help</small>}
      <div className="actions"><Link href={back}>Return to {label} <ArrowUpRight size={16}/></Link>
        {!course&&<Link href={recordPath(c.id)} aria-label={c.title+' course record'}>Course record</Link>}
        {revision&&revision!==back&&<Link href={revision}>Revisit {reviewName}</Link>}</div>
    </div>)}
    {started.some(r=>r.revision&&r.revision!==r.back)&&<small>Revisit a problem you first missed or solved with help. Corrections keep the original attempt on record.</small>}
  </section>
}
