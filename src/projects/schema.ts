import type { ProjectKey } from './types'

/** Data accepted by local storage, transfer and sync. Keep this module free of
 * executable dependencies. Only the project reader knows the physical limits,
 * question units and scoring rules of the active edition.
 */
export const edition = 'studio-1'
const required: Record<ProjectKey, string[]> = {
  rover: ['section'],
  ghost: ['fitHz', 'fitZ', 'mass', 'stiffness', 'profile', 'delay', 'probe'],
  cooling: ['repair', 'speed', 'testW', 'testAmbient'],
}
export const isProject = (x: unknown): x is ProjectKey => typeof x === 'string' && Object.hasOwn(required, x)
export const identifier = (x: unknown): x is string =>
  typeof x === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(x)
export const address = (project: ProjectKey, id = '') => '/projects/' + project + (id ? '?run=' + id : '')
export const draftKey = (project: ProjectKey, separate = false) =>
  'project:' + project + (separate ? ':' + edition : '')

type Dict = Record<string, unknown>
const record = (x: unknown): x is Dict => !!x && typeof x === 'object' && !Array.isArray(x)
const text = (x: unknown, max = 20000): x is string => typeof x === 'string' && x.length <= max
const savedEdition = (v: unknown) => text(v, 80) && /^[a-zA-Z0-9_.-]+$/.test(v)
const settings = (x: unknown): x is Dict =>
  record(x) && Object.keys(x).length <= 40 && Object.values(x).every(Number.isFinite)
const inputs = (project: ProjectKey, v: unknown) =>
  settings(v) && required[project].every((k) => Object.hasOwn(v, k))

function answer(x: unknown, submitted: boolean) {
  return (
    record(x) &&
    typeof x.choice === 'number' &&
    Number.isInteger(x.choice) &&
    x.choice >= (submitted ? 0 : -1) &&
    x.choice < 3 &&
    text(x.numeric, 100) &&
    (!submitted || !!x.numeric.trim()) &&
    text(x.defense, 3000) &&
    typeof x.endorsed === 'boolean'
  )
}

export function draftShape(project: ProjectKey, x: unknown, submission?: string) {
  if (
    !record(x) ||
    x.edition !== edition ||
    typeof x.revised !== 'boolean' ||
    !answer(x, !!submission) ||
    !inputs(project, x.values) ||
    typeof x.t !== 'number' ||
    !(x.t >= 0 && x.t <= 1)
  )
    return false
  const b = x.baseline
  if (b != null) {
    if (!record(b) || typeof b.revised !== 'boolean' || !inputs(project, b.values)) return false
    if (b.sourceId !== undefined && (!identifier(b.sourceId) || b.sourceId === submission)) return false
  }
  const origin = x.origin
  if (!x.revised) return origin == null
  return (
    record(origin) &&
    identifier(origin.id) &&
    origin.id !== submission &&
    (origin.assisted === undefined || typeof origin.assisted === 'boolean') &&
    inputs(project, origin.values) &&
    answer(origin.answer, true)
  )
}

/** A different edition may have a different set of controls. Retain its
 * original envelope for export, without presenting it as a current result.
 */
export function validProjectRecord(key: string, value: unknown) {
  const [type, id] = key.split(':')
  if (type === 'project') {
    if (!isProject(id) || (key !== draftKey(id) && key !== draftKey(id, true))) return false
    if (value === null) return true
    if (!record(value) || !savedEdition(value.edition)) return false
    if (value.edition === edition) return draftShape(id, value)
    return (
      key === draftKey(id) &&
      settings(value.values) &&
      typeof value.revised === 'boolean' &&
      typeof value.t === 'number' &&
      value.t >= 0 &&
      value.t <= 1 &&
      text(value.defense) &&
      text(value.numeric)
    )
  }
  if (type !== 'portfolio' || !identifier(id) || key !== 'portfolio:' + id) return false
  if (value === null) return true
  if (
    !record(value) ||
    value.id !== id ||
    !isProject(value.project) ||
    value.route !== address(value.project, id) ||
    !savedEdition(value.edition) ||
    !text(value.title) ||
    !text(value.summary) ||
    !record(value.draft) ||
    !record(value.score) ||
    typeof value.pass !== 'boolean'
  )
    return false
  if (value.edition !== edition) return true
  return (
    typeof value.assisted === 'boolean' &&
    Number.isSafeInteger(value.attempt) &&
    Number(value.attempt) > 0 &&
    draftShape(value.project, value.draft, id)
  )
}
