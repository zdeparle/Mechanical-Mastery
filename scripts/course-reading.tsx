import katex from 'katex'
import {courses,findCourse,terms,href,type Course} from '../src/degree/catalog'
import type {Investigation,InvestigationEntry} from '../src/degree/labs/types'
import {isDesign,scanner,fromLesson} from '../src/degree/project/brief'
import {Requirements} from '../src/degree/project/Requirements'
import {timeline} from '../src/degree/project/log'
import {caseFor,caseUrl} from '../src/degree/cases/record'
import type {StudyCase,CaseEntry} from '../src/degree/cases/types'
import {labUrl,investigationFor} from '../src/degree/labs/record'
import {Observations,DataDownload} from '../src/degree/labs/Table'
import {displayed} from '../src/degree/choices'
import {weeks} from '../src/degree/editions'
import type {Step,Week} from '../src/degree/types'
import type {WeekEntry} from '../src/degree/mark'
import {studyNumber} from '../src/degree/mark'

/** No application state, account data, exam prompts or assessment keys are
 * read while generating public study pages. Practice reviews open on demand. */
export function CatalogReading(){
  return <>
    <h1>Mechanical engineering coursework</h1>
    <p>Start with <a href={href('calc2','01')}>Calculus II</a> and <a href={href('physics1','01')}>Physics I</a>. Read a derivation,
      work through the examples on paper and use the assignments to test the model.</p>
    <a href={scanner}>Senior design notebook</a>
    {terms.map((title,i)=><section key={title} className="stack head-rule">
      <p className="mini">Term {i+1}</p><h2>{title}</h2>
      {courses.filter(c=>c.term===i+1).map(c=>{
        const count=weeks.filter(w=>w.course===c.id).length
        return <div key={c.id} className="stack-tight">
          {count?<a href={href(c.id)}>{c.title} · {count} {count===1?'week':'weeks'}</a>:<strong>{c.title} · Planned</strong>}
          <p>{c.question}</p>
        </div>
      })}
    </section>)}
  </>
}

function CaseLink({course,week}:{course:string,week:string}){
  const item=investigationFor(course,week)
  const extra=caseFor(course,week)
  return <>{item&&<a href={labUrl(item)}>Investigation · {item.title}</a>}
    {extra&&<a href={caseUrl(extra)}>Extended problem · {extra.title}</a>}</>
}
export function CourseReading({course:c,rows}:{course:Course,rows:WeekEntry[]}){
  return <>
    <a href="/courses">All courses</a>
    <p className="mini">Term {c.term}</p><h1>{c.title}</h1><p className="lead">{c.question}</p>
    {isDesign(c.id)&&<a href={scanner}>Senior design notebook</a>}
    {!!c.prerequisites.length&&<p>Earlier study · {c.prerequisites.map(k=>findCourse(k)!.title).join(' · ')}</p>}
    {rows.map(r=><div key={r.id} className="stack-tight head-rule">
      <small>Week {r.id} · {r.problems.length} problems</small>
      <h2><a href={href(c.id,r.id)}>{r.title}</a></h2><p>{r.question}</p>
      <CaseLink course={c.id} week={r.id}/>
    </div>)}
    <p>Enable JavaScript to keep your work, compare attempts and sit an exam.</p>
  </>
}

function Formula({value}:{value:string}){
  const source=katex.renderToString(value,{displayMode:true,output:'mathml',strict:'error',throwOnError:true,trust:false})
  return <div className="scroll equation" role="group" aria-label="Equation" tabIndex={0} dangerouslySetInnerHTML={{__html:source}}/>
}

function Steps({rows}:{rows:Step[]}){
  return <div className="steps-reading">{rows.map(({text,math,program:p},i)=><div key={i}>
    <p>{text}</p>
    {math&&<Formula value={math}/>}
    {p&&<div className="program stack">
      <p className="mini">Python 3</p>
      <pre className="scroll" tabIndex={0} aria-label="Python example"><code>{p.source}</code></pre>
      <details className="stack-tight"><summary>{p.output.includes('\n')?'Check the printed output':'Check the printed line'}</summary><samp>{p.output}</samp><p>{p.explain}</p></details>
    </div>}
  </div>)}</div>
}

