import { Link, readable } from '../core/route'
import { Fold } from '../ui/base'
import { compareRoute, preserve, type compareDesign } from './comparison'
import { Data, settings } from './readouts'
import { type Draft, type Preserved, type Submission } from './review'
import type { Case } from './types'

export type Comparison = {
  first: Submission | null
  latest: Submission | null
  reference: Submission | null
  originalAvailable: boolean
  missing: boolean
  data: ReturnType<typeof compareDesign> | null
}

function progression(first: Submission, current: Submission, c: Case) {
  if (first.draft.revised !== current.draft.revised) {
    const previous = first.score.feasible ? 'met its physical limits' : 'missed a physical limit'
    const now = current.score.feasible ? 'meets its own limits' : 'misses a limit'
    return `The baseline ${previous}. This design ${now}. The two tests used different conditions. Use the middle column to separate the effect of those conditions from your choices.`
  }
  if (!first.score.feasible && current.score.feasible)
    return 'Your earlier design missed a physical limit. This one clears every limit under the same conditions.'
  if (first.score.feasible && !current.score.feasible)
    return 'The baseline cleared the physical limits. Which change used the remaining margin?'
  if (c.id !== 'ghost' && first.score.feasible && !first.pass && current.pass)
    return 'Both designs pass the physical checks. This one also reaches the minimum.'
  return 'Read the two decisions against the same brief. Evidence for the calculation and design is separate from your own assessment of the tradeoff.'
}

export function ComparisonPanel({
  c,
  draft,
  baseline,
  compare,
  context,
  review,
}: {
  c: Case
  draft: Draft
  baseline: Preserved | null
  compare: (baseline: Preserved | null, run?: Submission) => void
  context: Comparison
  review?: Submission | null
}) {
  const { first, latest, reference, missing, data } = context
  const firstIsCurrent = first && review?.id === first.id
  return (
    <section className="stack-tight sub-rule" style={{ width: '100%' }} aria-labelledby="project-comparison">
      <h3 id="project-comparison" tabIndex={-1}>
        Compare designs
      </h3>
      {missing && (
        <p role="status">
          That comparison is unavailable on this desk. The submitted work and current settings are unchanged.
        </p>
      )}
      {firstIsCurrent &&
        !baseline &&
        (latest && first.id !== latest.id ? (
          <Link href={compareRoute(c.id, latest.id)}>Compare the first and latest reviews</Link>
        ) : (
          <p>
            This is your first submission available here. Choose Edit a copy to test a second design against
            it.
          </p>
        ))}
      {baseline && data && (
        <>
          <p>
            <b>Baseline · {baseline.revised ? 'Revised' : 'Original'} brief</b>
            {reference && (
              <>
                {' '}
                · {reference.id === first?.id ? 'First submission · ' : ''}
                <Link href={reference.route}>Attempt {reference.attempt}</Link>
              </>
            )}
          </p>
          <small>{settings(c, baseline.values)}</small>
          {baseline.sourceId && !reference && (
            <small>The saved settings can still be compared. The matching review is unavailable.</small>
          )}
          <p>
            <b>Current · {c.revised ? 'Revised' : 'Original'} brief</b> ·{' '}
            {review ? 'Attempt ' + review.attempt : 'Working draft'}
          </p>
          <small>{settings(c, draft.values)}</small>
          <Data table={data.data} />
          {data.change && <p>{data.change}</p>}
          <p>{data.result}</p>
          {reference && review && (
            <>
              <p>{progression(reference, review, c)}</p>
              <Fold title="Compare the reasoning">
                {[reference, review].map((run, i) => (
                  <div className="stack-tight" key={run.id}>
                    <h4>
                      {i ? 'Current' : 'Baseline'} · {run.draft.revised ? 'Revised' : 'Original'} brief
                    </h4>
                    <p>
                      Model {+run.score.model}/1 · Calculation {+run.score.numerical}/1 · Design{' '}
                      {readable(run.score.design, 1)}/1 · Self-assessment {+run.score.written}/1
                    </p>
                    <p>{run.draft.defense.trim() || 'No tradeoff recorded.'}</p>
                  </div>
                ))}
                <small>
                  Each row is scored out of four for its own brief. Only the linked original supplies the
                  first four points in a combined project score.
                </small>
              </Fold>
            </>
          )}
          <small>The replay pairs the baseline and current design at matching physical times.</small>
        </>
      )}
      <div className="actions">
        {!review && (
          <button className="secondary" onClick={() => compare({ revised: c.revised, values: draft.values })}>
            {baseline ? 'Replace baseline' : 'Keep as baseline'}
          </button>
        )}
        {first && !firstIsCurrent && reference?.id !== first.id && (
          <button className="link" onClick={() => compare(preserve(first), first)}>
            Compare with first submission
          </button>
        )}
        {baseline && (
          <button className="link" onClick={() => compare(null)}>
            Clear comparison
          </button>
        )}
      </div>
      {!baseline && !review && (
        <small>Keep these settings, change one control and compare the resulting measurements.</small>
      )}
      {review &&
        context.originalAvailable &&
        draft.origin &&
        draft.origin.id !== first?.id &&
        reference?.id !== draft.origin.id && (
          <Link href={compareRoute(c.id, review.id, draft.origin.id)}>Compare with the linked original</Link>
        )}
    </section>
  )
}
