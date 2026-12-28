import {useState} from 'react'
import {ArrowDown,ArrowRight,Search} from 'lucide-react'
import {useRoute,Link} from '../core/route'
import {chapters,skills,skillFor,chapterFor,titleFor} from '../course/catalog'
import {useBook} from '../core/shelf'
import {useSaved} from '../core/vault'
import {gaps,ready} from '../core/study'
import type {Mode} from '../core/study'
import {Action,Fold,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import './learn.css'

export function Learn(){
  const {id,query}=useRoute()
  const [q,search]=useState(query.get('q')??'')
  const [goal,choose]=useSaved<Mode>('goal','build')
  const [view,set]=useState<'topics'|'map'|'list'>(id==='map'?'map':'topics')
  const book=useBook()
  const words=q.toLowerCase().trim().replace(/(\d)\.(\d)/,'$1-$2').split(/\s+/)
  const first=skills.find(s=>!ready(book,s.id)&&!gaps(book,s.id).length)
  const shown=chapters.filter(c=>id!=='foundations'||+c.id<=3).map(c=>({...c,lessons:c.lessons.filter(s=>
    words.every(w=>[c.name,c.machine,c.build,s.title,s.id,s.id==='06-03'?'night shoot camera rail':''].join(' ').toLowerCase().includes(w))
  )})).filter(c=>c.lessons.length)
  return <div className="page flow learn">
    <Tag>Course guide / 48 lessons</Tag><h1>{id==='foundations'?'Foundations':'From motion to machines'}</h1>
    <div className="spread">
      <aside className="stack controls-info">
        <h3>Where to begin</h3>
        <Select label="My goal" value={goal} set={choose} options={[[ 'foundations','Learn in order'],['refresh','Refresh'],['build','Build']]}/>
        {goal==='foundations'?<><p>{first?'Start with the first open skill whose groundwork you’ve covered.':'All 48 skills have independent evidence. Keep them fresh with short reviews.'}</p>
          <Action href={first?'/lesson/'+first.id:'/practice'}>{first?.title??'Find a review'}</Action></>:goal==='refresh'?<>
          <p>Try a few problems across the course. The check adapts as you answer. Skip any problem or stop whenever you like.</p>
          <Action href="/placement">Find a starting point</Action></>:<>
          <p>Begin with a shot that drifts out of focus. The fix takes one move with the equipment already on set.</p><Action href="/lesson/06-03">Try Night shoot</Action></>}
        <p className="caption">Every lesson is open. Test out through a lesson check or a chapter test.</p>
        {id==='foundations'&&<Link href="/learn">All chapters</Link>}
        <Link href="/reference">Equations & calculators</Link><Link href="/projects">Design projects</Link>
      </aside>
      <div className="flow">
        <div className="stack">
          <label className="line-search"><Search size={21}/><input aria-label="Search lessons" type="search" value={q} onChange={e=>search(e.target.value)} placeholder="Subject, machine or lesson number"/></label>
          <Select label="Course view" value={view} set={set} options={[[ 'topics','Chapters'],['map','Skill map'],['list','Prerequisites']]}/>
        </div>
        {!shown.length&&<p>No lessons matched. <button className="link" onClick={()=>search('')}>Clear search</button></p>}
        {view==='map'?<MapPanel/>:shown.map(c=><section className="stack head-rule" key={c.id} id={'chapter-'+c.id}>
          <Tag>{c.id} / {c.machine}</Tag><h2>{c.name}</h2>
          <p>{c.build}</p>
          <div>{c.lessons.map(s=><div key={s.id} className="ruled-row">
            <div className="stack-tight"><Link className="course-link" href={'/lesson/'+s.id}><small className="mono">{s.id.replace('-','.')}</small><span>{s.title}</span></Link>
              {view==='list'?<small>{!s.prerequisites.length?'No prerequisites':<>Builds on {s.prerequisites.map((p,i)=><span key={p}>{i?', ':''}<Link href={'/lesson/'+p}>{titleFor(p)}</Link></span>)}</>}</small>:<small>{book[s.id].state}{book[s.id].due?' · Review due':''}</small>}
            </div>
            <Link className="mini" href={'/quiz/'+s.id} aria-label={'Test out of '+s.title}>Check</Link>
          </div>)}</div>
          <div className="actions"><Link href={'/test/'+c.id}>Chapter test</Link><Link href={'/lab/'+c.id+'-01'}>Experiment</Link><Link href={'/challenge/'+c.id+'-04'}>Design review</Link></div>
        </section>)}
      </div>
    </div>
  </div>
}
function MapPanel(){
  const book=useBook()
  const [id,focus]=useState('06-03')
  const s=skillFor(id)!
  const nodes=(ids:string[])=>ids.map(p=><button key={p} className="stack-tight" onClick={()=>focus(p)}><small className="mono">{p.replace('-','.')}</small>{titleFor(p)}<small>{book[p].state}</small></button>)
  const later=skills.filter(k=>k.prerequisites.includes(s.id)).map(v=>v.id)
  return <section className="stack head-rule">
    <h2>Trace a skill</h2>
    <p>Select a neighbor to follow the chain. The arrows point from a useful earlier idea to a skill it supports.</p>
    <label className="field">Center the map on<select value={id} onChange={e=>focus(e.target.value)}>{chapters.map(c=><optgroup label={c.name} key={c.id}>{c.lessons.map(l=><option value={l.id} key={l.id}>{l.id.replace('-','.')} · {l.title}</option>)}</optgroup>)}</select></label>
    <h4>Uses</h4><div className="dependencies">{nodes(s.prerequisites)}{!s.prerequisites.length&&<p>No prerequisites.</p>}</div>
    <ArrowDown aria-hidden/>
    <div className="sheet stack-tight"><Tag>{chapterFor(id).machine}</Tag><h3>{s.title}</h3><div className="actions"><Link href={'/lesson/'+id}>Open lesson</Link><Link href={'/quiz/'+id}>Test out</Link></div></div>
    <ArrowDown aria-hidden/>
    <h4>Helps with</h4><div className="dependencies">{nodes(later)}{!later.length&&<Link href="/projects">Use it in a design project</Link>}</div>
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
