import {useEffect,useRef,useState} from 'react'
import {ArrowRight,Copy,Pause,Play,Save} from 'lucide-react'
import {Link,useRoute,shortDate,readable,safeRoute} from '../core/route'
import {beamPath,surfaceFor,readingRun,savedRunPath} from '../core/surfaces'
import {useSaved,uid,useVault} from '../core/vault'
import {see,useJourney} from '../core/shelf'
import {gaugeLink} from '../rail/transfer'
import {DesignReview} from '../design'
import type {SavedRun} from '../core/shelf'
import {chapters,chapterFor,titleFor} from '../course/catalog'
import type {Rig} from '../rigs'
import {Action,Back,Fold,Mark,Journal,Tag,saveRun} from '../ui/base'
import {Inputs,Instrument,ModelNote,TableReadout,useBench,type Bench} from '../ui/rig'
import {WithLesson} from '../ui/load'
import {focusWorkshop} from '../ui/workshopFocus'
import {useAsync} from '../ui/controls'

export function Lab({id,challenge=false}:{id:string,challenge?:boolean}){
  return id?<WithLesson id={id}>{s=><Station rig={s.rig} challenge={challenge}/>}</WithLesson>:<Workshops/>
}
export function RunIndex(){
  const runs=useVault().list<SavedRun>('run:')
  const [all,show]=useState(false)
  return <section className="head-rule stack">
    <div className="between"><h2>Saved runs</h2><span className="mono">{runs.length}</span></div>
    {!runs.length?<p>Save a setup in any lab. You can run it again, add a note or compare it with a new design.</p>:
      <div>{runs.slice(0,all?runs.length:5).map(({key,value:r,at})=>r&&<Link key={key} className="ruled-row" href={savedRunPath(r)}>
        <span><small>{shortDate(at)} · {titleFor(r.skill)}</small>{r.title}</span>{r.failed&&<small>Review failure</small>}
        {readingRun(r)?<span className="row"><small>Saved reading</small><Pause aria-hidden size={18}/></span>:<Play aria-hidden size={18}/>}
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
function Inspection({b}:{b:Bench}){
  const {value:InspectChange,error,retry}=useAsync('inspection',async()=>(await import('../inspection')).InspectChange)
  if(error)return <div className="stack-tight">
    <p role="alert">The comparison could not load. Your experiment is still here.</p>
    <button type="button" className="link" onClick={retry}>Retry comparison</button>
  </div>
  return InspectChange?<InspectChange b={b}/>:<p role="status">Opening the comparison…</p>
}
function LoadRepeat({b}:{b:Bench}){
  const {value:Test,error,retry}=useAsync('repeat:'+b.rig.id,async()=>b.rig.id==='07-03'
    ?(await import('../rigs/retest')).MassRetest
    :(await import('../rigs/calorimetry')).HeaterTest)
  if(error)return <div className="stack-tight">
    <p role="alert">The repeat test could not load. Your setup is unchanged.</p>
    <button type="button" className="link" onClick={retry}>Retry the repeat test</button>
  </div>
  return Test?<Test values={b.values} position={b.playback.t}/>:<p role="status">Opening the repeat test…</p>
}
function Repeat({b}:{b:Bench}){
  const [open,show]=useState(false)
  const title=b.rig.id==='07-03'?'Repeat with a 50 g mass':'Identify a sealed camera with paired readings'
  return <Fold title={title} whenOpened={()=>{
    if(b.playback.playing)b.playback.pause()
    show(true)
  }}>{open&&<LoadRepeat b={b}/>}</Fold>
}
function Station({rig:r,challenge}:{rig:Rig,challenge:boolean}){
  const {query,hash}=useRoute()
  const [changed]=useSaved('twist:'+r.id,false)
  const surface=surfaceFor(r.id,query,challenge?'challenge':'lab')
  const b=useBench(r,surface.key),{state:s,values:v,result}=b
  const title=r.title,id=r.id,c=chapterFor(id)
  const db=useVault()
  const runs=db.list<SavedRun>('run:').filter(row=>row.value?.skill===id)
  const stored=runs.find(row=>row.value?.id===surface.replay)?.value
  const reading=surface.source==='replay'&&query.get('at')==='reading'&&stored
  const modified=reading&&(Math.abs((reading.time??1)-b.playback.t)>1e-9||
    r.controls.some(c=>v[c.key]!== (reading.values[c.key]??r.defaults[c.key])))
  const [name,setName]=useState(''),[alert,say]=useState('')
  const [inspect,showInspection]=useState(false)
  const baseline=useRef<HTMLButtonElement>(null)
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
  },[id,surface.key,stored?.id])
  useJourney({id,name:challenge?r.challenge?.title??title:title,detail:challenge?'Review a design against two briefs':'Return to the lab with your last settings',minutes:5,route:surface.workshop+(challenge&&hash==='#one-change'?'#one-change':'')})
  function save(){
    const label=name.trim()||title+' · '+(runs.length+1)
    if(!saveRun(id,label,v,{time:b.playback.t})){say('This run could not be saved. Your controls are unchanged.');return}
    setName('');say('Saved '+label)
  }
  return <div className="page flow">
    <div className="between"><Back href="/lab">Workshop</Back><div className="row tools"><Mark id={'lab-'+id} title={title}/><Journal id={id} title={title}/></div></div>
    <header className="rig-head stack-tight"><Tag>{c.machine} / {id.replace('-','.')} {challenge?' / Design review':''}</Tag><h1>{challenge?r.challenge?.title:title}</h1><p className="lead">{challenge?changed?r.challenge?.twist:r.challenge?.brief:r.question}</p></header>
    {surface.source==='calculator'&&<p className="inkline">This run shares your calculator settings. Free play keeps its own values. <Link href={'/reference/'+id+'#calculator'} onClick={()=>b.playback.pause()}>Return to the calculator</Link></p>}
    {surface.source==='lesson'&&<p className="inkline">You’re editing the lesson experiment. Your free-play setup stays separate.</p>}
    {surface.source==='beam'&&<p className="inkline">
      {db.get(surface.key)?'You’re working on a copy of the beam setup. The gauge follows the camera. The largest deflection can occur elsewhere.':'No beam setup has been copied to this desk. The rail starts at the original settings.'}
      {' '}<Link href={beamPath} onClick={()=>b.playback.pause()}>Check this frame in the beam calculator</Link>
    </p>}
    {surface.source==='rail'&&<p className="inkline">This is a copy of the shot. The camera lesson keeps the original take.</p>}
    {reading&&<div className="inkline stack-tight">
      <p><b>{reading.title}</b> · {modified?'You’re viewing a changed setup. The saved reading is still available.':'Your free-play settings stay separate.'}</p>
      <div className="actions">
        <button className="link" onClick={()=>open(reading)}>Restore the recorded reading</button>
        {safeRoute(reading.route)&&<Link href={reading.route}>{reading.route.startsWith('/watch/')?'Return to the scene':reading.route.startsWith('/practice/fault')?'Return to the case':'Return to the question'}</Link>}
      </div>
    </div>}
    <div className="bench-layout">
      <div className="flow">
        <div className="stack" style={{order:-2}}>
          <Instrument b={b}/>
          {!challenge&&<Fold title="What would change?" whenOpened={()=>{
            if(b.playback.playing)b.playback.pause()
            showInspection(true)
          }}>
            {inspect&&<Inspection key={surface.key} b={b}/>}
          </Fold>}
          {!challenge&&(id==='07-03'||id==='11-04')&&<Repeat key={surface.key} b={b}/>}
        </div>
        <div className="stack">
          <p className="inkline">{result.feedback}</p>
          <div className="actions">
            <button ref={baseline} className="secondary" onClick={()=>b.patch({baseline:v,baselineTitle:name.trim()||'Current setup'})}>{s.baseline?'Replace baseline':'Keep as baseline'}</button>
            {s.baseline&&<button className="link" onClick={()=>{b.patch({baseline:null,baselineTitle:''});focusWorkshop(baseline.current)}}>Clear comparison</button>}
          </div>
          {s.baseline&&<div><small>Comparing with {s.baselineTitle} at the same run position</small><p className="caption">{settings(r,s.baseline)}</p></div>}
        </div>
        {result.plots.length>0&&<section className="stack head-rule"><h2 className="subhead">Read the data</h2>{result.plots.map((p,i)=><TableReadout playing={b.playback.playing} key={i} plot={p}/>)}</section>}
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
              <textarea rows={2} maxLength={2000} value={r0.note??''} onChange={e=>db.put('run:'+r0.id,{...r0,note:e.target.value})}/>
            </label>
          </div>)}
        </Fold>}
        <div className="stack-tight sub-rule">
          {id==='06-03'&&['beam','lab'].includes(surface.source)&&<Link href={gaugeLink(!!v.edge,v.position*b.playback.t,surface.source==='beam'?'beam':'lab')} onClick={()=>b.playback.pause()}>Compare this frame with a full-span scan</Link>}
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
