import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {ChevronDown} from 'lucide-react'
import {Link,digits} from '../core/route'
import {see} from '../core/shelf'
import {useSaved} from '../core/vault'
import type {LessonRecord} from '../course/book'
import {readingFor} from '../course/reading'
import {Action} from '../ui/base'
import {Equation} from '../ui/math'
import {Instrument,Inputs,TableReadout,type Bench} from '../ui/rig'
import {readingStart,restoreReading} from '../core/readingStart'
import {ReadingArticle,type Extra} from './ReadingArticle'

interface ReadingStudy {
  lesson:LessonRecord
  bench:Bench
  prediction:ReactNode
  firstChoice?:string
  reason:ReactNode
  practice:ReactNode
  extra?:Extra
  note:string
  lastReading:string
  saveNote:(value:string)=>void
  saveReading:(value:string)=>void
}

/** Do not eagerly mount figures, animation loops or hundreds of table rows
 * on the reading route. A paused experiment shares the guided bench. */
function Trials({bench:b,keep}:{bench:Bench,keep:(v:string)=>void}){
  const [open,setOpen]=useState(false)
  const [saved,setSaved]=useState('')
  const {rows}=readingFor(b.rig)
  const selected=rows.find(r=>r.fraction===b.playback.t&&b.rig.controls.every(c=>r.inputs[c.key]===b.values[c.key]))
  const latest=useRef(b.playback)
  latest.current=b.playback
  useEffect(()=>()=>{if(latest.current.playing)latest.current.pause()},[])
  const readings=rows[0].readings.flatMap(m=>{
    const now=b.result.metrics.find(x=>x.key===m.key)
    return now?[now.label+' '+digits(now.value,now.digits)+(now.unit?' '+now.unit:'')]:[]
  })
  const record=[selected?.label,b.result.description,...readings].filter(Boolean).join(' · ')
  return <details className="fold" onToggle={e=>{
    if(!e.currentTarget.open&&b.playback.playing)b.playback.pause()
    setOpen(e.currentTarget.open)
  }}>
    <summary>Try these settings<ChevronDown size={17} aria-hidden="true"/></summary>
    {open&&<div className="stack">
      <p>Load a trial from the table or change the controls. Your experiment and the interactive lesson share these settings.</p>
      <div className="actions" role="group" aria-label="Table trials">{rows.map(row=>
        <button type="button" className="secondary" aria-pressed={selected===row} key={row.label} onClick={()=>{
          b.apply(row.inputs,row.fraction)
          see(b.rig.id,'investigated')
        }}>{row.label}</button>
      )}</div>
      <Instrument b={b}/>
      <Inputs b={b}/>
      <p className="inkline">{b.result.feedback}</p>
      <div className="actions">
        <button type="button" className="secondary" onClick={()=>{
          if(b.playback.playing)b.playback.pause()
          keep(record)
          setSaved(record)
          see(b.rig.id,'investigated')
        }}>Keep this reading</button>
        <span role="status">{saved===record?'Saved for reflection.':''}</span>
      </div>
    </div>}
  </details>
}
function Samples({bench:b}:{bench:Bench}){
  const [open,setOpen]=useState(false)
  if(!b.result.plots.length)return null
  return <details className="fold" onToggle={e=>{
    if(e.currentTarget.open&&b.playback.playing)b.playback.pause()
    setOpen(e.currentTarget.open)
  }}>
    <summary>Sample values from your experiment<ChevronDown size={17} aria-hidden="true"/></summary>
    {open&&<div className="stack">
      <p>These samples follow the settings in your experiment. To reproduce a row, open “Try these settings” and choose its trial.</p>
      {b.result.plots.map(p=><TableReadout playing={b.playback.playing} plot={p} key={p.title}/>)}
    </div>}
  </details>
}

export function Reading({lesson:l,bench,prediction,firstChoice,reason,practice,extra,note,lastReading,saveNote,saveReading}:ReadingStudy){
  const {id,rig:r,guide:g}=l
  const [draft,write]=useSaved('reflection:'+id,note)
  const [start]=useState(()=>readingStart(id))
  useLayoutEffect(()=>restoreReading(start),[start])
  return <>
    <ReadingArticle lesson={l} opened={start?.opened} equation={<Equation value={r.formula} wrap/>}
      prediction={prediction} firstChoice={firstChoice}
      experiment={<Trials bench={bench} keep={saveReading}/>} samples={<Samples bench={bench}/>}
      onCheck={()=>see(id,'explained')} reason={reason} practice={practice} extra={extra}
      onWorked={()=>see(id,'worked')}
      reflection={g&&<>
        {firstChoice&&<p><b>Your first prediction</b> · {firstChoice}</p>}
        {lastReading&&<p><b>Your simulation</b> · {lastReading}</p>}
        <label className="field">{g.reflect}<textarea rows={3} maxLength={3000} value={draft}
          onChange={e=>{write(e.target.value);saveNote(e.target.value)}}/></label>
      </>}
    />
    <div className="actions">
      <Action href={'/quiz/'+id}>Check your understanding</Action>
      <Link href={'/lesson/'+id}>Back to the machine</Link>
    </div>
  </>
}
