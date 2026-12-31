import {useEffect,useLayoutEffect,useState,useRef,useId} from 'react'
import {ArrowRight,BookOpen} from 'lucide-react'
import {Link,useRoute,go,readable} from '../core/route'
import {vault,useSaved} from '../core/vault'
import {beamPath,surfaceFor} from '../core/surfaces'
import {lens,type Setup,type Take} from '../core/take'
import type {Confidence} from '../core/study'
import {calendarLabel} from '../core/study'
import {suggestedRoute} from '../core/daily'
import {see,useBook,useJourney} from '../core/shelf'
import {chapterFor,nextSkill} from '../course/catalog'
import type {Decision,Guide} from '../course/teaching'
import type {LessonRecord} from '../course/book'
import type {Plates} from '../course/plates/pen'
import {checkStep} from '../course/stepFeedback'
import {Action,Back,Fold,Journal,Mark,Tag} from '../ui/base'
import {WithLesson} from '../ui/load'
import {ConfidenceSelect} from '../ui/controls'
import {focusWorkshop} from '../ui/workshopFocus'
import {Instrument,ModelNote,TableReadout,useBench,Inputs,ValueInput} from '../ui/rig'
import {Preparation} from './Learn'
import {Reading} from './Reading'
import {WorkedCase,type Extra} from './ReadingArticle'
import {MathPanel} from './MathReview'
import './learn.css'

const stages=['predict','try','explain','worked','practice','quiz','reflect'] as const
type Stage=typeof stages[number]
const headings=['Predict','Experiment','Explain','Example','Finish it','Quiz','Reflect']
export type PickState={answer:string,locked:boolean,hint:boolean,tries:number,original:string}
export const blank:PickState={answer:'',locked:false,hint:false,tries:0,original:''}
type StudyPage={
  step:Stage,confidence:Confidence,prediction:PickState,reason:PickState,setup:PickState,
  expanded:boolean,finish:string,tries:number,finishHint:boolean,revealed:boolean,correct:boolean,
  solution:boolean,reflect:string,reading:string
}
const start:StudyPage={step:'predict',confidence:'',prediction:blank,reason:blank,setup:blank,
  expanded:false,finish:'',tries:0,finishHint:false,revealed:false,correct:false,solution:false,reflect:'',reading:''}
