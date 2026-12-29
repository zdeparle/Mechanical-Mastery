import katex from 'katex'
import {courses,findCourse,terms,href,type Course} from '../src/degree/catalog'
import type {Investigation,InvestigationEntry} from '../src/degree/labs/types'
import {labUrl,investigationFor} from '../src/degree/labs/record'
import {Observations,DataDownload} from '../src/degree/labs/Table'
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
  return item?<a href={labUrl(item)}>Investigation · {item.title}</a>:null
}
export function CourseReading({course:c,rows}:{course:Course,rows:WeekEntry[]}){
  return <>
    <a href="/courses">All courses</a>
    <p className="mini">Term {c.term}</p><h1>{c.title}</h1><p className="lead">{c.question}</p>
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
        {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''}</p>:<ol type="A">{q.options.map(o=><li key={o.text}>{o.text}</li>)}</ol>}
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
            {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''}</p>:<ol type="A">{q.options.map(o=><li key={o.text}>{o.text}</li>)}</ol>}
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
