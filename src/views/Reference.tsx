import {useState} from 'react'
import {ArrowRight,Search} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {chapterFor,titleFor} from '../course/catalog'
import {hits,subjects} from '../course/handbook'
import {useHandbook} from '../course/useHandbook'
import type {LessonRecord} from '../course/book'
import {useBench,ModelNote} from '../ui/rig'
import {surfaceFor} from '../core/surfaces'
import {Measure} from './Measure'
import {matchingTools,shortcuts,relatedPath} from '../tools/find'
import {MathPanel} from './MathReview'
import {GoalSeek} from './GoalSeek'
import {Action,Back,Fold,Mark,Journal,Tag} from '../ui/base'
import {Issue,WithLesson} from '../ui/load'
import {Equation} from '../ui/math'
import './learn.css'
function Calculator({l}:{l:LessonRecord}){
  const r=l.rig
  const surface=surfaceFor(r.id,new URLSearchParams('from=calculator'),'lab')
  const b=useBench(r,surface.key)
  return <div className="page flow">
    <div className="between"><Back href="/reference">Equations & calculators</Back>
      <div className="row"><Mark id={'formula-'+l.id} title={l.title}/><Journal id={l.id} title={l.title}/></div></div>
    <Tag>{l.id.replace('-','.')} / {chapterFor(l.id).machine}</Tag>
    <h1>{l.title}</h1>
    <div className="actions"><Link href={'/reference/'+r.id+'#calculator'}>Change the inputs</Link>
      <Link href={'/reference/'+r.id+'#find-setting'}>Find a setting</Link>
      <Link href={surface.workshop}>Open this setup in the lab</Link></div>
    <div className="split">
      <article className="stack"><ModelNote r={r} links={false}/>
        <div className="actions">
          <Action href={surface.guided('explain')}>Follow the explanation</Action><Link href={'/lesson/'+l.id+'/text'}>Read the example</Link>
        </div>
        {shortcuts.some(t=>t.related.includes(l.id))&&<div className="stack-tight">
          <h2 className="minor">Use your own dimensions</h2>
          {shortcuts.filter(t=>t.related.includes(l.id)).map(t=><Link className="subtle" key={t.id} href={relatedPath(t,l.id)}>
            {t.name} <ArrowRight size={17}/></Link>)}
        </div>}
        {l.guide&&<Fold title="Terminology">{l.guide.glossary.map(([term,d])=><p key={term}><b>{term}</b> · {d}</p>)}</Fold>}
        <MathPanel id={r.id} onOpen={()=>{if(b.playback.playing)b.playback.pause()}}/>
        <GoalSeek b={b}/>
      </article>
      <div className="flow">
        <Measure b={b}/>
        <div className="actions"><Link href={surface.workshop}>Explore in the lab</Link>
          <Link href={surface.guided('explain')}>Explain this reading</Link></div>
      </div>
    </div>
  </div>
}
function ReferenceIndex({glossary}:{glossary:boolean}){
  const {value,error,retry}=useHandbook()
  const {query}=useRoute()
  const [q,set]=useState(query.get('q')??'')
  if(!value)return <Issue error={error} retry={retry}/>
  const match=(...s:string[])=>hits(s.join(' '),q)
  const tools=glossary?[]:matchingTools(q)
  const terms=value.flatMap(v=>v.terms.map(([t,d])=>({id:v.id,t,d}))).filter(s=>match(s.t,s.d,titleFor(s.id))).sort((a,b)=>a.t.localeCompare(b.t))
  const results=subjects(q,value).map(s=>value.find(v=>v.id===s.id)!)
  return <div className="page narrow flow">
    <Tag>Handbook</Tag>
    <h1>{glossary?'Glossary':'Equations & calculators'}</h1>
    <div className="actions"><Link href={glossary?'/reference':'/reference/glossary'}>{glossary?'Use the calculators':'Look up a term'}</Link><Link href="/tools">Engineering tools</Link><Link href="/math">Math refreshers</Link><Link href="/learn">Course guide</Link></div>
    <label className="line-search"><Search size={20}/><input type="search" aria-label={glossary?'Search glossary':'Find equations'} value={q} onChange={e=>set(e.target.value)} placeholder="Moment, heat, force…"/></label>
    {!!tools.length&&<section className="head-rule stack">
      <h2 className="subhead">{q?'Related tools':'General calculators'}</h2>
      <div className="actions">{tools.map(t=><Link className="subtle" key={t.id} href={relatedPath(t,q.trim().replace('.','-'))}>{t.name} <ArrowRight size={15}/></Link>)}</div>
    </section>}
    {(glossary?!terms.length:!results.length&&!tools.length)&&<p>No entries match. <button className="link" onClick={()=>set('')}>Clear search</button></p>}
    {glossary?<dl className="term-list flow">{terms.map(({id,t,d},index)=><div className="stack-tight head-rule" key={id+t+index}>
      <dt className="subhead title">{t}</dt><dd>{d}</dd><dd><Link href={'/reference/'+id}>{titleFor(id)}</Link></dd>
    </div>)}</dl>:results.map(v=><article key={v.id} className="head-rule stack">
      <Tag>{v.id.replace('-','.')} / {v.machine}</Tag><h2><Link href={'/reference/'+v.id}>{v.title}</Link></h2>
      <Equation value={v.model}/><p>{v.symbols}</p>
      <Link href={'/reference/'+v.id} className="subtle">Assumptions, derivation and calculator <ArrowRight size={17}/></Link>
    </article>)}
  </div>
}
export function Reference({id}:{id:string}){
  return !id||id==='glossary'?<ReferenceIndex glossary={!!id}/>:<WithLesson id={id}>{l=><Calculator key={l.id} l={l}/>}</WithLesson>
}