export function WeekReading({course,unit:w,next}:{course:Course,unit:Week,next?:WeekEntry}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(course.id)}>{course.title}</a><p className="mini">Term {course.term} / Week {w.id}</p>
      <h1>{w.title}</h1><p className="lead">{w.question}</p>
    </header>
    <nav className="actions" aria-label="In this week">
      <a href="#examples">Worked examples</a><a href="#problems">Problem set</a>
      <CaseLink course={course.id} week={w.id}/>
      <a href="#assignment">Take-home assignment</a><a href="#readings">Further reading</a>
    </nav>
    <section className="stack head-rule">
      <h2>This week’s goals</h2><ul>{w.goals.map(goal=><li key={goal}>{goal}</li>)}</ul>
      <details><summary>What should I know first?</summary><ul>{w.needs.map(goal=><li key={goal}>{goal}</li>)}</ul></details>
    </section>
    {w.sections.map((s,i)=><section className="stack" id={'idea-'+(i+1)} key={s.title}>
      <h2>{s.title}</h2><Steps rows={s.steps}/>
    </section>)}
    <section id="examples" className="flow">
      <h2>Worked examples</h2>
      {w.worked.map((e,i)=><section key={e.title} id={'example-'+(i+1)} className="head-rule stack">
        <p className="mini">Example {i+1}</p><h3>{e.title}</h3><p>{e.prompt}</p>
        <details><summary>Work through the steps</summary><Steps rows={e.steps}/><p>{e.check}</p></details>
      </section>)}
    </section>
    <section id="problems" className="flow">
      <div className="stack"><h2>Problem set</h2><p>Work on paper. Keep the units and assumptions with your calculation.</p></div>
      {w.practice.map((q,i)=><section className="head-rule stack" key={i} id={'problem-'+(i+1)}>
        <h3>Problem {i+1}</h3><p>{q.prompt}</p>
        {q.math&&<Formula value={q.math}/>}
        {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''}</p>:<ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
        <details><summary>Hint</summary><p>{q.hint}</p></details>
        <details><summary>Show solution</summary>
          <p><b>{q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</b></p>
          <Steps rows={q.solution}/><p>{q.check}</p>
        </details>
      </section>)}
    </section>
    <section id="assignment" className="stack head-rule">
      <p className="mini">Take-home assignment</p><h2>{w.assignment.title}</h2><p>{w.assignment.brief}</p>
      <ol>{w.assignment.deliverables.map(item=><li key={item}>{item}</li>)}</ol>
      {isDesign(course.id)&&<>
        <details><summary>Scanner requirements R1–R7</summary><Requirements/></details>
        <a href={fromLesson(course.id,w.id)}>Senior design notebook</a>
      </>}
      <details><summary>Review the assignment</summary><Steps rows={w.assignment.review}/></details>
    </section>
    <section id="readings" className="stack head-rule">
      <h2>Further reading</h2>
      {w.readings.map(r=><div key={r.url} className="stack-tight"><a rel="noreferrer" href={r.url}>{r.title}</a><p>{r.lookFor}</p></div>)}
    </section>
    {w.workshop&&<a href={'/lesson/'+w.workshop+'/text'}>Read the related workshop lesson</a>}
    <nav className="actions head-rule" aria-label="Course navigation">
      <a href={href(course.id)}>Syllabus</a>
      {next&&<a href={href(course.id,next.id)}>Next week · {next.title}</a>}
    </nav>
  </article>
}

