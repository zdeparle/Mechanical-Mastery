import { Link, shortDate } from '../core/route'
import { Fold } from '../ui/base'
import type { Unavailable, Workspace } from './portfolio'
import { cases } from './review'

export const reason = {
  edition: 'This copy belongs to a different model edition.',
  inputs: 'The saved settings or answers could not be checked.',
  original: 'The original decision and the copy in the revision disagree.',
}

export function UnavailableReviews({ items }: { items: Unavailable[] }) {
  if (!items.length) return null
  return (
    <div className="stack-tight sub-rule">
      <b>{items.length === 1 ? 'One review unavailable' : items.length + ' reviews unavailable'}</b>
      <p>
        These copies stay in your export without a current grade. Only reviews you can replay count toward
        attempts and comparisons. Check the original device or import a newer, intact copy in Settings.
      </p>
      <Fold title="Check the saved dates">
        {items.map(({ id, project, at, reason: why }) => (
          <p key={id}>
            {shortDate(at)} · {cases[project]().title}. {reason[why]}
          </p>
        ))}
      </Fold>
      <Link href="/settings#data">Export or import work</Link>
    </div>
  )
}

export function DraftNotice({ saved }: { saved: Workspace }) {
  if (!saved.retained) return null
  return (
    <p role="status">
      {!saved.key
        ? 'Neither draft opens in this edition. Both copies are saved. Check the original device or import an intact draft.'
        : saved.retained === 'earlier'
          ? 'Two drafts are saved. The most recent one opens here. Your export includes both.'
          : reason[saved.retained] +
            ' Your edits use a separate draft. The other copy stays in your export.'}{' '}
      <Link href="/settings#data">Export or import work</Link>
    </p>
  )
}
