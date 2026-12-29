import {useEffect,useState} from 'react'
import {ArrowRight,Copy,Play,Save} from 'lucide-react'
import {Link,useRoute,shortDate,readable,safeRoute} from '../core/route'
import {surfaceFor} from '../core/surfaces'
import {useSaved,uid,useVault,vault} from '../core/vault'
import {see,useJourney} from '../core/shelf'
import type {SavedRun,BuildReview} from '../core/shelf'
import {chapters,chapterFor,titleFor} from '../course/catalog'
import type {Rig} from '../rigs'
import {Action,Back,Fold,Mark,Journal,Tag,saveRun} from '../ui/base'
import {Inputs,Instrument,ModelNote,TableReadout,useBench} from '../ui/rig'
import type {Bench} from '../ui/rig'
import {WithLesson} from '../ui/load'
import {Select} from '../ui/controls'

export function Lab({id,challenge=false}:{id:string,challenge?:boolean}){
  return id?<WithLesson id={id}>{s=><Station rig={s.rig} challenge={challenge}/>}</WithLesson>:<Workshops/>
}
export function RunIndex(){
  const runs=useVault().list<SavedRun>('run:')
  const [all,show]=useState(false)
  return <section className="head-rule stack">
    <div className="between"><h2>Saved runs</h2><span className="mono">{runs.length}</span></div>
    {!runs.length?<p>Save a setup in any lab. You can run it again, add a note or compare it with a new design.</p>:
      <div>{runs.slice(0,all?runs.length:5).map(({key,value:r,at})=>r&&<Link key={key} className="ruled-row" href={'/lab/'+r.skill+'?run='+r.id}>
        <span><small>{shortDate(at)} · {titleFor(r.skill)}</small>{r.title}</span>{r.failed&&<small>Review failure</small>}<Play size={18}/>
      </Link>)}</div>}
    {runs.length>5&&<button className="link" onClick={()=>show(!all)}>{all?'Show fewer':'Show all runs'}</button>}
  </section>
}
function Workshops(){
  return <div className="page flow">
    <Tag>12 machines / 48 experiments</Tag>
    <h1>Workshop</h1>
    <div className="spread"><aside className="stack"><p className="lead">Run the machines on your own terms. Keep a baseline, change one thing and see what moves.</p>
      <Action href="/lab/06-03">Open the camera rail</Action><Link href="/projects">Take on a design project</Link><RunIndex/>
    </aside>
    <div className="flow">{chapters.map(c=><section className="head-rule stack" key={c.id}>
       <Tag>Rig {c.id} / {c.name}</Tag><h2>{c.machine}</h2><p>{c.build}</p>
       <div>{c.lessons.map(s=><Link className="ruled-row" href={'/lab/'+s.id} key={s.id}><span className="row"><small className="mono">{s.id.replace('-','.')}</small>{s.title}</span><ArrowRight size={16}/></Link>)}</div>
       <Link href={'/challenge/'+c.id+'-04'}>Try the design review</Link>
    </section>)}</div></div>
  </div>
}
function Station({rig:r,challenge}:{rig:Rig,challenge:boolean}){
  const {query}=useRoute()
  const [changed]=useSaved('twist:'+r.id,false)
  const surface=surfaceFor(r.id,query,challenge?'challenge':'lab')
  const b=useBench(r,surface.key),{state:s,values:v,result}=b
  const title=r.title,id=r.id,c=chapterFor(id)
  const db=useVault()
  const runs=db.list<SavedRun>('run:').filter(row=>row.value?.skill===id)
  const stored=runs.find(row=>row.value?.id===surface.replay)?.value
  const reading=surface.source==='replay'&&query.get('at')==='reading'&&stored
  const [name,setName]=useState(''),[alert,say]=useState('')
  const open=(run:SavedRun,replay=false)=>{
    b.apply(run.values,replay?0:typeof run.time==='number'?run.time:1)
    say('Loaded '+run.title)
    if(replay){b.playback.speed(1);b.playback.play(true)}
  }
  useEffect(()=>{
    see(id,'investigated')
    if(surface.source==='replay'&&!stored)say('This saved run isn’t on this desk. Check your account or try a preset.')
    if(db.entry(surface.key))return
    if(stored&&surface.source==='replay')open(stored,!reading&&!b.playback.reduced)
    if(surface.source==='rail'){
      const x=db.get<{edge:boolean,flip:boolean,position:number,mag:number}>('rail-v2')
      if(x)b.apply({edge:+x.edge,flip:+x.flip,position:x.position,magnification:x.mag})
    }
  },[id])
  useJourney({id,name:challenge?r.challenge?.title??title:title,detail:challenge?'Review a design against two briefs':'Return to the lab with your last settings',minutes:5,route:surface.workshop})
  function save(){
    const label=name.trim()||title+' · '+(runs.length+1)
    saveRun(id,label,v,{time:b.playback.t})
    setName('');say('Saved '+label)
  }
  return <div className="page flow">
    <div className="between"><Back href="/lab">Workshop</Back><div className="row tools"><Mark id={'lab-'+id} title={title}/><Journal id={id} title={title}/></div></div>
    <header className="rig-head stack-tight"><Tag>{c.machine} / {id.replace('-','.')} {challenge?' / Design review':''}</Tag><h1>{challenge?r.challenge?.title:title}</h1><p className="lead">{challenge?changed?r.challenge?.twist:r.challenge?.brief:r.question}</p></header>
    {surface.source==='lesson'&&<p className="inkline">You’re editing the lesson experiment. Your free-play setup stays separate.</p>}
    {surface.source==='rail'&&<p className="inkline">This is a copy of the shot. The camera lesson keeps the original take.</p>}
    {reading&&<div className="inkline stack-tight">
      <p>{reading.title} · Your free-play settings stay separate.</p>
      <div className="actions">
        <button className="link" onClick={()=>open(reading)}>Restore the recorded reading</button>
        {safeRoute(reading.route)&&<Link href={reading.route}>Return to the question</Link>}
      </div>
    </div>}
    <div className="bench-layout">
      <div className="flow">
        <Instrument b={b}/>
        <div className="stack">
          <p className="inkline">{result.feedback}</p>
          <div className="actions">
            <button className="secondary" onClick={()=>b.patch({baseline:v,baselineTitle:name.trim()||'Current setup'})}>{s.baseline?'Replace baseline':'Keep as baseline'}</button>
            {s.baseline&&<button className="link" onClick={()=>b.patch({baseline:null,baselineTitle:''})}>Clear comparison</button>}
          </div>
          {s.baseline&&<div><small>Comparing with {s.baselineTitle} at the same run position</small><p className="caption">{settings(r,s.baseline)}</p></div>}
        </div>
        {result.plots.length>0&&<section className="stack head-rule"><h2 className="subhead">Read the data</h2>{result.plots.map((p,i)=><TableReadout key={i} plot={p}/>)}</section>}
      </div>
      <aside className="side-form">
        <div className="stack-tight"><h2 className="subhead">Controls</h2><p>{r.instruction}</p></div>
        <Inputs b={b}/>
        <form className="stack-tight sub-rule" onSubmit={e=>{e.preventDefault();save()}}>
          <label className="field">Run name<input maxLength={80} placeholder={'Run '+(runs.length+1)} value={name} onChange={e=>setName(e.target.value)}/></label>
          <button className="secondary"><Save size={18}/>Save this run</button>
          <small role="status">{alert}</small>
        </form>
        {runs.length>0&&<Fold title={'My runs ('+runs.length+')'} open={!!query.get('run')}>
          {runs.map(({value:r0})=>r0&&<div key={r0.id} className="stack-tight sub-rule">
            <h3 className="minor">{r0.title}</h3><small>{settings(r,r0.values)}</small>{r0.failed&&<p>{r0.failed}</p>}
            <div className="actions">
              <button className="link" onClick={()=>open(r0)}>Load</button>
              <button className="link" onClick={()=>open(r0,true)}>Replay</button>
              <button className="link" onClick={()=>b.patch({baseline:r.normalize(r0.values),baselineTitle:r0.title})}>Compare</button>
              <button className="subtle" onClick={()=>{const copy=uid();db.put('run:'+copy,{...r0,id:copy,title:r0.title+' · copy'});say('Saved a copy')}}><Copy size={15}/>Duplicate</button>
            </div>
            <label className="field">{r0.failed?'Why did it fail?':'Field note'}
              <textarea rows={2} maxLength={1000} value={r0.note??''} onChange={e=>db.put('run:'+r0.id,{...r0,note:e.target.value})}/>
            </label>
          </div>)}
        </Fold>}
        <div className="stack-tight sub-rule">
          <Link href={surface.guided('explain')} onClick={()=>b.playback.pause()}>Explain this reading</Link>
          {surface.source==='rail'&&<Link href="/lesson/06-03">Return to the original take</Link>}
          {surface.source==='lesson'&&<Link href={surface.guided('try')} onClick={()=>b.playback.pause()}>Return with these settings</Link>}
          {surface.source!=='lab'&&<Link href={'/lab/'+id}>Open my free-play setup</Link>}
          <Link href={'/review/'+id+'?back='+encodeURIComponent(surface.workshop)} onClick={()=>b.playback.pause()}>Test this idea on a new problem</Link>
          <Link href={'/quiz/'+id+'?back='+encodeURIComponent(surface.workshop)} onClick={()=>b.playback.pause()}>Take the four-question check</Link>
          {!challenge&&<Link href={'/challenge/'+c.id+'-04'}>Take the {c.machine.toLowerCase()} challenge</Link>}
        </div>
      </aside>
    </div>
    {challenge&&r.challenge&&<DesignReview b={b}/>}
    <div className="head-rule spread"><h2>Model notes</h2><ModelNote r={r}/></div>
  </div>
}
function settings(r:Rig,values:Record<string,number>){
  return r.controls.filter(c=>c.key in values).map(c=>c.label+' '+(c.options?.[values[c.key]]??readable(values[c.key],6)+' '+c.unit)).join(' · ')
}
const questions=[
  ['decision','What did you change, and what did you give up?'],
  ['evidence','Which reading supports your choice? Include its units.'],
  ['assumption','Which assumption is most likely to fail?'],
  ['test','What would you measure before building this?']
] as const
const blank={decision:'',evidence:'',assumption:'',test:'',checked:false}
function DesignReview({b}:{b:Bench}){
  const {rig:r,values:v}=b,task=r.challenge!
  const [twist,choose]=useSaved('twist:'+r.id,false)
  const [notes,set]=useSaved('draft-review:'+r.id+':'+Number(twist),blank)
  const [message,say]=useState('')
  const checks=useVault().list<BuildReview>('design:').map(s=>s.value!).filter(s=>s.skill===r.id)
  const met=checks.some(k=>k.passed&&!k.twist),extra=checks.some(k=>k.passed&&k.twist)
  const ready=questions.every(([k])=>notes[k].trim())
  const save=()=>{
    const verdict=task.check(v,twist)
    const name=task.title+(twist?' · revised':' · initial')
    const run=saveRun(r.id,name,v,{time:1,success:verdict.pass,...(verdict.pass?{}:{failed:verdict.reason})})
    const id=uid()
    vault.put('design:'+id,{id,title:name,skill:r.id,run,...notes,passed:verdict.pass,twist})
    say((verdict.pass?'Meets the constraints. ':'Revise the design. ')+verdict.reason+' The run and your notes are on the shelf.')
  }
  return <section className="head-rule flow">
    <div className="between"><h2>Design review</h2>
      <Select label="Requirement" value={Number(twist)} options={[[0,'Brief'],[1,'Changed requirement']]} set={v=>{choose(!!v);say('')}}/>
    </div>
    <p className="lead">{twist?task.twist:task.brief}</p>
    <p>Scored on the complete run. One point for each brief your design meets. Give yourself a third point after checking your tradeoff against the review notes. Written reasoning stays available for a human review.</p>
    <div className="review-questions">{questions.map(([k,p])=><label key={k} className="field">{p}<textarea rows={3} maxLength={1500} value={notes[k]} onChange={e=>set({...notes,[k]:e.target.value,checked:false})}/></label>)}</div>
    <div className="actions"><button className="primary" onClick={save}>Test & save design</button>
      <Link href="/progress">View project shelf</Link></div>
    {message&&<p role="status" className="inkline">{message}</p>}
    <p>Best designs meet {Number(met)+Number(extra)}/2 briefs. Tradeoff {notes.checked?'reviewed by you':'awaiting your review'}.</p>
    <Fold title="Review criteria and example designs">
      <p>{task.review}</p>
      <p><b>Initial</b> · {settings(r,task.answer)}</p><p><b>Revised</b> · {settings(r,task.alternate)}</p>
      {task.tradeoff&&<p>{task.tradeoff}</p>}
      <label className="row"><input type="checkbox" disabled={!ready} checked={notes.checked} onChange={e=>set({...notes,checked:e.target.checked})}/>My explanation compares at least two designs, cites evidence and identifies a test that could overturn my decision.</label>
      {!ready&&<small>Fill in each part of the review before checking your reasoning.</small>}
    </Fold>
  </section>
}
