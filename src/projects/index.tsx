import { useMemo, useState } from 'react'
import { ArrowRight, Save } from 'lucide-react'
import { Link, go, shortDate, useRoute } from '../core/route'
import { uid, useSaved, useVault, vault } from '../core/vault'
import { useJourney } from '../core/shelf'
import { Action, Back, Fold, Journal, Mark, Tag } from '../ui/base'
import { Desk, SavedReview, Specs, Worked } from './display'
import {
  address,
  cases,
  edition,
  fresh,
  identifier,
  invalidReason,
  isProject,
  openSubmission,
  readDraft,
  revision,
  submit,
  type Draft,
  type Preserved,
  type Submission,
} from './review'
import type { Case, ProjectKey, Report } from './types'

const projects: ProjectKey[] = ['rover', 'ghost', 'cooling']
const skills = { rover: '06-03', ghost: '07-04', cooling: '11-04' }
const helpKey = (c: Case) => 'projectHelp:' + c.id + ':' + Number(c.revised) + ':' + edition
function listSaved(id: ProjectKey) {
  return vault.list<Submission>('portfolio:').flatMap((row) => {
    const saved = row.value
    if (
      !saved ||
      saved.project !== id ||
      !identifier(saved.id) ||
      row.key !== 'portfolio:' + saved.id ||
      saved.edition !== edition ||
      typeof saved.draft?.revised !== 'boolean' ||
      typeof saved.summary !== 'string' ||
      typeof saved.title !== 'string'
    )
      return []
    return [
      { id: saved.id, at: row.at, revised: saved.draft.revised, summary: saved.summary, title: saved.title },
    ]
  })
}

export function Projects({ id }: { id: string }) {
  const { query } = useRoute()
  if (!isProject(id)) return <Directory missing={!!id} />
  const selected = query.get('run')
  return <Station key={id + ':' + (selected ?? '')} id={id} selected={selected} />
}
function Directory({ missing }: { missing: boolean }) {
  const db = useVault()
  return (
    <div className="page flow">
      <Back href="/lab">Workshop</Back>
      <header className="stack-tight">
        <Tag>Three design reviews</Tag>
        <h1>Design projects</h1>
        {missing && <p role="status">That project is unavailable. Choose one of the three current briefs.</p>}
        <p className="lead">
          Make a recommendation for the film crew. Run the test, defend a choice and return to the same machine
          when the brief changes.
        </p>
      </header>
      <div className="flow">
        {projects.map((id) => {
          const c = cases[id](),
            draft = readDraft(id, db.get('project:' + id))
          const rows = listSaved(id)
          return (
            <section className="spread head-rule" key={id}>
              <div className="stack-tight">
                <Tag>Project {c.number}</Tag>
                <h2>{c.title}</h2>
                <p>{c.intro}</p>
                <Action href={address(id)}>
                  {draft ? (draft.revised ? 'Resume revised design' : 'Resume design') : 'Open project'}
                </Action>
              </div>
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
                {rows.length > 0 && (
                  <Link href={address(id, rows[0].id)}>Last review · {shortDate(rows[0].at)}</Link>
                )}
              </div>
            </section>
          )
        })}
      </div>
      <Link href="/progress">Open the project shelf</Link>
    </div>
  )
}

function Statement({
  report,
  draft,
  patch,
  save,
}: {
  report: Report
  draft: Draft
  patch: (d: Partial<Draft>) => void
  save: () => void
}) {
  const [issue, show] = useState('')
  const { test } = report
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
        <h2>Defend your choice</h2>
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
              maxLength={100}
              spellCheck={false}
              autoComplete="off"
              value={draft.numeric}
              onChange={(e) => update({ numeric: e.target.value })}
            />
          </label>
          <small>
            Use {test.unit} or an equivalent unit. A bare number uses {test.unit}. Tolerance ±{test.tolerance}{' '}
            {test.unit}.
          </small>
        </div>
        <div className="stack">
          <h3>Tradeoff</h3>
          <label className="field">
            {test.defend}
            <textarea
              rows={6}
              maxLength={3000}
              value={draft.defense}
              onChange={(e) => update({ defense: e.target.value, endorsed: false })}
            />
          </label>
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
        {issue && <p role="alert">{issue}</p>}
        <small>
          Your draft saves as you work. Each submitted review keeps its own settings, answers and results on the
          project shelf.
        </small>
      </div>
    </form>
  )
}

