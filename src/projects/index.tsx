import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Save } from 'lucide-react'
import { Link, go, shortDate, useRoute } from '../core/route'
import { uid, useVault } from '../core/vault'
import { useJourney } from '../core/shelf'
import { Action, Back, Fold, Journal, Mark, Tag } from '../ui/base'
import { Desk, SavedReview, Worked } from './display'
import { Preview } from './plates'
import './projects.css'
import type { Transport } from '../ui/controls'
import { Data, Metrics, settings } from './readouts'
import {
  baselineReview,
  originalSupport,
  boundaryRun,
  compareDesign,
  compareRoute,
  preserve,
  projectEntryId,
  selection,
} from './comparison'
import { portfolio, workspace } from './portfolio'
import { DraftNotice, reason, UnavailableReviews } from './availability'
import { pointAt, visitRoute } from './timeline'
import { directionCheck, originalResponses } from './feedback'
import { parseProjectQuantity } from '../bank/units'
import type { Comparison } from './evidence'
import {
  address,
  cases,
  edition,
  fresh,
  identifier,
  invalidReason,
  isProject,
  revision,
  submit,
  type Draft,
  type Preserved,
  type Submission,
} from './review'
import type { Case, ProjectKey, Report } from './types'

function ProjectTitle({ c }: { c: Case }) {
  const stop = c.title.lastIndexOf(' ')
  return (
    <>
      {c.title.slice(0, stop)} <em>{c.title.slice(stop + 1)}</em>
    </>
  )
}

const projects: ProjectKey[] = ['rover', 'ghost', 'cooling']
const skills = { rover: '06-03', ghost: '07-04', cooling: '11-04' }
const helpKey = (c: Case) => 'projectHelp:' + c.id + ':' + Number(c.revised) + ':' + edition
function focusSection(id: string) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({ block: 'start' })
}

export function Projects({ id }: { id: string }) {
  const { query } = useRoute()
  if (!isProject(id)) return <Directory missing={!!id} />
  const selected = query.get('run')
  return (
    <Station
      key={id + ':' + (selected ?? '') + ':' + (query.get('compare') ?? '')}
      id={id}
      selected={selected}
    />
  )
}
function Directory({ missing }: { missing: boolean }) {
  const db = useVault()
  const history = portfolio(db.list('portfolio:'))
  return (
    <div className="page flow project-directory">
      <Back href="/lab">Workshop</Back>
      <header className="stack-tight">
        <Tag>Three design reviews</Tag>
        <h1>
          Design <em>projects</em>
        </h1>
        {missing && <p role="status">That project is unavailable. Choose one of the three current briefs.</p>}
        <p className="lead">
          Make a recommendation for the film crew. Run the test, defend a choice and return to the same
          machine when the brief changes.
        </p>
      </header>
      <div className="flow">
        {projects.map((id) => {
          const c = cases[id]()
          const saved = workspace(id, (key) => db.entry(key), history)
          const latest = history.rows.find((row) => row.data.project === id)
          return (
            <section className="project-entry head-rule" key={id}>
              <div className="stack-tight">
                <Tag>Project {c.number}</Tag>
                <h2>
                  <ProjectTitle c={c} />
                </h2>
                <p>{c.intro}</p>
                <Action href={address(id)}>
                  {saved.draft
                    ? saved.draft.revised
                      ? 'Resume revised design'
                      : 'Resume design'
                    : 'Open project'}
                </Action>
                <DraftNotice saved={saved} />
              </div>
              <Preview c={c} />
              <div className="stack">
                <h3>Useful experiments</h3>
                {c.lessons.map(([key, label]) => (
                  <Link key={key} className="ruled-row" href={'/lab/' + key}>
                    <span>
                      {key.replace('-', '.')} · {label}
                    </span>
                    <ArrowRight size={18} />
                  </Link>
                ))}
                {latest && <Link href={latest.data.route}>Last review · {shortDate(latest.at)}</Link>}
              </div>
            </section>
          )
        })}
      </div>
      <UnavailableReviews items={history.unavailable} />
      <Link href="/progress">Open the project shelf</Link>
    </div>
  )
}

