import {useEffect,useMemo,useRef,useState} from 'react'
import {useRoute,Link,go} from '../core/route'
import {useBook,useJourney} from '../core/shelf'
import {useSaved,useVault,vault} from '../core/vault'
import {skillFor,titleFor} from '../course/catalog'
import {cases} from '../course/faults'
import {displaySetting,faultKey,faultRoute,faultWeek,investigation,sample,weekly,weekLabel} from '../core/fault'
import type {Investigation} from '../core/fault'
import type {Rig} from '../rigs/types'
import {loadRig} from '../rigs'
import {Action,Back,Fold,Tag,saveRun} from '../ui/base'
import type {Note} from '../ui/base'
import {Equation} from '../ui/math'
import {Issue} from '../ui/load'
import {useAsync} from '../ui/controls'
import './fault.css'

const labels=['A','B','C']
export function Fault(){
  const db=useVault(),book=useBook()
  const {query}=useRoute()
  const week=faultWeek(),current='w'+week
  const request=query.get('case')||current
  const example=request.startsWith('s')&&skillFor(request.slice(1))?request.slice(1):''
  const id=example||/^w\d{1,7}$/.test(request)?request:current
  const records=db.list<Investigation>('fault:')
  const saved=db.get<Investigation>(faultKey(id))
  const entry=saved??(example?sample(example):id===current?weekly(book,week):null)
  useEffect(()=>{
    if(entry&&!vault.get(faultKey(id)))vault.put(faultKey(id),entry)
  },[id,entry?.skill])
  return <div className="page flow guide fault">
    <div className="between">
      <Back href="/practice">Practice</Back>
      <Tag>{example?'Open case':id===current?'Week of '+weekLabel(week):'Saved investigation'}</Tag>
    </div>
    {entry?<LoadCase id={id} initial={entry} key={id+entry.skill}/>:<>
      <h1>{id===current?'The weekly mystery fault':'That case isn’t on this desk.'}</h1>
      <p className="lead">{id===current?'Your weekly case draws on skills you’ve demonstrated independently. Try a sample while you build up your first skill.':'Try the current fault or a sample from the camera rail.'}</p>
      <div className="actions">
        <Action href={faultRoute('s06-03')}>Try the camera case</Action>
        {id!==current&&<Link href="/practice/fault">This week’s case</Link>}
        <Link href="/placement">Find a starting point</Link>
      </div>
    </>}
    {records.some(r=>r.key!==faultKey(id))&&<section className="stack head-rule">
      <h2>Previous cases</h2>
      <div>{records.filter(r=>r.key!==faultKey(id)).map(({key,value:v})=>{
        const name=key.slice(6)
        return v&&<Link className="ruled-row" href={faultRoute(name)} key={key}>
          <span>{cases[v.skill][0]}<small>{name.startsWith('s')?'Open case':'Week of '+weekLabel(Number(name.slice(1)))}</small></span>
          <small>{v.complete?'Review':'Resume'}</small>
        </Link>
      })}</div>
    </section>}
    {id!==current&&entry&&<Link href="/practice/fault">Return to the weekly fault</Link>}
  </div>
}
function LoadCase({id,initial}:{id:string,initial:Investigation}){
  const [s,set]=useSaved(faultKey(id),initial)
  const {value:r,error,retry}=useAsync(s.skill,()=>loadRig(s.skill))
  return r&&r.id===s.skill?<CaseDesk id={id} r={r} s={s} patch={diff=>set(prev=>({...prev,...diff}))}/>:<Issue error={error} retry={retry}/>
}
function CaseDesk({id,r,s,patch}:{id:string,r:Rig,s:Investigation,patch:(v:Partial<Investigation>)=>void}){
  const model=useMemo(()=>investigation(r,s.issue),[r,s.issue])
  const {title,brief,why,reference,options,target,possible,checked,separates}=model
  const [feedback,say]=useState('')
  const choices=useRef<HTMLHeadingElement>(null)
  const [equation,showEquation]=useState(false)
  const noteId='fault-'+id,route=faultRoute(id)
  const [note,write]=useSaved<Note>('note:'+noteId,{id:noteId,text:'',title,route})
  const remaining=possible.length>1
  const control=r.controls.find(c=>c.key===s.inspected)
  const run=s.run&&vault.get('run:'+s.run)?s.run:''
  useJourney({id:r.id,name:title,route,detail:s.complete?'Read your diagnosis and replay the changed setup.':'Find the change that explains the recorder log.',minutes:s.complete?1:4})
  function grade(){
    const why=checked(s.selected)
    say(why)
    if(why){patch({rounds:s.rounds+1});return}
    patch({diagnosed:true,rounds:s.rounds+1,complete:!remaining})
  }
  function reveal(){
    patch({solution:true,diagnosed:true,complete:true})
    say('')
  }
  function test(){
    const c=r.controls.find(c=>c.key===s.test)
    if(!c)return
    if(!separates(c.key)){
      say('Every remaining setup gives '+displaySetting(c,target.values)+' for '+c.label+'. Choose a quantity that takes different values.')
      return
    }
    say('')
    patch({inspected:c.key})
  }
  function verify(){
    if(s.final!==s.issue){
      say(control?'That setup would give '+displaySetting(control,options[s.final].values)+'. Compare it with the extra reading.':'Check the additional reading.')
      return
    }
    patch({complete:true})
    say('')
  }
  function replay(){
    const key=run||saveRun(r.id,'Fault · '+title,target.values,{time:1,note:note.text.slice(0,1000)})
    if(!key)return
    if(!run)patch({run:key})
    go('/lab/'+r.id+'?run='+key)
  }
  const row=(name:string,readings:typeof reference,hidden=false)=><tr key={name}>
    <th scope="row">{name}</th><td>{readings[0].text}</td><td>{hidden?'Sealed':readings[1].text}</td>
  </tr>
  const logOpen=s.recorded||s.diagnosed
  return <>
    <header className="stack-tight">
      <h1>{title}</h1><p className="lead">{brief}</p>
      <p>Exactly one setting changed. Everything else stayed fixed. Match the readings to the precision shown.</p>
    </header>
    <div className="split">
      <section className="stack">
        <h2>Recorder log</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label="Recorder log">
          <table>
            <caption>Simulation · end of run</caption>
            <thead><tr><th scope="col">Run</th>{reference.map(m=><th key={m.key} scope="col">{m.label}</th>)}</tr></thead>
            <tbody>
              {row('Reference',reference)}
              {row('Unknown',target.output,!logOpen)}
              {options.filter(a=>s.tried.includes(a.i)||s.diagnosed).map(a=>row('Trial '+labels[a.i],a.output))}
            </tbody>
          </table>
        </div>
        {!logOpen?<div className="stack-tight">
          <p>Which changes could fit the first reading? Make a prediction before opening the second channel.</p>
          <button className="secondary" onClick={()=>{
            patch({recorded:true})
            choices.current?.focus()
          }}>Read the second channel</button>
        </div>:null}
        <Fold title="Reference settings">
          <dl>{r.controls.map(c=><div className="ruled-row" key={c.key}><dt>{c.label}</dt><dd>{displaySetting(c,r.defaults)}</dd></div>)}</dl>
        </Fold>
        <Fold title="What the model assumes" whenOpened={()=>showEquation(true)}>
          <div className="stack-tight"><p>{r.assumptions}</p><p>{r.sign}</p>{equation&&<Equation value={r.formula}/>}<p>{r.symbols}</p><p>{r.limit}</p></div>
        </Fold>
        <small>Use the trials to test a prediction. This investigation is ungraded and leaves your review dates unchanged.</small>
      </section>
      <section className="stack">
        <h2 ref={choices} tabIndex={-1}>What could explain it?</h2>
        {logOpen&&<p className="case-target" role="status"><strong>Unknown run</strong> · {target.output.map(m=>m.text).join(' / ')}</p>}
        <fieldset className="stack-tight">
          <legend>Select every entry consistent with the log. More than one may fit.</legend>
          {options.map(a=><div className="case-option" key={a.i}>
            <label>
              <input type="checkbox" disabled={s.diagnosed} checked={s.diagnosed?possible.some(p=>p.i===a.i):s.selected.includes(a.i)} onChange={e=>{
                say('')
                patch({selected:e.target.checked?[...s.selected,a.i]:s.selected.filter(j=>j!==a.i)})
              }}/>
              <span><strong>{labels[a.i]}</strong> · {a.name}
                {(s.diagnosed||s.tried.includes(a.i))&&<small className="trial-output">{a.output.map(m=>m.text).join(' / ')}</small>}
              </span>
            </label>
            {!s.diagnosed&&<button className="link" onClick={()=>{
              if(!s.tried.includes(a.i))patch({tried:[...s.tried,a.i]})
              say('Trial '+labels[a.i]+' gives '+a.output[0].text+' and '+a.output[1].text+'.')
            }}>Test {labels[a.i]}</button>}
          </div>)}
        </fieldset>
        {!s.diagnosed&&<div className="actions">
          {logOpen?<button className="primary" disabled={!s.selected.length} onClick={grade}>Check the evidence</button>:
            <p>Open the second channel to check your diagnosis.</p>}
          {s.rounds>0&&<button className="link" onClick={reveal}>Explain the answer</button>}
        </div>}
        {s.diagnosed&&<div className="inkline stack-tight" role="status">
          {s.solution&&<small>Your last selection · {s.selected.map(i=>labels[i]).join(', ')||'None'}</small>}
          <strong>{possible.map(p=>labels[p.i]).join(' and ')} {remaining?'both fit':'is the only match'}.</strong>
          <p>{why}</p>
        </div>}
        {s.diagnosed&&remaining&&!s.complete&&<div className="stack">
          <h3>One more measurement</h3>
          {!control?<><label className="field">Which quantity separates the remaining explanations?
            <select value={s.test} onChange={e=>{say('');patch({test:e.target.value})}}>
              <option value="">Choose a measurement</option>
              {r.controls.map(c=><option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </label><button className="primary" disabled={!s.test} onClick={test}>Inspect the record</button></>:<>
            <p role="status">{control.label} · {displaySetting(control,target.values)}</p>
            <fieldset className="stack-tight"><legend>Which entry changed?</legend>
              {possible.map(a=><label className="case-option" key={a.i}>
                <input name="final" type="radio" checked={s.final===a.i} onChange={()=>{say('');patch({final:a.i})}}/>
                <span>{labels[a.i]} · {a.name}</span>
              </label>)}
            </fieldset>
            <button className="primary" disabled={s.final<0} onClick={verify}>Confirm the cause</button>
          </>}
          <button className="link" onClick={reveal}>Explain the last step</button>
        </div>}
        {feedback&&<p className="inkline" role="status">{feedback}</p>}
        {s.complete&&<div className="stack head-rule">
          <h3>{s.solution?'Worked diagnosis':'Case closed'}</h3>
          {remaining&&<p>{control?control.label+' was '+displaySetting(control,target.values)+'.':'The first log cannot distinguish the two changes. An independent check of '+target.c.label+' gives '+displaySetting(target.c,target.values)+'.'}</p>}
          <p>The changed entry was <strong>{labels[target.i]} · {target.name}</strong>. The reference value was {displaySetting(target.c,r.defaults)}.</p>
          {remaining&&<p>With only the first two readings, naming a single cause would have been a guess.</p>}
          <button className="primary" onClick={replay}>{run?'Replay the saved setup':'Save this run and open the lab'}</button>
          <Link href={'/lesson/'+r.id+'/text'}>Read the lesson · {titleFor(r.id)}</Link>
          <Link href={'/review/'+r.id}>Try an independent check</Link>
        </div>}
      </section>
    </div>
    <section className="stack head-rule">
      <h2>Field note</h2>
      <label className="field">Which reading changed your mind? What else would you measure?
        <textarea rows={3} maxLength={3000} value={note.text} onChange={e=>write({id:noteId,text:e.target.value,route,title})}/>
      </label>
      <div className="between"><small>Saved in Notes & clips as you type.</small><Link href="/notebook">Open notebook</Link></div>
    </section>
  </>
}
