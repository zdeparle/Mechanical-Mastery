import {useId,useRef,useState} from 'react'
import {ArrowLeftRight} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {titleFor} from '../course/catalog'
import {Back,Fold,Tag} from '../ui/base'
import {lessonLinks,quantities,sections} from './conversion/catalog'
import {chooseQuantity,chooseSource,editValue,evaluate,fromQuery,loadExample,startReading,swap} from './conversion/model'
import type {Reading} from './conversion/model'
import {explain,format,otherUnits,standard,unitName} from './conversion/display'
import './tools.css'
import './conversion/converter.css'

function UnitOptions({units}:{units:string[]}){
  return units.map(unit=>{
    const name=unitName(unit)
    return <option key={unit} value={unit}>{unit}{name!==unit?' · '+name:''}</option>
  })
}

function Worksheet({initial}:{initial:Reading}){
  const [reading,set]=useState(initial)
  const [precision,setPrecision]=useState(standard)
  const numberInput=useRef<HTMLInputElement>(null)
  const targetSelect=useRef<HTMLSelectElement>(null)
  const id=useId()
  const {raw,from,to,quantity:q}=reading
  const {example}=q
  const answer=evaluate(reading)
  const invalid='error' in answer
  const show=(n:number)=>format(n,precision)
  function changeTarget(unit:string){
    set({quantity:q,raw,from,to:unit})
  }
  function useReading(value:Reading){
    set(value)
    numberInput.current?.focus()
    numberInput.current?.select()
  }

  return <div className="page flow tools-paper converter">
    <div className="between">
      <Back href="/reference">Equations & calculators</Back>
      <Link href="/tools">All engineering tools</Link>
    </div>
    <div className="tools-lead">
      <div className="stack">
        <Tag>Handbook / Measurement</Tag>
        <h1>Unit converter</h1>
      </div>
      <label className="field">Quantity type
        <select value={q.id} onChange={e=>set(chooseQuantity(reading,quantities.find(item=>item.id===e.target.value)!))}>
          {sections.map(group=><optgroup key={group.name} label={group.name}>
            {group.entries.map(item=><option value={item.id} key={item.id}>{item.label}</option>)}
          </optgroup>)}
        </select>
      </label>
    </div>
    {reading.notice&&<p className="inkline" role="status">{reading.notice}</p>}
    <div className="tools-work">
      <section className="stack" aria-label="Conversion inputs">
        <div className="stack-tight">
          <label className="field">Value to convert
            <input id={id+'-entry'} ref={numberInput} className="mono" type="text" autoComplete="off"
              spellCheck={false} autoCapitalize="off" autoCorrect="off" value={raw}
              aria-invalid={invalid} aria-describedby={id+'-help'+(invalid?' '+id+'-error':'')}
              onChange={e=>set(editValue(reading,e.target.value))}/>
          </label>
          <p className="small muted" id={id+'-help'}>Enter a number like 1.5e-3, or include a unit like 2 {q.units[0]}. A typed unit sets the source.</p>
        </div>
        <div className="converter-units">
          <label className="field">From unit
            <select title={unitName(answer.from)} value={answer.from} onChange={e=>set(chooseSource(reading,e.target.value))}>
              <UnitOptions units={q.units}/>
            </select>
          </label>
          <label className="field">To unit
            <select ref={targetSelect} title={unitName(to)} value={to} onChange={e=>changeTarget(e.target.value)}>
              <UnitOptions units={q.units}/>
            </select>
          </label>
        </div>
        <div className="actions">
          <button className="primary" disabled={invalid||answer.from===to}
            aria-describedby={id+'-swap'} onClick={()=>set(swap(reading))}>
            <ArrowLeftRight size={19} aria-hidden="true"/>Swap units
          </button>
          <button className="link" onClick={()=>useReading(startReading(q))}>Reset {q.label.toLowerCase()}</button>
        </div>
        <p className="small muted" id={id+'-swap'}>Swapping uses the unrounded result as the new input.</p>
      </section>
      <section className="stack" aria-label="Conversion result">
        <span className="mini oxide">Converted value</span>
        <output htmlFor={id+'-entry'} aria-label="Converted value" aria-live="polite" aria-atomic="true">
          {invalid?<span id={id+'-error'} className="converter-error">{answer.error}</span>:
            <span className={'converter-number'+(show(answer.result).length>13?' converter-long':'')}>
              <span>{show(answer.result)}</span>{' '}
              <span className="converter-symbol">{to}</span>
            </span>}
        </output>
        {invalid?answer.suggestion&&<button className="secondary" onClick={()=>useReading(answer.suggestion!)}>
          Switch to {answer.suggestion.quantity.label.toLowerCase()}
        </button>:<>
          <p className="small muted">{unitName(answer.from)} → {unitName(to)}</p>
          {precision.digits<9 && answer.from!==to &&
            [answer.from,to].every(u=>u==='mmHg'||u==='Torr') &&
            <p className="small">For the difference between conventional mmHg and Torr, display at least nine significant digits.</p>}
          <div className="converter-format">
            <label>Significant digits
              <select value={precision.digits} onChange={e=>setPrecision({...precision,digits:Number(e.target.value)})}>
                {[4,6,9,12].map(n=><option value={n} key={n}>{n}</option>)}
              </select>
            </label>
            <label><input type="checkbox" checked={precision.scientific}
              onChange={e=>setPrecision({...precision,scientific:e.target.checked})}/>Scientific notation</label>
          </div>
          {q.units.some(unit=>unit!==answer.from&&unit!==to)&&
            <Fold title="Compare other units">
              <p className="small muted">Choose a row to make it the target.</p>
              <dl className="converter-list">
                {otherUnits(reading,answer).map(({value,unit})=><div key={unit}>
                  <dt>{unitName(unit)}</dt>
                  <dd>{value===null?<small>Outside range</small>:<button className="link mono"
                    aria-label={'Use '+show(value)+' '+unit+' as target'} onClick={()=>{
                      changeTarget(unit)
                      targetSelect.current?.focus()
                    }}>{show(value)} {unit}</button>}</dd>
                </div>)}
              </dl>
            </Fold>}
        </>}
      </section>
    </div>
    <div className="tools-work" key={q.id}>
      <section className="stack">
        <h2>{q.id==='temperature'?'Changing the zero point':'Check the scale'}</h2>
        {!invalid&&<ol className="converter-steps">
          {explain(reading,answer,precision).map(({instruction,reading:line},index)=><li key={index}>
            <p>{instruction}</p><p className="mono">{line}</p>
          </li>)}
        </ol>}
        <div className="stack-tight inkline">
          <p>{q.caution}</p>
          {q.id==='pressure'&&[answer.from,to].some(u=>['MPa','GPa','ksi','N/mm²'].includes(u))&&
            <p>For a bar under axial load, 1 MPa of average stress means 1 N per square millimeter of cross section.</p>}
          {q.id==='energy'&&[answer.from,to].some(u=>u.endsWith('(work)'))&&
            <p>Here a force acts through a displacement. For torque about a pivot, choose Torque and bending moment.</p>}
        </div>
        <div className="actions">{lessonLinks(q).map(lesson=>
          <Link key={lesson} href={'/lesson/'+lesson+'/text'}>{titleFor(lesson)}</Link>)}</div>
      </section>
      <section className="stack">
        <span className="mini oxide">Worked example</span>
        <h2>{example.name}</h2>
        <p>{example.prompt}</p>
        <button className="secondary" onClick={()=>useReading(loadExample(q))}>Try {example.value} {example.from}</button>
        <Fold title="Check the estimate"><p>{example.check}</p></Fold>
      </section>
    </div>
    <Fold title="Definitions and rounding">
      <div className="stack">
        <p>The display omits trailing zeros and uses the selected number of significant digits. Near the largest finite number, extra digits keep the result in range. In scientific notation, 3.2e-4 means 3.2 × 10⁻⁴. The calculation keeps the full numerical value.</p>
        <p>Use a decimal point and leave out thousands separators. Case matters. A megapascal (MPa) is a billion times a millipascal (mPa). You can type mm^2 for mm², N*m for N·m, um for μm and delta F for Δ°F.</p>
        <p>A minus sign can describe direction or a decrease. The converter checks the absolute-zero limit on a thermometer reading. For other quantities, check that the sign makes sense for what you measured.</p>
        <p>Conversion factors follow the <a href="https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9">NIST Guide to the SI</a>. The thermal units use the International Table Btu. The calorie is thermochemical.</p>
        <p>The <a href="https://www.nist.gov/system/files/documents/2025/12/23/2026_NIST_HB133_AppendixE-20251222.pdf#page=25">US liquid gallon</a> holds 231 cubic inches. The <a href="https://www.legislation.gov.uk/ukpga/1985/72/schedule/1/part/VI/paragraph/wrapper1n2?view=plain">imperial gallon</a> holds 4.54609 liters.</p>
      </div>
    </Fold>
  </div>
}

export function Converter(){
  const {query}=useRoute()
  return <Worksheet key={query.toString()} initial={fromQuery(query)}/>
}
