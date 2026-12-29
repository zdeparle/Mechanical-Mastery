import {useState} from 'react'
import {blueprint,purposeLabel} from '../bank/blueprint'
import type {Purpose} from '../bank/types'
import {compareSubmission} from '../core/attemptComparison'
import {levelName,timeEstimate} from '../core/practice'
import {Link,shortDate} from '../core/route'
import {attempted} from '../core/study'
import type {Submission,Book} from '../core/study'
import {useVault} from '../core/vault'
import {titleFor} from '../course/catalog'

export const purposes:Purpose[]=['concept','calculation','model','interpretation']
const describe={
  recovered:'Correct this time',
  holding:'Correct on both attempts',
  revisit:'Correct on the earlier attempt only',
  unresolved:'Missed or partial both times'
}

function Retake({report,book}:{report:Submission,book:Book}){
  const submissions=useVault().list<Submission>('submit:').map(e=>e.value!)
  const comparison=compareSubmission(report,submissions,book)
  if(!comparison)return <p className="caption">A second attempt on form {report.form} with the same time allowance can show which decisions changed. We compare only fresh questions with the same task and response format.</p>
  const {earlier,pairs,counts,excluded}=comparison
  return <section className="stack-tight head-rule">
    <h3>What changed on this form?</h3>
    <p>Compared with <Link href={'/session/'+earlier.id}>form {earlier.form} on {shortDate(earlier.at)}</Link>. {pairs.length} of {report.rows.length} question pairs qualify.</p>
    <p>Both responses must be first attempts on different problems of the same type and difficulty, without help or a marked guess. A planned retake can cover familiar ground, so these counts alone cannot show retention.</p>
    {pairs.length>0&&<>
      <p><strong>{counts.recovered} newly correct · {counts.holding} correct both times</strong></p>
      <p>{counts.revisit} correct only before · {counts.unresolved} missed or partial both times.</p>
      <div>{pairs.map(({after,change,index})=><Link key={after.id} className="ruled-row" href={'/progress/'+after.item.skill}>
        <span>{index+1} · {titleFor(after.item.skill)}<small>{describe[change]}</small></span>
        <small>Evidence</small></Link>)}</div>
    </>}
    {pairs.length<report.rows.length&&<small>Left out · {[
      excluded.omission?excluded.omission+' missing or incomplete':'',
      excluded.structure?excluded.structure+' changed in format, demand or version':'',
      excluded.support?excluded.support+' with help, a retry or a guess':'',
      excluded.repeat?excluded.repeat+' repeated or previously seen':''
    ].filter(Boolean).join(' · ')}</small>}
  </section>
}

export function PaperAnalysis({report,book,select}:{report:Submission,book:Book,select:(purpose:Purpose)=>void}){
  const [open,expand]=useState(false)
  const {rows}=report
  const profile=blueprint(rows.map(r=>r.item))
  const known=Object.values(profile.purpose).reduce((a,n)=>a+n,0)
  const demand=([1,2,3] as const).map(d=>profile.difficulty[d]+' '+levelName(d).toLowerCase())
  return <div className="stack">
    <button className="link" type="button" aria-expanded={open} aria-controls="test-breakdown" onClick={()=>expand(!open)}>{open?'Close breakdown':'Compare question types and attempts'}</button>
    <div hidden={!open} id="test-breakdown">{open&&<div className="stack">
      <section className="stack-tight">
        <h2 className="subhead">Which decisions held up?</h2>
        <p>Choose a row to see those questions. The counts distinguish a complete answer from a correct one. Partial credit still counts toward the test score.</p>
        <div>{purposes.filter(k=>profile.purpose[k]>0).map(k=>{
          const group=rows.filter(r=>r.item.purpose===k)
          const correct=group.filter(a=>a.grade.correct).length
          const tried=group.filter(attempted).length
          return <button type="button" key={k} className="ruled-row" onClick={()=>select(k)}>
            <span>{purposeLabel(k)}<small>{tried} of {group.length} answered</small></span>
            <strong>{correct} correct</strong>
          </button>
        })}</div>
        {known!==rows.length&&<small>{rows.length-known} older questions have no recorded task type.</small>}
        <p className="caption">{demand.join(' · ')}. {profile.data} with data tables or plots. {profile.numeric} with numeric or vector answers.</p>
        <p className="caption">Estimated first pass · {timeEstimate(profile.seconds)}. This estimate includes reading and entering an answer. Take the time you need for corrections.</p>
      </section>
      <Retake report={report} book={book}/>
    </div>}</div>
  </div>
}
