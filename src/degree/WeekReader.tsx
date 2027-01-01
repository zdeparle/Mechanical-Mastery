import {Fragment,lazy,Suspense,useEffect,useId,useRef,useState} from 'react'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Back,Tag,Action,Fold} from '../ui/base'
import {Link} from '../core/route'
import {useSaved,useVault,useMedia} from '../core/vault'
import {Equation} from './Equation'
import {Measured} from './Measured'
import {useStudyHelp} from './useStudyHelp'
import {WeekHeading} from './books/Opening'
import {Seminar} from './books/Seminar'
import type {ReadingCheck} from './books/editions'
import {readingId} from './reading-id'
import {Diagram,type Drawing} from './figures/Ink'
import {DesignReading,ReviewMemo} from './project/drive/Reading'
import {NumberEntryHelp} from './NumberEntryHelp'
import {Conversion} from './Conversion'
import {displayed} from './choices'
import {Requirements} from './project/Requirements'
import {isDesign,fromLesson,assemblyPath} from './project/brief'
import {Connections,ReviewLinks} from './connections/Links'
import {WarmUps} from './entry/Preparation'
import {modelFor} from './figures/model'
import {entryPath} from './entry/record'
import {guidedAt,exampleId} from './tutorial/record'
import {Guide} from './tutorial/Guide'
import {Worksheet} from './Worksheet'
import {titleFor} from '../course/catalog'
import {href,findCourse} from './catalog'
import {termUrl} from './term'
import {reviews} from './reviews'
import {sheetPath} from './review/plan'
import {recordPath} from './record/path'
import {caseFor,caseUrl} from './cases/record'
import {FieldLink} from './field/Launch'
import {investigationFor,labUrl} from './labs/record'
import {weeks} from './editions'
import {evaluate,answerGuide,record,fresh,problemKey,workbookKey,type Work,type WeekEntry} from './mark'
import type {Week,Step,Exercise} from './types'
import {Predict} from './Predict'
import {OnPaper} from './OnPaper'
import {previous} from './previous'
import {copyKey} from './writing/record'
import {WeeklyReminder} from './recall/Reminder'
import {firstKey,practiceTime,practiceWork,saveFirst,singleAnswer,type FirstAnswer} from './first'
import {rememberStart} from './recall/queue'
import type {Application} from './algebra/check'
import {deriveAt} from './derivations'
const Derive=lazy(()=>import('./algebra/Derive'))
const PhaseStudy=lazy(()=>import('./project/drive/Phase'))
const AssignmentReview=lazy(()=>import('./writing/Review'))
const Earlier=lazy(()=>import('./Earlier'))

