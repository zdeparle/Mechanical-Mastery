import type {ReactNode} from 'react'
import {panAcross} from '../ui/pan'
import {ChevronDown} from 'lucide-react'
import type {LessonRecord} from '../course/book'
import type {Plates} from '../course/plates/pen'
import type {Bridge} from '../course/bridges'
import {titleFor} from '../course/catalog'
import {Link} from '../core/route'
import type {Decision,Guide} from '../course/teaching'
import {readingFor,type ReadingComparison} from '../course/reading'
import {digits,readable} from '../rigs/format'
import type {Control,Rig,Values} from '../rigs/types'

/** A complete article with no browser dependency. The interactive reader
 * supplies controls in the same places as the paper-and-pencil alternatives. */
interface ReadingProps {
  lesson:LessonRecord
  equation:ReactNode
  prediction?:ReactNode
  firstChoice?:string
  experiment?:ReactNode
  samples?:ReactNode
  reason?:ReactNode
  practice?:ReactNode
  extra?:Extra
  reflection?:ReactNode
  opened?:Set<string>
  onCheck?:()=>void
  onWorked?:()=>void
}
function Reveal({name,title,children,onOpen}:{name:string,title:string,children:ReactNode,onOpen?:()=>void}){
  return <details data-reveal={name} className="fold" onToggle={e=>{if(e.currentTarget.open)onOpen?.()}}>
    <summary>{title}<ChevronDown size={17} aria-hidden="true"/></summary>
    <div className="stack-tight">{children}</div>
  </details>
}
function PaperQuestion({decision:d}:{decision:Decision}){
  const choices=[d.right,d.other]
  if(d.prompt.length%2===0)choices.reverse()
  return <div className="stack-tight">
    <p><strong>{d.prompt}</strong></p>
    <ol>{choices.map(t=><li key={t}>{t}</li>)}</ol>
  </div>
}
function PaperCheck({decision:d,part,opened}:{decision:Decision,part:string,opened?:Set<string>}){
  if(opened&&!opened.has(part+'-clue')&&!opened.has(part+'-why'))return null
  return <div className="stack">
    {!opened&&<PaperQuestion decision={d}/>}
    <div>
      {(!opened||opened.has(part+'-clue'))&&<Reveal name={part+'-clue'} title="A clue"><p>{d.clue}</p></Reveal>}
      {(!opened||opened.has(part+'-why'))&&<Reveal name={part+'-why'} title="Check your reasoning"><p><strong>{d.right}</strong></p><p>{d.why}</p></Reveal>}
    </div>
  </div>
}
export type Extra={input:ReactNode,expanded:boolean,toggle:(show:boolean)=>void}

