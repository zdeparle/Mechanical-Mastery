import {useState} from 'react'
import {ArrowRight,Search} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {chapterFor,titleFor} from '../course/catalog'
import {hits,subjects} from '../course/handbook'
import {useHandbook} from '../course/useHandbook'
import type {LessonRecord} from '../course/book'
import {useBench,Inputs,ModelNote,MetricList} from '../ui/rig'
import {Action,Back,Fold,Mark,Journal,Tag} from '../ui/base'
import {Issue,WithLesson} from '../ui/load'
import {Equation} from '../ui/math'
import './learn.css'
function Calculator({l}:{l:LessonRecord}){
  const r=l.rig,b=useBench(r,'calculator:'+r.id)
  const result=r.solve(b.values,1)
  return <div className="page flow">
    <div className="between"><Back href="/reference">Equations & calculators</Back>
      <div className="row"><Mark id={'formula-'+l.id} title={l.title}/><Journal id={l.id} title={l.title}/></div></div>
    <Tag>{l.id.replace('-','.')} / {chapterFor(l.id).machine}</Tag>
    <h1>{l.title}</h1>
    <div className="split">
      <article className="stack"><ModelNote r={r} links={false}/>
        <div className="actions">
          <Action href={'/lesson/'+l.id+'?step=explain'}>Follow the explanation</Action><Link href={'/lesson/'+l.id+'/text'}>Read the example</Link>
        </div>
        {l.guide&&<Fold title="Terminology">{l.guide.glossary.map(([term,d])=><p key={term}><b>{term}</b> · {d}</p>)}</Fold>}
      </article>
      <aside className="stack head-rule">
        <h2>Calculator</h2>
        <p className="caption">Simulated values at the end of the run. Change an input to recalculate.</p>
        <MetricList result={result} baseline={b.state.baseline?r.solve(b.state.baseline,1):null}/>
        {result.warning&&<p className="inkline">{result.warning}</p>}
        <Inputs b={b}/>
        <p>{result.description}</p>
        <p>{result.feedback}</p>
        <div className="actions"><button className="secondary" onClick={()=>b.patch({baseline:b.state.baseline?null:b.values})}>{b.state.baseline?'Clear baseline':'Compare with these values'}</button><Link href={'/lab/'+l.id}>Explore in the lab</Link></div>
      </aside>
    </div>
  </div>
}
function ReferenceIndex({glossary}:{glossary:boolean}){
  const {value,error,retry}=useHandbook()
  const {query}=useRoute()
  const [q,set]=useState(query.get('q')??'')
  if(!value)return <Issue error={error} retry={retry}/>
  const match=(...s:string[])=>hits(s.join(' '),q)
  const terms=value.flatMap(v=>v.terms.map(([t,d])=>({id:v.id,t,d}))).filter(s=>match(s.t,s.d,titleFor(s.id))).sort((a,b)=>a.t.localeCompare(b.t))
  const results=subjects(q,value).map(s=>value.find(v=>v.id===s.id)!)
  return <div className="page narrow flow">
    <Tag>Handbook</Tag>
    <h1>{glossary?'Glossary':'Equations & calculators'}</h1>
    <div className="actions"><Link href={glossary?'/reference':'/reference/glossary'}>{glossary?'Use the calculators':'Look up a term'}</Link><Link href="/learn">Course guide</Link></div>
    <label className="line-search"><Search size={20}/><input type="search" aria-label={glossary?'Search glossary':'Find equations'} value={q} onChange={e=>set(e.target.value)} placeholder="Moment, heat, force…"/></label>
    {(glossary?!terms.length:!results.length)&&<p>No entries match. <button className="link" onClick={()=>set('')}>Clear search</button></p>}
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
  return !id||id==='glossary'?<ReferenceIndex glossary={!!id}/>:<WithLesson id={id}>{l=><Calculator l={l}/>}</WithLesson>
}
