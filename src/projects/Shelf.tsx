import { ArrowRight } from 'lucide-react'
import type { Entry } from '../core/records'
import { Link, readable, shortDate } from '../core/route'
import { UnavailableReviews } from './availability'
import { compareRoute } from './comparison'
import { portfolio } from './portfolio'
import type { Submission } from './review'
import { replayRoute } from './timeline'
import type { ProjectKey } from './types'

function decision(run: Submission) {
  if (!run.score.feasible) return 'A limit was missed'
  if (run.project === 'ghost') return 'All limits met'
  if (run.project === 'rover')
    return run.score.optimized ? 'Lightest passing rail' : 'Within limits with extra mass'
  return run.score.optimized ? 'Lowest passing fan power' : 'Within limits with extra fan power'
}

/** Progress loads this module only for a profile with saved project reviews. */
export function PortfolioShelf({ entries }: { entries: Entry[] }) {
  const { rows, unavailable } = portfolio(entries)
  const range = new Map<ProjectKey, { first: string; latest: string }>()
  for (const { data: run } of rows) {
    const pair = range.get(run.project)
    if (pair) pair.first = run.id
    else range.set(run.project, { first: run.id, latest: run.id })
  }
  return (
    <>
      {rows.length > 0 && (
        <p className="caption">
          The design earns up to one point on each brief. The review also counts the model, calculation and
          self-assessed tradeoff. A changed brief adds up to one point to the original review.
        </p>
      )}
      {rows.map(({ data: run, at }) => {
        const { first, latest } = range.get(run.project)!
        return (
          <article key={run.id} aria-label={run.title} className="stack-tight">
            <Link className="ruled-row" href={run.route}>
              <span>
                {run.title}
                <small>
                  {shortDate(at)} · {run.summary}
                </small>
                <small>
                  Design · {run.score.design} / 1 · {decision(run)}
                </small>
                <small>
                  Review · {readable(run.total, 3)} / {run.original ? 5 : 4} points
                </small>
                {run.original && (
                  <small>
                    Original · {run.original.points} / 4 · Adaptation · {readable(run.adapt, 3)} / 1
                  </small>
                )}
                {run.assisted && <small>Worked help used on this brief</small>}
              </span>
              <ArrowRight size={18} />
            </Link>
            <div className="actions">
              <Link className="link" href={replayRoute(run)}>
                Replay the decision
              </Link>
              {first !== run.id ? (
                <Link className="link" href={compareRoute(run.project, run.id)}>
                  Compare with the first design
                </Link>
              ) : latest !== run.id ? (
                <Link className="link" href={compareRoute(run.project, latest, run.id)}>
                  Compare the first and latest reviews
                </Link>
              ) : (
                <Link className="link" href={compareRoute(run.project, run.id)}>
                  How to compare a second design
                </Link>
              )}
            </div>
          </article>
        )
      })}
      <UnavailableReviews items={unavailable} />
    </>
  )
}
