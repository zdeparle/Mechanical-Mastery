import katex from 'katex'
import {SheetCitation} from '../src/degree/review/SheetCitation'
import {readingAddress} from '../src/degree/books/readingLink'
import {assignmentFor} from '../src/degree/entry/assignment'
import {volumeFor} from '../src/degree/books/volumes'
import {Measured} from '../src/degree/Measured'
import {BriefText} from '../src/degree/cases/BriefText'
import {Sources} from '../src/degree/cases/Sources'
import {WarmUps,StartingPoint} from '../src/degree/entry/Preparation'
import {modelFor} from '../src/degree/figures/model'
import {Diagram} from '../src/degree/figures/Ink'
import {DesignReading as DriveReading,ReviewMemo} from '../src/degree/project/drive/Reading'
import {readingId} from '../src/degree/reading-id'
import {deriveAt} from '../src/degree/derivations'
import type {Application} from '../src/degree/algebra/check'
import {previewFormula} from '../src/degree/algebra/check'
import {Given,quantity} from '../src/degree/algebra/Display'
import type {Entry} from '../src/degree/entry/types'
import type {Tutorial,Fork} from '../src/degree/tutorial/schema'
import type {Guide} from '../src/degree/writing/record'
import {reviews} from '../src/degree/reviews'
import type {ReviewPage} from '../src/degree/review/schema'
import {sheetPath} from '../src/degree/review/plan'
import {recallSets} from '../src/degree/returns'
import {entryPath} from '../src/degree/entry/record'
import {casePath} from '../src/degree/connections/record'
import {fieldNotes} from '../src/degree/field'
import type {ActivitySheet} from '../src/degree/field/analysis'
import {fieldUrl,sources} from '../src/degree/field/progress'
import {target} from '../src/degree/field/record'
import {CheckMethod,MotionStudy} from '../src/degree/field/Brake'
import {Conditions,Grid,Sample,Setup,defensePrompt,predictionPrompt,followPrompt} from '../src/degree/field/Content'
import {ReviewBooks} from '../src/degree/termReview/ReviewBooks'
import {termReviews} from '../src/degree/termReview'
import type {DesignReview,Round} from '../src/degree/termReview/design'
import {reviewUrl} from '../src/degree/termReview/record'
import {pairedProblems} from '../src/degree/connections/pairs'
import type {Pair} from '../src/degree/connections/types'
import {Seminar,BookPlan} from '../src/degree/books/Seminar'
import type {ReadingCheck,Companion} from '../src/degree/books/editions'
import {courses,findCourse,terms,href,openingWeeks,type Course} from '../src/degree/catalog'
import type {Investigation,InvestigationEntry} from '../src/degree/labs/types'
import {PhaseStudy} from '../src/degree/project/drive/Phase'
import {phaseWeek} from '../src/degree/project/drive/exposure'
import {isDesign,scanner,fromLesson,assemblyPath} from '../src/degree/project/brief'
import {Requirements} from '../src/degree/project/Requirements'
import {timeline} from '../src/degree/project/log'
import {caseFor,caseUrl} from '../src/degree/cases/record'
import type {StudyCase,CaseEntry} from '../src/degree/cases/types'
import {labUrl,investigationFor} from '../src/degree/labs/record'
import {viewAt} from '../src/degree/labs/sequence'
import {Observations,DataDownload} from '../src/degree/labs/Table'
import {displayed} from '../src/degree/choices'
import {weeks} from '../src/degree/editions'
import type {Step,Week} from '../src/degree/types'
import {OnPaper} from '../src/degree/OnPaper'
import {Opening,WeekHeading,Spine} from '../src/degree/books/Opening'
import type {WeekEntry} from '../src/degree/mark'
import {studyNumber,answerGuide} from '../src/degree/mark'

/** No application state, account data, exam prompts or assessment keys are
 * read while generating public study pages. Practice reviews open on demand. */
