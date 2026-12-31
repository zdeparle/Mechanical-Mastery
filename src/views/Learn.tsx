import {useState} from 'react'
import {ArrowDown,ArrowRight,Search} from 'lucide-react'
import {useRoute,Link} from '../core/route'
import {chapters,skills,skillFor,chapterFor,titleFor} from '../course/catalog'
import {lastVisit,useBook} from '../core/shelf'
import {sessionGoal} from '../core/report'
import {subjects,workedCases} from '../course/handbook'
import {mathTitles} from '../refresh/catalog'
import {mathMatch} from './MathReview'
import {useHandbook} from '../course/useHandbook'
import {useSaved,useVault} from '../core/vault'
import {gaps,ready} from '../core/study'
import type {Mode,Submission} from '../core/study'
import {Action,Fold,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import './learn.css'

export function Learn(){
  const {id,query}=useRoute()
  const [q,search]=useState(query.get('q')??'')
  const [view,set]=useState<'topics'|'map'|'list'>(id==='map'?'map':'topics')
  const book=useBook(),db=useVault(),last=lastVisit()
  const latest=last?.route.startsWith('/session/')?db.get<Submission>('submit:'+last.route.slice(9)):undefined
  const suggested=sessionGoal(book,undefined,last,latest)
  const [goal,choose]=useSaved<Mode>('goal',suggested)
  const active=Boolean(q.trim())
  const {value:articles,error,retry}=useHandbook(active)
  const match=new Set(subjects(q,articles).map(s=>s.id))
  const examples=new Map(workedCases(q,articles).map(c=>[c.id,c]))
  for(const key of examples.keys())match.add(key)
  const mathHits=new Set(q.trim()?skills.filter(s=>mathMatch(s.id,q)).map(s=>s.id):[])
  const first=skills.find(s=>!ready(book,s.id)&&!gaps(book,s.id).length)
  const shown=chapters.filter(c=>id!=='foundations'||+c.id<=4).map(c=>({...c,lessons:c.lessons.filter(s=>match.has(s.id)||mathHits.has(s.id))})).filter(c=>c.lessons.length)
  return <div className="page flow learn">
    <Tag>Course guide / 48 workshop lessons</Tag><h1>{id==='foundations'?'Foundations':'From motion to machines'}</h1>
    <section className="head-rule stack">
      <h2 className="subhead">Undergraduate coursework</h2>
      <div className="actions"><Action href="/courses">Explore the eight terms</Action><Link href="/courses/calc2/01">Calculus II</Link><Link href="/courses/physics1/01">Physics I</Link></div>
    </section>
    <div className="spread">
      <aside className="stack controls-info">
        <h2 className="subhead">Where to begin</h2>
        <Select label="My goal" value={goal} set={choose} options={[[ 'foundations','Learn in order'],['refresh','Refresh'],['build','Build']]}/>
        {goal==='refresh'&&suggested==='refresh'?<>
          <p>Your placement check gives you a starting point. New work can change the suggested experiment.</p>
          <Action href="/today#plan">Plan from my results</Action>
          <Link href="/placement">Take another check</Link>
        </>:goal==='foundations'?<><p>{first?'Start with the first open skill whose groundwork you’ve covered.':'All 48 skills have independent evidence. Keep them fresh with short reviews.'}</p>
          <Action href={first?'/lesson/'+first.id:'/practice'}>{first?.title??'Find a review'}</Action></>:goal==='refresh'?<>
          <p>Try a few problems across the course. The check adapts as you answer. Skip any problem or stop whenever you like.</p>
          <Action href="/placement">Find a starting point</Action></>:<>
          <p>Begin with a shot that slips below its mark. The fix takes one move with the equipment already on set.</p><Action href="/lesson/06-03">Try Night shoot</Action></>}
        <p className="caption">Every lesson is open. Test out through a lesson check or a chapter test.</p>
        {id==='foundations'&&<Link href="/learn">All chapters</Link>}
        <Link href="/math">Math refreshers</Link>
        <Link href="/reference">Equations & calculators</Link><Link href="/projects">Design projects</Link>
      </aside>
      <div className="flow">
        <div className="stack">
          <label className="line-search"><Search size={21}/><input aria-label="Search lessons" type="search" value={q} onChange={e=>search(e.target.value)} placeholder="Subject, machine or lesson number"/></label>
          <Select label="Course view" value={view} set={set} options={[[ 'topics','Chapters'],['map','Skill map'],['list','Prerequisites']]}/>
        </div>
        {active&&!articles&&(error?<p role="status">{error} <button className="link" onClick={retry}>Retry search</button></p>:<p className="caption" role="status">Checking the handbook for more matches…</p>)}
        {!shown.length&&articles&&<p>No lessons matched. <button className="link" onClick={()=>search('')}>Clear search</button></p>}
        {view==='map'?shown.length>0&&<MapPanel shown={shown} clear={()=>search('')}/>:shown.map(c=><section className="stack head-rule" key={c.id} id={'chapter-'+c.id}>
          <Tag>{c.id} / {c.machine}</Tag><h2>{c.name}</h2>
          <p>{c.build}</p>
          <div>{c.lessons.map(s=><div key={s.id} className="ruled-row">
            <div className="stack-tight"><Link className="course-link" href={'/lesson/'+s.id}><small className="mono">{s.id.replace('-','.')}</small><span>{s.title}</span></Link>
              {examples.has(s.id)&&<small><Link href={examples.get(s.id)!.href}>Example · {examples.get(s.id)!.title}</Link></small>}
              {mathHits.has(s.id)&&<small><Link href={'/math/'+s.id}>Math · {mathTitles[s.id]}</Link></small>}
              {view==='list'?<small>{!s.prerequisites.length?'No prerequisites':<>Builds on {s.prerequisites.map((p,i)=><span key={p}>{i?', ':''}<Link href={'/lesson/'+p}>{titleFor(p)}</Link></span>)}</>}</small>:<small>{book[s.id].state}{book[s.id].due?' · Review due':''}</small>}
            </div>
            <Link className="mini" href={'/quiz/'+s.id} aria-label={'Check · Test out of '+s.title}>Check</Link>
          </div>)}</div>
          <div className="actions"><Link href={'/test/'+c.id}>Chapter test</Link><Link href={'/lab/'+c.id+'-01'}>Experiment</Link><Link href={'/challenge/'+c.id+'-04'}>Design review</Link></div>
        </section>)}
      </div>
    </div>
  </div>
}
function MapPanel({shown,clear}:{shown:typeof chapters,clear:()=>void}){
  const book=useBook()
  const [selected,focus]=useState('06-03')
  const options=shown.flatMap(c=>c.lessons)
  const id=options.some(s=>s.id===selected)?selected:options[0].id
  const s=skillFor(id)!
  const nodes=(ids:string[])=>ids.map(p=><button key={p} className="stack-tight" onClick={()=>{clear();focus(p)}}><small className="mono">{p.replace('-','.')}</small>{titleFor(p)}<small>{book[p].state}</small></button>)
  const later=skills.filter(k=>k.prerequisites.includes(s.id)).map(v=>v.id)
  return <section className="stack head-rule">
    <h2>Trace a skill</h2>
    <p>Select a neighbor to follow the chain. The arrows point from a useful earlier idea to a skill it supports.</p>
    <label className="field">Center the map on<select value={id} onChange={e=>focus(e.target.value)}>{shown.map(c=><optgroup label={c.name} key={c.id}>{c.lessons.map(l=><option value={l.id} key={l.id}>{l.id.replace('-','.')} · {l.title}</option>)}</optgroup>)}</select></label>
    <h3 className="minor">Uses</h3><div className="dependencies">{nodes(s.prerequisites)}{!s.prerequisites.length&&<p>No prerequisites.</p>}</div>
    <ArrowDown aria-hidden/>
    <div className="sheet stack-tight"><Tag>{chapterFor(id).machine}</Tag><h3>{s.title}</h3><div className="actions"><Link href={'/lesson/'+id}>Open lesson</Link><Link href={'/quiz/'+id}>Test out</Link></div></div>
    <ArrowDown aria-hidden/>
    <h3 className="minor">Helps with</h3><div className="dependencies">{nodes(later)}{!later.length&&<Link href="/projects">Use it in a design project</Link>}</div>
  </section>
}
export function Preparation({id}:{id:string}){
  const book=useBook(),needs=gaps(book,id)
  const prep=skillFor(id)!.prerequisites
  if(!prep.length)return null
  return <Fold title="Useful groundwork">
    <p>These ideas come up in this experiment. {needs.length?'You can review them now or keep going.':'You’ve shown each one independently.'}</p>
    <div>{prep.map(p=><Link className="ruled-row" href={'/lesson/'+p} key={p}><span>{titleFor(p)}<small>{book[p].state}</small></span><ArrowRight size={16}/></Link>)}</div>
  </Fold>
}
