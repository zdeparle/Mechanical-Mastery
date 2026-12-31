import {Download} from 'lucide-react'
import {Link} from '../../core/route'
import {useSaved,useVault} from '../../core/vault'
import {Fold} from '../../ui/base'
import {connections} from '../connections'
import {href,weekId} from '../catalog'
import {blocks,termUrl} from '../term'
import {Diagram} from '../figures/Ink'
import {Measured} from '../Measured'
import {PrintBlank} from '../Worksheet'
import {AssignedReading} from '../entry/Question'
import {volumeFor} from '../books/volumes'
import {exerciseKey,noteId,noteFor,responseKey,termNotes,toText,type Margin,type Note,type Page} from './notes'
import {drawings} from './drawings'
import {referrals} from './references'
import './timetable.css'

type Place={term:number,week:number}
type SheetProps=Place&{rows:ReturnType<typeof blocks>}

// A printed copy is suitable for sharing. Never include drafts, results,
// progress counts or the follow-up reading that suggests a method.
function Blank({term,week,rows}:SheetProps){
  const [title,prompt]=connections[term][week-1],drawing=drawings[noteId(term,week)]
  return <article className="study-print term-page">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {term} / Week {weekId(week-1)}</span></div>
    <p className="study-print-course">Across subjects</p>
    <h1>{title}</h1>
    <p><Measured text={prompt}/></p>
    <Diagram print item={drawing} folio="Fig. 1"/>
    <div className="study-print-lines" aria-hidden="true">
      {Array.from({length:drawing?6:13},(_,i)=><i key={i}/>)}
    </div>
    <section>
      <h2>This week’s lessons</h2>
      {rows.map(({course,unit})=><div className="term-subject" data-binding={volumeFor(course.id)} key={course.id}>
        <strong>{course.title}</strong><span>{unit?.title??course.question}</span>
      </div>)}
      <p className="study-print-return">Compare your reasoning · {termUrl(term,week)}#week-question</p>
    </section>
  </article>
}

export function WeekPrint(props:SheetProps){
  return <PrintBlank label="Print this week"><Blank {...props}/></PrintBlank>
}

function NotesFile({term,pages}:{term:number,pages:Page[]}){
  if(!pages.length)return null
  function download(){
    const body=toText(term,pages)
    const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.download='term-'+term+'-reasoning.txt'
    a.href=url
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <button className="link" type="button" onClick={download}><Download size={15} aria-hidden/> Download term {term} notes</button>
}

function Response({term,week,slot}:{slot:Margin}&Place){
  const [saved,set]=useSaved<Note|null>(responseKey(term,week,slot),null)
  const name=slot==='reason'?'Your reasoning':'After comparing'
  return <label className="field week-notes">
    {name}
    <textarea rows={4} maxLength={2400} value={saved?.text??''}
      onChange={e=>set(e.target.value?noteFor(term,week,e.target.value):null)}/>
  </label>
}

function Earlier({pages}:{pages:Page[]}){
  return <>{pages.map(note=><details className="fold" key={note.id}>
    <summary>Earlier notes · {note.title}</summary>
    <p>{note.prompt}</p>
    {note.reason&&<><b>Your reasoning</b><p className="week-earlier">{note.reason}</p></>}
    {note.revision&&<><b>After comparing</b><p className="week-earlier">{note.revision}</p></>}
  </details>)}</>
}

export function WeekQuestion({term,week}:Place){
  const db=useVault(),pages=termNotes(db,term)
  const [title,prompt,reason]=connections[term][week-1]
  const id=noteId(term,week)
  const refs=referrals[id]??[]
  const hasDraft=pages.some(p=>p.week===week&&p.current&&p.reason)
  return <div className="head-rule stack-tight week-question" id="week-question" key={exerciseKey(term,week)}>
    <span className="mini">Across subjects</span>
    <h3>{title}</h3>
    <p><Measured text={prompt}/></p>
    <Diagram item={drawings[id]} folio="Fig. 1"/>
    <Fold title={hasDraft?'Edit your reasoning':'Write your reasoning'}>
      <small>Your notes save as you type. This question is ungraded.</small>
      <Response term={term} week={week} slot="reason"/>
    </Fold>
    <Fold title="Compare your reasoning">
      <div className="stack week-comparison">
        <p><Measured text={reason}/></p>
        <Response term={term} week={week} slot="revision"/>
        {refs.map(({course,week:lesson,focus,later,label,anchor})=><div key={course+lesson} className="week-source stack-tight" data-volume={volumeFor(course)}>
          {later&&<span className="mini">Looking ahead</span>}
          <p>{focus}</p>
          {label&&anchor&&<Link className="week-passage" href={href(course,lesson)+'#'+anchor}>{label}</Link>}
          <AssignedReading url={href(course,lesson)}/>
        </div>)}
      </div>
    </Fold>
    <Earlier pages={pages.filter(p=>p.week===week&&!p.current)}/>
    <NotesFile term={term} pages={pages}/>
    <Link className="week-course-link" href="#week-lessons">Go to this week’s lessons</Link>
  </div>
}
