import {lazy,Suspense,useMemo,useState} from 'react'
import {ArrowUpRight,Bookmark,Check,ChevronDown} from 'lucide-react'
import {Link,go,useRoute} from '../../core/route'
import {useSaved,useVault} from '../../core/vault'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {Measured} from '../Measured'
import {Equation} from '../../ui/formula'
import {href,type Course} from '../catalog'
import {recordPath} from '../record/path'
import {readingAddress} from '../books/readingLink'
import {SheetCitation} from './SheetCitation'
import {PrintReview} from './PrintReview'
import type {ReviewSet,ReviewPage} from './schema'
import {earlierSheetKeys,sheetKey,sheetPath,selectPages,selectRange,type Range} from './plan'
import './review.css'

function FormerNote({slot,question,week,edition}:{slot:string,question:string,week:string,edition?:number}){
  const suffix=edition?' · Edition '+edition:''
  const [note,save]=useSaved(slot,'')
  return <div className="review-note">
    <Fold title={'Earlier question and notes'+suffix}>
      <p className="former-question"><Measured text={question}/></p>
      <label className="field"><span className="sr">Earlier notes for week {week}{suffix}</span>
        <textarea rows={4} maxLength={2400} value={note} onChange={e=>save(e.target.value)}/>
      </label>
      <small>Your current answer has a separate space above.</small>
    </Fold>
  </div>
}

function Question({course,row,marked,remove}:{course:string,row:ReviewPage,marked:boolean,remove:boolean}){
  const {week,title,question,answer,math,conditions,check,reference}=row
  const id='week-'+week
  const [open,show]=useState(false)
  const [note,save]=useSaved(sheetKey(course,week,'note'),'')
  const db=useVault()
  const mark=()=>{
    if(!db.put(sheetKey(course,week,'mark'),!marked))return
    if(remove&&marked)document.getElementById('review-range')?.focus()
  }
  return <section className="review-question stack" id={id} aria-labelledby={id+'-heading'}>
    <div className="between">
      <Tag>Week {week}</Tag>
      <button className="link mark-again" type="button" aria-pressed={marked} onClick={mark}>
        {marked?<Check size={16} aria-hidden/>:<Bookmark size={16} aria-hidden/>}
        {marked?'Marked for review':'Mark for review'}
      </button>
    </div>
    <div className="stack-tight">
      <h2 id={id+'-heading'}>{title}</h2>
      <p className="review-lead"><Measured text={question}/></p>
    </div>
    <div className="review-note">
      <Fold title={note.trim()?'Your notes for week '+week:'Write out your reasoning'}>
        <label className="field"><span className="sr">Notes for week {week}</span>
          <textarea rows={4} value={note} maxLength={2400} onChange={e=>save(e.target.value)}
            placeholder="Sketch the calculation in words or list the assumptions you used."/>
        </label>
        <small>Saved with your coursework. These notes stay off the printed sheet.</small>
      </Fold>
    </div>
    {earlierSheetKeys(course,week).map((slot,i)=>db.entry(slot)&&row.earlier?.[i]?
      <FormerNote key={slot} slot={slot} question={row.earlier[i]} week={week}
        edition={row.earlier.length>1?i+1:undefined}/>:null).reverse()}
    <div>
      <button className="primary check-review" type="button" aria-controls={id+'-answer'} aria-expanded={open} onClick={()=>show(!open)}>
        {open?'Hide explanation':'Show explanation'} <ChevronDown size={17} aria-hidden/>
      </button>
    </div>
    <div id={id+'-answer'} hidden={!open}>
      {open&&<div className="review-answer stack">
        <p><Measured text={answer}/></p>
        {math&&<Equation value={math} wrap/>}
        <div className="stack-tight">
          <h3>When it applies</h3>
          <p><Measured text={conditions}/></p>
        </div>
        <div className="stack-tight">
          <h3>A check</h3>
          <p><Measured text={check}/></p>
        </div>
        <div className="stack-tight head-rule review-source">
          <span className="mini">Further reading</span>
          <a href={reference.url} target="_blank" rel="noopener noreferrer">{reference.title} <ArrowUpRight size={14} aria-hidden/></a>
          <p>{reference.lookFor}</p>
          <span className="mini review-supplement">Week {week} textbook assignment</span>
          <Link href={readingAddress(course,week)}><SheetCitation entry={reference.passage}/></Link>
        </div>
      </div>}
    </div>
    <Link className="review-lesson" href={href(course,week)}>Week {week} · {reference.lesson}</Link>
  </section>
}