export function LabReading({row,course,lab}:{row:InvestigationEntry,course:Course,lab:Investigation}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(row.course,row.week)}>{course.title} / Week {row.week}</a>
      <p className="mini">Investigation · {row.rows} synthetic observations</p>
      <h1>{lab.title}</h1><p className="lead">{lab.question}</p>
    </header>
    <section className="stack head-rule" id="prediction"><h2>Before you look</h2><p>{lab.predict}</p></section>
    <details>
      <summary>Open the model and observations</summary>
      <div className="flow">
        <section id="model"><h2>Model and assumptions</h2><Steps rows={lab.context}/></section>
        <section id="record" className="stack head-rule">
          <h2>{lab.record.title}</h2><p>{lab.record.method}</p>
          <DataDownload row={row} r={lab.record}/>
          <div className="scroll" role="region" tabIndex={0} aria-label="Recorded values"><Observations r={lab.record} print/></div>
        </section>
        <section id="problems" className="stack">
          <h2>Analysis</h2>
          {lab.tasks.map((q,i)=><section className="head-rule stack" key={i} id={'problem-'+(i+1)}>
            <h3>Problem {i+1}</h3><p>{q.prompt}</p>
            {q.math&&<Formula value={q.math}/>}
            {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''}</p>:<ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
            <details><summary>Hint</summary><p>{q.hint}</p></details>
            <details><summary>Show solution</summary>
              <p><b>{q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</b></p>
              <Steps rows={q.solution}/><p>{q.check}</p>
            </details>
          </section>)}
        </section>
        <section className="stack head-rule" id="report">
          <h2>{lab.report.title}</h2><p>{lab.report.brief}</p>
          <ol>{lab.report.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
          <details><summary>Review my reasoning</summary><Steps rows={lab.report.review}/></details>
        </section>
        <section id="readings" className="stack head-rule">
          <h2>Further reading</h2>
          {lab.readings.map(r=><div key={r.url} className="stack-tight"><a href={r.url} rel="noreferrer">{r.title}</a><p>{r.lookFor}</p></div>)}
        </section>
      </div>
    </details>
    <a href={href(course.id)}>Course syllabus</a>
  </article>
}

export function ExtendedReading({course,row,problem:p}:{course:Course,row:CaseEntry,problem:StudyCase}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(course.id,row.week)}>{course.title} / Week {row.week}</a>
      <p className="mini">Extended problem / Term {course.term}</p>
      <h1>{p.title}</h1>
      <p>Work on paper, noting your assumptions and units. Check each part together. Enable JavaScript for automatic feedback and saved work.</p>
    </header>
    {(['main','transfer'] as const).map((part,j)=>{
      const stage=p[part],code=j?'B':'A'
      return <section className="flow head-rule" key={part} id={part}>
        <h2>{j?'B. Changed conditions':'A. Original problem'}</h2>
        <p>{stage.brief}</p>
        {stage.math&&<Formula value={stage.math}/>}
        {!j&&<section id="plan" className="stack-tight"><h3>Before calculating</h3><p>{p.setup}</p></section>}
        {stage.tasks.map((q,i)=><section className="head-rule stack" id={code+(i+1)} key={i}>
          <h3>{code}{i+1} · {q.kind==='number'?q.label:'Decision'}</h3>
          <p>{q.prompt}</p>
          {q.math&&<Formula value={q.math}/>}
          {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''}</p>:
            <ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
          <details><summary>Hint</summary><p>{q.hint}</p></details>
        </section>)}
        <section className="stack" id={part+'-argument'}><h3>Defend your reasoning</h3><p>{stage.defend}</p></section>
        <details><summary>Show solution for part {code}</summary>
          {stage.tasks.map((q,i)=><div className="stack head-rule" key={i}>
            <h4>{code}{i+1} · {q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</h4>
            <Steps rows={q.solution}/><p>{q.check}</p>
          </div>)}
          <h4>Compare your reasoning</h4><Steps rows={stage.review}/>
        </details>
      </section>
    })}
    <section className="stack head-rule" id="rubric">
      <h2>Review your writing</h2>
      <details><summary>Show writing checklist</summary><ol>{p.rubric.map(s=><li key={s}>{s}</li>)}</ol></details>
    </section>
    <a href={href(course.id)}>Course syllabus</a>
  </article>
}

export function DesignReading(){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href="/courses">All courses</a>
      <p className="mini">Senior design / Terms 7 and 8</p>
      <h1>The archive scanner</h1>
      <p className="lead">Follow one drawing from the tray to the reader. Use the questions below as a design journal, or enable JavaScript to keep a private notebook with your coursework.</p>
    </header>
    <section className="stack head-rule" id="entry">
      <h2>Decision log</h2>
      <p>Record the exact revision, your decision, evidence and assumptions. Identify a new observation that would make you reconsider.</p>
      {timeline.map(w=><div key={w.step} className="stack-tight head-rule">
        <small>Term {w.term} / Week {w.week}</small>
        <h3><a href={w.path+'#assignment'}>{w.title}</a></h3>
        <p>{w.prompt}</p>
        {w.lab&&<a href={labUrl(w.lab)}>{w.lab.title}</a>}
      </div>)}
    </section>
    <section className="stack head-rule" id="matrix"><h2>Evidence matrix</h2><Requirements/></section>
    <section className="stack head-rule" id="evidence">
      <h2>Check the controlling result</h2>
      <p>For each requirement, identify a reference, configuration, operating condition and outcome. Compare a complete interval with the limit. Keep the first response for the legibility test. Reconcile accepted sheets with distinct identifiers.</p>
    </section>
    <section className="stack head-rule" id="defense">
      <h2>Defend your decision</h2>
      <p>State your recommendation, its strongest objection and the evidence that resolves it or limits the claim. Name the next check and the prior results that a revision would reopen.</p>
      <a href="/courses/capstone2/14#assignment">Final defense assignment</a>
    </section>
  </article>
}
