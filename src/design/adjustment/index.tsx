import { useId, useLayoutEffect, useMemo, useRef, type Dispatch, type SetStateAction } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link, useRoute } from '../../core/route'
import { Fold } from '../../ui/base'
import type { Bench } from '../../ui/rig'
import type { Control } from '../../rigs/types'
import { Differences } from '../decision'
import { same, type Draft } from '../records'
import { validAdjustment, type Adjustment, type Sample } from '../schema'
import { trial } from '../trial'
import { studies } from './cases'
import { allowed, display, marks, predictions, readMark, restorable, scan, startingPoint } from './scan'

type Props = {
  b: Bench
  revised: boolean
  draft: Draft
  setDraft: Dispatch<SetStateAction<Draft>>
}

const initial: Adjustment = { version: 1, mode: 'example' }

function range(c: Control) {
  if (c.options)
    return marks(c)
      .map((x) => display(c, x))
      .join(' · ')
  const step = c.unit === '%' ? c.step + ' percentage points' : display(c, c.step)
  return display(c, c.min) + ' through ' + display(c, c.max) + ', in steps of ' + step
}

export function OneChange({ b, revised, draft, setDraft }: Props) {
  const id = useId()
  const reveal = useRef(false)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const { hash } = useRoute()
  const { rig: r } = b
  const activity = studies[r.id][Number(revised)]
  const study = validAdjustment(draft.adjustment) ? draft.adjustment : initial
  const { mode } = study
  const example = mode === 'example'
  const preset = useMemo(() => startingPoint(r, revised), [r, revised])
  const choices = allowed(r, revised)
  const saved = study[mode]
  const current: Sample =
    saved &&
    restorable(r, saved.values) &&
    (example
      ? saved.field === preset.field && same(saved.values, preset.values)
      : choices.some((c) => c.key === saved.field))
      ? saved
      : example
        ? preset
        : { field: preset.field, values: b.values, guess: '' }
  const { values, field, count, inspect, guess } = current
  const c = choices.find((item) => item.key === field)!
  const checked = count !== undefined
  const results = useMemo(
    () => (checked ? scan(r, revised, values, field) : undefined),
    [checked, field, r, revised, values],
  )
  const selected = !checked ? undefined : readMark(c, inspect ?? '')
  const examined = useMemo(
    () => (selected === undefined ? undefined : trial(r, { ...values, [field]: selected }, revised)),
    [r, revised, selected, values, field],
  )
  const previous = study.previous && restorable(r, study.previous.values) ? study.previous : undefined
  const active = examined && same(examined.values, b.values)
  const onGrid = selected !== undefined && results?.steps.includes(selected)
  const points = new Set(results?.boundaries)
  if (results && !results.count && example) {
    const index = results.steps.indexOf(activity.inspect)
    for (const x of results.steps.slice(Math.max(0, index - 1), index + 2)) points.add(x)
  }
  useLayoutEffect(() => {
    if (reveal.current && checked && resultHeading.current) {
      reveal.current = false
      resultHeading.current.focus({ preventScroll: true })
      resultHeading.current.scrollIntoView({ block: 'nearest' })
    }
  }, [checked])

  function put(delta: Partial<Adjustment>, support = false) {
    setDraft((old) => ({
      ...old,
      ...(support ? { supported: true } : {}),
      adjustment: { ...(validAdjustment(old.adjustment) ? old.adjustment : initial), ...delta },
    }))
  }
  function edit(sample: Sample, support = false) {
    put({ [mode]: sample }, support)
  }
  function useCurrent() {
    put({ mode: 'own', own: { field, values: b.values, guess: '' } })
  }
  function testMarks() {
    const data = scan(r, revised, values, field)
    const point = example ? activity.inspect : (data.passes[0] ?? data.steps[0])
    reveal.current = true
    edit({ ...current, count: data.count, inspect: String(point) }, true)
  }
  function apply() {
    if (!examined) return
    put({ previous: previous ?? { values: b.values, at: b.playback.t } })
    b.apply(examined.values, 1)
  }
  function undo() {
    if (!previous) return
    b.apply(previous.values, previous.at)
    const { previous: _last, ...rest } = study
    setDraft((old) => ({ ...old, adjustment: rest }))
  }

  return (
    <details
      className="fold"
      open={hash === '#one-change' || undefined}
      onToggle={(e) => {
        if (e.currentTarget.open) b.playback.pause()
      }}
    >
      <summary id="one-change">
        Can one adjustment fix it?
        <ChevronDown size={17} aria-hidden="true" />
      </summary>
      <div className="split">
        <div className="stack">
          <div className="segmented" role="group" aria-label="Starting design">
            <button type="button" aria-pressed={example} onClick={() => put({ mode: 'example' })}>
              Case study
            </button>
            <button
              type="button"
              aria-pressed={!example}
              onClick={() => (study.own ? put({ mode: 'own' }) : useCurrent())}
            >
              My settings
            </button>
          </div>
          <h3>{example ? activity.title : 'Check one control on your design'}</h3>
          {example ? (
            <p>{activity.prompt}</p>
          ) : (
            <>
              <label className="field">
                Control to test
                <select
                  value={field}
                  onChange={(e) => edit({ values, field: e.currentTarget.value, guess: '' })}
                >
                  {choices.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              {!same(values, b.values) && (
                <div className="stack-tight">
                  <p>The machine has changed. The check still uses your earlier settings.</p>
                  <button className="secondary" type="button" onClick={useCurrent}>
                    Start again with current settings
                  </button>
                </div>
              )}
            </>
          )}
          <dl className="study-settings">
            {r.controls
              .filter((item) => item.key !== 'trace')
              .map((item) => (
                <div key={item.key}>
                  <dt>{item.label}</dt>
                  <dd>{display(item, values[item.key])}</dd>
                </div>
              ))}
          </dl>
          <Fold title="Check the requirements" open={(checked && example) || undefined}>
            <p>{r.challenge!.brief}</p>
            {revised && <p>Changed requirement · {r.challenge!.twist}</p>}
          </Fold>
          {checked && (
            <p className="caption">Your prediction · {predictions.find(([key]) => key === guess)?.[1]}</p>
          )}
        </div>
        <div className="stack">
          {!checked && (
            <>
              <div className="stack-tight">
                <h4>Vary one control</h4>
                <p>
                  <b>{c.label}</b> · {range(c)}
                </p>
                <small>Keep the other settings fixed.</small>
              </div>
              <label className="field">
                How many marked settings meet the whole brief?
                <select
                  value={guess}
                  disabled={checked}
                  onChange={(e) => edit({ ...current, guess: e.currentTarget.value as Sample['guess'] })}
                >
                  <option value="">Make a prediction</option>
                  {predictions.map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          {!results ? (
            <div className="stack-tight">
              <div className="actions">
                <button type="button" className="primary" disabled={!guess} onClick={testMarks}>
                  Check the marks
                </button>
              </div>
              <small>
                This guided check earns no points. Inspecting the results counts as help on this brief.
              </small>
            </div>
          ) : (
            <>
              <div className="stack-tight inkline" role="status">
                <h4 tabIndex={-1} ref={resultHeading}>
                  {results.count} of {results.steps.length} marks {results.count === 1 ? 'passes' : 'pass'}
                </h4>
                {guess !== 'unsure' && (
                  <p>
                    {guess === results.answer
                      ? 'Your prediction fits.'
                      : 'Your prediction was different. Check the limits below.'}
                  </p>
                )}
                {results.count !== count && (
                  <p>The previous calculation found {count}. Your prediction is unchanged.</p>
                )}
                {!!results.count && <p>Passing marks · {results.ranges.join(' · ')}</p>}
                {!c.integer && !c.options && (
                  <p>Only the marked values were tested. Values between them need their own check.</p>
                )}
              </div>
              {example && <p>{activity.lesson}</p>}
              <h4>Inspect a setting</h4>
              {!c.options && (
                <div className="segmented" role="group" aria-label="Marks to compare">
                  {[...points]
                    .sort((a, b) => a - b)
                    .map((x) => (
                      <button
                        type="button"
                        key={x}
                        aria-pressed={selected === x}
                        onClick={() => edit({ ...current, inspect: String(x) })}
                      >
                        {display(c, x)}
                      </button>
                    ))}
                </div>
              )}
              <label className="field">
                Test {c.label}
                {c.unit ? ' (' + c.unit + ')' : ''}
                {c.options ? (
                  <select
                    value={inspect ?? ''}
                    onChange={(e) => edit({ ...current, inspect: e.currentTarget.value })}
                  >
                    {results.steps.map((x) => (
                      <option key={x} value={x}>
                        {display(c, x)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    inputMode="decimal"
                    value={inspect ?? ''}
                    aria-describedby={id}
                    aria-invalid={!examined}
                    maxLength={45}
                    onChange={(e) => edit({ ...current, inspect: e.currentTarget.value })}
                  />
                )}
              </label>
              <div id={id} role="status" className="stack-tight">
                {examined && selected !== undefined ? (
                  <>
                    <b>
                      {display(c, selected)} · {examined.feasible ? 'Meets the brief' : 'Needs revision'}
                    </b>
                    {!onGrid && <p>This value lies between marks. It leaves the count above unchanged.</p>}
                    <p>{examined.reason}</p>
                  </>
                ) : (
                  <p>
                    Enter {c.integer ? 'a whole number' : 'a value'} from {display(c, c.min)} through{' '}
                    {display(c, c.max)}.
                  </p>
                )}
              </div>
              {examined && (
                <Fold title="See the readings side by side">
                  <Differences
                    before={r.solve(values, 1)}
                    after={examined.result}
                    headings={['Start', 'Test']}
                    caption="Simulated readings at the end of the run"
                  />
                </Fold>
              )}
              <div className="actions">
                <button type="button" className="secondary" onClick={apply} disabled={!examined || active}>
                  {active ? 'On the machine' : 'Load this setup on the machine'}
                </button>
                <button type="button" className="link" onClick={() => edit({ field, values, guess: '' })}>
                  Predict again
                </button>
              </div>
              <small>
                Loading copies the entire test setup to the working design. Your saved submissions stay
                intact.
              </small>
            </>
          )}
          {previous && (
            <div className="actions">
              <button type="button" className="link" onClick={undo}>
                Restore my previous setup
              </button>
              <Link href={'/challenge/' + r.id + '#working-design'}>Review the working design</Link>
            </div>
          )}
        </div>
      </div>
    </details>
  )
}
