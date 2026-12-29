import {useState} from 'react'
import {TransferOption} from './Transfer'
import {reviewLabel} from '../core/transfer'
import {taskName,todayRoute,type Today} from '../core/daily'
import {ArrowRight,Check} from 'lucide-react'
import {Link,go,shortDate,safeRoute} from '../core/route'
import {useVault,useSaved,vault} from '../core/vault'
import {useBook,historyRows} from '../core/shelf'
import type {BuildReview,SavedRun} from '../core/shelf'
import {calendarLabel,attempted,reviewList,summary,unaided} from '../core/study'
import type {Attempt,Bookmark,Evidence} from '../core/study'
import {chapters,skills,titleFor} from '../course/catalog'
import {Action,Back,Fold,Tag} from '../ui/base'
import type {Note} from '../ui/base'
import {ReviewItem,statusText} from '../ui/problem'
import {RunIndex} from './Lab'
import {ResultList,InProgress} from './Practice'
import {startSheet} from '../core/cards'
import type {Slot} from '../bank'
import {answerText,setupLabel} from '../bank'
import {RepairProbe} from './Coach'
import {Select} from '../ui/controls'

function SkillEvidence({e}:{e:Evidence}){
  const id=e.skill,worked=e.rows.filter(r=>attempted(r)).length
  const help=new Set(e.rows.filter(r=>r.hints||r.reveal).map(r=>r.question))
  const retries=e.rows.filter(r=>attempted(r)&&r.try>1)
  const confirmed=e.eligible.find(r=>r.at===e.retained&&e.newApplications.includes(r))
  const delayed=e.delayed.filter(r=>e.newApplications.includes(r))
  return <div className="page narrow flow problem">
    <Back href="/progress">Progress</Back>
    <Tag>{id.replace('-','.')} / {e.state}</Tag><h1>{titleFor(id)}</h1>
    <p className="lead">{e.independent!==undefined?'You solved at least two different kinds of problem independently, including an application.':!e.families.length?'There’s no independent success recorded yet.':!e.application?'Next, try an application without help.':'Try a different type of problem without help.'}</p>
    <TransferOption skill={e}/>
    {e.future.length>0&&<p className="inkline">Some saved responses are dated later than this device’s clock. We’ve kept them and left them out of today’s skill evidence. Check your date and time settings.</p>}
    <div className="stack-tight">
      {e.independent!==undefined&&<p>Independent since {shortDate(e.independent)}.</p>}
      {e.retained!==undefined?<p>Retained on {shortDate(e.retained)} after an unfamiliar application in a later session.{confirmed?.item.slot==='transfer'?' You solved “'+setupLabel(confirmed.item)+'” without help.':''}</p>:e.independent!==undefined&&<p>To confirm retention, solve a problem in an unfamiliar setup without help, in a new session at least seven days after reaching independence.</p>}
      {e.dueDay!==undefined&&<p>{e.due?'Review due':'Next review'} · {calendarLabel(e.dueDay)}</p>}
      {e.checkAgain&&<p className="inkline">You {e.checkAgain.confidence==='guess'?'marked your answer as a guess':'used help'} during recall. Try another problem unaided at your next check. The review interval stays the same.</p>}
      {e.repair&&<p className="inkline">A recent response suggests another check would help. Your earlier evidence still counts.</p>}
    </div>
    <div className="actions"><Action href={(e.repair?'/repair/':e.rows.length?'/review/':'/quiz/')+id}>{e.repair?'Check that step':'Test myself'}</Action><Link href={'/lesson/'+id}>Open lesson</Link><Link href={'/lab/'+id}>Try the lab</Link><Link href={'/practice/fault?case=s'+id}>Diagnose a fault</Link></div>
    <section className="stack head-rule">
      <h2>Behind the result</h2>
      <p>{worked} graded {worked===1?'response':'responses'}. {e.eligible.length} fresh, correct first {e.eligible.length===1?'attempt':'attempts'} across {e.families.length} problem {e.families.length===1?'family':'families'} without help.</p>
      <dl className="evidence-counts">
        <div className="ruled-row"><dt>Guided activities</dt><dd>{e.exposures.length}</dd></div>
        <div className="ruled-row"><dt>Problems with hints or solutions</dt><dd>{help.size}</dd></div>
        <div className="ruled-row"><dt>Retries</dt><dd>{retries.length}</dd></div>
        <div className="ruled-row"><dt>New applications after a week</dt><dd>{delayed.length?delayed.filter(unaided).length+' of '+delayed.length+' correct':'None yet'}</dd></div>
      </dl>
      <p className="caption">Changing one number can give you a fresh calculation. To show transfer, the task must also change the machine, the decision or the way the information is presented.</p>
      <div>{e.rows.toReversed().filter(a=>attempted(a)||a.reveal).map(a=><Fold key={a.id} title={shortDate(a.at)+' · '+statusText(a)+' · '+(e.eligible.some(r=>a.id===r.id)?'Independent evidence':'Practice')}>
        <ReviewItem a={a}/><small>Case {a.item.id} · v{a.item.version} · {a.item.form} / {a.item.seed}</small>
      </Fold>)}</div>
    </section>
  </div>
}
type Portfolio={id:string,project:string,title:string,route:string,pass:boolean,summary:string}
export function Shelf(){
  const db=useVault()
  const designs=db.list<BuildReview>('design:')
  const projects=db.list<Portfolio>('portfolio:')
  const runs=db.list<SavedRun>('run:').map(row=>row.value!)
  const earned=runs.filter(r=>r.success&&r.skill==='06-03')
  return <section className="stack head-rule"><h2>Project shelf</h2>
    {!projects.length&&!designs.length&&!earned.length&&<p>Save your first design to replay it here. Keep a failed run too, so you can see what fixed it.</p>}
    {earned.length>0&&<Link href={'/lab/06-03?run='+earned[0].id}>Night shoot · Replay the shot</Link>}
    {projects.map(({value:v,at,key})=>v&&safeRoute(v.route)&&<div className="stack-tight" key={key}>
      <Link className="ruled-row" href={v.route}><span>{v.title}<small>{shortDate(at)} · {v.pass?'Meets the brief':'Needs revision'}</small><small>{v.summary}</small></span><ArrowRight size={18}/></Link>
      <div className="actions">
        <Link className="link" href={v.route+'&at=decision#project-replay'}>Replay the decision</Link>
        <Link className="link" href={v.route+'&compare=first#project-comparison'}>Compare with the first design</Link>
      </div>
    </div>)}
    {designs.map(({value:d,key,at})=>d&&<Fold key={key} title={d.title+' / '+(d.passed?'Meets brief':'Needs revision')}>
      <p className="fine">{shortDate(at)} · {d.twist?'Changed requirement':'Original brief'}</p>
      {d.assessment&&<p>{[d.assessment.comparison,d.assessment.calculation,d.assessment.tested].filter(Boolean).length} of 3 decisions supported by the evidence{d.assessment.supported?' · Used guidance':''}.</p>}
      {d.decision&&<p>{d.decision}</p>}{d.evidence&&<p>{d.evidence}</p>}
      {d.assumption&&<p>{d.assumption}</p>}{d.test&&<p>{d.test}</p>}
      <div className="actions">
        <Link href={'/challenge/'+d.skill+'?design='+d.id+'#design-replay'}>Replay design</Link>
        {designs.some(other=>other.value?.skill===d.skill&&other.value.id!==d.id&&other.at<=at)&&
          <Link href={'/challenge/'+d.skill+'?design='+d.id+'&compare=first#design-comparison'}>Compare with the first design</Link>}
        <Link href={'/lab/'+d.skill+'?run='+d.run}>Open in the lab</Link>
        <Link href={'/challenge/'+d.skill}>Review the brief</Link>
      </div>
    </Fold>)}
    <Link href="/projects">See design projects</Link>
  </section>
}
const rate=(r:{n:number,correct:number})=>r.n?r.correct+' of '+r.n:'No attempts'
export function Progress({id}:{id:string}){
  const book=useBook()
  const [filter,set]=useState('all')
  if(id)return <SkillEvidence e={book[id]}/>
  const m=summary(book),due=reviewList(book,48)
  const touched=Object.values(book).filter(e=>e.last)
  return <div className="page flow">
    <Tag>Progress / Your evidence</Tag>
    <h1>{!touched.length?'Your first check awaits':m.independent?m.independent+' independent '+(m.independent===1?'skill':'skills'):'In progress'}</h1>
    <div className="split">
      <div className="flow">
        <section className="head-rule stack"><h2>What can I do unaided?</h2>
          {touched.length?<><p>{m.independent} of {skills.length} skills demonstrated independently. {m.retained} confirmed in a later session at least a week afterward.</p>
            <div>
              <div className="ruled-row"><span>First attempts</span><b>{rate(m.first)}</b></div>
              <div className="ruled-row"><span>At least seven days later</span><b>{rate(m.delayed)}</b></div>
              <div className="ruled-row"><span>Transfer problems</span><b>{rate(m.transfer)}</b></div>
              <div className="ruled-row"><span>Unfamiliar applications after a week</span><b>{rate(m.novel)}</b></div>
            </div>
            <p className="caption">Each row shows correct unaided answers out of fresh first attempts. A single answer can appear in more than one row. Guesses cannot establish independence.</p>
            {(m.assisted>0||m.retries>0)&&<p>You used hints or solutions on {m.assisted} {m.assisted===1?'problem':'problems'} and submitted {m.retries} {m.retries===1?'retry':'retries'}. These count as practice.</p>}
          </>:<><p>Try a few problems to see which skills you can use without hints. No prior knowledge is assumed.</p><Action href="/placement">Choose a starting point</Action></>}
          <Fold title="How these decisions work"><p>Reading, watching and exploring count as exposure. Solving two different problem families correctly on the first try without support earns independence if at least one is an application.</p>
            <p>Retention requires a new application in another session at least seven days later. Reviews begin roughly 1, 3, 7, 14 and 30 days after independence. A miss schedules an earlier check. Skipped days leave the record intact.</p>
          </Fold>
        </section>
        <section className="head-rule stack">
          <h2>What needs another look?</h2>
          {due.length?<div>{due.map(r=><Link key={r.skill} className="ruled-row" href={'/review/'+r.skill}><span>{titleFor(r.skill)}<small>{reviewLabel(r)} · {calendarLabel(r.dueDay!)}</small></span><ArrowRight size={16}/></Link>)}</div>:<p>Nothing due today.</p>}
          <p>{m.missed?m.recovered+' of '+m.missed+' skills with a miss later had a fresh, independent success.':'There are no missed first attempts to revisit yet.'}</p>
          {m.patterns>0&&<p>Responses on {m.patterns} skills fit repeated error patterns. A short prerequisite check can help narrow down what happened.</p>}
          <Link href="/mistakes">Mistake notebook</Link>
        </section>
        <InProgress/><ResultList/>
        <Shelf/><RunIndex/>
      </div>
      <section className="head-rule stack"><h2>By skill</h2>
        <Select label="Filter evidence" value={filter} set={set} options={[[ 'all','All'],['studied','Started'],['ready','Independent']]}/>
        {filter!=='all'&&!(filter==='ready'?m.independent:touched.length)&&<p>No matching skills yet.</p>}
        {chapters.map(c=>{
          const matches=c.lessons.filter(s=>filter==='all'||(filter==='ready'?book[s.id].independent!==undefined:!!book[s.id].last))
          return matches.length>0&&<section className="stack-tight" key={c.id}><h3>{c.name}</h3>
            <div>{matches.map(s=>{
              const e=book[s.id]
              return <Link className="ruled-row" href={'/progress/'+s.id} key={s.id}><span>{s.title}<small>{e.state}{e.due?' · Due':''}{e.last?' · '+shortDate(e.last):''}</small></span>{e.retained?<Check/>:<ArrowRight size={17}/>}</Link>
            })}</div>
          </section>
        })}
      </section>
    </div>
  </div>
}
function Mistake({a,e}:{a:Attempt,e:Evidence}){
  const [opened,show]=useState(false)
  const [resolved,set]=useSaved('resolved:'+a.id,false)
  const [reason,note]=useSaved('mistake-note:'+a.id,'')
  const [error,warn]=useState('')
  const retry=async()=>{
    const it=a.item
    const slot:Slot=['test1','test2','exam','diagnostic','transfer'].includes(it.slot)?'mixed':it.slot
    try{
      const sheet=await startSheet({kind:'repair',minutes:3,title:titleFor(it.skill),items:[{skill:it.skill,slot}],timed:false,form:it.form==='A'?'B':'A'})
      go('/session/'+sheet.id)
    }catch{warn('The question could not load. Please try again.')}
  }
  const after=e.eligible.find(r=>r.at>a.at)
  return <Fold title={shortDate(a.at)+' · '+titleFor(a.item.skill)+' / '+(resolved?'Marked resolved':after?'Later success':'Revisit')} whenOpened={()=>show(true)}>
    {opened&&<><ReviewItem a={a}/>
    <RepairProbe attempt={a}/></>}
    {a.grade.pattern&&e.patterns.includes(a.grade.pattern)&&<p className="inkline">Your response on another problem followed the same pattern. Try the comparison above to see which step needs attention.</p>}
    <label className="field">What would you check next time?<textarea maxLength={2000} rows={3} value={reason} onChange={e=>note(e.target.value)}/></label>
    {after&&<p>Independent success on a fresh case · {shortDate(after.at)}</p>}
    <div className="actions"><button className="primary" onClick={retry}>Try again</button>
      <Link href={'/lesson/'+a.item.skill+'?step=explain'}>Show the governing idea</Link>
      <button className="link" onClick={()=>set(!resolved)}>{resolved?'Reopen':'I’ve resolved this'}</button>
    </div>{error&&<p role="alert">{error}</p>}
  </Fold>
}
export function Mistakes(){
  const db=useVault(),book=useBook()
  const [showAll,choose]=useState(false)
  const all=historyRows().filter(a=>attempted(a)&&!a.grade.correct).toReversed()
  const rows=all.filter(r=>showAll||!db.get('resolved:'+r.id))
  return <div className="page narrow flow problem">
    <Back href="/practice">Practice</Back><Tag>Field notes</Tag><h1>Mistake notebook</h1>
    <p>Each entry keeps the exact case and your answer. Marking one resolved tidies the notebook. A fresh problem checks the skill.</p>
    <label className="row"><input type="checkbox" checked={showAll} onChange={e=>choose(e.target.checked)}/>Include resolved entries</label>
    {rows.length?<div>{rows.map(a=><Mistake key={a.id} a={a} e={book[a.item.skill]}/>)}</div>:<p>{all.length?'All your mistakes are marked resolved.':'No mistakes recorded yet.'} <Link href="/practice">Try a problem</Link></p>}
  </div>
}
export function Notebook(){
  const db=useVault()
  const [q,set]=useState('')
  const match=(...s:string[])=>s.join(' ').toLowerCase().includes(q.toLowerCase().trim())
  const notes=db.list<Note>('note:').filter(s=>s.value?.text?.trim()&&match(s.value.title,s.value.text))
  const reflections=db.list<string>('reflection:').filter(s=>s.value?.trim()&&match(s.value,titleFor(s.key.split(':')[1])))
  const sessions=db.list<Today>('agenda:').map(e=>e.value!).filter(p=>match(p.trial.note,...p.tasks.map(taskName)))
  const clips=db.list<Bookmark>('clip:').concat(db.list<Bookmark>('bookmark:')).filter(s=>s.value&&match(s.value.title))
  return <div className="page flow"><Tag>Notebook</Tag><h1>Notes & clips</h1>
    <label className="line-search"><input type="search" placeholder="Look through your notes" aria-label="Filter your notes" value={q} onChange={e=>set(e.target.value)}/></label>
    <div className="split">
      <section className="stack head-rule"><h2>Field notes</h2>
        {!notes.length&&!reflections.length&&<p>{q?'No matching notes.':'Open the notebook icon on a lesson or in the lab to make a note.'}</p>}
        {notes.map(({key,value:v,at})=>v&&<Fold key={key} title={shortDate(at)+' · '+v.title}>
          <label className="field">Edit note<textarea value={v.text} maxLength={6000} rows={5} onChange={e=>db.put(key,{...v,text:e.target.value})}/></label>
          {safeRoute(v.route)&&<Link href={v.route}>Open the original page</Link>}</Fold>)}
        {reflections.map(({key,value:v})=><Fold key={key} title={'Reflection · '+titleFor(key.split(':')[1])}><p>{v}</p><Link href={'/lesson/'+key.split(':')[1]+'?step=reflect'}>Return to the experiment</Link></Fold>)}
        <Link href="/mistakes">Open the mistake notebook</Link>
        {sessions.length>0&&<section className="head-rule stack"><h2>Study sessions</h2>
          <div>{sessions.map(p=><Link key={p.id} className="ruled-row" href={todayRoute(p.id)}><span>
            <small>{shortDate(p.created)} · {p.minutes} min · {p.finished?'Review':'Continue'}</small>
            {titleFor(p.tasks.find(t=>t.kind==='trial')!.skills[0])}
            {p.trial.note&&<small>{p.trial.note}</small>}</span><ArrowRight size={16}/></Link>)}</div>
        </section>}
      </section>
      <div className="flow"><section className="stack head-rule"><h2>Clips & bookmarks</h2>
        {!clips.length&&<p>{q?'No matches.':'Bookmark a page to return here, or save a scene from a film.'}</p>}
        {clips.map(({value:v,key})=>v&&safeRoute(v.route)&&<div key={key} className="ruled-row"><Link href={v.route}>{v.title}</Link>
          <button className="link" onClick={()=>db.put(key,null)}>Remove</button></div>)}
      </section>
      <RunIndex/></div>
    </div>
  </div>
}