function Statement({
  report,
  draft,
  patch,
  save,
  comparison,
}: {
  report: Report
  draft: Draft
  patch: (d: Partial<Draft>) => void
  save: () => void
  comparison: Comparison['data']
}) {
  const [issue, show] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const { test } = report
  const numeric = useMemo(() => parseProjectQuantity(draft.numeric, test.unit), [draft.numeric, test.unit])
  const evidence = useMemo(
    () =>
      comparison ? (
        <Data table={{ ...comparison.data, title: 'Evidence for your review' }} />
      ) : (
        <Metrics now={report.result} />
      ),
    [comparison, report],
  )
  const update = (d: Partial<Draft>) => {
    show('')
    patch(d)
  }
  return (
    <form
      className="head-rule flow"
      onSubmit={(e) => {
        e.preventDefault()
        const problem = invalidReason(report, draft)
        if (problem) {
          show(problem)
          if ('error' in numeric) field.current?.focus()
          return
        }
        try {
          save()
        } catch {
          show('This review could not be saved. Check the entries and try again.')
        }
      }}
    >
      <div className="stack-tight">
        <Tag>Design review / {draft.revised ? 'Adaptation' : 'Original brief'}</Tag>
        <h2 id="project-statement" tabIndex={-1}>
          Defend your choice
        </h2>
        <p>The review uses your current settings and checks the full test, wherever you paused the replay.</p>
      </div>
      <div className="spread">
        <div className="stack">
          <h3>Physical model</h3>
          <div role="radiogroup" aria-label={test.question} className="stack-tight">
            <strong>{test.question}</strong>
            {test.options.map((s, i) => (
              <label className="row" key={s} style={{ flexWrap: 'nowrap', alignItems: 'baseline' }}>
                <input
                  type="radio"
                  name="model"
                  required
                  checked={draft.choice === i}
                  onChange={() => update({ choice: i })}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
          <h3>Numerical check</h3>
          <label className="field">
            {test.numerical}
            <input
              required
              ref={field}
              aria-describedby={'project-units' + (issue && 'error' in numeric ? ' project-form-error' : '')}
              aria-invalid={(!!issue && 'error' in numeric) || undefined}
              maxLength={100}
              spellCheck={false}
              autoComplete="off"
              value={draft.numeric}
              onChange={(e) => update({ numeric: e.target.value })}
            />
          </label>
          {'value' in numeric && numeric.value <= 0 && <p role="status">{directionCheck(test)}</p>}
          {issue && 'error' in numeric && (
            <p className="project-issue" id="project-form-error" role="alert">
              {issue}
            </p>
          )}
          <small id="project-units">
            Use {test.unit} or an equivalent unit. A bare number uses {test.unit}. Tolerance ±{test.tolerance}{' '}
            {test.unit}.
          </small>
        </div>
        <div className="stack">
          <h3>Tradeoff</h3>
          <p>
            <b>Current design</b> · {report.summary}
          </p>
          {comparison ? (
            <div className="stack-tight">
              <small>Evidence from your comparison</small>
              {comparison.change && <p>{comparison.change}</p>}
              <p>{comparison.result}</p>
            </div>
          ) : (
            <p>Try two designs before committing. Keep a baseline to see the difference in the readings.</p>
          )}
          <Fold title="Use the readings in your explanation">{evidence}</Fold>
          <button type="button" className="link" onClick={() => focusSection('project-comparison')}>
            Review the comparison
          </button>
          <label className="field">
            {test.defend}
            <textarea
              rows={6}
              maxLength={3000}
              value={draft.defense}
              onChange={(e) => update({ defense: e.target.value, endorsed: false })}
            />
          </label>
          <small>
            For a stronger case, name one assumption and the measurement you would use to test it.
          </small>
          <label className="row">
            <input
              type="checkbox"
              checked={draft.endorsed}
              disabled={!draft.defense.trim()}
              onChange={(e) => update({ endorsed: e.target.checked })}
            />
            {test.criterion}
          </label>
          <small>Self-assessed. Leaving this unchecked records zero credit for the tradeoff.</small>
        </div>
      </div>
      <div className="stack-tight">
        <div className="actions">
          <button type="submit" className="primary">
            <Save size={17} />
            {draft.revised ? 'Submit revised design' : 'Submit design'}
          </button>
        </div>
        {issue && !('error' in numeric) && <p role="alert">{issue}</p>}
        <small>
          Your draft saves as you work. Each submitted review keeps its own settings, answers and results on
          the project shelf.
        </small>
      </div>
    </form>
  )
}

function Station({ id, selected }: { id: ProjectKey; selected: string | null }) {
  const db = useVault()
  const { query, hash } = useRoute()
  const cursor = useRef<Transport | null>(null)
  const submitted = useRef(false)
  const base = useMemo(() => cases[id](), [id])
  const history = portfolio(db.list('portfolio:'))
  const entries = history.rows.filter((r) => r.data.project === id)
  const unavailable = history.unavailable.filter((r) => r.project === id)
  const saved = workspace(id, (key) => db.entry(key), history)
  const candidate = identifier(selected) ? history.byId.get(selected) : undefined
  const review = candidate?.project === id ? candidate : null
  const draft = review?.draft ?? saved.draft ?? fresh(base)
  const c = useMemo(() => (draft.revised ? cases[id](true) : base), [id, base, draft.revised])
  // readDraft copies inputs at the trust boundary. Keep the full solver and
  // the two 241-row print tables stable while a learner types an explanation.
  const controlKey = JSON.stringify(draft.values)
  const report = useMemo(() => c.run(draft.values), [c, controlKey])
  const [message, alert] = useState('')
  const first = boundaryRun(id, entries)
  const latest = review && review.id === first?.id ? boundaryRun(id, entries, true) : null
  const requested = review ? query.get('compare') : null
  const clear = requested === 'none'
  const selectedRun = requested && !clear ? selection(id, requested, entries, first, review?.id ?? '') : null
  const baseline = requested ? (selectedRun ? preserve(selectedRun) : null) : draft.baseline
  const source = baseline?.sourceId ? history.byId.get(baseline.sourceId) : undefined
  const storedReference = useMemo(
    () => baselineReview(id, baseline, source, review?.id),
    [id, JSON.stringify(baseline), source, review?.id],
  )
  const reference = selectedRun ?? storedReference
  const origin = draft.origin
  const originalEntry = origin ? history.byId.get(origin.id) : undefined
  const originalAvailable = !!originalEntry
  const savedAnswers = useMemo(
    () => (origin && !originalAvailable ? originalResponses(id, origin) : null),
    [id, JSON.stringify(origin), originalAvailable],
  )
  const originalAssisted = useMemo(
    () => originalSupport(id, origin, originalEntry),
    [id, JSON.stringify(origin), originalEntry],
  )
  const missing =
    !clear && !!requested && !selectedRun && !(requested === 'first' && first?.id === review?.id)
  const baselineKey = JSON.stringify(baseline)
  const data = useMemo(
    () => (baseline ? compareDesign(c, draft.values, report, baseline) : null),
    [c, report, baselineKey],
  )
  const context = { first, latest, reference, missing, data, originalAvailable }
  const point = review ? pointAt(query.get('at'), report, draft.t) : draft.t
  useEffect(() => {
    if (hash === '#project-comparison' || hash === '#project-replay') focusSection(hash.slice(1))
  }, [hash])
  const route = review ? visitRoute(review, query.get('at'), report, reference, hash, clear) : address(id)
  const available = selected === null ? !!saved.key : review?.id === selected
  useJourney(
    {
      id: skills[id],
      name: c.title,
      detail: review
        ? 'Inspect your saved project review'
        : draft.revised
          ? 'Complete the changed brief'
          : 'Continue the design review',
      route,
      minutes: 12,
    },
    available,
  )
  if (!available) {
    const issue = unavailable.find((v) => v.id === selected)
    return (
      <div className="page flow">
        <Back href="/projects">Design projects</Back>
        {selected === null ? (
          <>
            <h1>Draft unavailable</h1>
            <DraftNotice saved={saved} />
          </>
        ) : (
          <>
            <h1>Review unavailable</h1>
            <p>
              {issue
                ? reason[issue.reason]
                : 'This review could not be found for this project in the current profile.'}{' '}
              Your draft is unchanged.
            </p>
            <Action href={address(id)}>Open {base.title}</Action>
            <Link href="/settings#data">Check saved data or import a copy</Link>
          </>
        )}
        <Link href="/progress">Project shelf</Link>
      </div>
    )
  }
  const patch = (diff: Partial<Draft>) => {
    const active = workspace(id, (key) => db.entry(key), history)
    if (active.key && active.key === saved.key)
      db.put(active.key, { ...(active.draft ?? fresh(base)), ...diff })
  }
  const compare = (v: Preserved | null, source?: Submission) => {
    if (review) {
      go(compareRoute(id, review.id, source?.id ?? 'none'))
      return
    }
    patch({ baseline: v })
    if (source) requestAnimationFrame(() => focusSection('project-comparison'))
  }
  const choose = (next: Draft) => {
    if (!review && cursor.current?.playing) cursor.current.pause()
    if (saved.key && db.put(saved.key, next)) go(address(id))
  }
  const markHelp = () => {
    if (db.get(helpKey(c)) !== true) db.put(helpKey(c), true)
  }
  const record = () => {
    const attempt = entries.filter((e) => e.revised === draft.revised).length + 1
    if (submitted.current) return
    const snapshot = submit(
      id,
      { ...draft, t: cursor.current?.t ?? draft.t },
      uid(),
      attempt,
      db.get(helpKey(c)) === true,
    )
    if (!db.put('portfolio:' + snapshot.id, snapshot)) throw new Error('The submission was not saved.')
    submitted.current = true
    go(snapshot.route)
  }
  const pageId = (kind: 'note' | 'bookmark') =>
    projectEntryId(id, review?.id, (key) => db.entry<{ route: string }>(kind + ':' + key))
  const pageTitle = review?.title ?? c.title + ' · working draft'
  const opening = (
    <header className="project-heading stack-tight">
      <Tag>
        <span>
          Project {c.number} / {c.revised ? 'Changed conditions' : 'Original brief'}
          <span className={review ? undefined : 'project-status'}>
            {' '}
            / {review ? 'Saved review' : 'Working draft'}
          </span>
        </span>
      </Tag>
      <h1>
        <ProjectTitle c={c} />
      </h1>
      <p className="lead">{c.job}</p>
      {!review && c.revised && draft.origin && originalAvailable && (
        <Link href={address(id, draft.origin.id)}>Read the original decision</Link>
      )}
      {origin && savedAnswers && (
        <div className="stack-tight">
          <p>
            The original settings and answers are saved in this {review ? 'review' : 'draft'}. The separate
            review is unavailable.
          </p>
          <Fold title="Read the saved original answers">
            <div className="stack">
              <small>{settings(base, origin.values)}</small>
              {savedAnswers.map(([part, points, prompt, response]) => (
                <div className="stack-tight" key={part}>
                  <b>
                    {part} · {points}/1
                  </b>
                  <p>{prompt}</p>
                  <blockquote>{response}</blockquote>
                </div>
              ))}
              {!review && baseline?.sourceId !== origin.id && (
                <button
                  className="link"
                  onClick={() => {
                    compare({ revised: false, values: origin.values, sourceId: origin.id })
                    requestAnimationFrame(() => focusSection('project-comparison'))
                  }}
                >
                  Compare with these original settings
                </button>
              )}
            </div>
          </Fold>
        </div>
      )}
      {!review && <DraftNotice saved={saved} />}
    </header>
  )
  return (
    <div className="page flow project-page">
      <div className="between">
        <Back href="/projects">Design projects</Back>
        <div className="row tools">
          <Mark id={pageId('bookmark')} title={pageTitle} />
          <Journal id={pageId('note')} title={pageTitle} />
        </div>
      </div>
      {review && opening}
      {review && (
        <>
          {first && review.id !== first.id && (
            <Link href={compareRoute(id, review.id)}>Compare this design with the first submission</Link>
          )}
          <SavedReview
            run={review}
            originalAssisted={originalAssisted}
            originalAvailable={originalAvailable}
            c={c}
            report={report}
            seen={markHelp}
          />
          {saved.key ? (
            <div className="stack-tight">
              <div className="actions">
                {!c.revised && (
                  <button className="primary" onClick={() => choose(revision(review))}>
                    Try the changed brief <ArrowRight size={17} />
                  </button>
                )}
                <button
                  className="secondary"
                  onClick={() => choose({ ...draft, t: 1, endorsed: false, baseline: preserve(review) })}
                >
                  Edit a copy
                </button>
                <Link href={address(id)}>Return to current draft</Link>
              </div>
              <small>
                Starting a changed brief or editing a copy replaces the working draft. Submitted decisions are
                preserved.
              </small>
            </div>
          ) : (
            <DraftNotice saved={saved} />
          )}
          <Worked c={c} submitted={report} seen={markHelp} />
        </>
      )}
      <Desk
        opening={review ? undefined : opening}
        c={c}
        draft={draft}
        report={report}
        patch={review ? undefined : patch}
        review={review}
        context={context}
        baseline={baseline}
        cursor={cursor}
        recordKey={review ? undefined : (saved.key ?? undefined)}
        point={point}
        compare={compare}
      >
        {entries.length > 0 && (
          <Fold title={'Submitted reviews (' + entries.length + ')'}>
            <div className="stack">
              {entries.map((entry) => (
                <div key={entry.id} className="stack-tight">
                  <Link href={entry.data.route}>{entry.title}</Link>
                  <small>
                    {shortDate(entry.at)} · {entry.summary}
                  </small>
                  {entry.id !== review?.id && (
                    <button
                      className="link"
                      onClick={() => {
                        const run = entry.data
                        compare(preserve(run), run)
                        alert('Comparing with ' + run.title)
                      }}
                    >
                      Use as baseline
                    </button>
                  )}
                </div>
              ))}
            </div>
            <p role="status">{message}</p>
          </Fold>
        )}
        <UnavailableReviews items={unavailable} />
        <div className="stack-tight sub-rule">
          <h3>Related lessons</h3>
          {c.lessons.map(([skill, name]) => (
            <Link key={skill} href={'/lesson/' + skill + '?step=explain'}>
              {name}
            </Link>
          ))}
        </div>
      </Desk>
      {!review && (
        <Statement comparison={context.data} report={report} draft={draft} patch={patch} save={record} />
      )}
      <div className="actions">
        <Link href="/progress">Project shelf</Link>
        <Link href="/projects">All projects</Link>
        {!review && c.revised && (
          <button
            className="link"
            onClick={() => {
              choose(fresh(base))
            }}
          >
            Replace draft with original brief
          </button>
        )}
      </div>
    </div>
  )
}
