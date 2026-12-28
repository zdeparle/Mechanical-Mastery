import { memo, useMemo, useState, type ReactNode } from 'react'
import { Link, digits, readable } from '../core/route'
import { Fold, Tag } from '../ui/base'
import { Equation } from '../ui/math'
import { Select, TransportButtons, useTransport } from '../ui/controls'
import { ValueInput } from '../ui/rig'
import { address, cases, type Draft, type Preserved, type Submission } from './review'
import type { Case, Metric, Report, Table, Values } from './types'

export function settings(c: Case, v: Values) {
  return c.controls
    .map((a) => a.label + ' ' + (a.options?.[v[a.key]] ?? readable(v[a.key], 5) + ' ' + a.unit))
    .join(' · ')
}

export function Specs({ c }: { c: Case }) {
  return (
    <div className="stack">
      <section className="head-rule stack">
        <h2>Constraint sheet</h2>
        {c.given.map((g) => (
          <p key={g}>{g}</p>
        ))}
        <ul>
          {c.requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>
      <div className="folds">
        <Fold title="Allowed changes">
          {c.controls.map((control) => (
            <p key={control.key}>
              <b>{control.label}</b>
              {' · '}
              {control.options
                ? control.options.join(', ')
                : control.min + ' to ' + control.max + ' ' + control.unit}
            </p>
          ))}
          <p>Keep all other assumptions fixed. These are simulated design exercises with fictional limits.</p>
        </Fold>
        <Fold title="How the model works">
          {c.formulas.map((s) => (
            <Equation key={s} value={s} />
          ))}
          {c.theory.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <h3>Sources</h3>
          {c.sources.map((s) => (
            <p key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </p>
          ))}
        </Fold>
        <Fold title="When would this be wrong?">
          {c.exceptions.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </Fold>
        <Fold title="How the project earns credit">
          <Rubric optimize={c.id !== 'ghost'} />
        </Fold>
      </div>
    </div>
  )
}
function Rubric({ optimize }: { optimize: boolean }) {
  return (
    <div className="stack-tight">
      <p>
        Five points are available over two briefs. Your first submission unlocks the changed conditions. You can
        submit another design at any time.
      </p>
      <ol>
        <li>
          <b>Physical model.</b> Earn one point for the explanation consistent with the evidence.
        </li>
        <li>
          <b>Calculation.</b> Earn one point for a numerical check within the stated tolerance. Equivalent units
          count.
        </li>
        <li>
          <b>Constraints.</b>{' '}
          {optimize
            ? 'Earn half a point for meeting every hard limit and the other half for the minimum among feasible options. Ties count.'
            : 'Earn one point for any design meeting every limit. The example is one possible choice.'}
        </li>
        <li>
          <b>Tradeoff.</b> Write your comparison, then check it against the stated criterion for one
          self-assessed point. The software does not grade prose.
        </li>
        <li>
          <b>Adaptation.</b> After the change, each of those four checks contributes one quarter of a point.
          Your original four points stay attached to the saved decision you chose to revise.
        </li>
      </ol>
      <p>
        The project shelf reports whether your design met the brief, including any minimum. Numerical and
        written reasoning are scored separately here. Opening a worked comparison marks later attempts at that
        brief as supported.
      </p>
    </div>
  )
}
function Metrics({ now, base }: { now: Metric[]; base?: Metric[] }) {
  return (
    <dl className="ledger">
      {now.map((m) => {
        const old = base?.find((b) => b.key === m.key && b.unit === m.unit)
        return (
          <div key={m.key}>
            <dt>{m.label}</dt>
            <dd>
              {digits(m.value, m.digits)} <span className="mini">{m.unit}</span>
            </dd>
            {old && (
              <dd style={{ font: 'inherit', letterSpacing: 'inherit' }}>
                <small>
                  Baseline {digits(old.value, old.digits)} {m.unit}
                </small>
              </dd>
            )}
          </div>
        )
      })}
    </dl>
  )
}

export function Limits({ report, reveal = false }: { report: Report; reveal?: boolean }) {
  return (
    <div className="stack-tight">
      {[...report.limits, ...(reveal && report.objective ? [report.objective] : [])].map((l) => (
        <div className="sub-rule" key={l.name}>
          <b>
            {l.pass ? 'Met' : 'Review'} · {l.name}
          </b>
          <p>{l.detail}</p>
        </div>
      ))}
      {!reveal && report.objective && <small>{report.objective.name} is checked on submission.</small>}
    </div>
  )
}

function Frame({
  c,
  report,
  baseline,
  value,
  onStop,
}: {
  c: Case
  report: Report
  baseline?: Report
  value: number
  onStop?: (t: number) => void
}) {
  const [local, seek] = useState(value)
  const player = useTransport(onStop ? value : local, c.playSeconds, onStop ?? seek)
  const t = player.t
  return (
    <div className="stack" style={{ width: '100%' }}>
      <h3>Replay the test</h3>
      <p>{c.trace}</p>
      <Metrics now={report.live(t)} base={baseline?.live(t)} />
      <p className="inkline">{report.caption(t)}</p>
      <TransportButtons label="Test replay" playback={player} seconds={c.playSeconds} />
      <div className="row">
        <small>Playback speed</small>
        <Select<number>
          label="Replay speed"
          value={player.rate}
          set={player.speed}
          options={[
            [0.25, '¼×'],
            [0.5, '½×'],
            [1, '1×'],
            [2, '2×'],
          ]}
        />
      </div>
      <div className="actions">
        {report.events?.map(([at, name]) => (
          <button key={name} className="link" onClick={() => player.seek(at)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

export const Data = memo(function Data({ table }: { table: Table }) {
  return (
    <div className="stack-tight">
      <div
        className={'scroll' + (table.rows.length > 12 ? ' table-series' : '')}
        role="region"
        aria-label={table.title}
        tabIndex={0}
      >
        <table>
          <caption>{table.title}</caption>
          <thead>
            <tr>
              {table.headers.map((s) => (
                <th scope="col" key={s}>
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) =>
                  j ? (
                    <td key={j}>{v}</td>
                  ) : (
                    <th key={j} scope="row">
                      {v}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="caption">{table.note}</p>}
    </div>
  )
})

function MoreData({ table }: { table: Table }) {
  const [seen, setSeen] = useState(false)
  return (
    <Fold title={table.title + ' · ' + table.rows.length + ' rows'} whenOpened={() => setSeen(true)}>
      {seen && <Data table={table} />}
    </Fold>
  )
}
function Fieldset({
  c,
  v,
  change,
  keys,
}: {
  c: Case
  v: Values
  change: (key: string, n: number) => void
  keys: string[]
}) {
  return (
    <div className="stack inputs">
      {c.controls
        .filter((control) => keys.includes(control.key))
        .map((control) => (
          <ValueInput
            key={control.key}
            spec={control}
            value={v[control.key]}
            change={(n) => change(control.key, n)}
          />
        ))}
    </div>
  )
}

function Controls({
  c,
  v,
  report,
  change,
}: {
  c: Case
  v: Values
  report: Report
  change: (key: string, n: number) => void
}) {
  const common = { c, v, change }
  const render = (...keys: string[]) => <Fieldset {...common} keys={keys} />
  if (c.id === 'ghost')
    return (
      <>
        <h3>Fit the release</h3>
        {render('fitHz', 'fitZ')}
        <p>
          Current fit error is <b>{digits(report.result[0].value, 5)} mm RMS</b>. Aim for 0.008 mm or less. Use
          the simulated crests in the table.
        </p>
        <h3>Change the drive</h3>
        {render('mass', 'stiffness', 'profile')}
        {v.profile === 0 ? (
          <p>One step sends the whole rise at once. Select a split command to adjust its spacing.</p>
        ) : (
          render('delay')
        )}
        <h3>Probe the mount</h3>
        {render('probe')}
        <p>
          {report.tables[1].rows
            .filter((r) => String(r[0]).includes('probe'))
            .map((r) => `Bolt ${r[1]} kN · clamp ${r[2]} kN · ${r[3]}`)}
        </p>
        <small>The probe leaves the service load unchanged.</small>
      </>
    )
  if (c.id === 'cooling')
    return (
      <>
        <h3>Choose the repair</h3>
        {render('repair', 'speed')}
        <p>
          Study the full-speed inspection before changing the air path. The fan curve updates at each setting.
        </p>
        <Fold title="Try a different room or heat input">
          {render('testW', 'testAmbient')}
          <p>Separate test · {report.tables[3].rows[0][4]} °C steady module temperature.</p>
          <small>The design brief stays fixed. Compare the full ungraded test table below.</small>
        </Fold>
      </>
    )
  return (
    <>
      <h3>Choose a cut</h3>
      {render('section')}
      <p>Running mass · {digits(report.result[1].value, 2)} kg with the stationary trolley and prop.</p>
    </>
  )
}

type DeskProps = {
  c: Case
  draft: Draft
  report: Report
  baseline: Preserved | null
  patch?: (d: Partial<Draft>) => void
  compare: (baseline: Preserved | null) => void
  children?: ReactNode
}
export function Desk({ c, draft, report, baseline, patch, compare, children }: DeskProps) {
  const before = useMemo(
    () => (baseline ? cases[c.id](baseline.revised).run(baseline.values) : undefined),
    [c.id, baseline],
  )
  const main = c.id === 'rover' ? 1 : 0
  const change = (key: string, n: number) => patch?.({ values: { ...draft.values, [key]: n }, endorsed: false })
  return (
    <>
      <div className="bench-layout">
        <div className="flow">
          <section className="head-rule stack" style={{ width: '100%' }}>
            <h2>Test results</h2>
            <Data table={report.tables[main]} />
            <Metrics now={report.result} base={before?.result} />
            <Limits report={report} reveal={!patch} />
          </section>
          <div className="stack-tight" style={{ width: '100%' }}>
            {baseline && (
              <>
                <strong>Baseline · {baseline.revised ? 'Revised' : 'Original'} brief</strong>
                <small>{settings(c, baseline.values)}</small>
                <p>Each run keeps its own conditions. The replay compares matching times.</p>
              </>
            )}
            <div className="actions">
              {patch && (
                <button
                  className="secondary"
                  onClick={() => compare({ revised: c.revised, values: draft.values })}
                >
                  {baseline ? 'Replace baseline' : 'Keep as baseline'}
                </button>
              )}
              {baseline && (
                <button className="link" onClick={() => compare(null)}>
                  Clear comparison
                </button>
              )}
            </div>
          </div>
          <Frame
            c={c}
            report={report}
            baseline={before}
            value={draft.t}
            onStop={patch ? (t) => patch({ t }) : undefined}
          />
        </div>
        <aside className="side-form">
          {patch ? (
            <>
              <Controls c={c} v={draft.values} report={report} change={change} />
              <button
                className="subtle"
                onClick={() => patch({ values: { ...c.start }, t: 1, endorsed: false })}
              >
                Reset test controls
              </button>
            </>
          ) : (
            <>
              <h3>Submitted settings</h3>
              <p>{settings(c, draft.values)}</p>
            </>
          )}
          {children}
        </aside>
      </div>
      <section className="head-rule stack">
        <h2>Test records</h2>
        <div className="folds">
          {report.tables.map((table, i) => (i === main ? null : <MoreData table={table} key={table.title} />))}
        </div>
      </section>
    </>
  )
}

export function SavedReview({ run, c, report }: { run: Submission; c: Case; report: Report }) {
  const { draft, score, original } = run
  const { test } = report
  return (
    <section className="stack head-rule">
      <Tag>
        Saved review / {run.assisted ? 'Supported' : 'No worked comparison opened'} / Attempt {run.attempt}
      </Tag>
      <h2>{run.pass ? 'The design meets the brief' : 'The design needs another pass'}</h2>
      <p>{run.summary}</p>
      <Limits report={report} reveal />
      <div className="stack">
        <h3>
          {readable(run.total, 3)} / {original ? 5 : 4} points
        </h3>
        {original && draft.origin && (
          <p>
            <Link href={address(c.id, draft.origin.id)}>Original review</Link> · {readable(original.points, 2)}{' '}
            / 4. Adaptation · {readable(run.adapt, 3)} / 1. Each point below adds one quarter to adaptation.
          </p>
        )}
        <p>
          <b>Model · {+score.model}/1</b> · You chose “{test.options[draft.choice]}”
        </p>
        <p>{test.explain}</p>
        <p>
          <b>Calculation · {+score.numerical}/1</b> · {test.numerical} Your answer was {draft.numeric}
          {/[a-z°]/i.test(draft.numeric) ? '' : ' ' + test.unit}.
        </p>
        <p>{test.calculation}</p>
        <p>
          <b>Constraints · {score.design}/1</b> ·{' '}
          {score.optimized
            ? 'The submitted design meets every requirement.'
            : score.feasible
              ? 'The design is feasible. The minimum still needs work.'
              : 'Review the limit checks above.'}
        </p>
        <p>
          <b>Tradeoff · {+score.written}/1</b> ·{' '}
          {score.written ? 'Self-assessed' : 'No self-assessment recorded'}
        </p>
        {draft.defense && <blockquote>{draft.defense}</blockquote>}
        <p className="caption">{test.criterion}</p>
      </div>
    </section>
  )
}

export function Worked({ c, seen }: { c: Case; seen: () => void }) {
  const [show, reveal] = useState(false),
    [index, select] = useState(-1)
  const current = c.examples[index]
  const report = useMemo(() => (current ? c.run(current.values) : null), [c, current])
  if (!show)
    return (
      <div className="stack-tight">
        <button
          className="secondary"
          onClick={() => {
            seen()
            reveal(true)
          }}
        >
          Show worked comparisons
        </button>
        <small>
          Later attempts on this brief will be marked as supported. Your saved review stays unchanged.
        </small>
      </div>
    )
  return (
    <div className="stack head-rule">
      <Tag>Worked comparisons / {c.revised ? 'Revised' : 'Original'}</Tag>
      <h2>What changes the decision?</h2>
      {c.explanation.map((s) => (
        <p key={s}>{s}</p>
      ))}
      {c.examples.map((option, i) => (
        <div key={option.name} className="stack-tight sub-rule">
          <h3>{option.name}</h3>
          <p>{option.why}</p>
          <button className="link" aria-pressed={i === index} onClick={() => select(i)}>
            Inspect {option.name.toLowerCase()}
          </button>
        </div>
      ))}
      {current && report && (
        <div className="stack">
          <h3>{current.name}</h3>
          <p>{settings(c, current.values)}</p>
          <Metrics now={report.result} />
          <Limits report={report} reveal />
          <Frame key={index} c={c} report={report} value={0} />
        </div>
      )}
    </div>
  )
}
