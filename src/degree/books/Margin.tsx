import {useEffect,useId,useState,type ReactNode} from 'react'
import {Link,useRoute} from '../../core/route'
import {useVault} from '../../core/vault'
import {href} from '../catalog'
import type {Companion} from './editions'
import {collectMargins,marginFor,type NoteSet} from './noteKeys'
import {maxMargin,type Margin} from './validMargin'

function Field({record,reference,question,title}:{record:string,reference:string,question:string,title:string}){
  const db=useVault()
  const current=db.get<Margin>(record)
  const left=maxMargin-(current?.text.length??0)
  const id=useId()
  return <div className="margin-field field">
    <label htmlFor={id}>{title}</label>
    <textarea rows={5} id={id} maxLength={maxMargin} value={current?.text??''}
      aria-describedby={id+'-limit'}
      onChange={e=>{
        const text=e.target.value
        db.put(record,text?{reference,question,text}:null)
      }}/>
    <small className={left>100?'sr':undefined} id={id+'-limit'}>{left} {left===1?'character':'characters'} left</small>
  </div>
}

function ReadingNote({note}: {note:NoteSet}){
  return <div className="margin-copy stack-tight">
    <small>{note.current?'Reading':'Earlier reading'} · {note.reference}</small>
    <p>{note.question}</p>
    {note.work&&<div><strong>First approach</strong><p>{note.work}</p></div>}
    {note.change&&<div><strong>Revision</strong><p>{note.change}</p></div>}
  </div>
}

/** Each part is saved independently. An earlier question stays visible in
 * the course list but never supplies an answer to the current assignment. */
export function MarginEditor({course,item,children}:{course:string,item:Companion,children?:ReactNode}){
  const {hash}=useRoute()
  const db=useVault()
  const source=marginFor(course,item)
  const [open,set]=useState(hash==='#margin-note')
  const first=!!db.get<Margin>(source.work)?.text.trim()
  const second=!!db.get<Margin>(source.change)?.text.trim()
  const hasNote=first||second
  const pending=db.scope!=='guest'&&db.changes().some(r=>r.key===source.work||r.key===source.change)
  const status=db.problem?'Check storage in Settings. Export your work before closing the page.':
    db.scope==='guest'?hasNote?'Saved in this browser.':'Your notes stay in this browser.':
    pending?'Waiting to sync with your account.':hasNote?'Saved with your account.':'Your notes sync with your account.'
  useEffect(()=>{if(hash==='#margin-note')set(true)},[hash])
  const design='record' in item
  const id=useId()
  return <div className="reading-margin">
    <button className="link margin-toggle" type="button" id="margin-note" aria-expanded={open}
      aria-controls={id+'-work '+id+'-change'} onClick={()=>set(!open)}>
      <span aria-hidden>{open?'−':'+'}</span>{hasNote?'My margin note':'Write in the margin'}
    </button>
    <div id={id+'-work'} hidden={!open}>
      {open&&<div className="margin-leaf stack-tight">
        <Field reference={source.reference} question={source.question} record={source.work} title={design?'My first design choice':'My first approach'}/>
        <small><span role="status">{status}</span> These notes are ungraded.</small>
      </div>}
    </div>
    {children}
    <div id={id+'-change'} hidden={!open}>
      {open&&<div className="margin-leaf stack-tight">
        <Field reference={source.reference} question={source.question} record={source.change} title={design?'After checking the design':'After comparing my reasoning'}/>
        {hasNote&&<Link href={href(course)+'#margin-notes'}>Read my course notes</Link>}
      </div>}
    </div>
  </div>
}

export function CourseNotes({course,items}:{course:string,items:Companion[]}){
  const db=useVault()
  const {hash}=useRoute()
  const [open,set]=useState(hash==='#margin-notes')
  useEffect(()=>{if(hash==='#margin-notes')set(true)},[hash])
  const notes=items.flatMap(item=>{
    const {key,prefix}=marginFor(course,item)
    return collectMargins(key,db.list<Margin>(prefix))
  })
  if(!notes.length&&hash!=='#margin-notes')return null
  return <details className="course-margins" open={open} onToggle={e=>set(e.currentTarget.open)}>
    <summary id="margin-notes">My margin notes · {notes.length}</summary>
    {!notes.length&&<p>Open a reading below and choose <b>Write in the margin</b> to keep a note here.</p>}
    {notes.map(note=><section className="stack" key={note.key}>
      <h3>Week {note.week}</h3>
      <ReadingNote note={note}/>
      <Link href={href(course,note.week)+'#margin-note'}>{note.current?'Edit week '+note.week+' note':'Open this week’s new reading'}</Link>
    </section>)}
  </details>
}
