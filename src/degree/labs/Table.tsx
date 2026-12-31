import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Download} from 'lucide-react'
import {useSaved} from '../../core/vault'
import {studyNumber} from '../mark'
import {clearSelection,readSelection,toggleRow,csv,labKey,canUse,type VisibleTable,type Selection} from './record'
import {analyze,analysisTable,missingField,type AnalysisTable} from './statistics'
import type {InvestigationEntry} from './types'

function ScrollTable({name,children}:{name:string,children:ReactNode}){
  const ref=useRef<HTMLDivElement>(null)
  const [wide,setWide]=useState(false)
  useEffect(()=>{
    const el=ref.current
    if(!el)return
    const observer=new ResizeObserver(()=>setWide(el.scrollWidth>el.clientWidth+2))
    observer.observe(el)
    if(el.firstElementChild)observer.observe(el.firstElementChild)
    return ()=>observer.disconnect()
  },[])
  return <div className="stack-tight">
    {wide&&<small className="scroll-help">Scroll sideways or use the arrow keys to see every column.</small>}
    <div className="scroll observation-frame" role="region" aria-label={name} ref={ref} tabIndex={wide?0:undefined}>{children}</div>
  </div>
}
function dataFile(r:VisibleTable){
  return 'data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv(r))
}
export function DataDownload({r,row}:{r:VisibleTable,row:InvestigationEntry}){
  const partial=r.rows.some(values=>values.includes(null))
  return <a className="link" href={dataFile(r)} download={'mechanical-mastery-'+row.course+'-'+row.week+(partial?'-partial':'')+'-synthetic.csv'}>
    <Download size={16} aria-hidden/> Download CSV
  </a>
}
const observed=(n:number)=>String(n).replaceAll('-','−')
function unavailable(reason?:string){
  return <span role="img" aria-label={reason??'Reserved reading'} className="lab-missing">{reason?'—':'…'}</span>
}
type TableProps={r:VisibleTable,eligible?:string,selection?:Selection,onSelect?:(n:number)=>void,print?:boolean}
export function Observations({r,eligible,selection,onSelect,print=false}:TableProps){
  const table=<table className="lab-table" aria-label={r.title}>
    <thead><tr><th scope="col">{selection?'Use':'Row'}</th>{r.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{r.rows.map((row,i)=>{
      const checked=selection?.mask[i]==='1'
      const available=!selection||(eligible?eligible[i]==='1':canUse(row,selection))
      return <tr key={i} data-included={checked||undefined}>
        <th scope="row">{selection?<label><input type="checkbox" disabled={!available} checked={checked} aria-label={'Use row '+(i+1)} onChange={()=>onSelect?.(i)}/>{i+1}</label>:i+1}</th>
        {row.map((n,j)=><td key={j}>{n===null?unavailable():observed(n)}</td>)}
      </tr>
    })}</tbody>
  </table>
  return print?table:<ScrollTable name="Recorded values">{table}</ScrollTable>
}
// A single tick matters when comparing nanosecond timestamps around a
// billion. Keep observations verbatim and round only calculated values.
const display=(n:number)=>studyNumber(n,Math.abs(n)>=1e8?14:10)
export function TableTools({r,row}:{r:VisibleTable,row:InvestigationEntry}){
  const [stored,save]=useSaved(labKey(row,'analysis'),clearSelection(r))
  const data=analysisTable(row,r)
  const selected=readSelection(data,stored)
  const missing=missingField(data,selected)
  const [active,show]=useState(selected.mask.includes('1'))
  const partial=r.rows.some(v=>v.includes(null))
  const pairing=data.rows.map(v=>canUse(v,selected)?'1':'0').join('')
  const result=active?analyze(data,selected):undefined
  function axis(name:'x'|'y',value:number){
    const other=name==='x'?'y':'x'
    save(readSelection(data,{...selected,[name]:value,[other]:value===selected[other]?selected[name]:selected[other]}))
  }
  return <div className="stack">
    {partial&&<p className="lab-key"><strong>…</strong> marks a reserved reading. Its CSV cell is empty. The fit uses only rows with both selected values available.</p>}
    <div className="between actions">
      <DataDownload r={r} row={row}/>
      <button type="button" className="link" aria-expanded={active} onClick={()=>show(!active)}>{active?'Hide analysis':'Analyze selected rows'}</button>
    </div>
    {active&&<div className="stack-tight">
      <h3>Choose the fitting data</h3>
      <p>Check the rows to include. Leave independent observations unchecked. The optional straight line assumes that x is known and deviations in y have equal weight.</p>
      <div className="analysis-select">{(['x','y'] as const).map(a=><label key={a} className="field">{a==='x'?'Input x':'Response y'}
        <select value={selected[a]} onChange={e=>axis(a,Number(e.target.value))}>
          {r.columns.map((c,i)=><option key={c} value={i}>{c}</option>)}
        </select>
      </label>)}</div>
      {missing&&<p className="lab-key">{missing.note}</p>}
      <div className="actions">
        <button className="link" type="button" onClick={()=>save({...selected,mask:pairing})} disabled={!pairing.includes('1')}>{pairing.includes('0')?'Use available rows':'Use all rows'}</button>
        <button className="link" type="button" onClick={()=>save({...selected,mask:'0'.repeat(r.rows.length)})}>Clear rows</button>
        <small role="status">{result?.n??0} of {r.rows.length} rows selected</small>
      </div>
    </div>}
    <Observations r={r} eligible={pairing} selection={active?selected:undefined} onSelect={i=>save(toggleRow(selected,i))}/>
    {active&&<FitResults r={data} selected={selected} result={result}/>}
  </div>
}
export function FitResults({r,selected,result}:{r:AnalysisTable,selected:Selection,result:ReturnType<typeof analyze>}){
  const {x,y}=selected
  const fit=result?.fit
  const missing=missingField(r,selected)
  const rounded=fit?.r2!==undefined&&display(fit.r2)==='1'&&fit.values.some(v=>v.used&&v.residual!==0)
  return <div className="stack-tight analysis-reading">
      <h3>Results for {r.columns[y]}</h3>
      {!result?<p>{r.rows.some(p=>canUse(p,selected))?
        'Choose at least one row above for the mean. A fit needs two different x values.':
        'These columns have no complete pair of readings yet. Change a column or open the next comparison.'}</p>:<>
        <dl className="ledger">
          <div><dt>Mean of y</dt><dd>{display(result.mean)}</dd></div>
          <div><dt>Sample standard deviation of y</dt><dd>{result.sd!==undefined?display(result.sd):'Needs two rows'}</dd></div>
        </dl>
        {!fit?<p>A line needs two different values of {r.columns[x]}.</p>:<>
          <h4>Least squares line</h4>
          <p>For y = a + bx, x is {r.columns[x]} and y is {r.columns[y]}. The slope is measured in y units per x unit.</p>
          <dl className="ledger">
            <div><dt>Intercept a</dt><dd>{display(fit.intercept)}</dd></div>
            <div><dt>Slope b</dt><dd>{display(fit.slope)}</dd></div>
            <div><dt>R² for selected rows</dt><dd>{fit.r2===undefined?'Constant y':rounded?'≈ 1':display(fit.r2)}</dd></div>
          </dl>
          {result.n===2&&<small>Two distinct points always determine a straight line. They cannot establish that the relationship is linear.</small>}
          <details className="residuals">
            <summary>Compare predictions with all rows</summary>
            <p>Residual = observed y − predicted y. The fit used only checked rows. Predictions outside their x range are extrapolations.</p>
            <ScrollTable name="Model residuals">
              <table className="lab-table">
                <caption>{r.columns[y]} against {r.columns[x]}</caption>
                <thead><tr><th scope="col">Row</th><th scope="col">Use</th><th scope="col">Observed</th><th scope="col">Prediction</th><th scope="col">Residual</th></tr></thead>
                <tbody>{fit.values.map((v,i)=>{
                  const omitted=missing?.rows[i]?missing:undefined
                  const reading=r.rows[i][y]
                  const use=v.used?'Fit':omitted?.label??(v.predicted===null?'Input reserved':
                    v.residual===null?'Response reserved':v.outside?'':'Held out')
                  return <tr key={i}>
                    <th scope="row">{i+1}</th><td>{use}{v.outside&&(use?' · Extrapolation':'Extrapolation')}</td>
                    <td>{reading!==null?observed(reading):unavailable(omitted?.column===y?omitted.label:undefined)}</td>
                    <td>{v.predicted!==null?display(v.predicted):unavailable(omitted?.column===x?omitted.label:undefined)}</td>
                    <td>{v.residual!==null?display(v.residual):unavailable(omitted?.label)}</td>
                  </tr>
                })}</tbody>
              </table>
            </ScrollTable>
          </details>
        </>}
        <small>Calculations use the supplied numbers before display rounding. Tiny residuals can come from arithmetic rounding alone. A useful fit still needs a physical explanation.</small>
      </>}
  </div>
}
