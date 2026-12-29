import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Rig, Values } from '../rigs/types'
import type { Bench } from '../ui/rig'
import { cases, contrastFor, inspectChange, type Inspection, type Outcome } from './inspect'
import {
  changes,
  displayPair,
  inputLabel,
  predictions,
  quantity,
  readingName,
  setting,
  statements,
  warnings,
} from './display'

type Attempt = { prediction?: Outcome; compared?: boolean }
// Let a long setting name wrap before it squeezes a single digit.
const valueStyle = { flexShrink: 0, maxWidth: '58%', textAlign: 'right' } as const

/** A comparison lives only in the current paused frame. No bench write,
 * baseline change, saved answer, or effect on mastery. */
export function InspectChange({ b }: { b: Bench }) {
  const resumeFocus = useRef(false)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!b.playback.playing && resumeFocus.current) {
      panel.current?.querySelector<HTMLElement>('h2')?.focus()
      resumeFocus.current = false
    }
  }, [b.playback.playing])
  if (b.playback.playing)
    return (
      <div className="stack-tight">
        <p>Pause the run to compare two settings at one position.</p>
        <div className="actions">
          <button
            type="button"
            className="secondary"
            onClick={() => {
              resumeFocus.current = true
              b.playback.pause()
            }}
          >
            Pause here
          </button>
        </div>
      </div>
    )
  const { rig, values } = b
  const t = b.playback.t
  const key = JSON.stringify([rig.id, t, ...rig.controls.map((c) => values[c.key])])
  return (
    <div ref={panel}>
      <Paused key={key} rig={rig} values={values} t={t} />
    </div>
  )
}

function Paused({ rig, values, t }: { rig: Rig; values: Values; t: number }) {
  const result = useMemo(() => {
    try {
      return { primary: inspectChange(rig, values, t) }
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'The comparison is unavailable at this position.' }
    }
  }, [rig, values, t])
  if (!result.primary) return <p role="alert">{result.error} Check the lab settings before comparing.</p>
  return <Experiment rig={rig} primary={result.primary} />
}

function Experiment({ rig, primary }: { rig: Rig; primary: Inspection }) {
  const group = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const switched = useRef(false)
  const [alternate, select] = useState(false)
  const [attempts, record] = useState<[Attempt, Attempt]>([{}, {}])
  const [initial, other] = attempts
  const example = useMemo(() => {
    if (!initial.compared) return
    // A rejected follow-up must leave the current readings available.
    try {
      return contrastFor(rig, primary)
    } catch {
      return null
    }
  }, [rig, primary, initial.compared])
  const attempt = alternate ? other : initial
  const update = (a: Attempt) => record(alternate ? [initial, a] : [a, other])
  const x = alternate && example ? example.next : primary
  const switchCase = () => {
    switched.current = true
    select(!alternate)
  }
  useEffect(() => {
    if (switched.current) {
      heading.current?.focus()
      switched.current = false
    }
  }, [alternate])
  const choices = (Object.keys(predictions) as Outcome[]).filter(
    (k) => k !== 'unavailable' || cases[x.id].missing,
  )
  const shown = attempt.compared && attempt.prediction
  return (
    <div className="stack break-word" role="group" aria-label="Predict one change" data-inspection={x.id}>
      <header className="stack-tight">
        <h2 className="minor" tabIndex={-1} ref={heading}>
          {alternate && example ? example.condition.title : 'Your current setup'}
        </h2>
        <p className="caption">Ungraded simulation · {quantity(100 * x.t, '%')} of the run</p>
        <p id={group + '-change'}>
          <strong>{inputLabel(x.control)}</strong> · From <b>{setting(x.control, x.from)}</b> to{' '}
          <b>{setting(x.control, x.to)}</b>
        </p>
        <p id={group + '-basis'}>{x.basis}</p>
        <details className="fold">
          <summary>
            <span className="link">What stays fixed</span>
          </summary>
          <dl>
            {rig.controls
              .filter((c) => c.key !== x.control.key)
              .map((c) => (
                <div key={c.key} className="ruled-row">
                  <dt>{inputLabel(c)}</dt>
                  <dd style={valueStyle}>{setting(c, x.before.values[c.key])}</dd>
                </div>
              ))}
          </dl>
        </details>
      </header>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault()
          if (attempt.prediction) update({ ...attempt, compared: true })
        }}
      >
        <fieldset aria-describedby={group + '-change ' + group + '-basis'}>
          <legend>
            Predict the change in <strong>{readingName(x)}</strong> ({x.unit || 'dimensionless'})
          </legend>
          <div className="choices">
            {choices.map((k) => (
              <label key={k}>
                <input
                  type="radio"
                  name={group}
                  value={k}
                  checked={attempt.prediction === k}
                  onChange={() => update({ prediction: k })}
                />
                {predictions[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="actions">
          <button className="secondary" type="submit" disabled={!attempt.prediction}>
            Compare readings
          </button>
          {alternate && (
            <button type="button" className="link" onClick={switchCase}>
              Back to my setup
            </button>
          )}
        </div>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {shown && <Readings x={x} prediction={shown} />}
        {shown &&
          warnings(x).map((w) => (
            <p key={w.label} className="inkline">
              <strong>{w.label}</strong> · {w.message}
            </p>
          ))}
      </div>
      {shown && (
        <div className="stack-tight">
          <p>{x.explanation}</p>
          <p>{x.limit}</p>
        </div>
      )}
      {shown && example === null && (
        <p role="alert">
          A second case could not be calculated with these settings. Keep the readings above or try a
          different lab setting.
        </p>
      )}
      {shown && !alternate && example && (
        <div className="stack-tight sub-rule">
          <h3 className="minor">{example.condition.title}</h3>
          <p>Try these starting conditions in the comparison. Your lab and its baseline stay as they are.</p>
          <ul>
            {changes(rig, primary, example.next).map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
          <div className="actions">
            <button type="button" className="secondary" onClick={switchCase}>
              Try this case
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Readings({ x, prediction }: { x: Inspection; prediction: Outcome }) {
  const pair = displayPair(x)
  return (
    <div className="stack-tight" data-inspection-result={x.outcome}>
      <p>
        <strong>{statements[x.outcome]}</strong> Your prediction was “{predictions[prediction]}”.
      </p>
      <dl aria-label={readingName(x)}>
        <div className="ruled-row">
          <dt>Before · {setting(x.control, x.from)}</dt>
          <dd style={valueStyle}>{pair.first}</dd>
        </div>
        <div className="ruled-row">
          <dt>After · {setting(x.control, x.to)}</dt>
          <dd style={valueStyle}>{pair.second}</dd>
        </div>
        {pair.change !== undefined && (
          <div className="ruled-row">
            <dt>Change</dt>
            <dd style={valueStyle}>{pair.change}</dd>
          </div>
        )}
      </dl>
      {pair.raw && pair.note && (
        <details className="fold">
          <summary>
            <span className="link">Numerical precision</span>
          </summary>
          <p>{pair.note}</p>
          <p>
            Raw values · {pair.raw[0]} and {pair.raw[1]}
          </p>
        </details>
      )}
    </div>
  )
}