function Station({ id, selected }: { id: ProjectKey; selected: string | null }) {
  const db = useVault()
  const base = useMemo(() => cases[id](), [id])
  const [raw, save] = useSaved<Draft>('project:' + id, fresh(base))
  const writable = useMemo(() => readDraft(id, raw), [id, raw])
  const saved = selected && identifier(selected) ? db.get('portfolio:' + selected) : undefined
  const review = useMemo(() => openSubmission(id, saved), [id, saved])
  const draft = review?.draft ?? writable ?? fresh(base)
  const c = useMemo(() => (draft.revised ? cases[id](true) : base), [id, base, draft.revised])
  const report = useMemo(() => c.run(draft.values), [c, draft.values])
  const [comparison, setComparison] = useState<Preserved | null | undefined>(undefined)
  const [message, alert] = useState('')
  const entries = listSaved(id)
  const route = address(id, review?.id)
  useJourney({
    id: skills[id],
    name: c.title,
    detail: review
      ? 'Inspect your saved project review'
      : draft.revised
        ? 'Complete the changed brief'
        : 'Continue the design review',
    route,
    minutes: 12,
  })
  if (selected !== null && (!review || review.id !== selected))
    return (
      <div className="page flow">
        <Back href="/projects">Design projects</Back>
        <h1>Review unavailable</h1>
        <p>
          This review is missing from the current profile or belongs to another model version. Your draft is
          unchanged.
        </p>
        <Action href={address(id)}>Open {base.title}</Action>
      </div>
    )
  const patch = (diff: Partial<Draft>) => save((old) => ({ ...(readDraft(id, old) ?? fresh(base)), ...diff }))
  const compare = (v: Preserved | null) => {
    if (review) setComparison(v)
    else patch({ baseline: v })
  }
  const choose = (next: Draft) => {
    save(next)
    go(address(id))
  }
  const record = () => {
    const attempt = entries.filter((e) => e.revised === draft.revised).length + 1
    const snapshot = submit(id, draft, uid(), attempt, db.get(helpKey(c)) === true)
    db.put('portfolio:' + snapshot.id, snapshot)
    go(snapshot.route)
  }
  return (
    <div className="page flow">
      <div className="between">
        <Back href="/projects">Design projects</Back>
        <div className="row tools">
          <Mark id={'project-' + id} title={c.title} />
          <Journal id={'project-' + id} title={c.title} />
        </div>
      </div>
      <header className="rig-head stack-tight">
        <Tag>
          Project {c.number} / {c.revised ? 'Changed conditions' : 'Original brief'} /{' '}
          {review ? 'Saved review' : 'Working draft'}
        </Tag>
        <h1>{c.title}</h1>
        <p className="lead">{c.job}</p>
        {!review && c.revised && draft.origin && (
          <Link href={address(id, draft.origin.id)}>Read the original decision</Link>
        )}
        {!review && !writable && (
          <p role="status">
            The prior draft used different settings. A fresh setup is ready. Saved reviews stay on the shelf.
          </p>
        )}
      </header>
      {review && (
        <>
          <SavedReview run={review} c={c} report={report} />
          <div className="stack-tight">
            <div className="actions">
              {!c.revised && (
                <button className="primary" onClick={() => choose(revision(review))}>
                  Try the changed brief <ArrowRight size={17} />
                </button>
              )}
              <button className="secondary" onClick={() => choose({ ...draft, t: 1, endorsed: false })}>
                Edit a copy
              </button>
              <Link href={address(id)}>Return to current draft</Link>
            </div>
            <small>
              Starting a changed brief or editing a copy replaces the working draft. Submitted decisions are
              preserved.
            </small>
          </div>
          <Worked c={c} seen={() => db.put(helpKey(c), true)} />
        </>
      )}
      <Specs c={c} />
      <Desk
        c={c}
        draft={draft}
        report={report}
        patch={review ? undefined : patch}
        baseline={comparison === undefined ? draft.baseline : comparison}
        compare={compare}
      >
        {entries.length > 0 && (
          <Fold title={'Submitted reviews (' + entries.length + ')'}>
            <div className="stack">
              {entries.map((entry) => (
                <div key={entry.id} className="stack-tight">
                  <Link href={address(id, entry.id)}>{entry.title}</Link>
                  <small>
                    {shortDate(entry.at)} · {entry.summary}
                  </small>
                  {entry.id !== review?.id && (
                    <button
                      className="link"
                      onClick={() => {
                        const run = openSubmission(id, db.get('portfolio:' + entry.id))
                        if (!run) {
                          alert('This review is unavailable in the current version.')
                          return
                        }
                        compare({ values: run.draft.values, revised: run.draft.revised })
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
        <div className="stack-tight sub-rule">
          <h3>Related lessons</h3>
          {c.lessons.map(([skill, name]) => (
            <Link key={skill} href={'/lesson/' + skill + '?step=explain'}>
              {name}
            </Link>
          ))}
        </div>
      </Desk>
      {!review && <Statement report={report} draft={draft} patch={patch} save={record} />}
      <div className="actions">
        <Link href="/progress">Project shelf</Link>
        <Link href="/projects">All projects</Link>
        {!review && c.revised && (
          <button className="link" onClick={() => save(fresh(base))}>
            Replace draft with original brief
          </button>
        )}
      </div>
    </div>
  )
}