export function CatalogReading(){
  return <>
    <h1>Mechanical engineering coursework</h1>
    <p>Start with <a href={href('calc2','01')}>Calculus II</a> and <a href={href('physics1','01')}>Physics I</a>. Read a derivation,
      work through the examples on paper and use the assignments to test the model.</p>
    <a href={scanner}>Senior design notebook</a>
    <a href="/courses/recall">Practice from memory</a>
    {terms.map((title,i)=><section key={title} className="stack head-rule">
      <p className="mini">Term {i+1}</p><h2>{title}</h2>
      <a href={reviewUrl(i+1)}>Design review · {termReviews[i].title}</a>
      {courses.filter(c=>c.term===i+1).map(c=>{
        const count=weeks.filter(w=>w.course===c.id).length
        return <div key={c.id} className="stack-tight">
          {count?<a href={href(c.id)}><Spine id={c.id}/>{c.title} · {count} {count===1?'week':'weeks'}</a>:<strong>{c.title} · Planned</strong>}
          <p>{c.question}</p>
        </div>
      })}
    </section>)}
  </>
}

export function FieldReading({sheet}:{sheet:ActivitySheet}){
  const {activity:a}=sheet
  const c=findCourse(a.course)!
  return <article className="flow degree static-course field-notes">
    <header className="stack">
      <a href={href(c.id)}>{c.title}</a>
      <p className="mini">Field notes / {sources[a.origin]} / Week {a.week}</p>
      <h1>{a.title}</h1><p className="lead">{a.decision}</p>
    </header>
    <section className="head-rule stack" id="prediction">
      <h2>Plan the test</h2><p><b>{target(a)}</b></p>
      <Setup a={a} rig={a.rig&&<a href={a.rig}>Open simulation</a>}/>
      <p>{predictionPrompt}</p>
      <p>Write your prediction and readings on paper. Keep any numbers anonymous. The synthetic example lets you study the method without running the simulation or making observations.</p>
    </section>
    <section id="set-a" className="head-rule stack">
      <h2>Record your readings</h2>
      <p>Use these ranges and units for each of the {a.size} rows. A blank means a missing reading.</p>
      <Conditions a={a}/><Grid a={a} caption="Set A"/>
      <div id="set-b"><Grid a={a} caption="Set B · Optional repeat with the same conditions"/></div>
      <p>{a.interpret}</p>
    </section>
    <section id="argument" className="head-rule stack">
      <h2>Defend the decision</h2><CheckMethod a={a}/><p>{defensePrompt}</p><p>{a.limitation}</p>
    </section>
    <section id="challenge" className="head-rule stack">
      <h2>Change one condition</h2><p>{a.repeat}</p><p>{followPrompt}</p>
      {a.course==='physics1'&&<MotionStudy/>}
    </section>
    <section id="example" className="head-rule stack"><h2>Check your method</h2><Sample sheet={sheet}/></section>
    <a href={href(c.id,a.week)}>Week {a.week} lesson</a>
    <a href={labUrl({course:c.id,week:a.companion})}>Week {a.companion} investigation</a>
  </article>
}
function FieldPath({course,week,companion}:{course:string,week?:string,companion?:string}){
  const r=fieldNotes.find(r=>r.course===course)
  if(!r||(week&&week!==r.week)||(companion&&companion!==r.companion))return null
  return <a href={fieldUrl(course)}>Field notes · {r.title}</a>
}
function CaseLink({course,week}:{course:string,week:string}){
  const item=investigationFor(course,week)
  const extra=caseFor(course,week)
  return <>{item&&<a href={labUrl(item)}>Investigation · {item.title}</a>}
    <FieldPath course={course} week={week}/>
    {extra&&<a href={caseUrl(extra)}>Extended problem · {extra.title}</a>}</>
}
export function CourseReading({course:c,rows,items}:{course:Course,rows:WeekEntry[],items:Companion[]}){
  return <>
    <a href="/courses">All courses</a>
    <Opening course={c} weeks={rows.length+(rows.length===1?' week':' weeks')}/>
    <a href={entryPath(c.id)}>Check prerequisites</a>
    <a href="#books">Reading list</a>
    {reviews.some(r=>r.course===c.id)&&<a href={sheetPath(c.id)}>Study sheet</a>}
    <a href={reviewUrl(c.term)}>Term {c.term} design review · {termReviews[c.term-1].title}</a>
    {isDesign(c.id)&&<a href={scanner}>Senior design notebook</a>}
    {!!c.prerequisites.length&&<p>Earlier study · {c.prerequisites.map(k=>findCourse(k)!.title).join(' · ')}</p>}
    {rows.map(r=><div key={r.id} className="stack-tight head-rule">
      <small>Week {r.id} · {r.problems.length} problems</small>
      <h2><a href={href(c.id,r.id)}>{r.title}</a></h2><p>{r.question}</p>
      {r.onPaper&&<a href={href(c.id,r.id)+'#on-paper'}>Try it on paper · {r.onPaper}</a>}
      <CaseLink course={c.id} week={r.id}/>
      {deriveAt(c.id,r.id)&&<a href={href(c.id,r.id)+'#derive'}>Derive a formula · {deriveAt(c.id,r.id)?.title}</a>}
    </div>)}
    <BookPlan course={c.id} items={items}/>
    <PairLinks id={c.id}/>
    <p>Enable JavaScript to keep your work, compare attempts and sit an exam.</p>
  </>
}

