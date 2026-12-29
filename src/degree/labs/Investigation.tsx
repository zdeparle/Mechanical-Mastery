import {ArrowRight,ArrowUpRight,Download} from 'lucide-react'
import {lazy,Suspense,useMemo,useEffect} from 'react'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {Link,useRoute,go} from '../../core/route'
import {findCourse,href} from '../catalog'
import {termUrl,progress} from '../term'
import {weeks} from '../editions'
import {investigations} from '../investigations'
import {practiceWork} from '../first'
import {Equation} from '../../ui/formula'
import {Checkpoint,Steps} from '../WeekReader'
import {PrintBlank,PaperProblems} from '../Worksheet'
import {Observations,TableTools} from './Table'
import {FieldLink} from '../field/Launch'
import {labKey,labUrl} from './record'
import {viewAt, type Trial,type Forecast} from './sequence'
import type {Investigation,InvestigationEntry} from './types'
import './lab.css'

type Props={row:InvestigationEntry,lab:Investigation}
type TrialState=ReturnType<typeof viewAt>
type History={replies:(Forecast|undefined)[],earlier:boolean}
const answer=(index:number):1|2=>index===0?1:2
const label=(f:Forecast|undefined)=>f?.text.trim()?f.text:f?'Opened without a written forecast.':'These results were already available in your earlier visit.'
const formatTrial=(t:Trial,f:Forecast|undefined)=>[t.label,t.prompt,label(f),...(t.text?[t.text]:[]),'']

