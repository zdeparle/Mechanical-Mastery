import { newer, type Entry } from '../core/records'
import { openSubmission, readDraft, statement, type Draft, type Origin, type Submission } from './review'
import { draftKey, edition, isProject, validProjectRecord } from './schema'
import type { ProjectKey } from './types'

export type ReviewRow = {
  id: string
  at: number
  title: string
  summary: string
  revised: boolean
  data: Submission
}
export type Unavailable = {
  project: ProjectKey
  id: string
  at: number
  reason: 'edition' | 'inputs' | 'original'
}
export type Portfolio = {
  rows: ReviewRow[]
  unavailable: Unavailable[]
  byId: Map<string, Submission>
}

// The vault replaces the whole Entry on every write, import or cross-tab
// change. Never cache by run ID. Profiles and imported copies can share IDs.
// Cache just a reconstructed submission, without its sample tables or plots.
const checked = new WeakMap<Entry, Submission | null>()
function restore(row: Entry, project: ProjectKey) {
  if (checked.has(row)) return checked.get(row)!
  const run = openSubmission(project, row.value)
  checked.set(row, run)
  return run
}

/** A revision contains enough information to stand on its own. If both
 * records are present they must agree before we attribute the first four
 * points, display a link or report whether the original used assistance.
 */
function agrees(project: ProjectKey, origin: Origin, original: Submission) {
  return (
    original.project === project &&
    original.id === origin.id &&
    !original.draft.revised &&
    (origin.assisted === undefined || origin.assisted === original.assisted) &&
    Object.entries(original.draft.values).every(([k, v]) => origin.values[k] === v) &&
    JSON.stringify(statement(origin.answer)) === JSON.stringify(statement(original.draft))
  )
}

const newest = (a: { at: number; id: string }, b: { at: number; id: string }) =>
  b.at - a.at || (b.id > a.id ? 1 : b.id < a.id ? -1 : 0)

/** Use the same validated, recomputed rows for Progress, the project
 * directory, saved-review links, comparisons and attempt counts. */
export function portfolio(entries: readonly Entry[]): Portfolio {
  const unavailable: Unavailable[] = []
  const verified = new Map<string, { at: number; run: Submission }>()
  for (const entry of entries) {
    const { key, value, at } = entry
    if (!value || !key.startsWith('portfolio:')) continue
    const { project, edition: version } = value as Submission
    if (!isProject(project)) continue
    const run = validProjectRecord(key, value) && version === edition ? restore(entry, project) : null
    if (run) verified.set(run.id, { at, run })
    else
      unavailable.push({
        id: key.slice('portfolio:'.length),
        project,
        at,
        reason: version && version !== edition ? 'edition' : 'inputs',
      })
  }
  const rows: ReviewRow[] = []
  const byId = new Map<string, Submission>()
  for (const { at, run } of verified.values()) {
    const { id, project, title, summary, draft } = run
    const original = draft.origin && verified.get(draft.origin.id)
    if (original && draft.origin && !agrees(project, draft.origin, original.run)) {
      unavailable.push({ id, at, project, reason: 'original' })
      continue
    }
    rows.push({ id, at, title, summary, revised: draft.revised, data: run })
    byId.set(id, run)
  }
  return { rows: rows.sort(newest), unavailable: unavailable.sort(newest), byId }
}

export function archiveRows(id: ProjectKey, all: readonly Entry[]): ReviewRow[] {
  return portfolio(all).rows.filter((row) => row.data.project === id)
}

export function boundaryRun(project: ProjectKey, rows: ReviewRow[], latest = false) {
  const matches = (row: ReviewRow) => row.data.project === project
  const row = latest ? rows.find(matches) : rows.findLast(matches)
  return row?.data ?? null
}

type Version = { entry: Entry; draft: Draft }
export type Workspace = {
  key: string | null
  draft: Draft | null
  retained: 'edition' | 'inputs' | 'original' | 'earlier' | null
}

/** Ordinarily there is only project:<id>. If that slot cannot be read,
 * edits use the edition-specific slot and the other copy remains exportable.
 * Directory, editor and copy actions all resolve the two slots in one place.
 */
export function workspace(
  project: ProjectKey,
  read: (key: string) => Entry | undefined,
  history: Portfolio,
): Workspace {
  let active: Version | undefined
  let empty: string | null = null
  let retained: Workspace['retained'] = null
  for (const key of [draftKey(project), draftKey(project, true)]) {
    const entry = read(key)
    if (!entry || entry.value === null) {
      empty ??= key
      continue
    }
    const draft =
      entry.key === key && validProjectRecord(key, entry.value) ? readDraft(project, entry.value) : null
    if (!draft) {
      const version = (entry.value as Draft).edition
      retained = version && version !== edition ? 'edition' : 'inputs'
      continue
    }
    const original = draft.origin && history.byId.get(draft.origin.id)
    if (original && draft.origin && !agrees(project, draft.origin, original)) {
      retained = 'original'
      continue
    }
    if (active) retained = 'earlier'
    if (!active || newer(entry, active.entry)) active = { entry, draft }
  }
  return { key: active?.entry.key ?? empty, draft: active?.draft ?? null, retained }
}
