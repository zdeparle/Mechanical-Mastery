import {useId} from 'react'
import type {Dispatch, SetStateAction} from 'react'
import type {MathExercise} from './catalog'
import type {MathDraft} from './schema'
import {checkMath, editMath} from './check'

type Props = {
  exercise: MathExercise
  draft: MathDraft
  save: Dispatch<SetStateAction<MathDraft>>
}

function instructions(m: MathExercise) {
  if (m.domain === 'count') return 'An estimate may be fractional. Give a whole number for the answer.'
  const format = m.unit === '%' ? 'A bare number means percent. For a fraction, append “ratio”.'
    : m.unit === 'ratio' ? 'Enter a dimensionless number. Use % only when expressing it as a percentage.'
    : 'Enter a number in the unit shown or include an equivalent unit.'
  const unit = m.unit === '%' ? ' percentage points' : m.unit === 'ratio' ? '' : ' ' + m.unit
  return format + (m.tolerance ? ' Answer tolerance ±' + m.tolerance + unit + '.' : ' Give the exact answer.')
}

/** Distinct forms let Enter check just the field in use. All support is optional. */
export function MathCard({exercise:m, draft:s, save}: Props) {
  const name = useId()
  const answer = s.checked ? checkMath(m, 'answer', s.answer) : undefined
  const estimate = s.estimated ? checkMath(m, 'estimate', s.estimate) : undefined
  function field(which: 'estimate' | 'answer') {
    const rough = which === 'estimate'
    const flag = rough ? 'estimated' : 'checked'
    const label = m.unit === 'ratio'
      ? rough ? 'Estimate (dimensionless, optional)' : 'Answer (dimensionless)'
      : (rough ? 'Estimate' : 'Answer') + ' in ' + m.unit + (rough ? ' (optional)' : '')
    const result = rough ? estimate : answer
    const error = result && !['scale','outside','fits'].includes(result.kind)
    const feedback = name + '-' + which
    return <form className="stack-tight" aria-label={rough ? 'Rough estimate' : 'Calculation'} onSubmit={event=>{
      event.preventDefault()
      if (s[which].trim()) save(prev=>({...prev,[flag]:!!prev[which].trim()}))
    }}>
      <label className="field">{label}
        <input type="text" maxLength={100} autoComplete="off" spellCheck={false} value={s[which]}
          aria-invalid={!!error} aria-describedby={name+'-question '+name+'-units '+feedback}
          onChange={event=>{
            const text = event.target.value
            save(prev=>editMath(prev,which,text))
          }}/>
      </label>
      <div className="actions">
        <button type="submit" className="secondary" disabled={!s[which].trim()}>
          {rough ? 'Check estimate' : 'Check answer'}
        </button>
        {!rough && <button type="button" className="link" aria-controls={name+'-hint'}
          aria-expanded={s.hint} onClick={()=>save(prev=>({...prev,hint:!prev.hint}))}>
          {s.hint ? 'Hide hint' : 'Give me a hint'}
        </button>}
      </div>
      <div role="status" aria-atomic="true" id={feedback}>{result && <p className="inkline">{result.message}</p>}</div>
    </form>
  }
  return <section className="guide stack break-word" aria-labelledby={name+'-title'}>
    <div className="stack-tight">
      <h3 id={name+'-title'}>{m.title}</h3>
      <p>{m.connection}</p>
    </div>
    <div className="stack-tight">
      <p><strong>{m.example}</strong></p>
      <ol className="derivation" role="list">{m.steps.map(step=><li key={step}><span>{step}</span></li>)}</ol>
    </div>
    <div className="stack-tight head-rule">
      <p id={name+'-question'}><strong>Try it.</strong> {m.prompt}</p>
      <small id={name+'-units'}>Ungraded. {instructions(m)}</small>
    </div>
    {field('estimate')}
    {field('answer')}
    <p id={name+'-hint'} className="inkline" hidden={!s.hint}>{s.hint && m.hint}</p>
    <div className="stack-tight">
      <div className="actions">
        <button type="button" className="link" aria-controls={name+'-solution'}
          aria-expanded={s.solution} onClick={()=>save(prev=>({...prev,solution:!prev.solution}))}>
          {s.solution ? 'Hide solution' : 'Show solution'}
        </button>
      </div>
      <div id={name+'-solution'} hidden={!s.solution}>{s.solution && <div className="stack-tight">
        <p>{m.solution}</p>
        {answer?.kind !== 'fits' && <p className="inkline">{m.verify}</p>}
        <small>Engineering context · <a href={m.reference.url} rel="noreferrer" target="_blank">
          {m.reference.label} (opens in a new tab)
        </a></small>
      </div>}</div>
    </div>
  </section>
}