function LabPaper({row,lab,view}:Props&{view:TrialState}){
  const trial=view.pending[0]
  const course=findCourse(row.course)!
  return <article className="study-print lab-paper" data-long={view.trials.length>1||undefined}>
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Investigation / Term {course.term} / Week {row.week}</span></div>
    <p className="study-print-course">{course.title}</p><h1>{row.title}</h1>
    <p>{lab.question}</p>
    <section><h2>Before you look</h2><p>{lab.predict}</p><div className="study-print-lines" aria-hidden="true"><i/><i/></div></section>
    <section><h2>Model and assumptions</h2>
      {lab.context.map((step,i)=><div key={i}>
        <p>{step.text}</p>{step.math&&<Equation value={step.math}/>}
        {step.program&&<pre>{step.program.source}</pre>}
      </div>)}
    </section>
    <section><h2>Synthetic data</h2><p>{lab.record.method}</p>
      {view.pending.some(t=>t.cells.length>0)&&<p>Cells marked … are reserved for a later comparison.</p>}
      <Observations r={view.table} print/>
    </section>
    {view.seen.map(t=>t.text&&<section key={t.id}><h2>{t.label}</h2><p>{t.text}</p></section>)}
    <PaperProblems tasks={view.problems.map(p=>p.task)}/>
    {trial&&<section>
      <p className="study-print-course">Forecast / {course.title} / Week {row.week}</p>
      <h2>{trial.label}</h2>
      <p>{trial.prompt}</p>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:view.trials.length>1||view.problems.filter(p=>p.task).length>2?7:10},(_,i)=><i key={i}/>)}</div>
      <p>{view.reserved.length>0&&<>Held for later · {view.reserved.length===1?'problem':'problems'} {[...view.reserved].sort((a,b)=>a-b).join(', ')}. </>}Open the next trial online, with or without a forecast, then print again for the remaining work.</p>
      <p className="study-print-return">Continue at {labUrl(row)}#forecast</p>
    </section>}
    {view.reportReady&&<section>
      <p className="study-print-course">Report / {course.title} / Week {row.week}</p>
      <h2>{lab.report.title}</h2><p>{lab.report.brief}</p>
      <ol>{lab.report.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i}/>)}</div>
      <p className="study-print-return">Review your work in Mechanical Mastery · {labUrl(row)}</p>
    </section>}
  </article>
}
function Progress({row,view}:{row:InvestigationEntry,view:TrialState}){
  const db=useVault()
  const responses=Array.from({length:row.tasks},(_,i)=>practiceWork(db,labKey(row,`q${i+1}`)))
  const {first,attempted,revise}=progress(responses)
  const next=responses.findIndex((w,i)=>!!view.problems[i].task&&!w?.tries)
  const content=<>
    <div className="stack-tight"><b>{attempted} of {row.tasks} tried</b>
      <small>{first} correct on the first try without help</small>
      {next>=0&&<Link href={'#problem-'+(next+1)}>Try problem {next+1} <ArrowRight size={15}/></Link>}
      {revise>=0&&<Link href={'#problem-'+(revise+1)}>Revisit problem {revise+1}</Link>}
    </div>
    <nav className="stack-tight head-rule" aria-label="In this investigation">
      <Link href="#prediction">Prediction</Link>
      <Link href="#model">Model</Link>
      <Link href="#record">Observations</Link>
      {view.trials.length>0&&<Link href="#forecast">{view.pending.length?'Make a forecast':'Review forecasts'}</Link>}
      <Link href="#problems">Analysis</Link>
      <Link href="#report">Report</Link>
      <Link href="#readings">Further reading</Link>
    </nav>
    <small>Investigation results stay separate from the weekly problem set and course exams.</small>
  </>
  return <aside className="stack head-rule">{useMedia('(max-width:840px)')?
    <Fold title={'Contents · '+attempted+' of '+row.tasks+' tried'}>{content}</Fold>:content}</aside>
}
function LabReport({row,lab,view,replies}:Props&{view:TrialState}&History){
  const [report,save]=useSaved(labKey(row,'report'),'')
  const [review,show]=useSaved(labKey(row,'review'),false)
  const [,mark]=useSaved(labKey(row,'guided'),false)
  const db=useVault()
  const prediction=db.get<string>(labKey(row,'prediction'))
  function download(){
    const lines=[findCourse(row.course)!.title+' · Week '+row.week,row.title,
      'Synthetic data · Mechanical Mastery · '+labUrl(row),'',lab.question,'',lab.predict,prediction||'','']
    for(const [i,t] of view.seen.entries())lines.push(...formatTrial(t,replies[i]))
    for(const [i,q] of lab.tasks.entries()){
      const a=practiceWork(db,labKey(row,`q${i+1}`))?.entry
      const text=a&&q.kind==='choice'?q.options[Number(a)]?.text:a
      lines.push(String(i+1)+'. '+q.prompt,q.kind==='number'?q.label+(q.unit?' ('+q.unit+')':''):'Decision',text??'','')
    }
    lines.push(lab.report.title,lab.report.brief,...lab.report.deliverables,'',report)
    const url=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.download='my-report-'+row.course+'-'+row.week+'.txt'
    a.href=url
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  const a=lab.report
  return <section className="head-rule stack" id="report">
    <Tag>Report / Self-assessed</Tag>
    <h2>{a.title}</h2><p>{a.brief}</p>
    <ol>{a.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
    {prediction?.trim()&&<div className="inkline"><small>Your initial prediction</small><p className="lab-entry">{prediction}</p></div>}
    <div className="field"><label htmlFor="lab-report">Your report</label>
      <textarea id="lab-report" rows={8} maxLength={12000} value={report} onChange={e=>save(e.target.value)}/>
    </div>
    <small>Your work is saved as you type. The text file includes your predictions, current answers and report. It contains no answer key.</small>
    <div className="actions">
      <button type="button" className="link" onClick={download}><Download size={16} aria-hidden/> Download my report</button>
      <button type="button" className="link" aria-expanded={review} onClick={()=>{if(!review)mark(true);show(!review)}}>{review?'Hide report review':'Review my reasoning'}</button>
    </div>
    <small>Opening the review counts as help on questions you haven’t tried yet.</small>
    {review&&<div className="sheet stack"><h3>Compare your reasoning</h3><Steps rows={a.review}/></div>}
  </section>
}
function MakeForecast({row,trial,index}:{row:InvestigationEntry,trial:Trial,index:1|2}){
  const [draft,save]=useSaved(labKey(row,`forecast${index}`),'')
  const [,lock]=useSaved<Forecast|undefined>(labKey(row,`release${index}`),undefined)
  const db=useVault()
  const guided=trial.affected.filter(n=>!practiceWork(db,labKey(row,`q${n}`))?.tries)
  const hasText=!!draft.trim()
  const first=guided[0]
  function reveal(){
    lock(previous=>previous??{text:hasText?draft:''})
    go(labUrl(row)+'#compared-'+index)
  }
  return <section className="sheet stack lab-forecast" aria-labelledby="trial-title">
    <Tag>Make a forecast</Tag>
    <h3 id="trial-title">{trial.label}</h3>
    <p id="forecast-brief">{trial.prompt}</p>
    <div className="field">
      <label htmlFor="forecast-note">Your forecast (optional)</label>
      <textarea rows={4} id="forecast-note" aria-describedby="forecast-brief" maxLength={2400} value={draft} onChange={e=>save(e.target.value)}/>
    </div>
    {first&&<p className="inkline">
      Seeing this evidence gives you help on {guided.length===1?'problem':'problems'} {guided.join(' and ')}.{' '}
      <Link href={'#problem-'+first}>Try problem {first} first</Link>
    </p>}
    <div className="actions">
      <button type="button" className="primary" onClick={reveal}>{hasText?'Save forecast and reveal':'Reveal without a forecast'}</button>
      <Link href="#problems">Go to questions</Link>
    </div>
    <small>Opening this trial keeps your forecast as written. You can revise your explanation in the report.</small>
  </section>
}

function Comparisons({row,view,replies,earlier}:History&{row:InvestigationEntry,view:TrialState}){
  const trial=view.pending[0]
  return <section className="stack head-rule" id="forecast">
    <h2>{trial?'Predict the next result':'Compare predictions with results'}</h2>
    {earlier&&<small>When you first opened this investigation, all the evidence appeared together. Your earlier answers are still on file.</small>}
    {view.seen.map((t,i)=><section className="stack-tight lab-comparison" id={'compared-'+(i+1)} key={t.id}>
      <Tag>Comparison {i+1} / {view.trials.length}</Tag><h3>{t.label}</h3>
      <p>{t.prompt}</p>
      {replies[i]?.text.trim()&&<small>Your forecast</small>}
      <p className="inkline lab-entry">{label(replies[i])}</p>
      {t.text&&<p>{t.text}</p>}
      {!!t.cells.length&&<div className="stack-tight">
        <strong>New readings</strong>
        <ul className="released-record">{[...new Set(t.cells.map(([r])=>r))].map(i=><li key={i}>
          <b>Row {i+1}</b> · {t.cells.filter(([r])=>r===i).map(([,c])=>view.table.columns[c]+' '+String(view.table.rows[i][c]).replaceAll('-','−')).join(' · ')}
        </li>)}</ul>
        <Link href="#record">Compare in the data table</Link>
      </div>}
      {t.defer.length>0&&<Link href={'#problem-'+t.defer[0]}>Use this evidence in problem {t.defer[0]}</Link>}
    </section>)}
    {trial?<MakeForecast key={trial.id} row={row} trial={trial} index={answer(view.seen.length)}/>:<Link href="#report">Write your report</Link>}
  </section>
}

function LabReader({row,lab}:Props){
  const c=findCourse(row.course)!
  const topic=weeks.find(w=>w.course===row.course&&w.id===row.week)!
  const next=investigations.find(r=>r.course===row.course&&r.week>row.week)
  const [prediction,save]=useSaved(labKey(row,'prediction'),'')
  // Only the earlier full-table reader wrote 'opened'. Those visits stay
  // replayable. Direct links into the new reader expose the initial model only.
  const [earlier]=useSaved(labKey(row,'opened'),false)
  const [staged,open]=useSaved(labKey(row,'staged'),false)
  const [one]=useSaved<Forecast|undefined>(labKey(row,'release1'),undefined)
  const [two]=useSaved<Forecast|undefined>(labKey(row,'release2'),undefined)
  const replies=[one,two]
  const seen=earlier||staged||!!one
  const view=viewAt(row,lab,earlier?2:one?two?2:1:0)
  const [review]=useSaved(labKey(row,'review'),false)
  const [guided]=useSaved(labKey(row,'guided'),false)
  const {hash}=useRoute()
  const direct=/^#(?:model|record|forecast|compared-[12]|report|readings|problems|problem-[1-5])$/.test(hash)
  const visible=seen||direct
  useEffect(()=>{if(direct&&!seen)open(true)},[direct,seen,open])
  return <article className="page degree reader flow lab-reader">
    <header className="stack">
      <Back href={href(c.id,row.week)}>{topic.title}</Back>
      <Tag>{c.title} / Week {row.week}</Tag>
      <h1>{lab.title}</h1>
      <p className="lead">{lab.question}</p>
      <div className="actions">
        <span className="mini">Investigation · {row.rows} synthetic observations</span>
        {visible&&<><Link href="#record">View data</Link>
          <PrintBlank><LabPaper row={row} lab={lab} view={view}/></PrintBlank></>}
      </div>
    </header>
    <div className="degree-spread">
      {visible?<Progress row={row} view={view}/>:<aside className="stack-tight head-rule lab-brief">
        <span className="mini">How to investigate</span>
        <p>Decide what would support your model, then open the observations. You can work here, download a CSV or print the investigation.</p>
        <small>{row.tasks} problems · One written report</small>
      </aside>}
      <div className="flow">
        <section className="stack head-rule" id="prediction">
          <h2>{visible?'Your prediction':'Before you look'}</h2>
          <p>{lab.predict}</p>
          {visible?(prediction.trim()?<p className="inkline lab-entry">{prediction}</p>:<small>You opened the record without a written prediction.</small>):<>
            <div className="field"><label htmlFor="lab-prediction">Initial prediction (optional)</label><textarea id="lab-prediction" rows={3} maxLength={2400} value={prediction} onChange={e=>save(e.target.value)}/></div>
            <div className="lab-open"><button className="primary" type="button" onClick={()=>{open(true);go(labUrl(row)+'#model')}}>Open the record <ArrowRight size={18}/></button><small>Opening the data saves your prediction as written. You can explain any changes in your report.</small></div>
          </>}
        </section>
        {visible&&<>
          <section className="stack head-rule" id="model">
            <h2>Model and assumptions</h2><Steps rows={lab.context}/>
          </section>
          <section className="stack head-rule" id="record">
            <Tag>Synthetic observations</Tag><h2>{lab.record.title}</h2>
            <p>{lab.record.method}</p>
            <TableTools row={row} r={view.table}/>
            {view.pending.length>0&&<Link href="#forecast">Make a forecast before the next trial</Link>}
          </section>
          {view.trials.length>0&&<Comparisons row={row} view={view} replies={replies} earlier={earlier}/>}
          <section className="flow" id="problems">
            <div className="stack-tight"><h2>Analysis</h2><p>Keep the units in your calculation. Hints and solutions count as help on that question. Reviewing the report counts as help on all untried questions.</p></div>
            {view.problems.map(({task,n,waiting,guided:exposed})=>task?
              <Checkpoint key={n} task={task} index={n-1} slot={labKey(row,`q${n}`)} former={row.former?.[n]} guided={guided||review||exposed}/>:
              <section className="head-rule stack-tight" id={'problem-'+n} key={n}>
                <h3>Problem {n}</h3><p>This question needs the next evidence from the investigation.</p>
                <Link href="#forecast">Continue to {waiting}</Link>
              </section>)}
          </section>
          {view.reportReady?<LabReport row={row} lab={lab} view={view} replies={replies} earlier={earlier}/>:
            <section className="stack-tight head-rule" id="report">
              <h2>Report</h2>
              <p>The report asks about the remaining observations. Open each trial to see the brief and write your report.</p>
              <Link href="#forecast">Return to the comparison</Link>
            </section>}
          <section className="stack head-rule" id="readings">
            <h2>Further reading</h2>
            {lab.readings.map(r=><div key={r.url} className="stack-tight">
              <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={16}/></a><p>{r.lookFor}</p>
            </div>)}
          </section>
        </>}
        <nav className="stack-tight head-rule" aria-label="Course links">
          <Link href={href(row.course,row.week)}>{topic.title}</Link>
          <FieldLink course={row.course} companion={row.week} compact/>
          {next&&<Link href={labUrl(next)}>Next investigation · {next.title}</Link>}
          <Link href={termUrl(c.term,Number(row.week))}>Week {row.week} timetable</Link>
          <Link href={href(c.id)}>{c.title} syllabus</Link>
        </nav>
      </div>
    </div>
  </article>
}
export default function InvestigationView({row}:{row:InvestigationEntry}){
  const Article=useMemo(()=>lazy(async()=>{
    const lab=await row.read()
    return {default:()=> <LabReader row={row} lab={lab}/>}
  }),[row])
  return <Suspense fallback={<Loader label="Opening the record…"/>}><Article/></Suspense>
}
