import {
  memo,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { Link, digits, readable } from '../core/route'
import { Fold, Tag } from '../ui/base'
import { Equation } from '../ui/math'
import { Data, Metrics, settings } from './readouts'
import { CrestGuide as Guide, PrinterResults as Results } from './printer'
import { Frame } from './replay'
import { residualText } from './ghost'
import { ReleasePlot } from './plates'
import { MountSection as Joint } from './plates/mount'
import { PowerOffExperiment } from './plates/decay'
import { ValueInput } from '../ui/rig'
import type { Transport } from '../ui/controls'
import { address, type Draft, type Preserved, type Submission } from './review'
import { ComparisonPanel, type Comparison } from './evidence'
import { controlEdit } from './comparison'
import { replayRoute } from './timeline'
import { answerWithUnit, reasoning, quantityFeedback, nextPractice } from './feedback'
import { sensitivity } from './sensitivity'
import { titleFor } from '../course/catalog'
import type { Case, Report, Table, Values } from './types'

const CrestGuide = memo(Guide)
const PrinterResults = memo(Results)
const MountSection = memo(Joint)
const PanelInputs = memo(Controls)
const OpeningInputs = memo(PrimaryControls)

export const Specs = memo(function Specs({ c }: { c: Case }) {
  return (
    <div className="stack">
      <section className="head-rule stack">
        <h2 id="project-spec" tabIndex={-1}>
          Constraint sheet
        </h2>
        <div className="project-specs">
          <div className="stack-tight">
            <h3>Test conditions</h3>
            {c.given.map((g) => (
              <p key={g}>{g}</p>
            ))}
          </div>
          <div className="stack-tight">
            <h3>What must pass?</h3>
            <ul>
              {c.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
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
})
function Rubric({ optimize }: { optimize: boolean }) {
  return (
    <div className="stack-tight">
      <p>
        Five points are available over two briefs. Your first submission unlocks the changed conditions. You
        can submit another design at any time.
      </p>
      <ol>
        <li>
          <b>Physical model.</b> Earn one point for the explanation consistent with the evidence.
        </li>
        <li>
          <b>Calculation.</b> Earn one point for a numerical check within the stated tolerance. Equivalent
          units count.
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
        written reasoning are scored separately here. Opening a worked comparison or revealing a missed
        calculation or explanation marks later attempts at that brief as supported. The shelf does not award
        independent mastery for project reviews.
      </p>
    </div>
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

function MoreData({ table }: { table: Table }) {
  const [seen, setSeen] = useState(false)
  return (
    <Fold title={table.title + ' · ' + table.rows.length + ' rows'} whenOpened={() => setSeen(true)}>
      {seen &&
        (table.title === 'Reduced power-off test' ? (
          <div className="project-power split">
            <PowerOffExperiment />
            <Data table={table} />
          </div>
        ) : (
          <Data table={table} />
        ))}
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
        <h3 id="project-fit" tabIndex={-1}>
          Fit the release
        </h3>
        <small>The simulated record is solid. The dashed line follows your two settings.</small>
        <ReleasePlot v={v} />
        {render('fitHz', 'fitZ')}
        <p>
          Current fit error is <b>{residualText(report.result[0].value, 5)} mm RMS</b>. Aim for 0.008 mm or less.
        </p>
        <CrestGuide values={v} matched={report.limits[0].pass} />
        <h3 id="project-drive" tabIndex={-1}>
          Change the drive
        </h3>
        {render('mass', 'stiffness')}
        {v.profile === 0 ? (
          <p>One step sends the whole rise at once. Select a split command to adjust its spacing.</p>
        ) : (
          render('delay')
        )}
        <h3>Probe the mount</h3>
        {render('probe')}
        <MountSection load={v.probe} />
        <p>
          {report.tables[1].rows
            .filter((r) => String(r[0]).includes('probe'))
            .map((r) => `Bolt ${r[1]} kN · clamp ${r[2]} kN · ${r[3]}`)}
        </p>
        <small>The probe leaves the {c.revised ? 14 : 8} kN service load unchanged.</small>
      </>
    )
  if (c.id === 'cooling')
    return (
      <>
        <h3>Check the studio conditions</h3>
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
  return null
}

function jump(id: string) {
  const target = document.getElementById(id)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'start' })
}

function PrimaryControls({ c, v, change, report }: Parameters<typeof Controls>[0]) {
  const keys = c.id === 'rover' ? ['section'] : c.id === 'cooling' ? ['repair', 'speed'] : ['profile']
  return (
    <>
      <Fieldset c={c} v={v} change={change} keys={keys} />
      {c.id === 'rover' && (
        <small>
          Running mass · {digits(report.result[1].value, 2)} kg with the stationary trolley and prop.
        </small>
      )}
      {c.id === 'ghost' && (
        <small>
          {v.profile === 0
            ? 'The whole rise starts at once.'
            : 'The second step starts ' + v.delay + ' ms after the first.'}{' '}
          The release test always uses the original head.
        </small>
      )}
      <div className="project-jumps">
        {c.id === 'ghost' && (
          <>
            <button type="button" className="link" onClick={() => jump('project-fit')}>
              Fit the release
            </button>
            <button type="button" className="link" onClick={() => jump('project-drive')}>
              Tune the drive
            </button>
          </>
        )}
        <button type="button" className="link" onClick={() => jump('project-spec')}>
          Constraints
        </button>
        <button type="button" className="link" onClick={() => jump('project-results')}>
          {c.id === 'cooling' ? 'Full-speed inspection' : 'Test results'}
        </button>
        <button type="button" className="link" onClick={() => jump('project-comparison')}>
          Compare
        </button>
        <button type="button" className="link" onClick={() => jump('project-statement')}>
          Defend your choice
        </button>
      </div>
    </>
  )
}

type DeskProps = {
  c: Case
  draft: Draft
  report: Report
  baseline: Preserved | null
  patch?: (d: Partial<Draft>) => void
  compare: (baseline: Preserved | null, reference?: Submission) => void
  review: Submission | null
  context: Comparison
  point: number
  cursor: RefObject<Transport | null>
  recordKey?: string
  children?: ReactNode
  opening?: ReactNode
}
export function Desk({
  c,
  draft,
  report,
  baseline,
  patch,
  compare,
  children,
  opening,
  review,
  context,
  point,
  cursor,
  recordKey,
}: DeskProps) {
  const [reset, setReset] = useState(0)
  const before = context.data?.before
  // Validated drafts are copied whenever a replay cursor is saved.
  // A cursor edit alone must not rebuild the 481-point cut surface.
  const values = useMemo(() => draft.values, [c, JSON.stringify(draft.values)])
  const main = c.id === 'rover' ? 1 : 0
  // Editing the defense must preserve the current vault writer without
  // rebuilding every calibrated slider and its surrounding equations.
  const apply = useRef(patch)
  useLayoutEffect(() => {
    apply.current = patch
  }, [patch])
  const endorsed = draft.endorsed
  const change = useCallback(
    (key: string, n: number) => {
      apply.current?.(controlEdit(c, { values, endorsed }, { ...values, [key]: n }))
    },
    [c, values, endorsed],
  )
  return (
    <>
      <Frame
        c={c}
        v={values}
        opening={opening}
        setup={
          patch ? (
            <OpeningInputs c={c} v={values} report={report} change={change} />
          ) : (
            <>
              <h3>Submitted settings</h3>
              <p>{settings(c, draft.values)}</p>
            </>
          )
        }
        report={report}
        baseline={before}
        main
        key={reset + ':' + (draft.origin?.id ?? '')}
        recordKey={recordKey}
        review={review ?? undefined}
        value={point}
        cursor={cursor}
        onStop={patch ? (t) => patch({ t }) : undefined}
      />

      <Specs c={c} />
      <div className="bench-layout project-tests">
        <div className="flow">
          <section className="head-rule stack" style={{ width: '100%' }}>
            <h2 id="project-results" tabIndex={-1}>
              Test results
            </h2>
            {c.id === 'ghost' ? (
              <PrinterResults report={report} before={before} />
            ) : (
              <>
                <Data table={report.tables[main]} />
                <Metrics now={report.result} base={before?.result} />
              </>
            )}
            <Limits report={report} reveal={!patch} />
          </section>
          <ComparisonPanel
            c={c}
            draft={draft}
            baseline={baseline}
            compare={compare}
            context={context}
            review={review}
          />
          <div className="actions">
            <button className="link" type="button" onClick={() => jump('project-replay')}>
              {patch ? 'Return to the controls' : 'Return to the replay'}
            </button>
            {patch && (
              <button className="link" type="button" onClick={() => jump('project-statement')}>
                Go to design review
              </button>
            )}
          </div>
        </div>
        <aside className="side-form">
          {patch ? (
            <>
              <PanelInputs c={c} v={values} report={report} change={change} />
              <button
                className="subtle"
                onClick={() => {
                  if (cursor.current?.playing) cursor.current.pause()
                  setReset(reset + 1)
                  patch({ ...controlEdit(c, draft, { ...c.start }), t: 1 })
                }}
              >
                Reset test controls
              </button>
            </>
          ) : (
            c.id === 'ghost' && <CrestGuide values={values} matched={report.limits[0].pass} />
          )}
          {children}
        </aside>
      </div>
      <section className="head-rule stack">
        <h2>Test records</h2>
        <div className="folds">
          {report.tables.map((table, i) =>
            i === main ? null : <MoreData table={table} key={table.title} />,
          )}
        </div>
      </section>
    </>
  )
}

export function SavedReview({
  run,
  originalAssisted,
  originalAvailable = true,
  c,
  report,
  seen,
}: {
  run: Submission
  originalAssisted?: boolean
  originalAvailable?: boolean
  c: Case
  report: Report
  seen: () => void
}) {
  const { draft, score, original } = run
  const { test, decision } = report
  const next = nextPractice(c, report, run)
  const check = useMemo(() => sensitivity(c, draft.values), [c, draft.values])
  return (
    <section className="stack head-rule">
      <Tag>
        Saved review / {original ? 'Changed brief' : 'Original brief'} /{' '}
        {run.assisted ? 'Supported' : 'No worked help recorded'} / Attempt {run.attempt}
      </Tag>
      <h2>
        {run.pass
          ? 'The design meets the brief'
          : score.feasible
            ? c.id === 'rover'
              ? 'The cut passes both limits with extra mass'
              : 'The repair works with extra fan power'
            : 'The design needs another pass'}
      </h2>
      <p>{run.summary}</p>
      <div className="stack-tight">
        <h3>{decision.title}</h3>
        <p>{decision.evidence}</p>
        <p>{decision.investigate}</p>
        <div className="actions">
          <Link href={replayRoute(run)}>Inspect this moment</Link>
          <Link href={'/lesson/' + next + '?step=explain'}>Revisit {titleFor(next)}</Link>
        </div>
      </div>
      <Fold title="Review the design limits">
        <Limits report={report} reveal />
      </Fold>
      <div className="stack">
        <h3>
          {readable(run.total, 3)} / {original ? 5 : 4} points
        </h3>
        {original && draft.origin && (
          <p>
            {originalAvailable ? (
              <Link href={address(c.id, draft.origin.id)}>Original review</Link>
            ) : (
              'Original review (saved copy)'
            )}{' '}
            · {readable(original.points, 2)} / 4.{' '}
            {originalAssisted === undefined
              ? 'No record of help on the original brief is available.'
              : originalAssisted
                ? 'The original used worked help.'
                : 'No worked help was recorded on the original.'}{' '}
            Adaptation · {readable(run.adapt, 3)} / 1. Each point below adds one quarter to adaptation.
          </p>
        )}
        <p>
          <b>Model · {+score.model}/1</b> · You chose “{test.options[draft.choice]}”
        </p>
        {!score.model && <p className="inkline">{reasoning(c, draft.choice)}</p>}
        {(!score.model || !score.numerical) && (
          <small>
            Open a worked correction to check your reasoning. Later attempts on this brief will show the
            support you used.
          </small>
        )}
        {score.model ? (
          <p>{test.explain}</p>
        ) : (
          <Fold title="Check the physical model" whenOpened={seen}>
            <p>{test.explain}</p>
          </Fold>
        )}
        <p>
          <b>Calculation · {+score.numerical}/1</b> · {test.numerical} Your answer was{' '}
          {answerWithUnit(draft.numeric, test)}.
        </p>
        {!score.numerical && <p className="inkline">{quantityFeedback(c, report, draft.numeric)}</p>}
        {score.numerical ? (
          <p>{test.calculation}</p>
        ) : (
          <Fold title="Work through the calculation" whenOpened={seen}>
            <p>{test.calculation}</p>
          </Fold>
        )}
        <p>
          <b>Constraints · {score.design}/1</b> ·{' '}
          {score.optimized
            ? 'The submitted design meets every requirement.'
            : score.feasible
              ? 'You earned full credit for feasibility. A lower ' +
                (c.id === 'rover' ? 'rail mass' : 'fan power') +
                ' earns the remaining half point.'
              : 'Review the limit checks above.'}
        </p>
        <p>
          <b>Tradeoff · {+score.written}/1</b> ·{' '}
          {score.written ? 'Self-assessed' : 'No self-assessment recorded'}
        </p>
        {draft.defense && <blockquote>{draft.defense}</blockquote>}
        <p className="caption">Self-check · {test.criterion}</p>
      </div>
      <div className="stack-tight sub-rule">
        <Tag>Assumption check / Ungraded</Tag>
        <h3>{check.prompt}</h3>
        <p>{check.assumption}</p>
        <Fold title="Check my submitted settings">
          {check.steps.map((step) => (
            <p key={step}>{step}</p>
          ))}
          <p className="inkline">{check.test}</p>
          <small>
            The score uses the original stated limits for this brief. This wider test leaves it unchanged.
          </small>
        </Fold>
      </div>
    </section>
  )
}

export function Worked({ c, submitted, seen }: { c: Case; submitted: Report; seen: () => void }) {
  const [show, reveal] = useState(false),
    [index, select] = useState(-1)
  const first = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const inspected = useRef<HTMLHeadingElement>(null)
  const current = c.examples[index]
  const report = useMemo(() => (current ? c.run(current.values) : null), [c, current])
  if (!show)
    return (
      <div className="stack-tight">
        <button
          ref={first}
          className="secondary"
          onClick={() => {
            seen()
            requestAnimationFrame(() => heading.current?.focus())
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
      <h2 ref={heading} tabIndex={-1}>
        What changes the decision?
      </h2>
      {c.explanation.map((s) => (
        <p key={s}>{s}</p>
      ))}
      {c.examples.map((option, i) => (
        <div key={option.name} className="stack-tight sub-rule">
          <h3>{option.name}</h3>
          <p>{option.why}</p>
          <button
            className="link"
            aria-pressed={i === index}
            onClick={() => {
              select(i)
              requestAnimationFrame(() => inspected.current?.focus())
            }}
          >
            Inspect {option.name.toLowerCase()}
          </button>
        </div>
      ))}
      {current && report && (
        <div className="stack">
          <h3 tabIndex={-1} ref={inspected}>
            {current.name}
          </h3>
          <p>{settings(c, current.values)}</p>
          <small>Baseline · Your submitted settings on the same brief.</small>
          <Metrics now={report.result} base={submitted.result} />
          <Limits report={report} reveal />
          <Frame key={index} c={c} v={current.values} report={report} baseline={submitted} value={0} />
        </div>
      )}
      <button
        className="link"
        onClick={() => {
          select(-1)
          reveal(false)
          requestAnimationFrame(() => first.current?.focus())
        }}
      >
        Close worked comparisons
      </button>
    </div>
  )
}
