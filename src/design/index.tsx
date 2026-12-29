import { useMemo, useState } from 'react'
import { go, Link, shortDate, useRoute } from '../core/route'
import type { SavedRun } from '../core/shelf'
import { useSaved, uid, useVault } from '../core/vault'
import { Fold } from '../ui/base'
import { commitReview, reflects, type Pending } from './commit'
import { Select } from '../ui/controls'
import type { Bench } from '../ui/rig'
import { DecisionFields, Checks } from './decision'
import { evaluate } from './evaluate'
import {
  address,
  blank,
  bindDecision,
  draftProposal,
  draftKey,
  chapterLedger,
  inspectSaved,
  questions,
  readDraft,
  type Draft,
  type Review,
  type Saved,
} from './records'
import { Replay } from './replay'
import { OneChange } from './adjustment'
import { controls } from './trial'
import { conditions, transfer } from './conditions'

export function DesignReview({ b }: { b: Bench }) {
  const { rig: r, values: v } = b,
    task = r.challenge!
  const db = useVault(),
    rev = db.snapshot()
  const { query } = useRoute()
  const selected = query.get('design')
  const [twist, choose] = useSaved('twist:' + r.id, false)
  const [draft, setDraft] = useSaved(draftKey(r.id, twist), blank())
  const { edition, candidate } = draftProposal(r, draft, v, twist)
  const ev = useMemo(() => evaluate(r, v, twist, edition, candidate), [r, v, twist, edition, candidate])
  const { notes, answer, checked, complete, stale, supported } = readDraft(draft, v, ev)
  const [last, submitted] = useState<Saved>()
  const [failure, fail] = useState<{ error: string; pending: Pending }>()
  const required = conditions(r, twist)
  const changedSettings = Object.keys(required).some((k) => required[k] !== v[k])
  const readLedger = useMemo(() => chapterLedger(r), [r])
  const { rows, score } = useMemo(
    () => readLedger(db.list<Review>('design:'), db.list<SavedRun>('run:')),
    [readLedger, db, rev],
  )
  const chosen = rows.find((x) => x.record.id === selected)
  const first = rows[0]
  const saved = useMemo(() => (chosen ? inspectSaved(r, chosen) : undefined), [chosen, r])
  const earliest = useMemo(
    () => (first && selected ? inspectSaved(r, first) : undefined),
    [first, selected, r],
  )
  const at = query.get('at')
  const moment =
    at && Number.isFinite(Number(at)) && Number(at) >= 0 && Number(at) <= 1
      ? Number(at)
      : (saved?.evaluation.moment.at ?? 1)
  const examples = () => {
    // The existing worked note contains both briefs, so both drafts should
    // distinguish later supported submissions from the pre-example attempt.
    for (const next of [false, true]) {
      const key = draftKey(r.id, next)
      const current = db.get<Draft>(key) ?? blank()
      if (!current.supported) db.put(key, { ...current, supported: true })
    }
  }

  function save() {
    b.playback.pause()
    const name = task.title + (twist ? ' · revised' : ' · initial')
    const result = commitReview(db, ev, draft, r.id, name, uid, failure?.pending)
    if ('error' in result) {
      submitted(undefined)
      fail(result)
      return
    }
    fail(undefined)
    submitted(result.saved)
    if (!supported && Object.values(answer).some(Boolean)) setDraft((old) => ({ ...old, supported: true }))
  }

  function copy(target: Saved) {
    choose(target.record.twist)
    b.apply(target.values)
    go('/challenge/' + r.id)
  }

  return (
    <section className="head-rule flow">
      {selected &&
        (saved && earliest ? (
          <Replay
            key={selected}
            saved={saved}
            first={earliest}
            rig={r}
            at={moment}
            copy={() => copy(saved)}
          />
        ) : (
          <section className="stack">
            <h3 id="design-replay" tabIndex={-1}>
              Saved review unavailable
            </h3>
            <p id="design-comparison" tabIndex={-1}>
              This design is missing or incomplete on this desk. Your working settings are unchanged.
            </p>
            <Link href="/progress">Check the project shelf</Link>
          </section>
        ))}
      <div className="stack">
        <div className="between">
          <h2 id="working-design" tabIndex={-1}>
            Design review
          </h2>
          <Select
            label="Requirement"
            value={Number(twist)}
            options={[
              [0, 'Brief'],
              [1, 'Changed requirement'],
            ]}
            set={(x) => {
              choose(!!x)
              submitted(undefined)
              fail(undefined)
            }}
          />
        </div>
        {selected && <p>You’re back at the working setup. Editing it leaves the saved submission intact.</p>}
        <p className="lead">{twist ? task.twist : task.brief}</p>
        {twist && (
          <Fold title="Original requirements">
            <p>{task.brief}</p>
            <small>Keep the original conditions unless the changed requirement replaces them.</small>
          </Fold>
        )}
        {changedSettings && (
          <div className="stack-tight">
            <p className="caption">Specified settings · {controls(r, required)}</p>
            <div className="actions">
              <button type="button" className="secondary" onClick={() => b.apply(transfer(r, v, twist))}>
                Apply required settings
              </button>
              <small>Your design choices stay in place.</small>
            </div>
          </div>
        )}
        <p>
          Each brief you meet earns one point. For the third, use a design that passes and support
          your recommendation with a calculation and a test. The lab checks the whole run, even when
          you pause it.
        </p>
        <p className="caption">
          Briefs met · {+score.original + +score.revised}/2.{' '}
          {score.tradeoff ? 'Tradeoff justified.' : 'Tradeoff still to justify.'} Total {score.points}/3.
        </p>
      </div>

      <OneChange b={b} revised={twist} draft={draft} setDraft={setDraft} />
      {ev.edition === 1 && (
        <p className="caption">
          This draft keeps the proposal you first saw. Changing a setting starts a new comparison.
        </p>
      )}
      <DecisionFields
        rig={r}
        ev={ev}
        answer={answer}
        set={(value) => setDraft((old) => bindDecision(old, ev, value))}
      />
      {stale && (
        <p className="inkline">
          The settings changed. Return to the earlier settings to see those answers, or make a fresh
          recommendation here.
        </p>
      )}
      <div className="stack">
        <h3>Defend your design</h3>
        <p>
          Record the reasoning you would take to a review. A person can judge it separately from the three
          evidence checks.
        </p>
        <div className="review-questions">
          {questions.map(([k, p]) => (
            <label key={k} className="field">
              {p}
              <textarea
                rows={3}
                maxLength={1500}
                value={notes[k]}
                onChange={(e) => {
                  const value = e.currentTarget.value
                  setDraft((old) => ({ ...old, [k]: value, checked: false }))
                }}
              />
            </label>
          ))}
        </div>
        <small>
          {supported
            ? 'This brief has feedback or examples available.'
            : 'Your first recommendation is still open.'}{' '}
          You can save a failed or unfinished trial.
        </small>
        <div className="actions">
          <button type="button" className="primary" onClick={save}>
            Test & save design
          </button>
          <Link href="/progress">View project shelf</Link>
        </div>
        {failure && <p role="alert">{failure.error}</p>}
        {last &&
          last.record.twist === twist &&
          (reflects(last, draft, ev) ? (
            <>
              <p role="status" className="inkline">
                {last.evaluation.a.feasible ? 'Meets the constraints. ' : 'Revise the design. '}
                {last.evaluation.a.reason} The run and your notes are on the shelf.
              </p>
              <div className="actions">
                <Link href={address(last.record)}>Replay this submission</Link>
                <Link href={address(last.record, true)}>Compare this submission with the first design</Link>
              </div>
              <Checks ev={last.evaluation} score={last.assessment!} rig={r} />
              {last.assessment!.answer.choice && (
                <div className="actions">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => {
                      b.apply(ev.b.values, 1, { baseline: v, baselineTitle: 'Previous design A' })
                      const heading = document.getElementById('working-design')
                      heading?.focus({ preventScroll: true })
                      heading?.scrollIntoView({ block: 'start' })
                    }}
                  >
                    Try B and keep A as a baseline
                  </button>
                  <small>The next comparison uses B as your starting design.</small>
                </div>
              )}
            </>
          ) : (
            <p>
              The draft has changed. Save it to check the new design or{' '}
              <Link href={address(last.record)}>inspect your previous submission</Link>.
            </p>
          ))}
      </div>
      <Fold title="Review criteria and example designs" whenOpened={examples}>
        <div className="stack">
          <p>{task.review}</p>
          <p>
            <b>Initial</b> · {controls(r, task.answer)}
          </p>
          <p>
            <b>Revised</b> · {controls(r, task.alternate)}
          </p>
          <p>{task.tradeoff}</p>
          <label className="row">
            <input
              type="checkbox"
              disabled={!complete}
              checked={checked}
              onChange={(e) => {
                const value = e.currentTarget.checked
                setDraft((old) => bindDecision(old, ev, answer, value))
              }}
            />
            My explanation compares at least two designs, cites evidence and identifies a test that could
            overturn my decision.
          </label>
          <small>
            {complete
              ? 'Self-review is saved with your next submission. It does not change the numerical score.'
              : 'Fill in each part of the review before checking your reasoning.'}
          </small>
        </div>
      </Fold>
      {rows.length > 0 && (
        <Fold title={'Review history (' + rows.length + ')'}>
          <div className="stack">
            {rows.toReversed().map(({ record: d, at }, i) => (
              <div className="stack-tight" key={d.id}>
                <b className="break-word">
                  {d.title} · {rows.length - i}
                </b>
                <small>
                  {shortDate(at)} · When saved · {d.passed ? 'Meets the brief' : 'Needs revision'}
                </small>
                <div className="actions">
                  <Link href={address(d)}>Inspect review</Link>
                  <Link href={address(d, true)}>Compare with first</Link>
                </div>
              </div>
            ))}
          </div>
        </Fold>
      )}
    </section>
  )
}