function Reader({course,pages}:{course:Course,pages:ReviewPage[]}){
  const db=useVault()
  const {query,hash}=useRoute()
  const range=selectRange(query)
  const marked=new Set(pages.filter(n=>db.get<boolean>(sheetKey(course.id,n.week,'mark'))).map(n=>n.week))
  const rows=selectPages(pages,range,marked)
  const count=rows.length
  const select=(s:Range)=>go(sheetPath(course.id,'',s))
  return <article className="page flow degree reader subject-review">
    <header className="stack">
      <Back href={href(course.id)}>Course syllabus</Back>
      <Tag>Study sheet / Term {course.term}</Tag>
      <h1>{course.title}</h1>
      <p className="lead">Try each question from memory. State one assumption and a way to check your result before opening the explanation.</p>
    </header>
    <div className="degree-spread">
      <aside className="review-controls head-rule stack">
        <label className="field">Choose weeks
          <select id="review-range" value={range} onChange={e=>select(e.target.value as Range)}>
            <option value="all">Full course · 01–14</option>
            <option value="midterm">Midterm · 01–07</option>
            <option value="second">Second half · 08–14</option>
            <option value="marked">Marked for review · {marked.size}</option>
          </select>
        </label>
        <div className="stack-tight">
          <small role="status">{count} {count===1?'question':'questions'} · {marked.size} marked in this course</small>
          {count>0&&<nav aria-label="Jump to a week">
            {rows.map(({week,title})=><Link key={week} href={'#week-'+week} title={title} aria-label={'Week '+week+' · '+title}
              aria-current={hash==='#week-'+week?'location':undefined} data-marked={marked.has(week)||undefined}>{week}</Link>)}
          </nav>}
        </div>
        {count>0&&<div className="head-rule stack-tight review-print">
          <h2>Study on paper</h2>
          <PrintReview course={course} pages={rows} answers={false}/>
          <PrintReview course={course} pages={rows} answers/>
        </div>}
        <p className="caption">This is ungraded practice. Put the sheet away before starting a closed-book exam.</p>
        <div className="stack-tight">
          <Link href={recordPath(course.id)}>Course record</Link>
          <Link href={href(course.id)+'#exams'}>Course exams</Link>
        </div>
      </aside>
      <div className="flow">
        {!count&&<section className="head-rule stack">
          <h2>No questions marked</h2>
          <p>Mark a question you’d like to work through again. It will appear here the next time you return.</p>
          <div><button type="button" className="link" onClick={()=>select('all')}>Show all weeks</button></div>
        </section>}
        {rows.map(row=><Question key={row.week} course={course.id} row={row} marked={marked.has(row.week)} remove={range==='marked'}/>)}
        {count>0&&<nav className="head-rule actions" aria-label="After studying">
          <Link href="#review-range">Choose weeks</Link><Link href={href(course.id)}>Return to syllabus</Link>
        </nav>}
      </div>
    </div>
  </article>
}
export default function Review({course,library}:{course:Course,library:ReviewSet}){
  const Sheet=useMemo(()=>lazy(async()=>{
    const pages=await library.read()
    return {default:()=> <Reader course={course} pages={pages}/>}
  }),[course,library])
  return <Suspense fallback={<Loader label="Opening the study sheet…"/>}><Sheet/></Suspense>
}
