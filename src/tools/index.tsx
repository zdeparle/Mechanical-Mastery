import {useId,useState} from 'react'
import {ArrowRight,Search} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {Action,Back,Tag} from '../ui/base'
import {useAsync} from '../ui/controls'
import {Issue} from '../ui/load'
import {openTool,converterInfo,onlyMatches,toolPath,allTools} from './catalog'
import {Calculator} from './Calculator'
import './tools.css'

function Directory(){
  const {query}=useRoute()
  const [term,set]=useState(query.get('q')??'')
  const label=useId()
  const {value,error,retry}=useAsync('tools',allTools)
  if(!value)return <Issue error={error} retry={retry}/>
  const list=onlyMatches([converterInfo,...value],term)
  return <div className="page flow">
    <Back href="/reference">Equations & calculators</Back>
    <div className="tools-lead">
      <div className="stack"><Tag>Handbook / Calculators</Tag>
        <h1>Engineering tools</h1>
        <p className="lead">Set up a calculation with your own dimensions. Keep a result, change one input and compare the two answers.</p>
      </div>
      <div className="stack">
        <label className="line-search"><Search size={20}/><input type="search" value={term} aria-label="Search engineering tools"
          placeholder="Beam, temperature, pressure…" maxLength={120} onChange={e=>set(e.target.value)}/></label>
        <div className="between">
          <span className="caption" role="status">{list.length} {list.length===1?'tool':'tools'}</span>
          {term&&<button className="link" onClick={()=>set('')}>Clear search</button>}
        </div>
      </div>
    </div>
    <nav className="tool-directory" aria-labelledby={label}>
      <h2 className="sr" id={label}>Choose a tool</h2>
      {list.map(t=><Link key={t.id} href={toolPath(t.id)}>
        <span className="mini oxide">{t.id==='converter'?'SI / US':t.lesson.replace('-','.')}</span>
        <span className="title subhead">{t.title}</span>
        <span>{t.prompt}</span>
        <ArrowRight size={21} aria-hidden="true"/>
      </Link>)}
    </nav>
    {list.length===0&&<p>No tools match “{term}”. Try a quantity like force, or <Link href={'/reference?q='+encodeURIComponent(term)}>search the lesson equations</Link>.</p>}
    <div className="between"><p>Each model uses idealized conditions. Check the assumptions before applying a result to a different machine.</p>
      <Action href="/reference">Browse the 48 lesson calculators</Action>
    </div>
  </div>
}

function Open({id}:{id:string}){
  const {value,error,retry}=useAsync(id,()=>openTool(id))
  if(!value)return <Issue error={error} retry={retry}/>
  return <Calculator tool={value}/>
}

export function Tools({id}:{id:string}){
  return id?<Open id={id}/>:<Directory/>
}
