import {useId,useRef,useState} from 'react'
import type {Program} from './types'

/** A learner compares a prediction to an independently tested output.
 * The field is data. It never enters a Python or JavaScript interpreter. */
export function Predict({example:p}:{example:Program}){
  const [value,edit]=useState('')
  const [check,show]=useState<'match'|'different'|'shown'>()
  const [copy,result]=useState('')
  const code=useRef<HTMLElement>(null)
  const id=useId()
  const lines=p.output.split('\n').length
  const update=(text:string)=>{edit(text);show(undefined)}
  async function copyCode(){
    try{
      await navigator.clipboard.writeText(p.source+'\n')
      result('Copied')
    }catch{
      if(!code.current)return
      const range=document.createRange()
      range.selectNodeContents(code.current)
      const selection=window.getSelection()
      selection?.removeAllRanges();selection?.addRange(range)
      result('Code selected. Use your copy command.')
    }
  }
  return <div className="program stack">
    <div className="between"><span className="mini">Python 3</span>
      <button type="button" className="link" onClick={copyCode}>Copy code</button>
    </div>
    {copy&&<small role="status">{copy}</small>}
    <pre tabIndex={0} aria-label="Python example" className="scroll"><code ref={code}>{p.source}</code></pre>
    <form className="stack-tight" onSubmit={e=>{
      e.preventDefault()
      show(value.trim()===p.output?'match':'different')
    }}>
      <label htmlFor={id}>{lines>1?'What does this print? Enter one line per row.':'What line does this print?'}</label>
      {lines>1?<textarea id={id} rows={Math.min(8,lines+1)} value={value} onChange={e=>update(e.target.value)} spellCheck={false} autoCapitalize="off" maxLength={1200}/>:
        <input type="text" id={id} value={value} onChange={e=>update(e.target.value)} spellCheck={false} autoCapitalize="off" maxLength={170}/>}
      <div className="actions">
        <button type="submit" disabled={!value.trim()} className="secondary">Check output</button>
        <button type="button" className="link" onClick={()=>show('shown')}>Show output</button>
      </div>
    </form>
    {check&&<div role="status" className="inkline stack-tight">
      <strong>{check==='match'?'Exact match':check==='shown'?(lines>1?'Printed output':'Printed line'):'Compare your text with the printed line'}</strong>
      <samp>{p.output}</samp><p>{p.explain}</p>
      <small>This ungraded comparison checks the printed text, including rounding and spaces within the line.</small>
    </div>}
  </div>
}
