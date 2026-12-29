import katex from 'katex'
import type {Tool} from '../src/tools/types'
import {sections} from '../src/tools/conversion/catalog'
import {magnitude} from '../src/core/measurement'
import {titleFor} from '../src/course/catalog'

/** Provide an inspectable calculation even before script or when offline.
 * Only published examples appear here. A visitor's inputs never enter HTML. */
export function StaticTool({tool}:{tool:Tool}){
  return <>
    <a href="/tools">Engineering tools</a>
    <h1>{tool.title}</h1><p className="lead">{tool.prompt}</p>
    {tool.cases.map(c=>{
      const values=Object.fromEntries(c.inputs.map(f=>[f.key,f.initial]))
      const result=c.solve(values)
      const expression=katex.renderToString(c.equation,{trust:false,throwOnError:true,strict:'error',displayMode:true,output:'mathml'})
      return <section className="head-rule stack" key={c.id}>
        <h2>{c.label}</h2><p>{c.setup}</p>
        <div className="scroll" role="group" aria-label="Equation" tabIndex={0} dangerouslySetInnerHTML={{__html:expression}}/>
        <ol>{c.reasoning.map((s,i)=><li key={i}>{s}</li>)}</ol>
        <details className="fold"><summary>Check the starting values</summary>
          <h3>Inputs</h3><dl>{c.inputs.map(f=><div key={f.key} className="ruled-row"><dt>{f.label}</dt><dd className="mono">{magnitude(f.initial)} {f.unit}</dd></div>)}</dl>
          <h3>Results</h3><dl>{result.readings.map(r=><div key={r.key} className="stack-tight">
            <dt>{r.label}</dt><dd className="mono">{r.value===null?'Unavailable':magnitude(r.value,8)+' '+r.unit}</dd>
            {r.note&&<dd className="small">{r.note}</dd>}
          </div>)}</dl>
          {result.caution&&<p>{result.caution}</p>}<p>{result.interpretation}</p>
        </details>
        <p><strong>Limits. </strong>{c.limits}</p>
        {c.lesson&&c.lesson!==tool.lesson&&<a href={'/lesson/'+c.lesson+'/text'}>{titleFor(c.lesson)}</a>}
      </section>
    })}
    <h2>Sources</h2><ul>{tool.sources.map((s,i)=><li key={i}><a href={s.url} rel="noreferrer">{s.label}</a></li>)}</ul>
    <a href={'/lesson/'+tool.lesson+'/text'}>{titleFor(tool.lesson)}</a>
  </>
}

export function StaticUnits(){
  return <>
    <a href="/tools">Engineering tools</a>
    <h1>Unit converter</h1>
    <p>Choose a quantity and check a conversion. Each example explains what the number means for a particular machine.</p>
    {sections.map(group=><section key={group.name} className="head-rule stack">
      <h2>{group.name}</h2>
      {group.entries.map(q=><details className="fold" key={q.id}>
        <summary>{q.label}</summary>
        <div className="stack"><p>{q.caution}</p><p>{q.example.prompt}</p>
          <details className="fold"><summary>Check the conversion</summary><p>{q.example.check}</p></details>
          <a href={'/lesson/'+q.lesson+'/text'}>{titleFor(q.lesson)}</a></div>
      </details>)}
    </section>)}
  </>
}
