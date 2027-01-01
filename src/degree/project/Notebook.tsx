import {useState} from 'react'
import {ArrowRight,Download} from 'lucide-react'
import {Action,Back,Fold,Tag} from '../../ui/base'
import {Link,go,shortDate,useRoute} from '../../core/route'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {href} from '../catalog'
import {labUrl} from '../labs/record'
import {workbookKey} from '../mark'
import {PrintBlank} from '../Worksheet'
import {ReferenceSheet,Requirements} from './Requirements'
import {buildAt,builds,designUrl,requirements,selection,type Build,type Selection} from './brief'
import {checkClaim,claims,compare,decisionKey,evidenceKey,fields,noDecision,noDefense,noEvidence,outcome,
  type Claim,type Decision,type Defense,type Evidence} from './evidence'
import {defensePrompts,exportNotebook,logRows,readBoard,timeline} from './log'
import {articles,path as drive} from './assembly/record'
import './project.css'

type Log=ReturnType<typeof logRows>
type Board=ReturnType<typeof readBoard>

function BlankReview(){
  return <article className="study-print design-paper">
    <ReferenceSheet/>
    <div className="design-page">
      <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Senior design / Evidence</span></div>
      <h1>Review one configuration</h1>
      <p>Revision, reviewer and date. Give a source, condition and disposition for each row.</p>
      <div className="study-print-lines"><i/></div>
      {requirements.map(r=><section key={r.id}>
        <h2>{r.id} · {r.title}</h2>
        <p>{r.question}</p>
        <div className="study-print-lines"><i/><i/></div>
      </section>)}
    </div>
    <div className="design-page">
      <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Senior design / Decision</span></div>
      <h1>Defend the recommendation</h1>
      <p>Carry the controlling result and the largest remaining uncertainty into your decision.</p>
      {Object.values(defensePrompts).map(q=><section key={q}>
        <h2>{q}</h2><div className="study-print-lines">{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
      </section>)}
    </div>
  </article>
}

function WeekLog({s,rows}:{s:Selection,rows:Log}){
  const w=rows[s.step-1]
  const [d,save]=useSaved(decisionKey(w.course,w.week),noDecision)
  const [notes,edit]=useSaved(workbookKey(w.course,w.week,'notes'),'')
  const [query,find]=useState('')
  const update=(change:Partial<Decision>)=>save(current=>({...current,...change}))
  const matches=rows.filter(r=>{
    const lookup=[r.title,r.prompt,r.study.title,r.citation,r.study.record,r.assignment,r.prediction,...r.forecasts.map(f=>f.text),r.report,r.decision.version,r.decision.decision,r.decision.basis,r.decision.next,
      ...requirements.filter((_,i)=>r.decision.tags[i]==='1').map(r=>r.id+' '+r.title)]
    return lookup.join(' ').toLowerCase().includes(query.toLowerCase().trim())
  })
  function change(step:number){go(designUrl({...s,step,build:buildAt(step)},'entry'))}
  const url=(step:number)=>designUrl({...s,step,build:buildAt(step)},'entry')
  return <section id="entry" className="stack head-rule">
    <Tag>01 / Decision log</Tag>
    <h2>{w.title}</h2>
    <label className="field">Project week
      <select value={s.step} onChange={e=>change(Number(e.target.value))}>
        {rows.map(r=><option key={r.step} value={r.step}>Term {r.term} · {r.week} · {r.title}</option>)}
      </select>
    </label>
    <div className="actions">
      <Link href={w.path}>Week {w.week} lesson</Link>
      <Link href={w.path+'#assignment'}>Open assignment</Link>
      {w.lab&&<Link href={labUrl(w.lab)}>Open investigation</Link>}
    </div>
    <Fold key={'work-'+s.step} title={notes.trim()?'Read or edit your assignment':'Write in the weekly assignment'}>
      <label className="field">Your work
        <textarea rows={7} value={notes} maxLength={12000} onChange={e=>edit(e.target.value)}/>
      </label>
      <small>Edits here also appear in this week’s take-home assignment.</small>
    </Fold>
    {w.lab&&(w.report?.trim()||w.prediction?.trim()||w.forecasts.length>0)&&<Fold key={'lab-'+s.step} title="Read your investigation notes">
      <div className="stack-tight"><h3>{w.lab.title}</h3>
        <small>The investigation may use a separate article or model. Explain why any result carries over.</small>
        {w.prediction?.trim()&&<p className="notebook-note">{w.prediction}</p>}
        {w.forecasts.map(f=><div key={f.label}><small>{f.label}</small><p className="notebook-note">{f.text}</p></div>)}
        {w.report?.trim()&&<p className="notebook-note">{w.report}</p>}
      </div>
    </Fold>}
    <div className="sheet stack">
      <div className="between"><span className="mini">Term {w.term} / Week {w.week}</span>
        {w.at&&w.started&&<small>Edited {shortDate(w.at)}</small>}</div>
      <h3>{w.prompt}</h3>
      <div className="inkline stack-tight">
        <small>{w.citation}</small>
        <Link href={w.designPath}>{w.study.title}</Link>
        <p>{w.study.record}</p>
      </div>
      <label className="field">Revision or concept
        <input type="text" value={d.version} maxLength={80} onChange={e=>update({version:e.target.value})}/>
      </label>
      <label className="field">Your decision
        <textarea rows={3} maxLength={2200} value={d.decision} onChange={e=>update({decision:e.target.value})}/>
      </label>
      <label className="field">Evidence and assumptions
        <textarea rows={4} maxLength={2500} value={d.basis} onChange={e=>update({basis:e.target.value})}/>
      </label>
      <label className="field">What would make you reconsider?
        <textarea rows={2} maxLength={1500} value={d.next} onChange={e=>update({next:e.target.value})}/>
      </label>
      <fieldset className="design-tags">
        <legend>Link this decision to requirements</legend>
        {requirements.map((r,i)=><label key={r.id}>
          <input type="checkbox" checked={d.tags[i]==='1'} onChange={e=>{
            const state=e.target.checked?'1':'0'
            save(current=>({...current,tags:current.tags.slice(0,i)+state+current.tags.slice(i+1)}))
          }}/>
          <span>{r.id} · {r.title}</span>
        </label>)}
      </fieldset>
    </div>
    <div className="actions">
      {w.step>1&&<Link href={url(w.step-1)}>Previous project week</Link>}
      {w.step<rows.length&&<Link href={url(w.step+1)}>Next project week</Link>}
      <Link href="#matrix">Review requirements</Link>
    </div>
    <Fold title="Search all 28 project weeks">
      <div className="stack">
        <label className="field">Find a decision, requirement or note
          <input type="search" maxLength={120} value={query} onChange={e=>find(e.target.value)}/>
        </label>
        <small role="status">{matches.length} {matches.length===1?'week':'weeks'} found</small>
        <div>{matches.map(r=><Link className="ruled-row" key={r.step} href={url(r.step)}>
          <span><small>Term {r.term} / Week {r.week}</small>{r.title}
            <small>{[r.assignment.trim()&&'Assignment',r.started&&'Decision log',r.forecasts.length>0&&'Forecast',r.report?.trim()&&'Report'].filter(Boolean).join(' · ')||'No written work yet'}</small>
          </span><ArrowRight size={18} aria-hidden/>
        </Link>)}</div>
      </div>
    </Fold>
  </section>
}

function StatusLine({board}:{board:Board}){
  return <p className="inkline" role="status">{board.supported} supported · {board.failed} failed · {board.open} open or missing · {board.unfinished} unfinished</p>
}
function Index({s,board}:{s:Selection,board:Board}){
  const build=builds.find(b=>b.id===s.build)!
  return <section className="head-rule stack" id="matrix">
    <Tag>02 / Evidence matrix</Tag>
    <h2>Review one configuration</h2>
    <p>Choose the revision that produced the evidence. Changing this selection opens its own seven rows and its own recommendation. The weekly log spans every revision.</p>
    <label className="field">Configuration
      <select value={s.build} onChange={e=>go(designUrl({...s,build:e.target.value as Build},'matrix'))}>
        {builds.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
    </label>
    <small>{build.scope}</small>
    <StatusLine board={board}/>
    <nav aria-label="Choose a requirement">{requirements.map((r,i)=>{
      const item=board.entries[i]
      return <Link key={r.id} className="design-row" aria-current={s.row===r.id?'true':undefined} href={designUrl({...s,row:r.id},'evidence')}>
        <span className="mono">{r.id}</span>
        <span>{r.title}</span>
        <small>{item.claim&&item.issue?'Check entry':claims[item.claim]}</small>
        <ArrowRight size={17} aria-hidden/>
      </Link>
    })}</nav>
    <small>These are your judgments. An observation within a limit can still leave other conditions untested.</small>
  </section>
}

function Detail({s,rows}:{s:Selection,rows:Log}){
  const index=requirements.findIndex(r=>r.id===s.row)
  const r=requirements[index]
  const [e,save]=useSaved(evidenceKey(s.build,r.id),noEvidence)
  const update=(patch:Partial<Evidence>)=>save(current=>({...current,...patch}))
  const linked=rows.filter(w=>w.decision.tags[index]==='1')
  const result=compare(r.id,e)
  const caution=checkClaim(r.id,e)
  return <section className="stack head-rule" id="evidence">
    <Tag>{s.build==='own'?'My design':s.build} / {r.id}</Tag>
    <h2>{r.title}</h2>
    <p className="lead">{r.rule}</p>
    <p>{r.question}</p>
    <div className="actions">
      <Link href={href('capstone2',r.week)}>Review the method</Link>
      {linked.map(w=><Link key={w.step} href={designUrl({...s,step:w.step},'entry')}>Linked decision · T{w.term} W{w.week}</Link>)}
    </div>
    <label className="field">Evidence source
      <input type="text" maxLength={480} placeholder="Revision, trial and record location" value={e.source} onChange={event=>update({source:event.target.value})}/>
    </label>
    <label className="field">Condition or range tested
      <textarea rows={2} maxLength={650} value={e.condition} onChange={event=>update({condition:event.target.value})}/>
    </label>
    <section className="sheet stack">
      <h3>Check one observation</h3>
      <p>Enter the controlling result for this row. A later edit replaces these values. Keep earlier observations and exceptions in the weekly log.</p>
      {r.id==='R1'&&<label className="field">What does the field record show?
        <select value={e.coverage} onChange={event=>update({coverage:event.target.value as Evidence['coverage']})}>
          <option value="">Unverified</option><option value="yes">Complete coverage</option><option value="no">Incomplete coverage</option>
        </select>
      </label>}
      {r.id==='R4'&&<>
        <p>Use elapsed times from the same valid start at rest. Count the later event once. One event definitely past 18 s rules out a pass, even if the other timestamp is missing.</p>
        <label className="design-check"><input type="checkbox" checked={e.coverage==='yes'}
          onChange={event=>update({coverage:event.target.checked?'yes':''})}/>
          <span>The record already reports the time until both events. The separate times stay on file.</span>
        </label>
      </>}
      {r.id==='R5'&&<small>Use temperature differences. Keep the missed peak separate from the two-sided instrument error. Leave the extra rise blank if its upper bound is unknown.</small>}
      {r.id==='R7'&&<small>For a record that ends early with fewer than 36 acceptances, leave the count blank. Enter the elapsed time and partial count under Condition, keep the claim open and request the remaining record. A verified 36th acceptance by the deadline already establishes the minimum.</small>}
      {fields[r.id].map(([key,label,unit])=>{
        const combined=r.id==='R4'&&e.coverage==='yes'
        const input=combined&&key==='value'?'extra':key
        return combined&&key==='second'?null:<label className="field" key={key}>
          {combined&&key==='value'?'Time to both events':label}{unit?' ('+unit+')':''}
          <input type="text" maxLength={100} autoCapitalize="off" spellCheck={false} value={e[input]}
            onChange={event=>update({[input]:event.target.value})}/>
        </label>
      })}
      <div role="status" className="inkline stack-tight" data-comparison={result.kind}>
        <b>{outcome[result.kind]}</b><p>{result.detail}</p>
      </div>
    </section>
    <label className="field">Your disposition for {r.id}
      <select value={e.claim} onChange={event=>update({claim:event.target.value as Claim})}>
        {(Object.keys(claims) as Claim[]).map(id=><option key={id} value={id}>{claims[id]}</option>)}
      </select>
    </label>
    <label className="field">Why does this evidence support that judgment?
      <textarea rows={4} maxLength={2600} value={e.reason} onChange={event=>update({reason:event.target.value})}/>
    </label>
    <label className="field">Next check or reason to reopen
      <textarea rows={2} maxLength={1500} value={e.next} onChange={event=>update({next:event.target.value})}/>
    </label>
    {e.claim&&caution&&<p role="status" className="inkline oxide">{caution}</p>}
    <div className="actions">
      {index<requirements.length-1?<Action href={designUrl({...s,row:requirements[index+1].id},'evidence')}>Next · {requirements[index+1].title}</Action>:<Action href="#defense">Defend your decision</Action>}
      <Link href="#matrix">Back to the matrix</Link>
    </div>
  </section>
}

function Recommendation({s,board}:{s:Selection,board:Board}){
  const [report,save]=useSaved(evidenceKey(s.build,'review'),noDefense)
  const revision=builds.find(b=>b.id===s.build)!
  return <section className="stack head-rule" id="defense">
    <Tag>03 / {revision.name}</Tag>
    <h2>Defend your decision</h2>
    <StatusLine board={board}/>
    <p>Compare the controlling result in each row with its own limit. A successful service block cannot make up for an unreadable revision mark. State the boundary of your claim, even if you recommend withholding release.</p>
    <div className="actions">
      {board.entries.filter(r=>r.issue||r.claim!=='supported').map(({id,claim,issue})=>
        <Link key={id} href={designUrl({...s,row:id},'evidence')}>{id} · {claim&&issue?'Check entry':claims[claim]}</Link>)}
    </div>
    {(Object.keys(defensePrompts) as (keyof Defense)[]).map(key=>
      <label className="field" key={key}>{defensePrompts[key]}
        <textarea rows={key==='recommendation'?6:3} maxLength={key==='recommendation'?4000:2500} value={report[key]}
          onChange={e=>{const value=e.target.value;save(r=>({...r,[key]:value}))}}/>
      </label>)}
    <small>Self-assessed project. No entry here qualifies real equipment, conservation work or physical operation.</small>
    <div className="actions">
      <Link href={href('capstone1','14')+'#assignment'}>Design packet</Link>
      <Link href={href('capstone2','14')+'#assignment'}>Final defense assignment</Link>
    </div>
  </section>
}

export default function Notebook(){
  const db=useVault()
  const s=selection(useRoute().query)
  const rows=logRows(db),board=readBoard(db,s.build)
  const drives=articles(db)
  const assignments=rows.filter(r=>r.assignment.trim()).length
  const started=rows.filter(r=>r.started)
  const reports=rows.filter(r=>r.report?.trim()).length
  const logCount=started.length===1?'1 log entry':started.length+' log entries'
  const narrow=useMedia('(max-width:840px)')
  function download(){
    const file=new Blob([exportNotebook(db)],{type:'text/plain;charset=utf-8'})
    const link=document.createElement('a')
    link.href=URL.createObjectURL(file)
    link.download='my-senior-design-notebook.txt'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  }
  const contents=<>
    <nav className="stack-tight" aria-label="Project sections">
      <span className="mini">Project notebook</span>
      <Link href="#entry">01 · Weekly decisions</Link>
      <Link href="#matrix">02 · Evidence matrix</Link>
      <Link href="#defense">03 · Recommendation</Link>
      <Link href="#assembly">AX · Drive study</Link>
    </nav>
    <div className="stack-tight head-rule">
      <b>{assignments} of {timeline.length} assignments started</b>
      <small>{logCount} · {reports===1?'1 investigation report':reports+' investigation reports'}</small>
      <small>Assignments and reports come from your two design courses. An edit here saves to the same profile.</small>
    </div>
    <nav className="stack-tight head-rule" aria-label="Project milestones">
      <span className="mini">Milestones</span>
      {[[1,'Project charter'],[6,'Concept selection'],[7,'Preliminary review'],[14,'Design review'],[21,'Test readiness'],[25,'Change review'],[28,'Final defense']].map(([n,label])=>{
        const step=Number(n)
        return <Link key={step} href={designUrl({step,build:buildAt(step),row:s.row},'entry')}>{label}</Link>
      })}
    </nav>
    <div className="stack-tight head-rule">
      <Link href="/courses/capstone1">Senior design I</Link>
      <Link href="/courses/capstone2">Senior design II</Link>
    </div>
  </>
  return <article className="page flow degree reader project-notebook">
    <header className="stack">
      <Back href="/courses">All courses</Back>
      <Tag>Senior design / Terms 7 and 8</Tag>
      <h1>The archive <em>scanner</em></h1>
      <p className="lead">Follow one drawing from the tray to the reader. Keep the decisions that shaped the machine and the evidence that could change your mind.</p>
      <div className="actions">
        <button type="button" className="link" onClick={download}><Download size={16} aria-hidden/> Download my notebook</button>
        <PrintBlank><BlankReview/></PrintBlank>
        <Link href="#matrix">Go to evidence</Link>
      </div>
      <small>Download your assignments, investigation notes, decisions and reviews for both terms. Printing gives you a blank review form.</small>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">{narrow?<Fold title={'Project index · '+logCount}>{contents}</Fold>:contents}</aside>
      <div className="steps">
        <Fold title="Read the scanner requirements"><Requirements/></Fold>
        <section id="assembly" className="head-rule stack-tight">
          <Tag>Separate assembly study / AX</Tag>
          <h2>The pulley beyond the bearing</h2>
          <p>Specify the drive, then check it at a higher cable pull. Compare your prediction with one simulated reading. AX results stay separate from D1 and B-series evidence.</p>
          <Link href={drive}>{drives.length?'Continue the drive study':'Choose a scanner drive'}</Link>
          {drives.map(a=><Link key={a.base.id} className="ruled-row" href={a.link}><span>{a.base.id}<small>{a.status}</small></span><ArrowRight size={17} aria-hidden/></Link>)}
        </section>
        <WeekLog s={s} rows={rows}/>
        <Index s={s} board={board}/>
        <Detail s={s} rows={rows}/>
        <Recommendation s={s} board={board}/>
      </div>
    </div>
  </article>
}
