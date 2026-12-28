import {useEffect,useState} from 'react'
import {ArrowRight,BookOpen} from 'lucide-react'
import {Link,useRoute,go,readable} from '../core/route'
import {vault,useSaved} from '../core/vault'
import type {Confidence} from '../core/study'
import {calendarLabel} from '../core/study'
import {see,useBook,useJourney} from '../core/shelf'
import {chapterFor,nextSkill} from '../course/catalog'
import type {Decision,Guide} from '../course/teaching'
import type {LessonRecord} from '../course/book'
import {parseQuantity} from '../bank/units'
import {Action,Back,Fold,Journal,Mark,Tag} from '../ui/base'
import {WithLesson} from '../ui/load'
import {ConfidenceSelect} from '../ui/controls'
import {Instrument,ModelNote,TableReadout,useBench,Inputs,ValueInput} from '../ui/rig'
import {Preparation} from './Learn'
import './learn.css'

const stages=['predict','try','explain','worked','practice','quiz','reflect'] as const
type Stage=typeof stages[number]
const headings=['Predict','Experiment','Explain','Example','Finish it','Quiz','Reflect']
type PickState={answer:string,locked:boolean,hint:boolean,tries:number,original:string}
const blank:PickState={answer:'',locked:false,hint:false,tries:0,original:''}
type StudyPage={
  step:Stage,confidence:Confidence,prediction:PickState,reason:PickState,setup:PickState,
  expanded:boolean,finish:string,tries:number,finishHint:boolean,revealed:boolean,correct:boolean,
  solution:boolean,reflect:string,reading:string
}
const start:StudyPage={step:'predict',confidence:'',prediction:blank,reason:blank,setup:blank,
  expanded:false,finish:'',tries:0,finishHint:false,revealed:false,correct:false,solution:false,reflect:'',reading:''}