export function Steps({rows}:{rows:Step[]}){
  return <div className="steps-reading">{rows.map(({text,math,program},i)=><div key={i}>
    <p>{text}</p>
    {math&&<Equation value={math} wrap/>}
    {program&&<Predict example={program}/>}
  </div>)}</div>
}
export function Checkpoint({task,slot,index,guided=false,former,heading,diagram,solutionDiagram}:{diagram?:Drawing,solutionDiagram?:Drawing,task:Exercise,slot:string,index:number,guided?:boolean,former?:string[],heading?:string}){
  const db=useVault()
  const prior=previous(db,slot,former)
  const seenHelp=prior.some(e=>e.value.help||e.value.reveal)
  const work=practiceWork(db,slot)??fresh
  const original=db.get<FirstAnswer>(firstKey(slot))??singleAnswer(work)
  function save(update:(current:Work)=>Work){
    rememberStart(db,slot)
    const current=practiceWork(db,slot)??fresh
    const next=update(current)
    if(next===current)return
    if(current.tries===1)saveFirst(db,slot,current)
    // Timestamp the check itself. Opening a hint or editing the answer
    // afterward is a different event, even on a previously graded problem.
    const checkedAt=next.tries>current.tries?Math.max(Date.now(),(db.entry(slot)?.at??0)+1):
      current.tries?practiceTime(db,slot):undefined
    if(!db.put(slot,checkedAt===undefined?next:{...next,checkedAt}))return
    if(current.tries===0&&next.tries===1)saveFirst(db,slot,next)
    rememberStart(db,slot)
  }
  const hint=useStudyHelp(work.help,()=>save(w=>({...w,help:true})))
  const solution=useStudyHelp(work.reveal,()=>save(w=>({...w,reveal:true})))
  const [warning,alert]=useState('')
  const id=useId()
  const result=work.submitted===work.entry&&work.tries?evaluate(task,work.entry):null
  const edit=(entry:string)=>{alert('');save(w=>({...w,entry}))}
  const check=(form:HTMLFormElement)=>{
    const next=evaluate(task,work.entry)
    alert(next.state==='invalid'?next.note:'')
    if(next.state==='invalid'){
      form.querySelector<HTMLInputElement>('input')?.focus()
      return
    }
    save(w=>record(w,evaluate(task,w.entry),guided||seenHelp))
  }
  return <section className="head-rule stack" id={'problem-'+(index+1)}>
    {heading?<div className="stack-tight"><Tag>Problem {index+1}</Tag><h2>{heading}</h2></div>:<h3>Problem {index+1}</h3>}
    {prior.length>0&&<Suspense fallback={<small>Reading earlier work…</small>}><Earlier records={prior}/></Suspense>}
    {(guided||seenHelp)&&work.first==='open'&&<small>You've seen supporting information for this question. Your first answer will count as guided practice.</small>}
    <p id={id}><Measured text={task.prompt}/></p>
    {task.math&&<Equation value={task.math} wrap/>}
    <Diagram item={diagram} folio={'Fig. P'+(index+1)}/>
    <form className="stack" onSubmit={e=>{e.preventDefault();check(e.currentTarget)}}>
      {task.kind==='number'?<div className="stack-tight">
        <label htmlFor={id+'-entry'}>{task.label}{task.unit?' ('+task.unit+')':''}</label>
        <input id={id+'-entry'} type="text" maxLength={100} spellCheck={false} autoCapitalize="off"
          value={work.entry} onChange={e=>edit(e.target.value)} aria-invalid={warning?true:undefined}
          aria-describedby={id+' '+id+'-range'+(warning?' '+id+'-error':'')}/>
        <small id={id+'-range'}>{answerGuide(task)}</small>
      </div>:<fieldset className="choices" aria-labelledby={id} aria-describedby={warning?id+'-error':undefined}>
        {displayed(task).map(({option:o,index:j})=><label key={j}><input type="radio" name={id} value={String(j)}
          aria-invalid={warning?true:undefined} aria-describedby={warning?id+'-error':undefined}
          checked={work.entry===String(j)} onChange={()=>edit(String(j))}/><span><Measured text={o.text}/></span></label>)}
      </fieldset>}
      {warning&&<p role="alert" className="oxide" id={id+'-error'}>{warning}</p>}
      {warning&&task.kind==='number'&&<NumberEntryHelp field={task} text={work.entry} inputId={id+'-entry'} choose={edit}/>}
      <div className="actions">
        <button className="primary" type="submit">{work.tries?'Check again':'Check answer'}</button>
        {!solution.open&&(work.help||!work.reveal&&result?.state!=='correct')&&<button className="link" {...hint.trigger}>
          {hint.open?'Hide hint':'Get a hint'}
        </button>}
        <button className="link" {...solution.trigger}>{solution.open?'Hide solution':'Show solution'}</button>
      </div>
      {!guided&&!seenHelp&&(work.help||work.reveal)&&work.first==='open'&&<small>Your first answer will count as guided practice.</small>}
    </form>
    {hint.open&&!solution.open&&<p className="inkline" id={hint.id} aria-live="polite"><b>Hint. </b><Measured text={task.hint}/></p>}
    <div role="status">
      {result&&<div className="inkline stack-tight">
        <strong>{result.state==='correct'?'Correct':'Try again'}</strong>
        <Conversion task={task} entry={work.submitted}/>
        <p>{result.note}</p>
        <small>{work.first==='met'?'You solved this on the first try.':work.first==='miss'?'Your first attempt missed this one.':'Your first answer followed a hint, solution or supporting evidence.'}</small>
      </div>}
    </div>
    {original&&original.submitted!==work.entry&&<Fold title="Compare with your first answer">
      <div className="stack-tight original-comparison">
        <p className="past-answer">{task.kind==='choice'?task.options[Number(original.submitted)]?.text??'Choice unavailable':original.submitted}</p>
        <small>{original.first==='guided'?'You used help before checking this answer.':original.first==='miss'?'First try · Incorrect':'First try · Correct without help'}</small>
        <Conversion task={task} entry={original.submitted}/>
        <p>{evaluate(task,original.submitted).note}</p>
      </div>
    </Fold>}
    {solution.open&&<div className="sheet stack" id={solution.id}>
      {heading?<h3>Worked solution</h3>:<h4>Worked solution</h4>}
      <Diagram item={solutionDiagram} folio={'Solution P'+(index+1)}/><Steps rows={task.solution}/>
      <p className="caption">{task.check}</p>
    </div>}
  </section>
}

function Assignment({a,row,unit}:{a:Week['assignment'],row:WeekEntry,unit:Week}){
  const [notes,save]=useSaved(workbookKey(row.course,row.id,'notes'),'')
  const db=useVault()
  const reviewKey=workbookKey(row.course,row.id,'review')
  const [seen,show]=useSaved(reviewKey,false)
  const [returning]=useState(()=>!!(notes.trim()||db.get(copyKey(row))||db.entry(reviewKey)))
  const [warning,warn]=useState('')
  function toggle(){
    if(!seen&&!db.get(copyKey(row))&&!db.put(copyKey(row),{text:notes,reviewed:!!db.entry(reviewKey)})){
      warn('Couldn’t save a comparison copy. Your current notes are still available.')
    }
    show(!seen)
  }
  return <section id="assignment" className="head-rule stack">
    <Tag>Take-home assignment</Tag>
    <h2>{a.title}</h2><p>{a.brief}</p>
    <Diagram item={unit.figures?.assignment} folio="Assignment"/>
    <ReviewMemo unit={unit}/>
    <ol>{a.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
    {returning&&a.clarification&&<p className="inkline">{a.clarification}</p>}
    {isDesign(row.course)&&<Fold title="Scanner requirements R1–R7"><Requirements/></Fold>}
    <div className="field"><label htmlFor="assignment-work">Your work</label><textarea id="assignment-work" rows={7} maxLength={12000} value={notes} onChange={e=>save(e.target.value)}/></div>
    <small>Your work saves as you type. {!db.get(copyKey(row))&&!seen?'Opening the review saves a copy for comparison. ':''}You assess your own reasoning.</small>
    {warning&&<p role="alert">{warning}</p>}
    {isDesign(row.course)&&<Link className="link" href={fromLesson(row.course,row.id)}>Log this decision in the project notebook <ArrowRight size={16}/></Link>}
    {isDesign(row.course)&&['07','09','14'].includes(row.id)&&<div className="inkline stack-tight">
      <strong>Separate assembly study · AX</strong>
      <p>{row.course==='capstone1'?'Carry the belt load through the two bearings to the image. Defend one combination of shaft, pulley and bearings.':'Test the drive you chose in the first term. The cable route has changed. Check the same mark before defending the assembly.'}</p>
      <Link href={assemblyPath+(row.course==='capstone1'?'?pass=scan':'?pass=drag')}>{row.course==='capstone1'?'Choose a scanner drive':'Test the changed cable pull'}</Link>
    </div>}
    <button className="link" aria-expanded={seen} onClick={toggle}>{seen?'Hide review':'Review the assignment'}</button>
    {seen&&<>
      <div className="sheet stack"><h3>Review your model</h3><Steps rows={a.review}/></div>
      {row.course==='capstone2'&&row.id==='01'&&<Suspense fallback={<p role="status">Opening the exposure study…</p>}><PhaseStudy live/></Suspense>}
      <Suspense fallback={<p role="status">Opening review…</p>}><AssignmentReview row={row} work={a}/></Suspense>
    </>}
  </section>
}

// Follow the printed order, even if a section has an older number in its URL.
// Keep reading position out of the history stack and never move keyboard focus.
function useReadingPosition(row:WeekEntry,compact:boolean){
  const nav=useRef<HTMLElement>(null)
  useEffect(()=>{
    const menu=nav.current
    if(!menu)return
    const links=[...menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not(.guided-link)')]
    let frame=0
    let current:HTMLAnchorElement|undefined
    const update=()=>{
      frame=0
      const line=Math.min(150,window.innerHeight*.24)
      let next:HTMLAnchorElement|undefined
      for(const a of links){
        const section=document.getElementById(a.hash.slice(1))
        if(!section)continue
        const bounds=section.getBoundingClientRect()
        if(bounds.top<=line&&bounds.bottom>0)next=a
      }
      if(current===next)return
      current?.removeAttribute('aria-current')
      current=next
      current?.setAttribute('aria-current','location')
    }
    const queue=()=>{if(!frame)frame=requestAnimationFrame(update)}
    const column=menu.closest('aside')?.nextElementSibling
    const observer=new ResizeObserver(queue)
    if(column)observer.observe(column)
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',queue)
    queue()
    return ()=>{
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',queue)
      window.removeEventListener('resize',queue)
      current?.removeAttribute('aria-current')
    }
  },[row,compact])
  return nav
}

function Sidebar({row,unit}:{row:WeekEntry,unit:Week}){
  const db=useVault()
  const example=guidedAt(row.course,row.id)
  const answers=row.problems.map((_,i)=>practiceWork(db,problemKey(row,i)))
  const attempts=answers.filter(w=>w?.tries).length
  const first=answers.filter(w=>w?.first==='met').length
  const compact=useMedia('(max-width:840px)')
  const menu=useReadingPosition(row,compact)
  const contents=<>
    <nav ref={menu} className="stack-tight week-contents" aria-label="In this week">
      <span className="mini">This week</span>
      {unit.sections.map((s,i)=><Fragment key={s.title}>
        <Link data-order={String(i+1).padStart(2,'0')} href={'#'+readingId(row.course,row.id,i)}>{s.title}</Link>
        {unit.onPaper?.after===s.title&&<Link href="#on-paper">Try it on paper</Link>}
      </Fragment>)}
      {!unit.drive&&<Link href="#textbook">Textbook study</Link>}
      <Link href="#examples">Worked examples</Link>
      {example&&<Link className="guided-link" href={'#'+exampleId(example.example)} onClick={event=>{
        // Reopening the same fragment does not fire a new hashchange.
        if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||location.hash!==event.currentTarget.hash)return
        const fold=document.getElementById(exampleId(example.example))?.querySelector<HTMLDetailsElement>('details.guided-example')
        if(fold)fold.open=true
      }}>Try example {example.example} step by step</Link>}
      <Link href="#problems">Problem set</Link>
      {deriveAt(row.course,row.id)&&<Link href="#derive">Derive a formula</Link>}
      <Link href="#assignment">Take-home assignment</Link>
      <Link href="#readings">Further reading</Link>
    </nav>
    <div className="head-rule stack-tight">
      <span className="mini">Your practice</span>
      <b>{attempts} of {answers.length} tried</b>
      <small>{first} correct on the first try without help</small>
      {attempts<answers.length&&<Link className="link" href={'#problem-'+(answers.findIndex(w=>!w?.tries)+1)}>Next problem <ArrowRight size={16}/></Link>}
    </div>
    {unit.workshop&&<div className="head-rule stack-tight"><span className="mini">In the workshop</span>
      <Link href={'/lesson/'+unit.workshop}>{titleFor(unit.workshop)}</Link></div>}
    {reviews.some(r=>r.course===row.course)&&<Link href={sheetPath(row.course,row.id)}>Study sheet · Week {row.id}</Link>}
    <Link href="/math">Math refreshers</Link>
  </>
  return <aside className="head-rule stack">{compact?<Fold title={'Contents · '+attempts+' of '+answers.length+' problems tried'}>{contents}</Fold>:contents}</aside>
}

export function WeekReader({row,unit:u,formula,check}:{row:WeekEntry,unit:Week,formula?:Application,check?:ReadingCheck}){
  const course=findCourse(row.course)!
  const guided=guidedAt(row.course,row.id)
  const study=investigationFor(row.course,row.id)
  const extended=caseFor(row.course,row.id)
  const next=weeks.find(r=>r.course===row.course&&Number(r.id)===Number(row.id)+1)
  const other=row.course==='calc2'?'physics1':row.course==='physics1'?'calc2':''
  const parallel=weeks.find(r=>r.course===other&&r.id===row.id)
  return <article className="page flow degree reader">
    <div className="stack">
      <Back href={href(row.course)}>{course.title}</Back>
      <WeekHeading course={course} unit={u} check={check}/>
      <div className="actions"><Link href="#problems">Go to problems</Link>{formula&&<Link href="#derive">Derive a formula</Link>}{row.id==='01'&&<Link href={entryPath(course.id)}>Check prerequisites</Link>}{study&&<Link href={labUrl(study)}>Data investigation</Link>}{extended&&<Link href={caseUrl(extended)}>Extended problem</Link>}{isDesign(row.course)&&<Link href={fromLesson(row.course,row.id)}>Senior design notebook</Link>}<Worksheet course={course} week={u}/><Link href={termUrl(course.term,Number(row.id))}>Week {row.id} timetable</Link><Link href={recordPath(course.id)}>Course record</Link></div>
    </div>
    <div className="degree-spread">
      <Sidebar row={row} unit={u}/>
      <div className="flow">
        <section className="head-rule stack">
          <h2>This week’s goals</h2>
          <ul>{u.goals.map(s=><li key={s}>{s}</li>)}</ul>
          <Fold title="What should I know first?"><ul>{u.needs.map(s=><li key={s}>{s}</li>)}</ul>
            <ReviewLinks course={row.course} week={row.id}/>
            <Link href="/learn/foundations">Review foundations</Link></Fold>
          <WarmUps items={u.preparation} Steps={Steps} live weekly/>
        </section>
        {u.sections.map(({title,steps},i)=><section key={title} id={readingId(row.course,row.id,i)} className="stack">
          {i===0&&u.drive&&<Tag>Machine design · Shigley’s</Tag>}
          <h2 data-section={Number(row.id)+'.'+(i+1)}>{title}</h2>
          {i===0&&<DesignReading unit={u} course={row.course} live/>}
          <Diagram item={u.figures?.[`section-${i+1}`]} folio={'Fig. '+row.id+'.'+(i+1)}/>
          <Steps rows={steps}/>
          {u.onPaper?.after===title&&<OnPaper item={u.onPaper}><Steps rows={u.onPaper.steps}/></OnPaper>}
        </section>)}
        {check&&<Seminar course={row.course} check={check} live/>}
        <section id="examples" className="flow">
          <h2>Worked examples</h2>
          {u.worked.map((ex,i)=><section key={ex.title} id={'example-'+(i+1)} className="head-rule stack">
            <div className="stack" id={guided?.example===i+1?exampleId(guided.example):undefined}>
              <span className="worked-label">Example {i+1}</span>
              <h3>{ex.title}</h3><p><Measured text={ex.prompt}/></p>
              <Diagram item={u.figures?.[`example-${i+1}`]} folio={'Fig. E'+(i+1)}/>
              {guided?.example===i+1&&<Guide item={guided} example={ex}/>}
            </div>
            <Fold title="Work through the steps"><Steps rows={ex.steps}/><p className="inkline">{ex.check}</p></Fold>
          </section>)}
        </section>
        <section id="problems" className="flow">
          <div className="stack"><h2>Problem set</h2>
            <p>Try each problem on paper. Hints and solutions are always available. The first attempt record distinguishes work done with help.</p></div>
          {u.practice.map((task,i)=><Checkpoint key={row.problems[i]} task={task} slot={problemKey(row,i)} index={i} former={row.former?.[i+1]} diagram={u.figures?.[`problem-${i+1}`]} solutionDiagram={u.figures?.[`solution-${i+1}`]}/>)}
          <WeeklyReminder row={row}/>
        </section>
        {formula&&<section className="head-rule stack formula-problem" id="derive">
          <Suspense fallback={<p role="status">Opening the derivation…</p>}>
            <Derive problem={formula} key={formula.edition} figure={modelFor(u,formula)}/>
          </Suspense>
        </section>}
        {study&&<section className="head-rule stack-tight"><Tag>Data investigation</Tag>
          <h2><Link href={labUrl(study)}>{study.title}</Link></h2>
          <p>Analyze {study.rows} synthetic observations and write a short report. You can download the data and a blank worksheet.</p>
        </section>}
        <FieldLink course={row.course} week={row.id}/>
        <Assignment row={row} a={u.assignment} unit={u}/>
        {extended&&<section className="head-rule stack-tight"><Tag>Extended problem</Tag>
          <h2><Link href={caseUrl(extended)}>{extended.title}</Link></h2>
          <p>Develop a model, check your answers together and defend your reasoning when one condition changes.</p>
        </section>}
        <Connections id={row.course} week={row.id}/>
        <section id="readings" className="head-rule stack">
          <h2>Further reading</h2>
          {u.readings.map(r=><div className="stack-tight" key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={16}/></a><p>{r.lookFor}</p></div>)}
        </section>
        <div className="head-rule stack">
          {next?<div><Action href={href(row.course,next.id)}>Next week · {next.title}</Action></div>:<Link href={href(row.course)}>Back to the syllabus</Link>}
          {!next&&row.course==='capstone1'&&<Action href={href('capstone2','01')}>Continue to senior design II</Action>}
          {parallel&&<Link href={href(parallel.course,parallel.id)}>{findCourse(parallel.course)?.title} · Week {parallel.id}</Link>}
          <Link href="/courses">Undergraduate courses</Link>
        </div>
      </div>
    </div>
  </article>
}
