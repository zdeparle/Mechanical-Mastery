import {useEffect,useId,useLayoutEffect,useRef,useState} from 'react'
import {go,Link,useRoute} from '../../core/route'
import {findCourse} from '../catalog'
import {weeks} from '../editions'
import {books,pages,type Book} from './editions'
import {citedBooks,findReadings,indexAnchor,indexLink,indexQuery,lookupTarget,shortBook,type Address,type Reference} from './findReading'
import './finder.css'

const pageSize=6
const labels={page:'Printed page',pdf:'PDF page',section:'Section'}
const titles=new Map(weeks.map(w=>[w.course+'/'+w.id,w.title]))

function Finder({initial}:{initial:Reference}){
  const [book,select]=useState(initial.book)
  const [by,mode]=useState(initial.by)
  const [at,enter]=useState(initial.at)
  const [all,expand]=useState(false)
  const [error,invalid]=useState(lookupTarget(initial.by,initial.at)===null)
  const [title,authors,edition]=books[book]
  const target=lookupTarget(by,at)
  const hits=findReadings({book,by,at})
  const section=by==='section'
  const chapter=section&&target&&!target.includes('.')
  const printed=section&&(book==='shigley'||book==='giancoli')?target?.replaceAll('.','–'):target
  const remaining=hits.length-pageSize
  const input=useRef<HTMLInputElement>(null)
  const id=useId()
  const results=useRef<HTMLHeadingElement>(null)
  const readings=useRef<HTMLOListElement>(null)
  // The button moves to the far end of the expanded list. Start reading
  // at the first new passage instead of skipping it on the next Tab.
  useLayoutEffect(()=>{
    if(all)readings.current?.querySelectorAll('a')[pageSize]?.focus()
  },[all])
  function show(){
    invalid(target===null)
    if(target===null){input.current?.focus();return}
    const url=indexLink({book,by,at})
    go(url)
    requestAnimationFrame(()=>document.getElementById('book-matches')?.focus())
  }
  return <div data-binding={book} className="book-finder-body">
    <div className="lookup-reference">
      <span className="mini">Reading index</span>
      <h3><cite>{title}</cite></h3>
      <p>{authors} · {edition} edition</p>
    </div>
    <form className="lookup-form" aria-label="Find a textbook passage" onSubmit={e=>{e.preventDefault();show()}}>
      <label className="field">Textbook
        <select value={book} onChange={e=>{select(e.target.value as Book);enter('');expand(false);invalid(false)}}>
          {citedBooks.map(key=><option key={key} value={key}>{shortBook(key)}</option>)}
        </select>
      </label>
      <label className="field">Look up
        <select value={by} onChange={e=>{mode(e.target.value as Address);enter('');expand(false);invalid(false)}}>
          {(['page','pdf','section'] as const).map(key=><option key={key} value={key}>{labels[key]}</option>)}
        </select>
      </label>
      <label className="field">{labels[by]}
        <input value={at} inputMode={by==='section'?'text':'numeric'} ref={input} maxLength={18}
          aria-describedby={error?id+'-error':id} aria-invalid={error||undefined} placeholder="All"
          onChange={e=>{enter(e.target.value);expand(false);invalid(false)}}/>
      </label>
      <button className="secondary" type="submit">Find lessons</button>
    </form>
    <small id={id}>
      {by==='section'?'Enter the chapter alone or the full section number. Both 8-2 and 8.2 work.':
        by==='pdf'?'Count the cover and front matter. If your copy differs, use the printed page.':
        'Use the number printed on the page. Leave it blank for all readings in this book.'}
    </small>
    {error&&<p role="alert" id={id+'-error'}>{by==='section'?'Enter a chapter or section number from this book.':'Enter one page number, starting at 1.'}</p>}
    <div className="lookup-results">
      <h4 id="book-matches" tabIndex={-1} ref={results} aria-live="polite">
        {hits.length===1?'1 lesson':hits.length+' lessons'}{target?' · '+(chapter?'Chapter':labels[by])+' '+printed:''}
      </h4>
      {!hits.length&&target!==null&&<p>No assigned reading covers this {chapter?'chapter':section?'section':'page'}. <button type="button" className="link" onClick={()=>{enter('');input.current?.focus()}}>See all readings</button></p>}
      {hits.length>0&&<ol ref={readings}>{hits.slice(0,all?undefined:pageSize).map(r=><li key={r.href}>
        <Link href={r.href} onClick={e=>{
          // Preserve the lookup for the Back button, without serializing a
          // text field, PDF path or anything beyond the validated citation.
          if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.button===0){
            history.replaceState(history.state,'',indexLink({book,by,at}))
          }
        }}>
          <span className="lookup-page">Section {r.section}<small>{pages(r)} · PDF {r.viewer}{r.end>r.page?'–'+(r.viewer+r.end-r.page):''}</small></span>
          <span className="lookup-topic">{titles.get(r.course+'/'+r.week)}<small>{findCourse(r.course)!.title} · Week {r.week}</small></span>
        </Link>
      </li>)}</ol>}
      {remaining>0&&<button type="button" className="link" aria-expanded={all} onClick={()=>{
        expand(!all)
        if(all)results.current?.focus()
      }}>{all?'Show first six lessons':'Show '+remaining+' more'}</button>}
    </div>
  </div>
}

export function BookFinder(){
  const {query,hash}=useRoute()
  const initial=indexQuery(query)
  const focused=hash===indexAnchor||query.has('book')
  const [open,setOpen]=useState(focused)
  useEffect(()=>{if(focused)setOpen(true)},[focused,hash,initial.book,initial.at,initial.by])
  return <details className="book-finder" open={open} onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary id="book-index">Find a lesson by textbook page or section</summary>
    {open&&<Finder key={[initial.book,initial.by,initial.at].join('/')} initial={initial}/>}
  </details>
}
