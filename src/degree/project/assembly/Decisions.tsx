import {useState} from 'react'
import {Link,go} from '../../../core/route'
import {useSaved,useVault} from '../../../core/vault'
import {Fold,Tag} from '../../../ui/base'
import {Diagram} from '../../figures/Ink'
import {fromLesson} from '../brief'
import {designPrompts,explainTrial,trialPrompts} from './content'
import {solve,observe,type AssemblyResult} from './model'
import {trialPlate} from './plates'
import {currentArticle,type Design,type Verdict,type Assessment,type Defense} from './validation'
import {articles,allowable,disposition,description,initialDesign,initialAssessment,initialDefense,
  modelLabels,pointLabels,plans,recordKeys,url,number,hours,signed} from './record'
import {Methods,Metric} from './Sheets'

function SavedChoice({d}:{d:Design}){
  return <div className="stack ax-receipt">
    <h4>Alternative set aside · {d.alternative}</h4>
    <p className="ax-own">{d.basis}</p>
    <h4>What could overturn the choice?</h4>
    <p className="ax-own">{d.experiment}</p>
  </div>
}
function Compare({mine,other}:{mine:AssemblyResult,other:AssemblyResult}){
  return <div className="ax-comparison">
    <h4>At 30 N on each article</h4>
    <div className="ax-pair">
      {[mine,other].map(r=><div key={r.id}>
        <strong>{r.id}</strong>
        <dl>
          <Metric label="Effort" value={r.cost+' points'}/>
          <Metric label="Motor" value={number(r.motorTorqueNm,4)+' N·m'}/>
          <Metric label="Life at A" value={hours(r.lifeAH)}/>
          <Metric label="Margin" value={signed(r.marginUm)+' µm'}/>
        </dl>
      </div>)}
    </div>
  </div>
}

export function Carry({r}:{r:AssemblyResult}){
  const db=useVault()
  const k=recordKeys(r.id)
  const [d,edit]=useSaved(k.design,initialDesign)
  const [message,warn]=useState('')
  const saved=db.get<Design>(k.carry)
  const others=articles(db).filter(a=>a.first&&a.base.id!==r.id).map(a=>a.base)
  const other=others.find(a=>a.id===d.alternative)
  function take(){
    if(!other||!d.basis.trim()||!d.experiment.trim()){
      warn('Compare two calculated assemblies, explain your choice and name a test that could change it.')
      return
    }
    if(!db.put(k.carry,d)){warn('The decision could not be saved. Check storage and try again.');return}
    db.put(currentArticle,r.id)
    go(url(r.id,'drag'))
  }
  return <section id="decision" className="stack head-rule">
    <Tag>Design I / Decision</Tag>
    <h2>{saved?'What you sent to trial 02':'Which assembly would you test?'}</h2>
    {saved?<><SavedChoice d={saved}/>
      <Link className="primary" href={url(r.id,'drag')}>Open {r.id} at 36 N</Link></>:<>
      <p>{designPrompts[2]}</p>
      <p>You can test a design that misses a limit to investigate why. Taking a design to trial 02 preserves your first decision. You can still test a different assembly.</p>
      <Link className="link" href="#parts">Calculate another assembly</Link>
      {!others.length?<p className="inkline">Change a part in the drawing above and work through one more configuration. Both records will stay in your notebook. Return here to compare them.</p>:
      <div className="stack">
        <label className="field">Alternative to {r.id}
          <select value={d.alternative} onChange={e=>{const alternative=e.target.value;edit(v=>({...v,alternative}))}}>
            <option value="">Choose another calculated assembly</option>
            {others.map(a=><option key={a.id} value={a.id}>{a.id} · {description(a.selection)}</option>)}
          </select>
        </label>
        {other&&<Compare mine={r} other={other}/>}
        <div className="ax-pair">
          <label className="field">Why take {r.id} forward?
            <small>Give a force calculation and a limit or assumption that separates the two choices. Include the fabrication effort.</small>
            <textarea value={d.basis} rows={5} maxLength={2000} onChange={e=>{const basis=e.target.value;edit(s=>({...s,basis}))}}/>
          </label>
          <label className="field">A test that could change my mind
            <small>Give the datum, duty, measurement and a result that would reverse the decision.</small>
            <textarea value={d.experiment} rows={5} maxLength={1500} onChange={e=>{const experiment=e.target.value;edit(s=>({...s,experiment}))}}/>
          </label>
        </div>
        {message&&<p role="alert">{message}</p>}
        <div className="actions">
          <button className="primary" onClick={take}>Take {r.id} to trial 02</button>
          {other&&<Link href={url(other.id,'scan','decision')}>Defend {other.id} instead</Link>}
        </div>
      </div>}
    </>}
    <Link href={fromLesson('capstone1','14')}>Return to the term 7 design review</Link>
  </section>
}

