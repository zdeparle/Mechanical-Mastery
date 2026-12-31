import {useState} from 'react'
import {recentSubject,recordPath} from '../degree/record/path'
import {TransferOption} from './Transfer'
import {reviewLabel} from '../core/transfer'
import {taskName,todayRoute,type Today} from '../core/daily'
import {ArrowRight,Check} from 'lucide-react'
import {Link,shortDate,safeRoute} from '../core/route'
import type {Entry} from '../core/records'
import {useVault} from '../core/vault'
import {useBook} from '../core/shelf'
import type {BuildReview,SavedRun} from '../core/shelf'
import {calendarLabel,attempted,reviewList,summary,unaided} from '../core/study'
import type {Bookmark,Evidence} from '../core/study'
import {chapters,skills,titleFor} from '../course/catalog'
import {Action,Back,Fold,Tag} from '../ui/base'
import type {Note} from '../ui/base'
import {ReviewItem,statusText} from '../ui/problem'
import {RunIndex} from './Lab'
import {ResultList,InProgress} from './Practice'
import {setupLabel} from '../bank'
import {casebook,recoverySummary} from '../recovery/cases'
import {pairedAnswers,milestones} from '../core/learningChanges'
import {AnswerHistory,RecentChanges} from './AnswerHistory'
import {Select,useAsync} from '../ui/controls'

function SkillEvidence({e}:{e:Evidence}){
  const id=e.skill,worked=e.rows.filter(r=>attempted(r)).length
  const help=new Set(e.rows.filter(r=>r.hints||r.reveal).map(r=>r.question))
  const retries=e.rows.filter(r=>attempted(r)&&r.try>1)
  const {retained:confirmed}=milestones(e)
  const pairs=pairedAnswers(casebook({[id]:e}))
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
    <AnswerHistory e={e} pairs={pairs}/>
    <section className="stack head-rule">
      <h2>Behind the result</h2>
      <p>{worked} graded {worked===1?'response':'responses'}. {e.eligible.length} fresh, correct first {e.eligible.length===1?'attempt':'attempts'} across {e.families.length} problem {e.families.length===1?'family':'families'} without help.</p>
      <dl className="evidence-counts">
        <div className="ruled-row"><dt>Guided activities</dt><dd>{e.exposures.length}</dd></div>
        <div className="ruled-row"><dt>Problems with hints or solutions</dt><dd>{help.size}</dd></div>
        <div className="ruled-row"><dt>Retries</dt><dd>{retries.length}</dd></div>
        <div className="ruled-row"><dt>New applications after a week</dt><dd>{delayed.length?delayed.filter(unaided).length+' of '+delayed.length+' correct':'None yet'}</dd></div>
      </dl>
      <p className="caption">Changing the numbers in the same setup only counts as fresh work if the result changes too. To show transfer, the task must also change the machine, the decision or the way the information is presented.</p>
      <p className="caption">The review clock uses the day you first saw the question. Handing in a saved response a week later keeps your score but cannot show a week of recall.</p>
      <div>{e.rows.toReversed().filter(a=>attempted(a)||a.reveal).map(a=><Fold key={a.id} title={shortDate(a.at)+' · '+statusText(a)+' · '+(e.eligible.some(r=>a.id===r.id)?'Independent evidence':'Practice')}>
        <ReviewItem a={a}/><small>Case {a.item.id} · v{a.item.version} · {a.item.form} / {a.item.seed}</small>
      </Fold>)}</div>
    </section>
  </div>
}
function SavedProjects({entries}:{entries:Entry[]}){
  const {value:reader,error,retry}=useAsync('portfolio',()=>import('../projects/Shelf'))
  if(error)return <><h2>Project shelf</h2>
    <p role="status">The project models could not load. Your saved reviews are still here.</p>
    <button className="secondary" onClick={retry}>Check saved designs again</button>
  </>
  return reader?<><h2>Project shelf</h2><reader.PortfolioShelf entries={entries}/></>
    :<p role="status">Checking saved designs…</p>
}
export function Shelf(){
  const db=useVault()
  const designs=db.list<BuildReview>('design:')
  const projects=db.list('portfolio:')
  const runs=db.list<SavedRun>('run:').map(row=>row.value!)
  const earned=runs.filter(r=>r.success&&r.skill==='06-03')
  return <section className="stack head-rule">
    {projects.length?<SavedProjects entries={projects}/>:<h2>Project shelf</h2>}
    {!projects.length&&!designs.length&&!earned.length&&<p>Save your first design to replay it here. Keep a failed run too, so you can see what fixed it.</p>}
    {earned.length>0&&<Link href={'/lab/06-03?run='+earned[0].id}>Night shoot · Replay the shot</Link>}
    {designs.map(({value:d,key,at})=>d&&<Fold key={key} title={d.title+' / '+(d.passed?'Meets brief':'Needs revision')}>
      <p className="fine">{shortDate(at)} · {d.twist?'Changed requirement':'Original brief'} · As submitted</p>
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
  const db=useVault()
  const [filter,set]=useState('all')
  if(id)return <SkillEvidence e={book[id]}/>
  const course=recentSubject(db)
  const notes=casebook(book)
  const m=summary(book),due=reviewList(book,48),rechecks=recoverySummary(book,notes)
  const touched=Object.values(book).filter(e=>e.last)
  return <div className="page flow">
    <Tag>Progress / Your workshop evidence</Tag>
    <div className="actions">
      {course&&<Link href={recordPath(course.id)} className="link">{course.title} course record</Link>}
      <Link href="/courses#exams" className="link">Course papers and results</Link>
    </div>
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
          {rechecks.missed>0&&<p>{rechecks.checked} of {rechecks.missed} missed first attempts have a later, unaided success on the same step. A single answer can check several entries.</p>}
          {rechecks.repeated>0&&<p><Link href="/mistakes?view=repeated&resolved=1">Compare {rechecks.repeated} entries with a repeated clue</Link>. A short prerequisite check can help narrow down what happened.</p>}
          <Link href="/mistakes">Mistake notebook</Link>
        </section>
        <RecentChanges pairs={pairedAnswers(notes)}/>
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
export {Mistakes} from '../recovery/Mistakes'
export function Notebook(){
  const db=useVault()
  const [q,set]=useState('')
  const match=(...s:string[])=>s.join(' ').toLowerCase().includes(q.toLowerCase().trim())
  const notes=db.list<Note>('note:').filter(s=>s.value?.text?.trim()&&match(s.value.title,s.value.text))
  const reflections=db.list<string>('reflection:').filter(s=>s.value?.trim()&&match(s.value,titleFor(s.key.split(':')[1])))
  const sessions=db.list<Today>('agenda:').map(e=>e.value!).filter(p=>match(p.trial.note,...p.tasks.map(taskName),...p.tasks.flatMap(t=>t.skills.map(titleFor))))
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
        {sessions.length>0&&<section className="head-rule stack"><h2 id="sessions">Study sessions</h2>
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
