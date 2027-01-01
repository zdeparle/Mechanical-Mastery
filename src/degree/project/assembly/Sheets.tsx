import {ChevronDown} from 'lucide-react'
import {Link} from '../../../core/route'
import {Fold,Tag} from '../../../ui/base'
import {Equation} from '../../Equation'
import {Diagram} from '../../figures/Ink'
import {method,givens,rule,explainDesign,brief,designPrompts,trialPrompts,title} from './content'
import {setupPlate,stressPlate,budgetPlate} from './plates'
import {checkOrder,type AssemblyResult,type Check} from './model'
import {description,hours,number,passLabel,signed} from './record'

export function DataSheet(){
  return <div className="ax-givens">{givens.map(g=><section key={g.title}>
    <h4>{g.title}</h4><p>{g.text}</p>
  </section>)}</div>
}

export function Blank({r}:{r:AssemblyResult}){
  return <article className="study-print design-paper ax-print">
    <div className="design-page">
      <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Senior design / AX · 1</span></div>
      <h1>{title}</h1>
      <p>{brief}</p>
      <h2>{r.id} · {description(r.selection)}</h2>
      <Diagram item={setupPlate(r.selection,r.condition)} folio={r.trial} print/>
      <p>Draw the forces on the shaft at A and B. Mark positive X. Change only the pull for the second trial.</p>
      <table className="ax-ledger">
        <caption>Record the value and circle any missed limit.</caption>
        <thead><tr><th scope="col">Check</th><th scope="col">Limit</th><th scope="col">30 N pull</th><th scope="col">36 N pull</th></tr></thead>
        <tbody>{checkOrder.map(k=><tr key={k}><th scope="row">{rule[k].title}</th><td>{rule[k].criterion}</td><td/><td/></tr>)}</tbody>
      </table>
    </div>
    <div className="design-page">
      <div className="study-print-line"><strong>{r.id}</strong><span>Assumptions and limits</span></div>
      <DataSheet/>
    </div>
    {[designPrompts,trialPrompts].map((questions,i)=><div className="design-page" key={i}>
      <div className="study-print-line"><strong>{r.id}</strong><span>Trial 0{i+1} / {i?'36':'30'} N</span></div>
      <h2>{i?'Test the same hardware':'Defend the design'}</h2>
      <p>{i?'Recalculate all six checks. Give the guarded margin in µm. Record the independent reading only after committing to a prediction.':'State the signed reaction at B and bearing A’s basic life in hours. Calculate all six checks before you choose a second design for comparison.'}</p>
      {questions.map((q,j)=><div key={q} className="ax-blank"><b>{j+1}. {q}</b>{[1,2,3,4,5,6].map(n=><i key={n}/>)}</div>)}
    </div>)}
  </article>
}

export function Methods({trial=false,opened}:{trial?:boolean,opened?:()=>void}){
  // A native toggle event is queued. A fast hand-in could otherwise arrive
  // before the help record. The toggle also covers opening by Find in page.
  return <details className="fold" onToggle={e=>{if(e.currentTarget.open)opened?.()}}>
    <summary onClick={e=>{if(!e.currentTarget.parentElement?.hasAttribute('open'))opened?.()}}>
      {trial?'How to read both intervals':'Work through the equations'}<ChevronDown size={17} aria-hidden/>
    </summary>
    <div className="ax-method stack">
      {method.filter(m=>trial?m.stage==='trial':m.stage==='design').map(m=>
        <Fold key={m.title} title={m.title}>
          <div className="stack">
            {m.steps.map(s=><div key={s.text} className="stack-tight"><p>{s.text}</p>
              {s.math&&<Equation value={s.math} wrap/>}</div>)}
            {m.readings.map(r=><Link key={r.href} href={r.href}>{r.label}</Link>)}
          </div>
        </Fold>)}
    </div>
  </details>
}

export function Metric({label,value}:{label:string,value:string}){
  return <div className="ax-metric"><dt>{label}</dt><dd>{value}</dd></div>
}
export function reading(r:AssemblyResult,key:Check){
  return {
    power:number(r.motorW,3)+' W',
    torque:number(r.motorTorqueNm,5)+' N·m',
    yield:number(r.yieldFactor),
    fatigue:number(r.fatigueFactor),
    life:hours(r.lifeH),
    position:number(r.guardUm)+' µm',
  }[key]
}
export function Checks({r,before}:{r:AssemblyResult,before?:AssemblyResult}){
  return <div className="ax-checks">
    <h3>{passLabel(r)}</h3>
    {before&&<p>Compare the same hardware at 30 N and 36 N. Each duty is rated separately.</p>}
    <div className="stack-tight">
      {checkOrder.map(k=><details key={k} className="ax-check">
        <summary>
          <span><strong>{rule[k].title}</strong><small>{rule[k].criterion}</small></span>
          <span className="ax-check-value">
            {before&&<small>Before · {reading(before,k)}</small>}
            <b>{reading(r,k)}</b>
          </span>
          <span className={'ax-stamp'+(r.checks[k]?'':' ax-short')}>{r.checks[k]?'Met':'Unmet'}</span>
        </summary>
        <p>{rule[k].why}</p>
      </details>)}
    </div>
    <small>Open a row to see its assumptions. Limits use unrounded values.</small>
  </div>
}

