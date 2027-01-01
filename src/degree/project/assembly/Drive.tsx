import {useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {Link,go,useRoute} from '../../../core/route'
import {useVault} from '../../../core/vault'
import {Back,Fold,Tag} from '../../../ui/base'
import {PrintBlank} from '../../Worksheet'
import {Diagram} from '../../figures/Ink'
import {scanner} from '../brief'
import {Predict} from './Forecast'
import {Carry,Defend,MarkTest} from './Decisions'
import {Blank,Calculations,Checks,DataSheet} from './Sheets'
import {lead,scope} from './content'
import {shafts,drives,bearings,shaftCost,driveCost,cartridges,solve,type AssemblyResult,type Selection} from './model'
import {articles,description,recordKeys,selected,url} from './record'
import {currentArticle} from './validation'
import {setupPlate} from './plates'
import './drive.css'

function Choose({r,parts,change}:{r:AssemblyResult,parts:Selection,change:(s:Selection)=>void}){
  const db=useVault()
  const shown=solve(parts,r.condition)
  const draft=shown.id!==r.id
  const active=db.get(recordKeys(shown.id).scan.first)
  const inputs=<div className="ax-controls stack-tight">
    <fieldset><legend>Shaft diameter</legend>
      <div className="ax-choices">{shafts.map(diameter=>
        <label key={diameter}>
          <input type="radio" name="shaft" checked={parts.shaft===diameter} onChange={()=>change({...parts,shaft:diameter})}/>
          <span>{diameter} mm<small>{shaftCost[diameter]} pts</small></span>
        </label>)}</div>
    </fieldset>
    <fieldset><legend>Pulley</legend>
      <div className="ax-choices">{drives.map(teeth=>
        <label key={teeth}>
          <input type="radio" name="teeth" checked={parts.drive===teeth} onChange={()=>change({...parts,drive:teeth})}/>
          <span>{teeth} teeth<small>{driveCost[teeth]} pts</small></span>
        </label>)}</div>
    </fieldset>
    <fieldset><legend>Bearing pair</legend>
      <div className="ax-choices">{bearings.map(pair=>
        <label key={pair}>
          <input type="radio" name="bearing" checked={parts.bearing===pair} onChange={()=>change({...parts,bearing:pair})}/>
          <span>{pair==='light'?'Light':'Heavy'} · {cartridges[pair].ratingN} N<small>{cartridges[pair].cost} pts</small></span>
        </label>)}</div>
    </fieldset>
  </div>
  function open(s:Selection){
    const article=solve(s)
    db.put(currentArticle,article.id)
    go(url(article.id,'scan',active?'calculation':'data'))
  }
  const drag=r.condition==='drag'
  return <section id="parts" className="ax-pair ax-parts">
    <Diagram item={setupPlate(parts,r.condition)} folio={shown.trial+' / a'}/>
    <div className="stack">
      <Tag>{drag?'Trial 02 / Same hardware':'Trial 01 / Select parts'}</Tag>
      <h2>{drag?'The cable pulls harder':'Specify the drive'}</h2>
      {drag?<div className="stack">
        <p className="lead">{description(parts)}</p>
        <p>The new cable route raises the pull from 30 to 36 N. Keep the same parts, speed and calibration. Which margin would you check first?</p>
        <Link href={url(r.id,'scan','decision')}>Read your original decision</Link>
      </div>:inputs}
      <div className="ax-ticket" aria-live="polite" aria-atomic="true">
        <b>{shown.id}</b><span>{shown.cost} fabrication points</span>
      </div>
      {drag?<Link className="primary" href="#forecast">Review the prediction <ArrowRight size={17} aria-hidden/></Link>:
        <div className="stack-tight">
          <small>{draft?'Open the new worksheet to try these parts. Your work on '+r.id+' stays in the notebook.':'Each combination has its own record. Try at least two before you decide. Fewer points mean less fabrication work.'}</small>
          <div className="actions">
            <button className="primary" onClick={()=>open(parts)}>{active?'Revisit':'Open'} {shown.id} <ArrowRight size={17} aria-hidden/></button>
            {draft&&<button className="link" onClick={()=>change(r.selection)}>Restore {r.id}</button>}
          </div>
        </div>}
    </div>
  </section>
}

function Shelf(){
  const db=useVault()
  const list=articles(db)
  if(!list.length)return null
  return <section id="records" className="stack head-rule">
    <Tag>Project notebook</Tag>
    <h2>Your assemblies</h2>
    <p>Return to any calculation. The second trial keeps the parts named in the first.</p>
    <div>{list.map(({base:r,status,carry})=><div className="ax-record" key={r.id}>
      <strong>{r.id}</strong><span>{description(r.selection)}</span><span>{status}</span>
      <div className="actions">
        <Link href={url(r.id,'scan','forecast')}>Trial 01<span className="sr"> · {r.id}</span></Link>
        {carry&&<Link href={url(r.id,'drag','forecast')}>Trial 02<span className="sr"> · {r.id}</span></Link>}
      </div>
    </div>)}</div>
    <Link href={scanner}>Open the notebook and download both terms</Link>
  </section>
}

export default function Drive(){
  const db=useVault()
  const {query}=useRoute()
  // A second tab can change the last-used article. Hold this worksheet
  // steady until the student follows another route or opens a new one.
  const [base]=useState(()=>selected(db,query.get('part')))
  const k=recordKeys(base.id)
  const carry=!!db.get(k.carry)
  const [drag]=useState(()=>query.get('pass')==='drag'||(!query.has('pass')&&carry))
  const [second]=useState(drag&&carry)
  const r=second?solve(base.selection,'drag'):base
  const [parts,change]=useState(r.selection)
  const draft=solve(parts).id!==base.id
  const first=!!db.get(k[r.condition].first)
  const done=second&&first&&!!db.get(k.verdict)
  return <article className="degree page flow reader ax-drive">
    <header className="stack">
      <Back href={scanner}>Senior design notebook</Back>
      <div className="ax-mast"><b>Machine design</b><span>Assembly study AX</span><span>Terms 7 and 8</span></div>
      <div className="ax-pair ax-title">
        <h1>The pulley beyond the <em>bearing</em></h1>
        <div className="stack">
          <p>{lead}</p>
          <nav aria-label="Assembly study" className="actions">
            <Link href="#parts">{second?'Same hardware':'Select parts'}</Link>
            {!draft&&<>
            <Link href="#data">Given data</Link>
            <Link href="#forecast">Prediction</Link>
            {first&&<Link href="#calculation">Calculations</Link>}
            {first&&<Link href={second?'#observation':'#decision'}>{second?'Observation':'Decision'}</Link>}
            {done&&<Link href="#defense">Defense</Link>}
            </>}
            {!!articles(db).length&&<Link href="#records">Saved assemblies</Link>}
          </nav>
        </div>
      </div>
    </header>
    {drag&&!second&&<p className="inkline">Trial 02 uses your chosen hardware. Compare two assemblies in trial 01, then take one forward.</p>}
    <Choose r={r} parts={parts} change={change}/>
    {!draft&&<>
    <section id="data" className="stack">
      <div className="ax-ribbon">
        <b>Worksheet · {r.trial}</b>
        <span>{r.pullN} N pull · 50 mm/s · 80 µm limit</span>
        <PrintBlank label="Print this worksheet"><Blank r={r}/></PrintBlank>
      </div>
      <Fold title="Dimensions, assumptions and limits"><DataSheet/><small>{scope}</small></Fold>
    </section>
    <Predict key={'prediction'+db.scope+r.trial} r={r}/>
    {first&&<>
      <section id="calculation" className="flow head-rule">
        <div className="ax-pair">
          <div className="stack">
            <Tag>{r.trial} / {r.pullN} N</Tag>
            <h2>Six checks on one assembly</h2>
            <p className="lead">Are strength, bearing life and position accuracy telling you the same thing?</p>
            <p>{description(r.selection)} · {r.cost} points</p>
            <Link href={second?'#observation':'#decision'}>{second?'Inspect the independent reading':'Compare designs and decide'}</Link>
          </div>
          <Checks r={r} before={second?base:undefined}/>
        </div>
        <Calculations r={r}/>
      </section>
      {second?<MarkTest key={'measure'+db.scope+r.id} r={r}/>:<Carry key={'choose'+db.scope+r.id} r={r}/>}
      {done&&<Defend key={'defend'+db.scope+r.id} r={r}/>}
    </>}
    </>}
    <Shelf/>
  </article>
}
