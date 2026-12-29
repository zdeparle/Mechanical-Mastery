import {ArrowRight,ArrowUpRight,Download} from 'lucide-react'
import {lazy,Suspense,useMemo,useEffect} from 'react'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {Link,useRoute,go} from '../../core/route'
import {findCourse,href} from '../catalog'
import {termUrl,progress} from '../term'
import {weeks} from '../editions'
import {investigations} from '../investigations'
import type {Work} from '../mark'
import {Equation} from '../../ui/formula'
import {Checkpoint,Steps} from '../WeekReader'
import {PrintBlank,PaperProblems} from '../Worksheet'
import {Observations,TableTools} from './Table'
import {labKey,labUrl} from './record'
import type {Investigation,InvestigationEntry} from './types'
import './lab.css'

type Props={row:InvestigationEntry,lab:Investigation}

function LabPaper({row,lab}:Props){
  const course=findCourse(row.course)!
  return <article className="study-print lab-paper">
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
      <Observations r={lab.record} print/>
    </section>
    <PaperProblems tasks={lab.tasks}/>
    <section>
      <p className="study-print-course">Report / {course.title} / Week {row.week}</p>
      <h2>{lab.report.title}</h2><p>{lab.report.brief}</p>
      <ol>{lab.report.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i}/>)}</div>
      <p className="study-print-return">Review your work in Mechanical Mastery · {labUrl(row)}</p>
    </section>
  </article>
}
function Progress({row}:{row:InvestigationEntry}){
  const db=useVault()
  const {first,attempted,next,revise}=progress(Array.from({length:row.tasks},(_,i)=>db.get<Work>(labKey(row,`q${i+1}`))))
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
      <Link href="#problems">Analysis</Link>
      <Link href="#report">Report</Link>
      <Link href="#readings">Further reading</Link>
    </nav>
    <small>Investigation results stay separate from the weekly problem set and course exams.</small>
  </>
  return <aside className="stack head-rule">{useMedia('(max-width:840px)')?
    <Fold title={'Contents · '+attempted+' of '+row.tasks+' tried'}>{content}</Fold>:content}</aside>
}
function LabReport({row,lab}:Props){
  const [report,save]=useSaved(labKey(row,'report'),'')
  const [review,show]=useSaved(labKey(row,'review'),false)
  const [,mark]=useSaved(labKey(row,'guided'),false)
  const db=useVault()
  const prediction=db.get<string>(labKey(row,'prediction'))
  function download(){
    const lines=[findCourse(row.course)!.title+' · Week '+row.week,row.title,
      'Synthetic data · Mechanical Mastery · '+labUrl(row),'',lab.question,'',lab.predict,prediction||'','']
    for(const [i,q] of lab.tasks.entries()){
      const a=db.get<Work>(labKey(row,`q${i+1}`))?.entry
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
    <small>Your work is saved as you type. The text file includes your prediction, current answers and report. It contains no answer key.</small>
    <div className="actions">
      <button type="button" className="link" onClick={download}><Download size={16} aria-hidden/> Download my report</button>
      <button type="button" className="link" aria-expanded={review} onClick={()=>{if(!review)mark(true);show(!review)}}>{review?'Hide report review':'Review my reasoning'}</button>
    </div>
    <small>Opening the review counts as help on questions you haven’t tried yet.</small>
    {review&&<div className="sheet stack"><h3>Compare your reasoning</h3><Steps rows={a.review}/></div>}
  </section>
}
function LabReader({row,lab}:Props){
  const c=findCourse(row.course)!
  const topic=weeks.find(w=>w.course===row.course&&w.id===row.week)!
  const next=investigations.find(r=>r.course===row.course&&r.week>row.week)
  const [prediction,save]=useSaved(labKey(row,'prediction'),'')
  const [seen,open]=useSaved(labKey(row,'opened'),false)
  const [review]=useSaved(labKey(row,'review'),false)
  const [guided]=useSaved(labKey(row,'guided'),false)
  const {hash}=useRoute()
  const direct=/^#(?:model|record|report|readings|problems|problem-[1-5])$/.test(hash)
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
          <PrintBlank><LabPaper row={row} lab={lab}/></PrintBlank></>}
      </div>
    </header>
    <div className="degree-spread">
      {visible?<Progress row={row}/>:<aside className="stack-tight head-rule lab-brief">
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
            <TableTools row={row} r={lab.record}/>
          </section>
          <section className="flow" id="problems">
            <div className="stack-tight"><h2>Analysis</h2><p>Keep the units in your calculation. Hints and solutions count as help on that question. Reviewing the report counts as help on all untried questions.</p></div>
            {lab.tasks.map((task,i)=><Checkpoint key={i} task={task} index={i} slot={labKey(row,`q${i+1}`)} guided={guided||review}/>)}
          </section>
          <LabReport row={row} lab={lab}/>
          <section className="stack head-rule" id="readings">
            <h2>Further reading</h2>
            {lab.readings.map(r=><div key={r.url} className="stack-tight">
              <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={16}/></a><p>{r.lookFor}</p>
            </div>)}
          </section>
        </>}
        <nav className="stack-tight head-rule" aria-label="Course links">
          <Link href={href(row.course,row.week)}>{topic.title}</Link>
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