export function Calculations({r}:{r:AssemblyResult}){
  const [force,position,bearing,conclusion]=explainDesign(r)
  return <section className="ax-cuts flow">
    <h3>From the belt to the image</h3>
    <div className="ax-pair">
      <div className="stack">
        <Tag>01 / Drive</Tag>
        <h4>One turn of the pulley</h4>
        <p>{r.selection.drive} teeth of 5 mm pitch advance the head {r.selection.drive*5} mm in one revolution. The motor turns eight times to make that move.</p>
        <dl>
          <Metric label="Tight and return tensions" value={r.tightN+' N / '+r.slackN+' N'}/>
          <Metric label="Pitch radius" value={number(r.radiusMm,3)+' mm'}/>
          <Metric label="Pulley speed" value={r.pulleyRpm+' rpm'}/>
          <Metric label="Pulley torque" value={number(r.shaftTorqueNm,5)+' N·m'}/>
          <Metric label="At the carriage" value={number(r.carriageW,3)+' W'}/>
          <Metric label="Motor speed" value={r.motorRpm+' rpm'}/>
          <Metric label="Motor torque" value={reading(r,'torque')}/>
          <Metric label="Motor power" value={reading(r,'power')}/>
        </dl>
      </div>
      <div className="stack">
        <Tag>02 / Load path</Tag>
        <h4>Two forces at the overhang</h4>
        <p>{force}</p>
        <dl>
          <Metric label="Bearing A, on shaft" value={signed(r.reactionAN,0)+' N'}/>
          <Metric label="Bearing B, on shaft" value={signed(r.reactionBN,0)+' N'}/>
          <Metric label="Peak moment at A" value={number(r.momentNmm/1000)+' N·m'}/>
          <Metric label="Basic life at A" value={hours(r.lifeAH)}/>
          <Metric label="Basic life at B" value={hours(r.lifeBH)}/>
        </dl>
        <p>{bearing}</p>
      </div>
    </div>
    <div className="ax-pair">
      <Diagram item={stressPlate(r)} folio={r.trial+' / b'}/>
      <div className="stack">
        <Tag>03 / Fatigue</Tag>
        <h4>Follow one point on the shaft</h4>
        <p>As the shaft turns, the point moves from tension to compression and back. The torque keeps its sign. The Goodman check uses the alternating bending stress and the equivalent mean stress from steady torsion.</p>
        <dl>
          <Metric label="Area moment I" value={number(r.I_mm4)+' mm⁴'}/>
          <Metric label="Polar moment J" value={number(r.J_mm4)+' mm⁴'}/>
          <Metric label="Bending amplitude" value={number(r.bendingMPa)+' MPa'}/>
          <Metric label="Steady shear" value={number(r.shearMPa)+' MPa'}/>
          <Metric label="Peak von Mises stress" value={number(r.misesMPa)+' MPa'}/>
          <Metric label="Yield factor" value={reading(r,'yield')}/>
          <Metric label="Goodman factor" value={reading(r,'fatigue')}/>
        </dl>
      </div>
    </div>
    <div className="ax-pair">
      <Diagram item={budgetPlate(r)} folio={r.trial+' / c'}/>
      <div className="stack">
        <Tag>04 / Registration</Tag>
        <h4>How far does the head fall behind?</h4>
        <p>{position}</p>
        <dl>
          <Metric label="Twist over 160 mm" value={number(r.twistRad*1000,3)+' mrad'}/>
          <Metric label="Total drive lag" value={number(r.lagUm)+' µm'}/>
          <Metric label="Signed prediction" value={signed(r.predictedLowUm)+' to '+signed(r.predictedHighUm)+' µm'}/>
          <Metric label="Comparison reserve" value="6 µm"/>
          <Metric label="Guarded margin" value={signed(r.marginUm)+' µm'}/>
        </dl>
        <p>{conclusion}</p>
      </div>
    </div>
    <Methods/>
  </section>
}
