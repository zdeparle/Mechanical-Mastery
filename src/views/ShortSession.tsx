import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Check as CheckIcon } from 'lucide-react'
import { Link, digits } from '../core/route'
import { savedRunPath } from '../core/surfaces'
import { useVault } from '../core/vault'
import { see, type SavedRun } from '../core/shelf'
import { todayRoute, type Today } from '../core/daily'
import { shortStudy, type Check, type Choice } from '../course/shortSession'
import type { ReadingRow } from '../course/reading'
import type { LessonRecord } from '../course/book'
import { Fold, Tag, saveRun } from '../ui/base'
import { ModelNote } from '../ui/rig'
import { Example } from './Lesson'
import './shortSession.css'

type Trial = Today['trial']
type View = { lesson: LessonRecord; plan: Today }
const measurement = (m: ReadingRow['readings'][number]) =>
  digits(m.value, m.digits) + (m.unit ? ' ' + m.unit : '')
const answer = (p: Check, v: Choice) =>
  v === 'a' ? p.right : v === 'b' ? p.other : v === '?' ? 'I don’t know yet' : 'No prediction recorded'

function Ask({
  question,
  value,
  onChange,
}: {
  question: Check
  value: Choice
  onChange: (v: Choice) => void
}) {
  const order: Choice[] =
    Array.from(question.prompt).reduce((n, c) => n + c.charCodeAt(0), 0) % 2
      ? ['a', 'b', '?']
      : ['b', 'a', '?']
  return (
    <div className="guide-question">
      <fieldset>
        <legend>{question.prompt}</legend>
        <div className="choices">
          {order.map((v) => (
            <label key={v}>
              <input type="radio" name={question.prompt} checked={value === v} onChange={() => onChange(v)} />
              <span>{answer(question, v)}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

function Reason({ question, choice }: { question: Check; choice: Choice }) {
  return (
    <div className="stack-tight">
      <h3>{question.prompt}</h3>
      <p>
        {choice === '?' ? 'You chose “I don’t know yet”.' : 'You chose “' + answer(question, choice) + '”'}
      </p>
      {choice !== 'a' && (
        <p>
          <strong>{question.right}</strong>
        </p>
      )}
      <p>{question.why}</p>
    </div>
  )
}

// Transpose the table so the quantities stay on one line on a small phone.
// The title of each column is a row label in the source reading.
function Results({
  rows,
  seen,
  column,
  selected,
}: {
  rows: ReadingRow[]
  seen: number[]
  column: number
  selected: number
}) {
  return (
    <div className="quick-measures">
      <table>
        <caption className="sr">Compare recorded trials</caption>
        <thead>
          <tr>
            <th scope="col">Reading</th>
            {rows.map((r, i) => (
              <th scope="col" key={i} data-current={i === selected}>
                {r.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows[0].readings.map((m, j) => (
            <tr key={m.key} data-watch={j === column}>
              <th scope="row">{m.label}</th>
              {rows.map((r, i) => (
                <td key={i} data-current={selected === i}>
                  {seen.includes(i) ? (
                    measurement(r.readings[j])
                  ) : (
                    <>
                      <span aria-hidden>—</span>
                      <span className="sr">Run this case to read it</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Conditions({ rows }: { rows: ReadingRow[] }) {
  const [a, b] = rows
  if (!a.warning && !b.warning) return null
  return (
    <div className="quick-limits stack-tight">
      {a.warning === b.warning ? (
        <p>
          <b>Both runs</b> · {a.warning}
        </p>
      ) : (
        rows.map(({ label, warning }, i) =>
          warning ? (
            <p key={i}>
              <b>{label}</b> · {warning}
            </p>
          ) : null,
        )
      )}
    </div>
  )
}

function savedReading(plan: Today, db: ReturnType<typeof useVault>, id: string, index: number) {
  const ref = plan.trial.runs?.[index]
  if (!ref) return
  const found = db.get<SavedRun>('run:' + ref)
  if (found?.id === ref && found.skill === id && found.route === todayRoute(plan.id))
    return savedRunPath(found)
}

export function ShortRecap({ lesson, plan }: View) {
  const { rig } = lesson,
    { trial } = plan,
    { study, rows, column } = shortStudy(rig)
  const db = useVault()
  return (
    <section className="short-session stack head-rule">
      <h2>{lesson.title}</h2>
      <p>{study.setup}</p>
      <Reason question={study} choice={trial.prediction} />
      <Results rows={rows} column={column} seen={trial.seen} selected={trial.selected} />
      <Conditions rows={rows} />
      {trial.follow?.checked && <Reason question={study.follow} choice={trial.follow.choice} />}
      {trial.note && (
        <p>
          <b>Your note</b>
          <br />
          {trial.note}
        </p>
      )}
      {rows.map((item, i) => {
        const href = savedReading(plan, db, rig.id, i)
        return href ? (
          <Link key={i} href={href}>
            Open saved run · {item.label}
          </Link>
        ) : null
      })}
    </section>
  )
}

type Steps = {
  plan: Today
  lesson: LessonRecord
  set: (v: Partial<Trial>) => void
  complete: () => void
  last: boolean
}
export function ShortSession({ plan, lesson, set, complete, last }: Steps) {
  const db = useVault()
  const { rig: r, guide } = lesson
  const { rows, column, study } = shortStudy(r)
  const { trial } = plan
  const { seen, prediction, opened, interpret } = trial
  const follow = trial.follow ?? { choice: '', checked: false }
  const selected = trial.selected === 1 ? 1 : 0
  const row = rows[selected]
  const [message, announce] = useState('')
  const saved = savedReading(plan, db, r.id, selected)
  const runRef = useRef<HTMLHeadingElement>(null)
  const answerRef = useRef<HTMLHeadingElement>(null)
  // Move focus during the initiating render. Waiting a frame can steal the
  // cursor from a learner who has already moved to the newly revealed note.
  // Only the initiating tab requests focus, never a restored or synced view.
  const requested = useRef<'run' | 'answer' | null>(null)
  useLayoutEffect(() => {
    const el = requested.current === 'answer' ? answerRef.current : requested.current === 'run' ? runRef.current : null
    requested.current = null
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ block: 'nearest' })
  }, [opened, interpret])
  function observe(i: number) {
    see(lesson.id, 'investigated')
    if (!opened) requested.current = 'run'
    set({ opened: true, selected: i, seen: [...new Set([...seen, i])] })
    announce('')
  }
  function compare() {
    if (!seen.includes(0) || !seen.includes(1)) return
    requested.current = 'answer'
    set({ interpret: true })
    see(lesson.id, 'explained')
  }
  function keep() {
    const id = saveRun(r.id, r.title + ' · ' + row.label, row.inputs, {
      time: row.fraction,
      note: trial.note,
      route: todayRoute(plan.id),
    })
    if (!id) {
      announce('This run could not be saved. Your readings are still here.')
      return
    }
    const runs: [string, string] = [trial.runs?.[0] ?? '', trial.runs?.[1] ?? '']
    runs[selected] = id
    set({ runs })
    announce('Saved ' + row.label + ' at this point in the run.')
  }
  const observed = seen.includes(0) && seen.includes(1)
  return (
    <section className="split short-session guide" aria-labelledby="trial-subject">
      <div className="stack">
        <h2 className="subhead" id="trial-subject">
          {lesson.title}
        </h2>
        <p className="lead">{study.setup}</p>
        {!opened ? (
          <>
            <Ask question={study} value={prediction} onChange={(prediction) => set({ prediction })} />
            <button disabled={!prediction} className="primary" onClick={() => observe(0)}>
              Run the first case <ArrowRight size={18} />
            </button>
          </>
        ) : (
          <>
            <div className="inkline stack-tight">
              <b>{study.prompt}</b>
              <p>
                {prediction === '?'
                  ? 'You chose “I don’t know yet”.'
                  : 'You chose “' + answer(study, prediction) + '”'}
              </p>
            </div>
            {interpret && (
              <>
                <Fold title="Check the assumptions">
                  <ModelNote r={r} links={false} />
                </Fold>
                {plan.minutes > 5 && (
                  <Fold title="Work an example">
                    <Example guide={guide!} plate={lesson.plates?.example} />
                  </Fold>
                )}
              </>
            )}
          </>
        )}
      </div>
      {!opened ? (
        <aside className="stack head-rule">
          <Tag>Test conditions</Tag>
          <p>{r.assumptions}</p>
          <small>Try a prediction or choose “I don’t know yet”. Neither affects your score.</small>
        </aside>
      ) : (
        <div className="stack head-rule">
          <h2 className="subhead" ref={runRef} tabIndex={-1}>
            Simulated readings
          </h2>
          <div role="group" aria-label="Choose a case" className="segmented">
            {rows.map((item, i) => (
              <button type="button" key={item.label} aria-pressed={i === selected} onClick={() => observe(i)}>
                {seen.includes(i) && <CheckIcon size={14} aria-label="Read" />}
                {item.label}
              </button>
            ))}
          </div>
          <div className="sr" role="status">
            {row.label}. {row.readings.map((m) => m.label + ' ' + measurement(m)).join('. ')}
          </div>
          <Results rows={rows} selected={selected} seen={seen} column={column} />
          {!observed && (
            <p>
              Choose <b>{rows[1].label}</b> to see the second run.
            </p>
          )}
          {!interpret ? (
            <button type="button" className="primary" disabled={!observed} onClick={compare}>
              Compare with my prediction
            </button>
          ) : (
            <>
              <div className="stack-tight">
                <h3 ref={answerRef} tabIndex={-1}>
                  {study.right}
                </h3>
                <p>{study.why}</p>
              </div>
              <Conditions rows={rows} />
              <details className="fold quick-next" open={trial.follow ? true : undefined}>
                <summary>{study.follow.title}</summary>
                {follow.checked ? (
                  <Reason question={study.follow} choice={follow.choice} />
                ) : (
                  <div className="stack">
                    <Ask
                      question={study.follow}
                      value={follow.choice}
                      onChange={(choice) => set({ follow: { choice, checked: false } })}
                    />
                    <button
                      type="button"
                      className="secondary"
                      disabled={!follow.choice}
                      onClick={() => set({ follow: { ...follow, checked: true } })}
                    >
                      Check my answer
                    </button>
                  </div>
                )}
              </details>
              <label className="field">
                What would you check next?
                <textarea
                  rows={3}
                  placeholder="Optional field note"
                  maxLength={2000}
                  value={trial.note}
                  onChange={(e) => set({ note: e.target.value })}
                />
              </label>
              <div className="stack-tight">
                <small>Selected run · {row.label}</small>
                <div className="actions">
                  <button className="primary" onClick={complete}>
                    {last ? 'Finish session' : 'Continue'}
                    <ArrowRight size={18} />
                  </button>
                  {saved ? (
                    <Link href={saved}>Open saved run</Link>
                  ) : (
                    <button className="link" onClick={keep}>
                      Keep this run
                    </button>
                  )}
                </div>
                {message && <small role="status">{message}</small>}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  )
}