const label=(d:Decision,k:string)=>k==='a'?d.right:k==='b'?d.other:k==='?'?'I don’t know yet':'No prediction recorded'
function Pick({data,value,set,predict=false}:{data:Decision,value:PickState,set:(v:PickState)=>void,predict?:boolean}){
  const order=Array.from(data.prompt).reduce((n,c)=>n+c.charCodeAt(0),0)%2?['a','b','?']:['b','a','?']
  const good=value.answer==='a'
  return <div className="guide-question stack">
    <fieldset><legend>{data.prompt}</legend>
      <div className="choices">{order.map(k=><label key={k}>
        <input name={data.prompt} type="radio" checked={value.answer===k} disabled={value.locked} onChange={()=>set({...value,answer:k})}/>
        <span>{label(data,k)}</span>
      </label>)}</div>
    </fieldset>
    {!predict&&<>
      {!value.locked&&<div className="actions"><button className="secondary" disabled={!value.answer} onClick={()=>set({...value,locked:true,tries:value.tries+1,original:value.original||value.answer})}>Check reasoning</button>
        {!value.hint&&<button className="link" onClick={()=>set({...value,hint:true})}>A clue</button>}
      </div>}
      {value.locked?<div className="stack-tight inkline" role="status">
        <strong>{good?'That fits.':value.answer==='?'?'Consider the opposite case.':'Try a different case.'}</strong>
        <p>{good||value.tries>1?data.why:data.clue}</p>
        {!good&&value.tries<2&&<button className="link" onClick={()=>set({...value,locked:false,answer:'',hint:true})}>Try again</button>}
        {!good&&value.tries>1&&<p>{data.right}</p>}
      </div>:value.hint&&<p className="inkline">{data.clue}</p>}
    </>}
  </div>
}
export function Example({guide:g}:{guide:Guide}){
  const w=g.example
  return <article className="stack explain">
    <Tag>Worked example</Tag>
    <h3>{w.brief}</h3>
    <div><h4>Estimate</h4><p>{w.estimate}</p></div>
    <div><h4>Choose a model</h4><p>{w.model}</p></div>
    <ol className="derivation">{w.steps.map((s,i)=><li key={i}><span>{s}</span></li>)}</ol>
    <p className="inkline">{w.result}</p>
    <div><h4>Check the result</h4><p>{w.check}</p></div>
  </article>
}
export function Terms({guide:g}:{guide:Guide}){
  return <dl className="term-list">{g.glossary.map(([t,v])=><div className="ruled-row" key={t}><dt><strong>{t}</strong></dt><dd>{v}</dd></div>)}</dl>
}
function Finish({g,s,patch}:{g:Guide,s:StudyPage,patch:(d:Partial<StudyPage>)=>void}){
  const f=g.finish
  const [error,warn]=useState('')
  const grade=()=>{
    const val=parseQuantity(s.finish,f.unit)
    if('error' in val){warn(val.error);return}
    warn('')
    const correct=Math.abs(val.value-f.answer)<=f.tolerance+Number.EPSILON*8*Math.max(1,Math.abs(f.answer))
    patch({correct,tries:s.tries+1,solution:true})
    see(g.id,'setup')
  }
  return <div className="stack">
    <h3>Finish the calculation</h3>
    <p>{f.prompt}</p>
    <form className="stack" onSubmit={e=>{e.preventDefault();grade()}}>
      <label className="field">Answer {f.unit?'in '+f.unit:''}<input type="text" maxLength={100} value={s.finish} onChange={e=>{warn('');patch({finish:e.target.value,solution:false,correct:false})}}/></label>
      <div className="actions">
        <button className="secondary" disabled={!s.finish.trim()||s.solution}>Check step</button>
        {!s.finishHint&&<button type="button" className="link" onClick={()=>patch({finishHint:true})}>Hint</button>}
        {!s.revealed&&<button type="button" className="link" onClick={()=>{patch({revealed:true});see(g.id,'worked')}}>Show solution</button>}
      </div>
    </form>
    {error&&<p role="alert">{error}</p>}
    {s.solution&&<p role="status">{s.correct?'That result is within tolerance.':'Take another look at the units and the order of the operations.'}</p>}
    {s.finishHint&&<p className="inkline">{f.hint}</p>}
    {(s.revealed||s.correct)&&<p className="sheet">{f.solution}</p>}
    <hr/><h3>Choose the setup</h3>
    <Pick data={g.setup} value={s.setup} set={setup=>{patch({setup});if(setup.locked)see(g.id,'setup')}}/>
    <small>These examples are guided. The quiz gives you different problems to try independently.</small>
  </div>
}
function Reflection({g,s,patch}:{g:Guide,s:StudyPage,patch:(d:Partial<StudyPage>)=>void}){
  const skill=useBook()[g.id],next=nextSkill(g.id)
  const [note,save]=useSaved('reflection:'+g.id,s.reflect)
  return <div className="split">
    <div className="stack">
      <h2>What changed?</h2>
      <p><b>Your prediction</b><br/>{label(g.prediction,s.prediction.original||s.prediction.answer)}</p>
      <p><b>Your simulation</b><br/>{s.reading||'You haven’t recorded a trial yet.'}</p>
      <p className="inkline">{g.takeaway}</p>
      <label className="field">{g.reflect}<textarea rows={4} value={note} placeholder="Keep a note for next time…" maxLength={3000} onChange={e=>{save(e.target.value);patch({reflect:e.target.value})}}/></label>
    </div>
    <aside className="stack sheet"><Tag>{skill.state}</Tag>
      {skill.dueDay!==undefined?<p>Your next check is {skill.due?'due now':calendarLabel(skill.dueDay)}. It will use a different problem.</p>:<p>Try an application and a second kind of problem without help to start the review schedule.</p>}
      {skill.repair?<Action href={'/repair/'+g.id}>Revisit the last miss</Action>:skill.due?<Action href={'/review/'+g.id}>Try a review</Action>:skill.independent===undefined?<Action href={'/quiz/'+g.id}>Take the check</Action>:<Action href="/today">Finish for today</Action>}
      {g.id.endsWith('04')&&<Link href={'/challenge/'+g.id}>Take the chapter challenge</Link>}
      {next&&<Link href={'/lesson/'+next.id}>Next · {next.title}</Link>}
      <Link href={'/progress/'+g.id}>See all your evidence</Link>
    </aside>
  </div>
}
const stepLink=(id:string,k:Stage)=>k==='quiz'?'/quiz/'+id:'/lesson/'+id+'?step='+k
function LessonPage({lesson:l,read}:{lesson:LessonRecord,read:boolean}){
  const {id,title,rig:r,guide:g}=l
  const {query}=useRoute()
  const key='study:'+id
  const [s,set]=useSaved<StudyPage>(key,start)
  const patch=(d:Partial<StudyPage>)=>set(old=>({...old,...d}))
  const wanted=query.get('step') as Stage
  const step=stages.includes(wanted)?wanted:s.step
  const si=stages.indexOf(step)
  const b=useBench(r,'experiment:'+id)
  const chapter=chapterFor(id)
  const [showOpen,toggle]=useState(false)
  useEffect(()=>{
    see(id,'entered')
    if(read)return
    if(step!==s.step)patch({step})
    if(step==='worked')see(id,'worked')
    if(step==='explain')see(id,'explained')
  },[step,read,id])
  useJourney({id,name:title,route:read?'/lesson/'+id+'/text':stepLink(id,step),minutes:step==='reflect'?2:5,detail:read?'Reading · '+r.title:headings[si]+' · '+r.title})
  const next=(k:Stage,text:string,onClick?:()=>void)=><button className="primary" onClick={()=>{onClick?.();go(stepLink(id,k))}}>{text}<ArrowRight size={18}/></button>
  const openLab=()=>{
    vault.put('lab:'+id,{...b.state,values:b.values,t:b.playback.t})
    go('/lab/'+id)
  }
  const comparison=g&&s.prediction.original?<div className="inkline stack-tight">
    <p><b>Your prediction</b> · {label(g.prediction,s.prediction.original)}</p>
    <p>{g.prediction.why}</p>
  </div>:null
  return <div className={'page flow guide'+(read?' reading narrow':'')}>
    <div className="between">
      <Back href={'/learn#chapter-'+chapter.id}>{chapter.name}</Back>
      <div className="row tools">
        <Link className="subtle" href={'/lesson/'+id+(read?'':'/text')}><BookOpen size={18}/>{read?'Interactive lesson':'Read'}</Link>
        <Journal id={id} title={title}/><Mark id={id} title={title}/>
      </div>
    </div>
    <header className="stack-tight"><Tag>{id.replace('-','.')} / {chapter.machine}</Tag><h1>{r.title}</h1><p className="lead">{l.objective}</p></header>
    {!read&&g&&<nav aria-label="Lesson chapters" className="sequence">
      {stages.map((k,i)=><Link key={k} href={stepLink(id,k)} aria-current={step===k?'step':undefined}><span className="mono">{i+1}</span>{headings[i]}</Link>)}
    </nav>}
    {read||!g?<article className="flow">
      <h2>{title}</h2>
      <p className="lead">{g?.encounter??r.question}</p>
      {g&&<Fold title={g.prediction.prompt}><p>{g.prediction.why}</p></Fold>}
      <section className="stack"><h3>Run the experiment</h3><p>{l.instructions}</p>
        <Instrument b={b} only/><Inputs b={b}/><p>{b.result.description}</p><p className="inkline">{b.result.feedback}</p>
      </section>
      {g&&<div className="stack"><h3>Why it happens</h3>{g.explain.map(t=><p key={t}>{t}</p>)}</div>}
      <ModelNote r={r} links={false}/>
      {g&&<><Example guide={g}/><Finish g={g} s={s} patch={patch}/><h3>In this lesson</h3><Terms guide={g}/><p className="inkline">{g.takeaway}</p></>}
      <div className="actions"><Action href={'/quiz/'+id}>Check your understanding</Action><Link href={'/lesson/'+id}>Back to the machine</Link></div>
    </article>:step==='predict'?<div className="split">
      <section className="stack"><h2>{title}</h2><p className="lead">{g.encounter}</p><Preparation id={id}/></section>
      <section className="stack tutor"><Pick data={g.prediction} value={s.prediction} set={prediction=>patch({prediction})} predict/>
        <ConfidenceSelect value={s.confidence} set={confidence=>patch({confidence})}/>
        <div className="actions"><button className="primary" disabled={!s.prediction.answer} onClick={()=>{
          patch({prediction:{...s.prediction,original:s.prediction.original||s.prediction.answer}})
          go(stepLink(id,'try'))
        }}>Run the experiment <ArrowRight size={18}/></button><Link href={'/quiz/'+id}>Test out</Link></div>
        {s.prediction.original&&<small>We kept your first prediction for the reflection.</small>}
      </section>
    </div>:step==='try'?<div className="bench-layout">
      <div><Instrument b={b}/></div>
      <section className="stack tutor">
        <h2>{r.question}</h2><p>{s.expanded?g.investigate:r.instruction}</p>
        {s.expanded?<Inputs b={b}/>:<>
          <Inputs b={b} first/><button className="secondary" onClick={()=>patch({expanded:true})}>Show all controls</button>
        </>}
        <button className="link" onClick={openLab}>Take this setup to the full lab</button>
        {s.expanded&&<><p>{b.result.feedback}</p>{comparison}</>}
        {next('explain','Keep this reading',()=>{patch({reading:b.result.description});see(id,'investigated')})}
      </section>
    </div>:step==='explain'?<div className="split">
      <div className="stack"><Instrument b={b} only/>
        {b.result.plots.map((p,i)=><Fold key={i} title={p.title}><TableReadout plot={p}/></Fold>)}
        <ModelNote r={r}/></div>
      <section className="stack tutor"><h2>Why it happens</h2>
        {comparison}{g.explain.map(t=><p key={t}>{t}</p>)}
        <Pick data={g.reason} value={s.reason} set={reason=>patch({reason})}/>
        <div className="actions">{next('worked','Work an example')}<Link href={'/quiz/'+id}>Go to quiz</Link></div>
      </section>
    </div>:step==='worked'?<div className="split"><div className="sticky stack">
      <h3>Your setup</h3><Instrument b={b} only/>
      <small>These are your last settings. The worked example uses the case described in the question.</small>
      <Fold title="Compare with your setup"><Inputs b={b}/></Fold></div>
      <div className="stack"><Example guide={g}/>{next('practice','Take the last step')}</div>
    </div>:step==='practice'?<div className="split">
      <div className="stack"><h2>Your turn</h2><p>Try the next case before opening the example.</p>
        <Fold title="Review the example" whenOpened={()=>{patch({finishHint:true});see(id,'worked')}}><Example guide={g}/></Fold></div>
      <div className="stack"><Finish g={g} s={s} patch={patch}/>{next('quiz','Close notes & start quiz')}</div>
    </div>:step==='quiz'?<Action href={'/quiz/'+id}>Start the quiz</Action>:<Reflection g={g} s={s} patch={patch}/>}
    <div className="between head-rule"><div className="actions"><Link href={'/lab/'+id}>Free play</Link><Link href={'/watch/'+id}>Scene by scene</Link><Link href={'/reference/'+id}>Equation & calculator</Link></div>
    {!read&&<button className="link" onClick={()=>toggle(!showOpen)}>{showOpen?'Hide terms':'Terms in this lesson'}</button>}</div>
    {g&&!read&&showOpen&&<Terms guide={g}/>}
  </div>
}
export function Lesson({id,read}:{id:string,read:boolean}){
  return <WithLesson id={id}>{lesson=><LessonPage lesson={lesson} read={read}/>}</WithLesson>
}