/** Use the same case, question and source on the machine and in print. */
export function WorkedCase({study:c,extra,opened,article=false,plate}:{study:Bridge,extra?:Extra,opened?:Set<string>,article?:boolean,plate?:Plates['comparison']}){
  return <details data-reveal="comparison" className="fold worked-case" open={extra?.expanded}
    onToggle={e=>extra?.toggle(e.currentTarget.open)}>
    <summary id="case"><span><small>Another case</small><br/>{c.title}</span><ChevronDown size={17} aria-hidden="true"/></summary>
    <div className="stack">
      <p>{c.scene}</p>
      {plate?.()}
      <div className="stack-tight"><h4>Estimate</h4><p>{c.estimate}</p></div>
      <ol className="derivation">{c.steps.map((line,i)=><li key={i}><span>{line}</span></li>)}</ol>
      <p className="inkline">{c.check}</p>
      <h4>Change one condition</h4>
      {extra?.input}
      {(!extra||opened)&&<PaperCheck part="comparison" decision={c.pivot} opened={opened}/>}
      <div className="stack-tight">
        {c.connection&&<Link href={'/lesson/'+c.connection+'/text#model'}>Review {titleFor(c.connection)}</Link>}
        {article?<a href="#case-source">Source for this example</a>:
          <a href={c.source.url} rel="noreferrer">{c.source.label}</a>}
      </div>
    </div>
  </details>
}
function PaperPractice({guide:g,opened}:{guide:Guide,opened?:Set<string>}){
  if(opened&&!['hint','solution','setup-clue','setup-why'].some(id=>opened.has(id)))return null
  const f=g.finish
  return <div className="stack">
    {!opened&&<><h3>Finish the calculation</h3><p>{f.prompt}</p>
      {f.unit&&<p>Give your answer in {f.unit}.</p>}</>}
    <div>
      {(!opened||opened.has('hint'))&&<Reveal name="hint" title="Hint"><p>{f.hint}</p></Reveal>}
      {(!opened||opened.has('solution'))&&<Reveal name="solution" title="Show solution"><p>{f.solution}</p></Reveal>}
    </div>
    {!opened&&<h3>Choose the setup</h3>}<PaperCheck part="setup" decision={g.setup} opened={opened}/>
  </div>
}
const setting=(c:Control,input:Values)=>{
  const v=input[c.key]
  return c.options?.[v]??(readable(v,8)+(c.unit?' '+c.unit:''))
}
function TrialInputs({rig:r,comparison:c}:{rig:Rig,comparison:ReadingComparison}){
  const initial=c.rows[0].inputs
  const shared=r.controls.filter(spec=>c.rows.every(row=>row.inputs[spec.key]===initial[spec.key]))
  const changes=r.controls.filter(spec=>!shared.includes(spec))
  const playback=c.rows.some(row=>row.fraction!==1)
  return <Reveal name="trials" title="Input values for each trial">
    {shared.length>0&&<div>
      <h4>Held fixed</h4>
      <ul>{shared.map(spec=><li key={spec.key}>{spec.label} · {setting(spec,initial)}</li>)}</ul>
    </div>}
    <dl className="term-list">{c.rows.map(row=><div key={row.label} className="ruled-row">
      <dt><strong>{row.label}</strong></dt>
      <dd>
        {changes.map(spec=><div key={spec.key}>{spec.label} · {setting(spec,row.inputs)}</div>)}
        {playback&&<div>Run position · {readable(100*row.fraction,3)}%</div>}
      </dd>
    </div>)}</dl>
    {playback&&<small>Run position is the fraction of the recorded motion. The table uses the exact sampling instant even when its percentage is rounded.</small>}
  </Reveal>
}
export function ReadingTable({comparison:c}:{comparison:ReadingComparison}){
  return <div className="scroll" role="region" tabIndex={0} aria-label="Simulated readings" onKeyDown={panAcross}>
    <table>
      <caption>Simulation · {c.caption}</caption>
      <thead><tr><th scope="col">Trial</th>{c.rows[0].readings.map(m=><th scope="col" key={m.key}>{m.label}</th>)}</tr></thead>
      <tbody>{c.rows.map(row=><tr key={row.label}>
        <th scope="row">{row.label}</th>
        {row.readings.map(m=><td key={m.key}>{digits(m.value,m.digits)}{m.unit?'\u00a0'+m.unit:''}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}
export function ReadingArticle({lesson:l,equation,prediction,firstChoice,experiment,samples,reason,practice,extra,reflection,opened,onCheck,onWorked}:ReadingProps){
  const {rig:r,guide:g}=l
  const w=g?.example
  const comparison=readingFor(r)
  return <article data-reading={l.id} className="flow reading">
    <section className="stack">
      <h2>{l.title}</h2>
      <p className="lead">{g?.encounter??r.question}</p>
      {g&&(prediction??<PaperQuestion decision={g.prediction}/>)}
    </section>
    <section className="stack">
      <h3>Run the experiment</h3>
      <p>{l.instructions}</p>
      <p>{r.sign}</p>
      <ReadingTable comparison={comparison}/>
      <TrialInputs rig={r} comparison={comparison}/>
      {experiment}
      <Reveal name="prediction" title="Compare with your prediction" onOpen={onCheck}>
        {firstChoice&&<p><b>Your first prediction</b> · {firstChoice}</p>}
        {g&&firstChoice&&firstChoice!==g.prediction.right&&<p>{g.prediction.clue}</p>}
        {g&&<><p><strong>{g.prediction.right}</strong></p><p>{g.prediction.why}</p></>}
        <p>{comparison.interpretation}</p>
      </Reveal>
    </section>
    <section className="stack">
      <h3 id="model">Explain</h3>
      {g?.explain.map(p=><p key={p}>{p}</p>)}
      {samples}
      <h4>What the model assumes</h4>
      <p>{r.assumptions}</p>
      {equation}
      <p>{r.symbols}</p>
      <Reveal name="equation" title="How the equation follows"><p>{r.derive}</p></Reveal>
      <h4>When would this be wrong?</h4>
      <p>{r.counterexample}</p><p>{r.limit}</p>
      {reason}
      {g&&(!reason||opened)&&<PaperCheck part="reason" decision={g.reason} opened={opened}/>}
    </section>
    {g&&w&&<>
      <section className="stack explain">
        <h3>Worked example</h3>
        <p className="lead">{w.brief}</p>
        {l.plates?.example()}
        <div className="stack-tight"><h4>Estimate</h4><p>{w.estimate}</p></div>
        <div className="stack-tight"><h4>Choose a model</h4><p>{w.model}</p></div>
        <ol className="derivation">{w.steps.map((s,i)=><li key={i}><span>{s}</span></li>)}</ol>
        <p className="inkline">{w.result}</p>
        <div className="stack-tight"><h4>Check the result</h4><p>{w.check}</p></div>
      </section>
      {l.comparison&&<WorkedCase study={l.comparison} extra={extra} opened={opened} article plate={l.plates?.comparison}/>}
      <Reveal name="practice" title="Extra practice" onOpen={onWorked}>{practice}{(!practice||opened)&&<PaperPractice guide={g} opened={opened}/>}</Reveal>
      <section className="stack">
        <h3>What changed?</h3>
        <p className="inkline">{g.takeaway}</p>
        {reflection??<p>{g.reflect}</p>}
      </section>
      <section className="stack-tight">
        <h3>Terms in this lesson</h3>
        <dl className="term-list">{g.glossary.map(([term,definition])=><div className="ruled-row" key={term}>
          <dt><strong>{term}</strong></dt><dd>{definition}</dd>
        </div>)}</dl>
      </section>
    </>}
    <section className="stack">
      <h3>Engineering references</h3>
      <ul>{r.sources.map(a=><li key={a.url}><a rel="noreferrer" href={a.url}>{a.label}</a></li>)}</ul>
      {l.comparison&&<p id="case-source">Another case · <a rel="noreferrer" href={l.comparison.source.url}>{l.comparison.source.label}</a></p>}
    </section>
  </article>
}