function Evaluate({r,v}:{r:AssemblyResult,v:Verdict}){
  const o=observe(r.selection)
  const previous=solve(r.selection),prior=observe(r.selection,'scan')
  const [point,agreement,decision]=explainTrial(r,o)
  const fit=o.consistent?'consistent':'gap'
  return <section id="verdict" className="flow">
    <div className="ax-pair">
      <Diagram item={trialPlate(r,o)} folio={r.trial+' / d'}/>
      <div className="stack">
        <Tag>{v.skipped?'Judgment skipped':'Your two comparisons'}</Tag>
        <h3>{pointLabels[o.comparison]}</h3>
        {!v.skipped&&<b>First judgment · {v.point&&pointLabels[v.point]} · {v.point===o.comparison?'Agrees':'Check both endpoints'}</b>}
        <p>{point}</p>
        <h3>{modelLabels[fit]}</h3>
        {!v.skipped&&<b>First judgment · {v.model&&modelLabels[v.model]} · {v.model===fit?'Agrees':'Check the signed intervals'}</b>}
        <p>{agreement}</p>
        <p>{decision}</p>
      </div>
    </div>
    <div className="ax-pair">
      <div className="stack ax-receipt">
        <h4>{v.plan?plans[v.plan]:'Decision still open'}</h4>
        {v.reason&&<p className="ax-own">{v.reason}</p>}
        <p>{disposition(r,o,v)}</p>
      </div>
      <div className="stack">
        <h4>{allowable(r,o)?'A point worth following up':'What remains unresolved?'}</h4>
        <p>{allowable(r,o)?
          'The mechanical checks and this mark support further testing. One mark cannot establish the performance of the scanner across a whole sheet.':
          'Treat mechanical checks, agreement with the model and evidence at the mark as separate findings. State which still needs work in your defense.'}</p>
        <Fold title="Compare the original reading">
          <p>At 30 N, the same mark gave {signed(prior.readingUm,0)} ± {prior.boundUm} µm. At 36 N, the reading is {signed(o.readingUm,0)} ± {o.boundUm} µm.</p>
          <p>The change in the center readings is {signed(o.readingUm-prior.readingUm,0)} µm. The drive model alone predicts a change of {signed(previous.lagUm-r.lagUm)} µm. Which errors could be common to both runs? State what you would need to know before attributing the difference to cable drag.</p>
        </Fold>
        <Methods trial/>
      </div>
    </div>
  </section>
}