function PairLinks({id,week}:{id:string,week?:string}){
  const rows=pairedProblems.filter(r=>r.from===id&&(!week||r.before===week)||r.to===id&&(!week||r.after===week))
  if(!rows.length)return null
  return <section id="connections" className="stack head-rule">
    <h2>Across courses</h2>
    {rows.map(r=><a key={r.edition} href={casePath(r)}>{findCourse(r.from===id?r.to:r.from)!.title} · {r.title}</a>)}
  </section>
}

export function PairReading({pair}:{pair:Pair}){
  const lessons=[[pair.from,pair.before],[pair.to,pair.after]]
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(pair.to)+'#connections'}>{findCourse(pair.to)!.title}</a>
      <p className="mini">Across courses</p><h1>{pair.title}</h1>
      <strong>Use for both problems</strong><p><Measured text={pair.setup}/></p>
    </header>
    {[pair.recall,pair.apply].map((q,i)=>{
      const [id,week]=lessons[i]
      return <article className="head-rule stack paired-problem" data-volume={volumeFor(id)} key={id} id={'problem-'+(i+1)}>
        <p className="mini">Problem {i+1}</p><h2>{findCourse(id)!.title}</h2>
        <p><Measured text={q.prompt}/></p>
        <Diagram item={pair.drawings?.[i===0?'a':'b']} folio={'Fig. P'+(i+1)}/>
        {q.math&&<Formula value={q.math}/>}
        {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''} · {answerGuide(q)}</p>:<ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
        <details><summary>Hint</summary><p>{q.hint}</p></details>
        <details><summary>Show solution</summary>
          <p><b>{q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</b></p>
          <Steps rows={q.solution}/><p>{q.check}</p>
          <div className="pair-reading"><EarlierReading url={href(id,week)}/></div>
        </details>
        <a href={href(id,week)}>Read week {week} · {openingWeeks[id][Number(week)-1]}</a>
      </article>
    })}
    <section className="head-rule stack">
      <h2>What carries over?</h2>
      <p><Measured text={pair.compare}/></p>
      <details><summary>Compare the models</summary><p><Measured text={pair.reason}/></p></details>
      <small>Work on paper and open each explanation when you are ready. This reader keeps no scores.</small>
    </section>
  </article>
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

function DecisionReading({question:q}:{question:Fork}){
  const order=displayed(q)
  return <div className="stack-tight">
    <p>{q.prompt}</p>
    {q.math&&<Formula value={q.math}/>}
    <ol type="A">{order.map(o=><li key={o.index}>{o.option.text}</li>)}</ol>
    <details>
      <summary>Compare answers</summary>
      <ol type="A">{order.map(o=><li key={o.index}>
        {o.index===q.correct&&<strong>Correct. </strong>}{o.option.feedback}
      </li>)}</ol>
    </details>
  </div>
}

function GuidedReading({tutorial:t,example:e}:{tutorial:Tutorial,example:Week['worked'][number]}){
  return <details>
    <summary>Try two steps yourself</summary>
    <p>Choose on paper, then compare the reasoning for each answer.</p>
    <DecisionReading question={t.start}/>
    <details>
      <summary>Read the first steps and try the second decision</summary>
      <Steps rows={e.steps.slice(0,t.after)}/>
      <DecisionReading question={t.pause}/>
      <details><summary>Finish the example</summary><Steps rows={e.steps.slice(t.after)}/><p>{e.check}</p></details>
    </details>
  </details>
}

export function WeekReading({course,unit:w,next,guide,tutorial,problem,check}:{course:Course,unit:Week,next?:WeekEntry,guide?:Guide,tutorial?:Tutorial,problem?:Application,check?:ReadingCheck}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(course.id)}>{course.title}</a>
      <WeekHeading course={course} unit={w} check={check}/>
    </header>
    <nav className="actions" aria-label="In this week">
      {w.onPaper&&<a href="#on-paper">Try it on paper</a>}
      <a href="#examples">Worked examples</a>
      {tutorial&&<a href={'#guide-'+tutorial.example}>Try example {tutorial.example} step by step</a>}
      <a href="#problems">Problem set</a>
      {problem&&<a href="#derive">Derive a formula</a>}
      {check&&<a href="#textbook">Textbook study</a>}
      <CaseLink course={course.id} week={w.id}/>
      {reviews.some(r=>r.course===course.id)&&<a href={sheetPath(course.id,w.id)}>Study sheet · Week {w.id}</a>}
      <a href="#assignment">Take-home assignment</a><a href="#readings">Further reading</a>
    </nav>
    <section className="stack head-rule">
      <h2>This week’s goals</h2><ul>{w.goals.map(goal=><li key={goal}>{goal}</li>)}</ul>
      <details><summary>What should I know first?</summary><ul>{w.needs.map(goal=><li key={goal}>{goal}</li>)}</ul></details>
      <WarmUps items={w.preparation} Steps={Steps} weekly/>
    </section>
    {w.sections.map((s,i)=><section className="stack" id={readingId(course.id,w.id,i)} key={s.title}>
      {i===0&&w.drive&&<p className="mini">Machine design · Shigley’s</p>}
      <h2 data-section={Number(w.id)+'.'+(i+1)}>{s.title}</h2>{i===0&&<DriveReading unit={w}/>}
      <Diagram item={w.figures?.[`section-${i+1}`]} folio={'Fig. '+w.id+'.'+(i+1)}/>
      <Steps rows={s.steps}/>
      {w.onPaper?.after===s.title&&<OnPaper item={w.onPaper}><Steps rows={w.onPaper.steps}/></OnPaper>}
    </section>)}
    {check&&<Seminar course={course.id} check={check}/>}
    <section id="examples" className="flow">
      <h2>Worked examples</h2>
      {w.worked.map((e,i)=><section key={e.title} id={'example-'+(i+1)} className="head-rule stack">
        <div className="stack" id={tutorial?.example===i+1?'guide-'+tutorial.example:undefined}>
          <span className="worked-label">Example {i+1}</span><h3>{e.title}</h3><p><Measured text={e.prompt}/></p>
          <Diagram item={w.figures?.[`example-${i+1}`]} folio={'Fig. E'+(i+1)}/>
          {tutorial?.example===i+1&&<GuidedReading tutorial={tutorial} example={e}/>}
        </div>
        <details><summary>Work through the steps</summary><Steps rows={e.steps}/><p>{e.check}</p></details>
      </section>)}
    </section>
    <section id="problems" className="flow">
      <div className="stack"><h2>Problem set</h2><p>Work on paper. Keep the units and assumptions with your calculation.</p></div>
      {w.practice.map((q,i)=><section className="head-rule stack" key={i} id={'problem-'+(i+1)}>
        <h3>Problem {i+1}</h3><p><Measured text={q.prompt}/></p>
        <Diagram item={w.figures?.[`problem-${i+1}`]} folio={'Fig. P'+(i+1)}/>
        {q.math&&<Formula value={q.math}/>}
        {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''} · {answerGuide(q)}</p>:<ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
        <details><summary>Hint</summary><p>{q.hint}</p></details>
        <details><summary>Show solution</summary>
          <Diagram item={w.figures?.[`solution-${i+1}`]} folio={'Solution P'+(i+1)}/>
          <p><b>{q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</b></p>
          <Steps rows={q.solution}/><p>{q.check}</p>
        </details>
      </section>)}
    </section>
    {problem&&<section id="derive" className="stack head-rule">
      <p className="mini">Derive a formula</p>
      <h2>{problem.title}</h2>
      <p>{problem.prompt}</p>
      {problem.givenMath?.map(eq=><Formula key={eq} value={eq}/>)}
      <Diagram item={modelFor(w,problem)} folio="Model"/>
      <Given problem={problem}/>
      <p>Find an expression for {quantity(problem)}. Check a limiting case.</p>
      <details><summary>Formula hint</summary><p>{problem.hint}</p></details>
      <details><summary>Show derivation</summary>
        <ol>{problem.derivation.map((s,i)=><li key={s}>{s}{problem.stepMath?.[i]&&<Formula value={problem.stepMath[i]}/>}</li>)}</ol>
        <Formula value={previewFormula(problem,problem.expected)}/>
        <p>{problem.check}</p>
      </details>
    </section>}
    <section id="assignment" className="stack head-rule">
      <p className="mini">Take-home assignment</p><h2>{w.assignment.title}</h2><p>{w.assignment.brief}</p>
      <Diagram item={w.figures?.assignment} folio="Assignment"/><ReviewMemo unit={w}/>
      <ol>{w.assignment.deliverables.map(item=><li key={item}>{item}</li>)}</ol>
      {isDesign(course.id)&&<>
        <details><summary>Scanner requirements R1–R7</summary><Requirements/></details>
        <a href={fromLesson(course.id,w.id)}>Senior design notebook</a>
        {['07','09','14'].includes(w.id)&&<a href={assemblyPath}>Separate assembly study · AX</a>}
      </>}
      <details><summary>Review the assignment</summary><Steps rows={w.assignment.review}/>
        {phaseWeek(course.id,w.id)&&<PhaseStudy/>}
        {guide&&<>
          <h3>Find the flaw</h3>
          <p>Which step would you question in this sample answer?</p>
          <blockquote>{guide.excerpt}</blockquote>
          <details><summary>Compare your diagnosis</summary><p>{guide.diagnosis}</p><p>{guide.revision}</p></details>
          <h3>Check your evidence</h3>
          <p>Underline the line that supports each point. Revise any claim you cannot justify.</p>
          <ol>{guide.criteria.map(s=><li key={s}>{s}</li>)}</ol>
        </>}
      </details>
    </section>
    <PairLinks id={course.id} week={w.id}/>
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

function ReadingTrial({row,lab,n}:{row:InvestigationEntry,lab:Investigation,n:number}){
  const view=viewAt(row,lab,n),before=n?viewAt(row,lab,n-1):undefined
  const previous=view.seen.at(-1)
  const trial=view.pending[0]
  const initial=n===0
  const released=view.problems.filter(q=>!!q.task&&(!before||before.reserved.includes(q.n)))
  return <>
    {previous&&<section className="stack">
      <h3>{previous.label}</h3>
      {previous.text&&<p>{previous.text}</p>}
    </section>}
    {(initial||!!previous?.cells.length)&&<section id={initial?'record':undefined} className="stack head-rule">
      {initial?<><h2>{lab.record.title}</h2><p>{lab.record.method}</p></>:<h3>Updated observations</h3>}
      {view.pending.some(t=>t.cells.length>0)&&<p>A reserved reading appears as … in the table and an empty field in the CSV.</p>}
      <DataDownload row={row} r={view.table}/>
      <div className="scroll" role="region" tabIndex={0} aria-label={initial?'Recorded values':'Updated readings '+n}><Observations r={view.table} print/></div>
    </section>}
    <section id={initial?'problems':undefined} className="stack">
      {initial&&<h2>Analysis</h2>}
      {released.map(({task:q,n:i})=>q&&<section className="head-rule stack" key={i} id={initial?'problem-'+i:undefined}>
        <h3>Problem {i}</h3><p>{q.prompt}</p>
        {q.math&&<Formula value={q.math}/>}
        {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''} · {answerGuide(q)}</p>:<ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
        <details><summary>Hint</summary><p>{q.hint}</p></details>
        <details><summary>Show solution</summary>
          <p><b>{q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</b></p>
          <Steps rows={q.solution}/><p>{q.check}</p>
        </details>
      </section>)}
      {initial&&view.reserved.length>0&&<div className="stack-tight">
        {view.problems.filter(p=>p.waiting).map(p=><p key={p.n} id={'problem-'+p.n}>Problem {p.n} opens after the comparison, “{p.waiting}”.</p>)}
      </div>}
    </section>
    {trial&&<section className="stack head-rule" id={initial?'forecast':undefined}>
      <h2>Forecast · {trial.label}</h2>
      <p>{trial.prompt}</p>
      {trial.affected.length>0&&<p>Try {trial.affected.length===1?'problem':'problems'} {trial.affected.join(' and ')} before reading this evidence.</p>}
      {initial&&<p id="report">Record your prediction on paper. Open the remaining evidence to reach the report.</p>}
      <details>
        <summary>Reveal {trial.label}</summary>
        <div className="flow"><ReadingTrial row={row} lab={lab} n={n+1}/></div>
      </details>
    </section>}
    {view.reportReady&&<section className="stack head-rule" id={initial?'report':undefined}>
      <h2>{lab.report.title}</h2><p>{lab.report.brief}</p>
      <ol>{lab.report.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
      <details><summary>Review my reasoning</summary><Steps rows={lab.report.review}/></details>
      <EarlierReading url={href(row.course,row.week)}/>
    </section>}
  </>
}

export function LabReading({row,course,lab}:{row:InvestigationEntry,course:Course,lab:Investigation}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(row.course,row.week)}>{course.title} / Week {row.week}</a>
      <p className="mini">Investigation · {row.rows} synthetic observations</p>
      <h1>{lab.title}</h1><p className="lead">{lab.question}</p>
      <FieldPath course={row.course} companion={row.week}/>
    </header>
    <section className="stack head-rule" id="prediction">
      <h2>Before you look</h2><p>{lab.predict}</p>
      <Diagram item={lab.drawing} folio="Fig. 1"/>
    </section>
    <details>
      <summary>Open the model and observations</summary>
      <div className="flow">
        <section id="model"><h2>Model and assumptions</h2><Steps rows={lab.context}/></section>
        <ReadingTrial row={row} lab={lab} n={0}/>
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
        <BriefText edition={row.edition} part={part} text={stage.brief}/>
        <Diagram item={p.drawings?.[part]} folio={'Fig. '+code}/>
        {stage.math&&<Formula value={stage.math}/>}
        {!j&&<section id="plan" className="stack-tight"><h3>Before calculating</h3><p><Measured text={p.setup}/></p></section>}
        {stage.tasks.map((q,i)=><section className="head-rule stack" id={code+(i+1)} key={i}>
          <h3>{code}{i+1} · {q.kind==='number'?q.label:'Decision'}</h3>
          <p><Measured text={q.prompt}/></p>
          {q.math&&<Formula value={q.math}/>}
          {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''} · {answerGuide(q)}</p>:
            <ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
          <details><summary>Hint</summary><p>{q.hint}</p></details>
        </section>)}
        <section className="stack" id={part+'-argument'}><h3>Defend your reasoning</h3><p><Measured text={stage.defend}/></p></section>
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
    <Sources course={row.course} weeks={p.weeks}/>
    <a href={href(course.id)}>Course syllabus</a>
  </article>
}

function RoundReading({s,letter,drawings}:{s:Round,letter:'A'|'B',drawings:DesignReview['drawings']}){
  return <section id={letter==='A'?'main':'transfer'} className="stack head-rule">
    <h2>{letter==='A'?'A. First recommendation':'B. Changed conditions'}</h2>
    <p><Measured text={s.brief}/></p>{s.math&&<Formula value={s.math}/>}
    <Diagram item={drawings?.[letter==='A'?'a':'b']} folio={'Fig. '+letter}/>
    {s.tasks.map((q,i)=><section id={letter+(i+1)} key={i} className="stack-tight head-rule">
      <h3>{letter}{i+1} · {q.kind==='number'?q.label:'Decision'}</h3>
      <p>{q.prompt}</p>{q.math&&<Formula value={q.math}/>}
      {q.kind==='number'?<p>{q.label} ({q.unit}) · {answerGuide(q)}</p>:
        <ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
      <details><summary>Hint for {letter}{i+1}</summary><p>{q.hint}</p></details>
    </section>)}
    <h3>Defend your reasoning</h3><p>{s.defend}</p>
    <details><summary>Check part {letter}</summary>
      {s.tasks.map((q,i)=><div className="head-rule stack-tight" key={i}>
        <h4>{letter}{i+1} · {q.kind==='number'?studyNumber(q.value)+' '+q.unit:q.options[q.correct].text}</h4>
        <Steps rows={q.solution}/><p>{q.check}</p>
      </div>)}
      <h4>Compare your reasoning</h4><Steps rows={s.review}/>
    </details>
  </section>
}

export function TermReading({p}:{p:DesignReview}){
  return <article className="degree stack static-course">
    <a href="/courses">All courses</a><p className="mini">Term {p.term} / Design review</p>
    <h1>{p.title}</h1><p className="lead">{p.lead}</p>
    <h2 id="conditions">Operating conditions</h2>
    {p.givens.map(g=><p key={g}>{g}</p>)}
    {p.model&&<Formula value={p.model}/>}
    <RoundReading drawings={p.drawings} s={p.first} letter="A"/>
    <p>Write your recommendation on paper before you read the change.</p>
    <details className="stack"><summary>Read part B</summary>
      <RoundReading drawings={p.drawings} s={p.revision} letter="B"/>
      <details><summary>Review both recommendations</summary>
        <ul>{p.rubric.map(question=><li key={question}>{question}</li>)}</ul>
        <h2>One more change</h2><p><Measured text={p.extension}/></p>
        <ReviewBooks subjects={p.subjects}/>
        <details><summary>Check your reasoning</summary><Steps rows={p.extensionNotes}/></details>
      </details>
    </details>
    <h2>Methods in this review</h2>
    {p.subjects.map(s=><div key={s.course}>
      <a href={href(s.course,s.week)}>{findCourse(s.course)!.title} · Week {s.week}</a>
      <p>{s.method}</p>
    </div>)}
    <p>Enable JavaScript for saved recommendations, automatic checks and blank worksheets.</p>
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

function EntryProblem({q,drawing}:{q:Entry['checks'][number],drawing?:import('../src/degree/figures/Ink').Drawing}){
  return <div className="stack">
    <p><Measured text={q.prompt}/></p>
    <Diagram item={drawing} folio="Problem"/>
    {q.math&&<Formula value={q.math}/>}
    {q.kind==='number'?<p>{q.label}{q.unit?' ('+q.unit+')':''} · {answerGuide(q)}</p>:
      <ol type="A">{displayed(q).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>}
    <details><summary>Get a hint</summary><p>{q.hint}</p></details>
    <details><summary>Show solution</summary>
      <Steps rows={q.solution}/>
      {q.kind==='choice'&&<p>{q.options[q.correct].text}</p>}
      <p>{q.check}</p>
    </details>
  </div>
}
export function ReadinessReading({course,entries}:{course:Course,entries:Entry[]}){
  return <article className="flow degree static-course">
    <div className="stack">
      <a href={href(course.id)}>{course.title}</a>
      <p className="mini">Term {course.term} / {course.title}</p>
      <h1>Prerequisite check</h1>
      <p>Try these questions from memory. Mark any answers you’re unsure about. Open a refresher when you need it, then close the example before trying the follow-up.</p>
      <StartingPoint course={course.id}/>
      <a href={href(course.id,'01')}>Go straight to week 1</a>
    </div>
    <div id="check" className="flow">{entries.map(({checks,repair,skill,drawings},i)=>
      <section id={'skill-'+(i+1)} key={i} className="head-rule stack">
        <p className="mini">Skill {i+1} of 3</p><h2>{skill}</h2>
        <EntryProblem q={checks[0]} drawing={drawings?.a}/>
        <details><summary>Worked refresher</summary>
          <h3>{repair.title}</h3>
          <p>{repair.why}</p>
          <Steps rows={repair.steps}/>
          <WarmUps items={repair.preparation} Steps={Steps}/>
          <a href={repair.url}>{repair.related??'Study the underlying idea'}</a>
          <EarlierReading url={repair.url}/>
        </details>
        <details><summary>Try the follow-up</summary><EntryProblem q={checks[1]} drawing={drawings?.b}/></details>
      </section>)}
    </div>
    <p id="review">A short check can miss gaps. Revisit any uncertain or missed skills with a fresh problem after a few days.</p>
    <a href={href(course.id,'01')}>Open week 1</a>
  </article>
}

function EarlierReading({url}:{url:string}){
  const reading=assignmentFor(url)
  return reading?<p>{reading.week}<br/><a href={reading.href}>{reading.text}</a> · {reading.pdf}</p>:null
}

export function RecallReading(){
  return <>
    <a href="/courses">Undergraduate coursework</a>
    <h1>Practice from memory</h1>
    <p>With JavaScript on, this page schedules new problems from the lessons you’ve tried. For a paper session, pick one starting problem below and leave two blank pages in your notebook.</p>
    <section className="stack head-rule">
      <h2>Plan a short review</h2>
      <ol>
        <li>Work through the starting problem. Write the question number and date on your first blank page.</li>
        <li>The next day, cover the text. Reconstruct the model from the givens, including units, sign convention and one limiting case. Then check your answer.</li>
        <li>If a step needed help, try again tomorrow. Otherwise set a date a week later. Choose a problem from a different setting, explain why the same method works and say what would make it fail.</li>
      </ol>
      <p>Record what you could do before looking back. Mark steps that needed a hint so you can focus on those next time.</p>
    </section>
    <section className="stack head-rule"><h2>Starting problems</h2>
      {recallSets.map(({course,items})=><details key={course}>
        <summary>{findCourse(course)!.title}</summary>
        <ol>{items.map(t=><li key={t.week}>
          <a href={href(course,t.week)+'#problem-'+t.anchor}>Week {Number(t.week)} · Problem {t.anchor}</a>
          <details><summary>Check the reading</summary><EarlierReading url={href(course,t.week)}/></details>
        </li>)}</ol>
      </details>)}
    </section>
  </>
}

export function SheetReading({course,pages}:{course:Course,pages:ReviewPage[]}){
  return <article className="flow degree static-course">
    <header className="stack">
      <a href={href(course.id)}>Course syllabus</a>
      <p className="mini">Study sheet / Term {course.term}</p>
      <h1>{course.title}</h1>
      <p>Work from memory, then check the reasoning and its assumptions. Use weeks 01–07 for the midterm. Close the sheet before taking an exam.</p>
    </header>
    <nav className="actions" aria-label="Jump to a week">
      {pages.map(({week})=><a key={week} href={'#week-'+week}>Week {week}</a>)}
    </nav>
    {pages.map(n=><section className="stack head-rule" id={'week-'+n.week} key={n.week}>
      <h2>{n.week} · {n.title}</h2>
      <p className="review-lead"><Measured text={n.question}/></p>
      <details className="fold">
        <summary>Show explanation</summary>
        <div className="stack">
          <p><Measured text={n.answer}/></p>
          {n.math&&<Formula value={n.math}/>}
          <h3>When it applies</h3><p><Measured text={n.conditions}/></p>
          <h3>A check</h3><p><Measured text={n.check}/></p>
          <a href={n.reference.url}>{n.reference.title}</a>
          <p>{n.reference.lookFor}</p>
          <p>Week {n.week} textbook assignment · <a href={readingAddress(course.id,n.week)}><SheetCitation entry={n.reference.passage}/></a></p>
        </div>
      </details>
      <a href={href(course.id,n.week)}>Week {n.week} · {n.reference.lesson}</a>
    </section>)}
  </article>
}
