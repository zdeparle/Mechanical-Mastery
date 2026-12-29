import {requirements,scope} from './brief'

/** The same rules appear with the teaching material, the worksheet and the
 * student's design record. No saved data belongs on this reference sheet. */
export function Requirements(){
  return <div className="stack-tight design-requirements">
    <p>{scope}</p>
    {requirements.map(r=><div key={r.id}><b>{r.id} · {r.title}</b><p>{r.rule}</p></div>)}
  </div>
}
export function ReferenceSheet(){
  return <div className="design-reference">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Senior design / Reference</span></div>
    <p className="study-print-course">Archive scanner</p>
    <h2>Requirements for the design review</h2>
    <Requirements/>
    <section><h2>How to read the evidence</h2>
      <p>Keep signed readings and their bounds. For a ceiling, an upper endpoint at or below the limit supports the observation. A lower endpoint above the limit establishes a failure. An interval across the limit leaves the comparison open.</p>
      <p>Identify the revision, the condition and the method. Explain any transfer from another configuration. Name a result that would change the decision.</p>
      <p className="study-print-return">Project notebook · /courses/senior-design</p>
    </section>
  </div>
}