export function MarkTest({r}:{r:AssemblyResult}){
  const db=useVault(),k=recordKeys(r.id)
  const [a,edit]=useSaved(k.judge,initialAssessment)
  const [message,set]=useState('')
  const {readingUm,boundUm}=observe(r.selection)
  const saved=db.get<Verdict>(k.verdict)
  function check(skipped:boolean){
    if(!skipped&&(!a.point||!a.model||!a.plan||!a.reason.trim())){
      set('Record both comparisons, a next step and your reasoning. You can also skip this judgment.')
      return
    }
    if(!db.put<Verdict>(k.verdict,{...a,skipped})){set('The comparison could not be saved. Check storage and try again.');return}
    go(url(r.id,'drag','verdict'))
  }
  function select(name:'point'|'model'|'plan',prompt:string,labels:Record<string,string>){
    return <label className="field">{prompt}
      <select value={a[name]} onChange={e=>{const value=e.target.value;edit(s=>({...s,[name]:value} as Assessment))}}>
        <option value="">Choose a judgment</option>
        {Object.entries(labels).map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select>
    </label>
  }
  return <section id="observation" className="flow head-rule">
    <div className="ax-pair">
      <div className="stack">
        <Tag>Design II / Independent observation</Tag>
        <h2>One mark held out of calibration</h2>
        <p>The simulated instrument measures actual X minus intended X. The uncertainty is a hard bound for this reading. The reading already includes drive motion.</p>
      </div>
      <div className="ax-measure">
        <span className="mini">{r.trial} / Simulated reading</span>
        <strong>{signed(readingUm,0)} ± {boundUm} µm</strong>
        <p>At X = 300.05 mm · 22 °C · 36 N</p>
        <p>Signed prediction · {signed(r.predictedLowUm)} to {signed(r.predictedHighUm)} µm</p>
      </div>
    </div>
    {saved?<Evaluate r={r} v={saved}/>:<>
      <p className="lead">{trialPrompts[1]}</p>
      <div className="ax-pair">
        <div className="stack">
          {select('point','Absolute error against 80 µm',pointLabels)}
          {select('model','Signed reading against prediction',modelLabels)}
          {select('plan','Proposed next step',plans)}
        </div>
        <label className="field">What does the evidence support?
          <small>Give the two endpoints of the measured interval and explain the action you propose. Your first judgment stays on this sheet.</small>
          <textarea rows={7} value={a.reason} maxLength={1800} onChange={e=>{const reason=e.target.value;edit(s=>({...s,reason}))}}/>
        </label>
      </div>
      {message&&<p role="alert">{message}</p>}
      <div className="actions"><button className="primary" onClick={()=>check(false)}>Check both comparisons</button>
        <button className="link" onClick={()=>check(true)}>Show the result without a judgment</button></div>
    </>}
  </section>
}

export function Defend({r}:{r:AssemblyResult}){
  const db=useVault(),k=recordKeys(r.id)
  const [d,edit]=useSaved<Defense>(k.defense,initialDefense)
  const carried=db.get<Design>(k.carry)
  const count=Object.values(d).filter(v=>v.trim()).length
  return <section id="defense" className="stack head-rule">
    <Tag>Design II / Defense</Tag>
    <h2>Defend your next move</h2><p>{trialPrompts[2]}</p>
    {carried&&<Fold title="Reopen your first decision"><SavedChoice d={carried}/></Fold>}
    <label className="field">What is the strongest objection?
      <textarea value={d.objection} rows={3} maxLength={1500} onChange={e=>{const objection=e.target.value;edit(s=>({...s,objection}))}}/>
    </label>
    <label className="field">Which test would distinguish the explanations?
      <textarea value={d.action} rows={3} maxLength={1800} onChange={e=>{const action=e.target.value;edit(s=>({...s,action}))}}/>
    </label>
    <label className="field">What can you claim for {r.trial}?
      <textarea value={d.limits} rows={4} maxLength={1800} onChange={e=>{const limits=e.target.value;edit(s=>({...s,limits}))}}/>
    </label>
    <small role="status">{count} of 3 responses written. These notes stay in the senior design notebook. Review your argument against the criteria below.</small>
    <Fold title="Check the argument">
      <ol className="stack">
        <li>Can another engineer reproduce your load and position estimates from the parts, units, signs and drawing?</li>
        <li>Did you give the effect of the 6 N increase on the same assembly and show which constraint is closest?</li>
        <li>Did you distinguish agreement with the model from meeting the 80 µm requirement?</li>
        <li>Did you limit your claim to this point and duty and propose a test that could prove you wrong?</li>
      </ol>
      <p>The numerical screens are calculated. Review the written defense yourself or with a peer. A complete response can recommend a hold.</p>
    </Fold>
    <div className="actions">
      <Link className="primary" href={fromLesson('capstone2','14')}>Return to the final defense</Link>
      <Link href={url(r.id,'scan','parts')}>Try a revised design</Link>
    </div>
  </section>
}
