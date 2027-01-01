import {lazy,Suspense,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {flushSync} from 'react-dom'
import {Download} from 'lucide-react'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {Link,useRoute} from '../../core/route'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {findCourse,href} from '../catalog'
import {PrintBlank} from '../Worksheet'
import {labUrl} from '../labs/record'
import type {Activity,ActivitySheet,FieldPublication,FieldRow} from './analysis'
import {Grid,Paper,Results,Sample,Setup,columnLabel,defensePrompt,followPrompt,predictionPrompt,range} from './Content'
import {compare,inspect,measure,readSet,report,same,target,verdict,type Issue,type Receipt} from './record'
import {history,key,sources,type Letter} from './progress'
import {CheckMethod,MotionStudy} from './Brake'
import './field.css'

type Context={row:FieldRow,a:Activity}
function Saved({receipt,a,label}:{receipt:Receipt,a:Activity,label:string}){
  const result=inspect(a,receipt.cells)
  return <details className="fn-copy">
    <summary>{label}</summary>
    <div className="stack">
      <p className="fn-writing">{receipt.prediction||'No prediction recorded.'}</p>
      <Grid a={a} caption="Readings at comparison" cells={receipt.cells}/>
      {result.issue?<p>{result.issue.message}</p>:<Results a={a} result={result}/>}
    </div>
  </details>
}

function TableEditor({part,a,row}:{part:Letter}&Context){
  const db=useVault()
  const {cells,first,last,result,fresh}=readSet(db,row,a,part)
  const [issue,warn]=useState<Issue>()
  const feedback=useRef<HTMLDivElement>(null)
  const group='Set '+part.toUpperCase()
  const cellId=(i:number,j:number)=>'grid-'+part+'-'+i+'-'+j
  const errorId='error-'+part
  function update(i:number,j:number,value:string){
    const edits=cells.map((line,n)=>n===i?line.map((s,m)=>m===j?value:s):line)
    db.put(key(row,`${part}-cells`),edits)
    warn(undefined)
  }
  function check(){
    // Move focus during this submission. A delayed focus callback can take it
    // back after a keyboard user has already moved on to the second set.
    const problem=flushSync(()=>{
      const issue=compare(db,row,a,part,cells)
      warn(issue)
      return issue
    })
    if(problem)document.getElementById(cellId(problem.row,problem.column))?.focus()
    else feedback.current?.focus()
  }
  return <div className="stack" data-grid={part}>
    <form className="stack" aria-label={group} onSubmit={e=>{e.preventDefault();check()}}>
      <div className="fn-editor" style={{gridTemplateColumns:'auto repeat('+a.columns.length+', minmax(0, 1fr))'}}>
        <div className="fn-columns" aria-hidden="true">
          <strong>Row</strong>
          {a.columns.map(c=><div key={c.name}>
            <b>{columnLabel(c)}</b>
            <small>{range(c)}</small>
          </div>)}
        </div>
        {cells.map((line,i)=><div className="fn-line" key={i}>
          <b><span>Row </span>{i+1}</b>
          {line.map((s,j)=>{
            const c=a.columns[j],bad=issue?.row===i&&issue.column===j
            const name=columnLabel(c),info=cellId(i,j)+'-range'
            return <div key={j} className="fn-reading">
              <span aria-hidden="true">{name}</span>
              <small id={info}>{range(c)}</small>
              {c.min===c.max?<span className="fn-constant" aria-label={name+' fixed'}>{c.min} {c.unit}</span>:
                <input aria-invalid={bad||undefined} aria-describedby={bad?errorId+' '+info:info}
                  aria-label={group+', row '+(i+1)+', '+name} id={cellId(i,j)} autoComplete="off" type="text"
                  inputMode={c.min<0?'text':'decimal'} value={s} maxLength={32} onChange={e=>update(i,j,e.currentTarget.value)}/>}
            </div>
          })}
        </div>)}
      </div>
      {issue&&<p className="fn-warning" id={errorId} role="alert">{issue.message}</p>}
      {!fresh&&last&&!issue&&<p role="status">Readings have changed. Compare again to update the result.</p>}
      <div className="actions">
        <button className="primary" type="submit">Compare set {part.toUpperCase()}</button>
        <small>{first?'The first comparison is saved.':'The first comparison keeps these rows and your prediction.'}</small>
      </div>
    </form>
    {result&&<div ref={feedback} tabIndex={-1} aria-label={group+' results'} role="region">
      {result.issue?<p>{result.issue.message}</p>:<Results a={a} result={result}/>}
    </div>}
    {first&&<Saved a={a} label={group+' · First comparison'} receipt={first}/>}
    {!fresh&&last&&(!first||last.prediction!==first.prediction||!same(first.cells,last.cells))&&
      <Saved a={a} label={group+' · Last comparison'} receipt={last}/>}
  </div>
}
function Comparison({row,a}:Context){
  const db=useVault()
  const x=readSet(db,row,a,'a').result,y=readSet(db,row,a,'b').result
  if(!x||x.issue||!y||y.issue)return null
  return <div className="fn-pair stack-tight">
    <h3>Compare the two sets</h3>
    <p>Set A · {measure(a,x.calculation)} · {verdict(x)}</p>
    <p>Set B · {measure(a,y.calculation)} · {verdict(y)}</p>
    <p>{x.notes.length||y.notes.length?'Check both sets against the instructions before drawing a conclusion.':
      x.calculation.outcome===y.calculation.outcome?'Do the sets cover different conditions, or repeat the same evidence?':
        'Which row or assumption accounts for the change in decision?'}</p>
  </div>
}

function Notebook({sheet,live,row}:{sheet:ActivitySheet,live:FieldPublication,row:FieldRow}){
  const a=sheet.activity
  const c=findCourse(a.course)!
  const db=useVault()
  const route=useRoute()
  const {others}=history(db,live,row.edition)
  const [prediction,predict]=useSaved(key(row,'prediction'),'')
  const [argument,defend]=useSaved(key(row,'argument'),'')
  const [challenge,change]=useSaved(key(row,'challenge'),'')
  const narrow=useMedia('(max-width:840px)')
  const b=readSet(db,row,a,'b')
  const repeat=useRef<HTMLDetailsElement>(null)
  useLayoutEffect(()=>{
    if(repeat.current&&(b.seen||route.hash==='#set-b'))repeat.current.open=true
  },[b.seen,route.hash])
  const nav=<>
    <nav aria-label="Field notes" className="stack-tight">
      <span className="mini">Field notes</span>
      <Link href="#prediction">Plan the test</Link>
      <Link href="#set-a">Record your readings</Link>
      <Link href="#argument">Defend the decision</Link>
      <Link href="#challenge">Change one condition</Link>
      <Link href="#example">Synthetic example</Link>
    </nav>
    <div className="head-rule stack-tight">
      <span className="mini">Related work</span>
      <Link href={href(c.id,a.week)}>Week {a.week} lesson</Link>
      <Link href={labUrl({course:c.id,week:a.companion})}>Week {a.companion} investigation</Link>
      {a.rig&&<Link href={a.rig}>Open simulation</Link>}
    </div>
    <small>Use anonymous numbers and notes. Your work stays on this device as a guest and syncs privately when you sign in. This activity carries no grade.</small>
  </>
  function download(){
    const url=URL.createObjectURL(new Blob([report(db,row,a)],{type:'text/plain;charset=utf-8'}))
    const link=document.createElement('a')
    link.download=c.id+'-field-notes.txt'
    link.href=url
    link.click()
    window.setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <article className="page flow degree reader field-notes">
    <header className="stack">
      <Back href={href(c.id)}>{c.title}</Back>
      <Tag>Field notes / {sources[a.origin]} / Week {a.week}</Tag>
      <h1>{a.title}</h1>
      <p className="lead">{a.decision}</p>
      {others.length>0&&<div className="inkline stack-tight">
        <strong>{live===row?'Current edition':'Earlier edition'}</strong>
        <p>Each edition keeps its original method and separate readings.</p>
        {others.map((o,i)=><Link key={o.path} href={o.path}>{o.row===live?'Current edition':'Earlier edition '+(i+1)}</Link>)}
      </div>}
      <div className="actions">
        <PrintBlank label="Print blank field notes"><Paper a={a}/></PrintBlank>
        <button className="link" type="button" onClick={download}><Download size={16} aria-hidden/>Download my notes</button>
      </div>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">{narrow?<Fold title="Contents and related work">{nav}</Fold>:nav}</aside>
      <div className="flow">
        <section className="head-rule stack" id="prediction">
          <h2>Plan the test</h2>
          <div className="fn-rule"><span className="mini">Classroom criterion</span><strong>{target(a)}</strong></div>
          <Setup a={a} rig={a.rig&&<Link href={a.rig} target="_blank" rel="noopener">Open simulation in a new tab</Link>}/>
          <label className="field">{predictionPrompt} (optional)
            <textarea value={prediction} rows={3} maxLength={1600} onChange={e=>predict(e.target.value)}/>
          </label>
          <small>Use anonymous notes. Keep an observation separate from any example or simulated reading.</small>
        </section>
        <section id="set-a" className="head-rule stack">
          <h2>Record your readings</h2>
          <p>Enter {a.size} rows in the units shown. Use a decimal point and up to nine decimal places. Leave missing readings blank. Zero means you obtained zero.</p>
          <h3>Set A</h3>
          <TableEditor part="a" row={row} a={a}/>
          <details ref={repeat} className="fn-repeat" id="set-b">
            <summary>Set B · Repeat the same test</summary>
            <div className="stack">
              <p>Use the same method and limits for a second set. Keep a change to the method in the separate notes below.</p>
              <TableEditor part="b" row={row} a={a}/>
            </div>
          </details>
          <Comparison row={row} a={a}/>
        </section>
        <section id="argument" className="head-rule stack">
          <h2>Defend the decision</h2>
          <CheckMethod a={a} compared={!!(b.last||readSet(db,row,a,'a').last)}/>
          <label className="field">{defensePrompt}
            <textarea value={argument} rows={5} maxLength={4000} onChange={e=>defend(e.target.value)}/>
          </label>
          <p className="inkline">{a.limitation}</p>
        </section>
        <section id="challenge" className="head-rule stack">
          <h2>Change one condition</h2>
          <p>{a.repeat}</p>
          {a.course==='physics1'&&<MotionStudy/>}
          <label className="field">{followPrompt}
            <textarea value={challenge} rows={4} maxLength={4000} onChange={e=>change(e.target.value)}/>
          </label>
        </section>
        <section id="example" className="head-rule stack">
          <h2>Check your method</h2>
          <Sample sheet={sheet}/>
        </section>
        <nav className="actions head-rule"><Link href={href(c.id,a.week)}>Week {a.week} lesson</Link>
          <Link href={href(c.id)+'?view=record'}>Course record</Link></nav>
      </div>
    </div>
  </article>
}
export default function FieldNotes({live}:{live:FieldPublication}){
  const {active:{row}}=history(useVault(),live,useRoute().query.get('edition'))
  const Page=useMemo(()=>lazy(async()=>{
    const sheet=await row.read()
    return {default:()=> <Notebook live={live} row={row} sheet={sheet}/>}
  }),[live,row])
  return <Suspense fallback={<Loader label="Opening field notes…"/>}><Page/></Suspense>
}
