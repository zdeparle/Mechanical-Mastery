import {Fold} from '../../ui/base'
import {Equation} from '../../ui/formula'
import {Measured} from '../Measured'
import type {priorExamples} from './prior'

export function EarlierGuide({records}:{records:ReturnType<typeof priorExamples>}){
  if(!records.length)return null
  return <Fold title="Your earlier guided example">
    <div className="stack">
      <p>We clarified the problem. You can read your earlier work here and try the revised example above.</p>
      {records.map(({example,steps})=><section key={example.edition} className="stack">
        <h4>Original problem</h4>
        <p><Measured text={example.prompt}/></p>
        {steps.map(({question,stage,status,text})=><div key={stage} className="stack-tight">
          <p><Measured text={question.prompt}/></p>
          {question.math&&<Equation value={question.math}/>}
          <p><strong>{status}</strong>{text&&<> · <Measured text={text}/></>}</p>
        </div>)}
      </section>)}
    </div>
  </Fold>
}