export const label=(d:Decision,k:string)=>k==='a'?d.right:k==='b'?d.other:k==='?'?'I don’t know yet':'No prediction recorded'
export function Pick({data,value,set,predict=false}:{data:Decision,value:PickState,set:(v:PickState)=>void,predict?:boolean}){
  const order=Array.from(data.prompt).reduce((n,c)=>n+c.charCodeAt(0),0)%2?['a','b','?']:['b','a','?']
  const good=value.answer==='a'
  const [hidden,hide]=useState(false),group=useId()
  const area=useRef<HTMLDivElement>(null),handoff=useRef(false)
  useLayoutEffect(()=>{
    if(!handoff.current)return
    handoff.current=false
    focusWorkshop(area.current?.querySelector(value.locked?'[role=status]':'input'))
  },[value.locked])
  return <div ref={area} className="guide-question stack">
    <fieldset><legend>{data.prompt}</legend>
      <div className="choices">{order.map(k=><label key={k}>
        <input name={group} type="radio" checked={value.answer===k} disabled={value.locked} onChange={()=>set({...value,answer:k})}/>
        <span>{label(data,k)}</span>
      </label>)}</div>
    </fieldset>
    {!predict&&<>
      {!value.locked&&<div className="actions"><button className="secondary" disabled={!value.answer} onClick={()=>{
        handoff.current=true
        set({...value,locked:true,tries:value.tries+1,original:value.original||value.answer})
      }}>Check reasoning</button>
        <button className="link" aria-expanded={value.hint&&!hidden} onClick={()=>value.hint?hide(!hidden):set({...value,hint:true})}>
          {value.hint&&!hidden?'Hide clue':'A clue'}
        </button>
      </div>}
      {value.locked?<div className="stack-tight inkline" role="status" tabIndex={-1} data-correct={good} aria-labelledby={group+'-result'} aria-describedby={group+'-reason'}>
        <strong id={group+'-result'}>{good?'That fits.':value.tries>1?'Compare your choice with the model.':value.answer==='?'?'Start with this clue.':'Check your reasoning.'}</strong>
        <p id={group+'-reason'}>{good||value.tries>1?data.why:data.clue}</p>
        {!good&&value.tries<2&&<button className="link" onClick={()=>{
          handoff.current=true
          hide(false)
          set({...value,locked:false,answer:'',hint:true})
        }}>Try again</button>}
        {!good&&value.tries>1&&<p>{data.right}</p>}
      </div>:value.hint&&!hidden&&<p className="inkline" role="status">{data.clue}</p>}
    </>}
  </div>
}
export function Example({guide:g,plate}:{guide:Guide,plate?:Plates['example']}){
  const w=g.example
  return <article className="stack explain">
    <Tag>Worked example</Tag>
    <h3>{w.brief}</h3>
    {plate?.()}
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
  const [error,warn]=useState(''),[hideHint,toggleHint]=useState(false),[hideAnswer,toggleAnswer]=useState(false)
  const input=useRef<HTMLInputElement>(null),feedback=useRef<HTMLDivElement>(null),handoff=useRef(false)
  const answer=(s.revealed&&!hideAnswer)||s.correct,hint=s.finishHint&&!hideHint&&!answer
  const checked=s.solution?checkStep(g,s.finish):null
  const message=checked?.status==='retry'&&(hint||answer)?'That result falls outside the tolerance. Check the units and each step in your calculation.':checked?.message
  useLayoutEffect(()=>{
    if(!handoff.current)return
    handoff.current=false
    focusWorkshop(error?input.current:feedback.current)
  })
  const grade=()=>{
    const result=checkStep(g,s.finish)
    if(result.status==='invalid'){
      if(error===result.message)focusWorkshop(input.current)
      else{handoff.current=true;warn(result.message)}
      return
    }
    handoff.current=true
    warn('')
    patch({correct:result.status==='correct',tries:s.tries+1,solution:true})
    see(g.id,'setup')
  }
  return <div className="stack">
    <h3>Finish the calculation</h3>
    <p id="calculation-givens">{f.prompt}</p>
    <form className="stack" onSubmit={e=>{e.preventDefault();if(!checked&&s.finish.trim())grade()}}>
      <div className="field">
        <label htmlFor="calculation-entry">Answer {f.unit?'in '+f.unit:''}</label>
        <input id="calculation-entry" ref={input} type="text" maxLength={100} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-invalid={!!error} aria-describedby="calculation-givens calculation-format calculation-result" value={s.finish} onChange={e=>{warn('');patch({finish:e.target.value,solution:false,correct:false})}}/>
        <div id="calculation-result" ref={feedback} tabIndex={-1} role={error?'alert':'status'} aria-atomic="true">
          {error?<p className="oxide">{error}</p>:checked&&<p className="inkline" data-correct={s.correct}>{message}</p>}
        </div>
        <small id="calculation-format">{f.unit?'A number alone uses '+f.unit+'. You can also include an equivalent unit.':'Use a decimal ratio or include a percent sign.'} Tolerance ±{f.tolerance}{f.unit?' '+f.unit:''}.</small>
      </div>
      {!s.correct&&<div className="actions">
        {checked?<button type="button" className="secondary" onClick={()=>{focusWorkshop(input.current);input.current?.select()}}>Edit answer</button>:
          <button type="submit" className="secondary" disabled={!s.finish.trim()}>Check step</button>}
        {!answer&&<button type="button" className="link" aria-expanded={hint} onClick={()=>s.finishHint?toggleHint(!hideHint):patch({finishHint:true})}>{hint?'Hide hint':'Hint'}</button>}
        <button type="button" className="link" aria-expanded={answer} onClick={()=>{
          if(s.revealed)toggleAnswer(!hideAnswer)
          else{patch({revealed:true});see(g.id,'worked')}
        }}>{answer?'Hide solution':'Show solution'}</button>
      </div>}
    </form>
    {hint&&<p className="inkline" role="status">{f.hint}</p>}
    {answer&&<p className="sheet" role={s.correct?undefined:'status'}>{f.solution}</p>}
    <hr/><h3>Choose the setup</h3>
    <Pick data={g.setup} value={s.setup} set={setup=>{patch({setup});if(setup.locked)see(g.id,'setup')}}/>
    <small>These examples are guided. The quiz gives you different problems to try independently.</small>
  </div>
}
function takeReading(t:Take){
  const where=Math.abs(t.position-.5)<1e-8?'at the center':Math.round(t.position*1000)+' mm from A'
  return (t.edge?'On edge':t.flip?'Ends reversed':'Flat')+', '+where+' · '+readable(lens(t.edge,t.position).sag,6)+' mm sag.'
}
function RailRecord({rail}:{rail:Setup}){
  const first=rail.firstTrial,latest=rail.last
  return <section className="stack-tight">
    <p><b>Where would the camera dip most?</b><br/>{rail.prediction==='middle'?'You predicted the center.':rail.prediction==='support'?'You expected a bigger drop near a support.':'You decided to check before choosing.'}</p>
    <p><b>First take</b><br/>Flat at the center · 3.125 mm sag. The supports hold both ends at zero displacement.</p>
    {first&&<p><b>Your first change</b><br/>{takeReading(first)}</p>}
    {latest&&first&&takeReading(latest)!==takeReading(first)&&<p><b>Your last take</b><br/>{takeReading(latest)}</p>}
    {rail.reflection&&<p><b>Your note to the operator</b><br/>{rail.reflection}</p>}
    <Link href="/lesson/06-03">Reopen the camera setup</Link>
  </section>
}
function Reflection({g,s,patch}:{g:Guide,s:StudyPage,patch:(d:Partial<StudyPage>)=>void}){
  const skill=useBook()[g.id],next=nextSkill(g.id)
  const [note,save]=useSaved('reflection:'+g.id,s.reflect)
  const rail=g.id==='06-03'?vault.get<Setup>('rail-v2'):undefined
  const showRail=rail&&rail.stage>1
  return <div className="split">
    <div className="stack">
      <h2>What changed?</h2>
      {showRail&&<RailRecord rail={rail}/>}
      {(!showRail||s.prediction.original)&&<p><b>Your prediction</b><br/>{label(g.prediction,s.prediction.original||s.prediction.answer)}</p>}
      {(!showRail||s.reading)&&<p><b>Your simulation</b><br/>{s.reading||'You haven’t recorded a trial yet.'}</p>}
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
function LessonPage({lesson:l,read}:{lesson:LessonRecord,read:boolean}){
  const {id,title,rig:r,guide:g}=l
  const {query,hash}=useRoute()
  const key='study:'+id
  const [s,set]=useSaved<StudyPage>(key,start)
  const patch=(d:Partial<StudyPage>)=>set(old=>({...old,...d}))
  const wanted=query.get('step') as Stage
  const step=stages.includes(wanted)?wanted:s.step
  const si=stages.indexOf(step)
  const surface=surfaceFor(id,read?new URLSearchParams():query,'lesson')
  const stepLink=(k:Stage)=>k==='quiz'?'/quiz/'+id:surface.guided(k)
  const b=useBench(r,surface.key)
  const experiment=useRef<HTMLElement>(null),savedPrediction=useRef<HTMLElement>(null)
  const request=useRef<'controls'|'prediction'|null>(null)
  useLayoutEffect(()=>{
    if(request.current==='controls'){
      focusWorkshop(experiment.current?.querySelector('.inputs > :nth-child(2) :is(input[type=range],select)'))
    }else if(request.current==='prediction')focusWorkshop(savedPrediction.current)
    request.current=null
  },[s.expanded,s.prediction.original])
  const chapter=chapterFor(id)
  const [showOpen,toggle]=useState(false)
  const [caseChoice,keepCase]=useSaved<PickState>('worked:'+id+':1',blank)
  const [expanded,openCase]=useState(hash==='#case')
  const later=l.comparison
  const extra:Extra|undefined=later?{
    expanded,
    toggle:show=>{
      openCase(show)
      if(show){
        if(b.playback.playing)b.playback.pause()
        see(id,'worked')
      }
    },
    input:<Pick data={later.pivot} value={caseChoice} set={choice=>{
      keepCase(choice)
      if(choice.locked)see(id,'setup')
    }}/>
  }:undefined
  useLayoutEffect(()=>{if(hash==='#case')openCase(true)},[hash])
  useEffect(()=>{
    see(id,'entered')
    if(read)return
    if(step!==s.step)patch({step})
    if(step==='worked')see(id,'worked')
    if(step==='explain')see(id,'explained')
  },[step,read,id])
  const inCase=later&&expanded&&(read||step==='worked')
  const page=read?'/lesson/'+id+'/text':stepLink(step)
  useJourney({id,name:title,route:page+(inCase?'#case':''),minutes:inCase||step==='reflect'?2:5,
    detail:inCase?later.title:read?'Reading · '+r.title:headings[si]+' · '+r.title})
  const next=(k:Stage,text:string,onClick?:()=>void)=><button className="primary" onClick={()=>{onClick?.();go(stepLink(k))}}>{text}<ArrowRight size={18}/></button>
  const openLab=()=>{
    b.playback.pause()
    go(surface.workshop)
  }
  const comparison=g&&s.prediction.original?<div className="inkline stack-tight">
    <p><b>Your prediction</b> · {label(g.prediction,s.prediction.original)}</p>
    {s.prediction.original!=='a'&&<p>{g.prediction.clue}</p>}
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
      {stages.map((k,i)=><Link key={k} href={stepLink(k)} aria-current={step===k?'step':undefined}><span className="mono">{i+1}</span>{headings[i]}</Link>)}
    </nav>}
    {read||!g?<Reading lesson={l} bench={b} extra={extra} note={s.reflect} lastReading={s.reading}
      saveNote={reflect=>patch({reflect})} saveReading={reading=>patch({reading})}
      firstChoice={g&&s.prediction.original?label(g.prediction,s.prediction.original):undefined}
      prediction={g&&<>
        <Pick data={g.prediction} value={s.prediction} set={prediction=>patch({prediction})} predict/>
        <ConfidenceSelect value={s.confidence} set={confidence=>patch({confidence})}/>
        {s.prediction.original?<small ref={savedPrediction} tabIndex={-1} role="status">We kept your first prediction for the reflection.</small>:
          <button type="button" className="secondary" disabled={!s.prediction.answer} onClick={()=>{
            request.current='prediction'
            patch({prediction:{...s.prediction,original:s.prediction.answer}})
          }}>Keep first prediction</button>}
      </>}
      reason={g&&<Pick data={g.reason} value={s.reason} set={reason=>patch({reason})}/>}
      practice={g&&<Finish g={g} s={s} patch={patch}/>}
    />:step==='predict'?<div className="split">
      <section className="stack"><h2>{title}</h2><p className="lead">{g.encounter}</p><Preparation id={id}/></section>
      <section className="stack tutor"><Pick data={g.prediction} value={s.prediction} set={prediction=>patch({prediction})} predict/>
        <ConfidenceSelect value={s.confidence} set={confidence=>patch({confidence})}/>
        <div className="actions"><button className="primary" disabled={!s.prediction.answer} onClick={()=>{
          patch({prediction:{...s.prediction,original:s.prediction.original||s.prediction.answer}})
          go(stepLink('try'))
        }}>Run the experiment <ArrowRight size={18}/></button><Link href={'/quiz/'+id}>Test out</Link></div>
        {s.prediction.original&&<small>We kept your first prediction for the reflection.</small>}
      </section>
    </div>:step==='try'?<div className="bench-layout">
      <div><Instrument b={b}/></div>
      <section ref={experiment} className="stack tutor">
        <h2>{r.question}</h2><p>{s.expanded?g.investigate:r.instruction}</p>
        <Inputs b={b} first={!s.expanded}/>
        {!s.expanded&&<button className="secondary" onClick={()=>{request.current='controls';patch({expanded:true})}}>Show all controls</button>}
        <button className="link" onClick={openLab}>Take this setup to the full lab</button>
        {s.expanded&&<><p>{b.result.feedback}</p>{comparison}</>}
        {next('explain','Keep this reading',()=>{patch({reading:b.result.description});see(id,'investigated')})}
      </section>
    </div>:step==='explain'?<div className="split">
      <div className="stack"><Instrument b={b} only/>
        {b.result.plots.map((p,i)=><Fold key={i} title={p.title}><TableReadout playing={b.playback.playing} plot={p}/></Fold>)}
        <ModelNote r={r}/><Link href={surface.workshop}>Return to this setup in the lab</Link></div>
      <section className="stack tutor"><h2>Why it happens</h2>
        {comparison}{g.explain.map(t=><p key={t}>{t}</p>)}
        <Pick data={g.reason} value={s.reason} set={reason=>patch({reason})}/>
        <div className="actions">{next('worked','Work an example')}<Link href={'/quiz/'+id}>Go to quiz</Link></div>
      </section>
    </div>:step==='worked'?<div className="split"><div className="sticky stack">
      <h2 className="subhead">Your setup</h2><Instrument b={b} only/>
      <small>These are your last settings. The worked example uses the case described in the question.</small>
      <Fold title="Compare with your setup"><Inputs b={b}/></Fold></div>
      <div className="stack"><Example guide={g} plate={l.plates?.example}/>
        {later&&<WorkedCase study={later} extra={extra} plate={l.plates?.comparison}/>}
        {next('practice','Take the last step')}</div>
    </div>:step==='practice'?<div className="split">
      <div className="stack"><h2>Your turn</h2><p>Try the next case before opening the example.</p>
        <Fold title="Review the example" whenOpened={()=>{patch({finishHint:true});see(id,'worked')}}><Example guide={g} plate={l.plates?.example}/></Fold></div>
      <div className="stack"><Finish g={g} s={s} patch={patch}/>{next('quiz','Close notes & start quiz')}</div>
    </div>:step==='quiz'?<Action href={'/quiz/'+id}>Start the quiz</Action>:<Reflection g={g} s={s} patch={patch}/>}
    {!read&&<MathPanel id={id} onOpen={()=>{if(b.playback.playing)b.playback.pause()}}/>}
    {surface.source==='beam'&&<p className="inkline">The setup came from the beam calculator. <Link href={beamPath} onClick={()=>b.playback.pause()}>Check this frame in the beam calculator</Link></p>}
    {surface.source==='calculator'&&<p className="inkline">These settings are shared with your calculator. <Link href={'/reference/'+id+'#calculator'} onClick={()=>b.playback.pause()}>Return to the calculator</Link></p>}
    <div className="between head-rule"><div className="actions"><Link href={'/lab/'+id}>Free play</Link><Link href={suggestedRoute(id)}>Plan a short experiment</Link><Link href={'/watch/'+id}>Scene by scene</Link><Link href={'/reference/'+id}>Equation & calculator</Link></div>
    {!read&&<button className="link" onClick={()=>toggle(!showOpen)}>{showOpen?'Hide terms':'Terms in this lesson'}</button>}</div>
    {g&&!read&&showOpen&&<Terms guide={g}/>}
  </div>
}
export function Lesson({id,read}:{id:string,read:boolean}){
  return <WithLesson id={id} withCase>{lesson=><LessonPage lesson={lesson} read={read}/>}</WithLesson>
}
