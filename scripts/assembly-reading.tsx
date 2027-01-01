import katex from 'katex'
import {Diagram} from '../src/degree/figures/Ink'
import {brief,title,givens,method,rule,trialPrompts,designPrompts,explainDesign,explainTrial} from '../src/degree/project/assembly/content'
import {solve,observe,defaultSelection,checkOrder} from '../src/degree/project/assembly/model'
import {stressPlate,budgetPlate,trialPlate,setupPlate} from '../src/degree/project/assembly/plates'
import {hours,number,options,description,passLabel,signed} from '../src/degree/project/assembly/record'

export function AssemblyReading(){
  const first=solve(defaultSelection)
  return <article className="flow degree static-course">
    <header className="stack">
      <a href="/courses/senior-design">Senior design notebook</a>
      <p className="mini">Machine design / AX · 1</p><h1>{title}</h1>
      <p className="lead">{brief}</p>
      <p>Try two assemblies on paper. Open each calculation after recording your estimate. JavaScript adds a private worksheet and keeps your first prediction.</p>
    </header>
    <Diagram item={setupPlate(defaultSelection)} folio={first.trial+' / a'} print/>
    <section id="data" className="stack head-rule">
      <h2>On the test bench</h2>
      {givens.map(g=><div className="stack-tight" key={g.title}><h3>{g.title}</h3><p>{g.text}</p></div>)}
    </section>
    <section id="forecast" className="stack head-rule">
      <h2>Trial 01 · 30 N</h2>
      {designPrompts.map(t=><p key={t}>{t}</p>)}
      <h2>Trial 02 · 36 N</h2>
      {trialPrompts.map(t=><p key={t}>{t}</p>)}
    </section>
    <section className="stack head-rule">
      <h2>Calculation method</h2>
      {method.map(m=><details key={m.title}>
        <summary>{m.title}</summary>
        {m.steps.map(s=><div key={s.text}>
          <p>{s.text}</p>
          {s.math&&<div className="static-equation" dangerouslySetInnerHTML={{__html:katex.renderToString(s.math,{displayMode:true,output:'mathml',strict:'error',trust:false,throwOnError:true})}}/>}
        </div>)}
        {m.readings.map(a=><p key={a.href}><a href={a.href}>{a.label}</a></p>)}
      </details>)}
    </section>
    <section id="parts" className="stack head-rule">
      <h2>Compare assemblies</h2>
      {options.map(base=><details key={base.id}><summary>{base.id} · {description(base.selection)} · {base.cost} points</summary>
        {[base,solve(base.selection,'drag')].map(r=>{
          const o=observe(r.selection,r.condition)
          const values={power:number(r.motorW,3)+' W',torque:number(r.motorTorqueNm,5)+' N·m',yield:number(r.yieldFactor),
            fatigue:number(r.fatigueFactor),life:hours(r.lifeAH),position:number(r.guardUm)+' µm'}
          return <details key={r.trial}>
            <summary>{r.trial} · Check the calculation at {r.pullN} N</summary>
            <h3>{passLabel(r)}</h3>
            {checkOrder.map(k=><p key={k}><b>{rule[k].title} · {values[k]} · {r.checks[k]?'Met':'Unmet'}</b> · {rule[k].criterion}. {rule[k].why}</p>)}
            <Diagram item={stressPlate(r)} folio={r.trial+' / b'} print/>
            <Diagram item={budgetPlate(r)} folio={r.trial+' / c'} print/>
            {explainDesign(r).map(text=><p key={text}>{text}</p>)}
            <details><summary>Check the independent mark at 300.05 mm</summary>
              <p>Simulated reading · {signed(o.readingUm,0)} ± {o.boundUm} µm</p>
              <details><summary>Compare with the limit and the prediction</summary>
                <Diagram item={trialPlate(r,o)} folio={r.trial+' / d'} print/>
                {explainTrial(r,o).map(t=><p key={t}>{t}</p>)}
              </details>
            </details>
          </details>
        })}
      </details>)}
    </section>
  </article>
}
