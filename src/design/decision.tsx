import { useId } from 'react'
import type { Rig, Result } from '../rigs/types'
import { Fold } from '../ui/base'
import { readable } from '../rigs/format'
import { parseQuantity } from '../bank/units'
import { type Assessment, type Decision, type Disposition, type Selection } from './schema'
import { swaps, quantityText, type Trial } from './trial'
import { margins, remaining } from './conditions'
import {
  type Evaluation,
  goal,
  checked,
  decisionFeedback,
  labels,
  numericalFeedback,
  probeFeedback,
} from './evaluate'

/** Precision here is higher than in the compact lab ledger so a learner can
 * reproduce a small margin by hand. The rubric always compares raw readings. */
export function Differences({
  before,
  after,
  between,
  headings,
  caption,
}: {
  before: Result
  after: Result
  between?: Result
  headings: [string, string]
  caption: string
}) {
  const rows = [...new Map([...before.metrics, ...after.metrics].map((m) => [m.key, m])).values()]
  const value = (r: Result, key: string) => {
    const m = r.metrics.find((x) => x.key === key)
    return m ? quantityText(m.value, m.unit, Math.max(7, m.digits)) : 'Unavailable'
  }
  return (
    <div className="scroll" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Reading</th>
            <th scope="col">{headings[0]}</th>
            {between && <th scope="col">First choices under selected brief</th>}
            <th scope="col">{headings[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m.key}>
              <th scope="row">{m.label}</th>
              <td>{value(before, m.key)}</td>
              {between && <td>{value(between, m.key)}</td>}
              <td>{value(after, m.key)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DecisionFields({
  rig,
  ev,
  answer,
  set,
}: {
  rig: Rig
  ev: Evaluation
  answer: Decision
  set: (v: Decision) => void
}) {
  const uid = useId()
  const { a, b, quantity: q, probe } = ev
  const number = answer.numeric.trim() ? parseQuantity(answer.numeric, q.unit) : null
  return (
    <section className="stack">
      <h3>Choose between two setups</h3>
      <p>A is your current design. The proposed design, B, differs only in the settings below.</p>
      <p id={uid + '-proposal'} className="inkline">
        {swaps(rig, a, b)}
      </p>
      <p id={uid + '-priority'}>First, rule out any setup that misses a requirement. {goal(ev)}</p>
      <Fold title="Compare full-run readings">
        <small>
          Extra digits help you check the arithmetic. Actual measurement precision depends on the instrument.
        </small>
        <Differences
          before={a.result}
          after={b.result}
          headings={['A · Yours', 'B · Proposal']}
          caption="Full-run readings at the final position"
        />
      </Fold>
      <div className="review-questions">
        <label className="field">
          Which setup would you choose?
          <select
            name="design-choice"
            aria-describedby={uid + '-proposal ' + uid + '-priority'}
            value={answer.choice}
            onChange={(e) => set({ ...answer, choice: e.target.value as Disposition })}
          >
            <option value="">Choose a recommendation</option>
            {Object.entries(labels).map(([v, text]) => (
              <option key={v} value={v}>
                {text}
              </option>
            ))}
          </select>
        </label>
        <div className="stack-tight">
          <label className="field">
            For setup B · {q.prompt}
            <input
              type="text"
              name="design-number"
              aria-describedby={uid + '-proposal ' + uid + '-unit'}
              maxLength={100}
              autoComplete="off"
              value={answer.numeric}
              onChange={(e) => set({ ...answer, numeric: e.target.value })}
            />
          </label>
          <small id={uid + '-unit'}>
            Enter {q.unit} or include an equivalent unit. Tolerance ±{readable(q.tolerance, 8)} {q.unit}.
            {q.unit === 'K/s' ? '' : ' Use a negative margin for a shortfall.'}
          </small>
          {number && 'error' in number && <small role="status">{number.error}</small>}
        </div>
      </div>
      <div className="stack-tight sub-rule">
        <h3>Choose a test</h3>
        <p id={uid + '-prompt'}>{probe.prompt}</p>
        <ol id={uid + '-actions'} className="stack-tight">
          {Object.values(probe.options).map(([text], i) => (
            <li key={i}>{text}</li>
          ))}
        </ol>
        <label className="field">
          Which test separates the explanations?
          <select
            name="design-probe"
            aria-describedby={uid + '-prompt ' + uid + '-actions'}
            value={answer.probe}
            onChange={(e) => set({ ...answer, probe: e.target.value as Selection })}
          >
            <option value="">Choose a test</option>
            {Object.keys(probe.options).map((k, i) => (
              <option key={k} value={k}>
                Test {i + 1}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}

function verdict(trial: Trial) {
  return trial.feasible ? 'Pass' : 'Revise'
}
function LimitTable({ rig, ev, both }: { rig: Rig; ev: Evaluation; both: boolean }) {
  const rows = margins(rig.id, ev.a, ev.twist)
  const right = both ? margins(rig.id, ev.b, ev.twist) : undefined
  return (
    <Fold title="Check the numerical margins">
      <div className="stack">
        <p>
          Positive margins leave room. A negative value marks a shortfall. Fixed settings and other
          requirements still apply. The model checks the full values before rounding.
        </p>
        <div role="region" className="scroll" tabIndex={0} aria-label="Margins against the brief">
          <table>
            <caption>Numerical limits at the submitted settings</caption>
            <thead>
              <tr>
                <th scope="col">Requirement</th>
                <th scope="col">A margin</th>
                {right && <th scope="col">B margin</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((line, k) => (
                <tr key={line.name}>
                  <th scope="row">
                    {line.name} {line.relation} {quantityText(line.target, line.unit, 8)}
                  </th>
                  <td>{remaining(line)}</td>
                  {right && <td>{remaining(right[k])}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Fold>
  )
}
export function Checks({ ev, score, rig }: { ev: Evaluation; score: Assessment; rig: Rig }) {
  const { a, b, priority, probe } = ev
  const answer = score.answer
  const attempted = !!(answer.choice || answer.numeric.trim() || answer.probe)
  const misses = margins(rig.id, ev.a, ev.twist).filter(
    (line) => line.remaining < 0 || (line.remaining === 0 && line.relation === '>'),
  )
  const status = (present: string, correct: boolean) =>
    !present.trim() ? 'Unanswered' : correct ? 'Correct' : 'Review'
  return (
    <section className="stack sub-rule">
      <div className="stack-tight">
        <h3>Evidence checks · {checked(score)}/3</h3>
        {!a.feasible && misses.length > 0 && (
          <p>Missed limits on A · {misses.map((line) => line.name + ' ' + remaining(line)).join(' · ')}</p>
        )}
        <small>
          {score.supported
            ? 'Reviewed with feedback or examples available.'
            : 'Before comparison feedback or worked examples.'}{' '}
          Design practice stays separate from independent recall.
        </small>
        {!attempted && (
          <p>
            This submission saved the design check only. Add a recommendation, a quantity for B and a test to
            make the case for your choice.
          </p>
        )}
        {!a.feasible && checked(score) === 3 && (
          <p>
            You diagnosed the comparison correctly. The tradeoff point also requires a working A on the same
            submission.
          </p>
        )}
      </div>
      <LimitTable rig={rig} ev={ev} both={!!answer.choice} />
      {attempted && (
        <>
          <div className="stack-tight">
            <h4>Recommendation · {status(answer.choice, score.comparison)}</h4>
            <p>{goal(ev)}</p>
            <p>
              <b>B</b> · {swaps(rig, a, b)}
            </p>
            {answer.choice && (
              <>
                <p>You chose “{labels[answer.choice]}”.</p>
                <div className="scroll" role="region" tabIndex={0} aria-label="Decision evidence">
                  <table>
                    <caption>Priority and tradeoff</caption>
                    <thead>
                      <tr>
                        <th scope="col">Check</th>
                        <th scope="col">A · Yours</th>
                        <th scope="col">B · Proposal</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Brief</th>
                        <td>{verdict(a)}</td>
                        <td>{verdict(b)}</td>
                      </tr>
                      {[priority.criterion, priority.other].map((line) => (
                        <tr key={line.label}>
                          <th scope="row">{line.label}</th>
                          {[a, b].map((t, i) => (
                            <td key={i}>{quantityText(line.at(t), line.unit, line.places)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  <b>B · {verdict(b)}</b> · {b.reason}
                </p>
                <p>
                  <b>{labels[ev.preferred]}.</b> {decisionFeedback(ev, score)}
                </p>
              </>
            )}
          </div>
          <div className="stack-tight">
            <h4>Quantity · {status(answer.numeric, score.calculation)}</h4>
            <p>{ev.quantity.prompt}</p>
            {answer.numeric.trim() && (
              <p className="break-word">
                Your entry for B was {answer.numeric}. Tolerance ±
                {quantityText(ev.quantity.tolerance, ev.quantity.unit, 8)}.
              </p>
            )}
            <p>{numericalFeedback(ev, score)}</p>
          </div>
          <div className="stack-tight">
            <h4>Test · {status(answer.probe, score.tested)}</h4>
            <p>{probe.prompt}</p>
            {answer.probe && (
              <p>
                <b>Your test</b> · {probe.options[answer.probe][0]}
              </p>
            )}
            <p>{probeFeedback(ev, score)}</p>
          </div>
        </>
      )}
    </section>
  )
}
