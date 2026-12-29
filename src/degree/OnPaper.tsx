import type {ReactNode} from 'react'
import type {PaperCheck} from './types'

/** Keep the same keyboard-accessible disclosure in both editions of the reading.
 * No submission, score or call into the private notebook. */
export function OnPaper({item,children}:{item:PaperCheck,children:ReactNode}){
  return <section id="on-paper" className="on-paper stack" aria-labelledby="on-paper-heading">
    <div className="stack-tight">
      <span className="mini">Try it on paper</span>
      <h3 id="on-paper-heading">{item.title}</h3>
    </div>
    <p>{item.ask}</p>
    <details>
      <summary>Work through the calculation</summary>
      {children}
      <div className="paper-verify stack-tight">
        <strong>Check the result</strong>
        <p>{item.verify}</p>
      </div>
    </details>
  </section>
}
