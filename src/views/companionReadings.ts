import type { Control, Metric, Rig, Values } from '../rigs/types'
import { readable } from '../rigs/format'
import { restricted } from '../core/take'
import { validPayload } from '../core/payload'
import type { Figure } from './companionState'

export const variableSection = (id: string, v: Values) => id === '06-03' && Number.isFinite(v.height)
export const replayPosition = (fraction: number) => readable(fraction * 100, 3) + '%'

function measure(m: Metric) {
  return readable(m.value, m.digits) + (m.unit ? ' ' + m.unit : '')
}
function setting(c: Control, value: number) {
  return c.options?.[value] ?? String(value).replace(/^-/, '−') + (c.unit ? ' ' + c.unit : '')
}
function omitted(id: string, key: string) {
  if (id === '10-03' && key === 'f') return 'Undefined at rest'
  if ((id === '07-03' && key === 'fit') || (id === '11-04' && key === 'error')) return 'Reference off'
  return 'Unavailable'
}

/** The bracket case varies the rectangle at fixed area. The regular rail solver
 * offers just two orientations and would silently discard a depth setting. */
export function depthReadings(figure: Figure, values: Values) {
  const h = values.height
  if (!(h >= 6 && h <= 24)) return
  return { example: restricted(figure.preset.height), trial: restricted(h) }
}

/** Each cell owns its unit and precision. An encoder can change units while
 * keeping its metric key. A fit or hydraulic factor may only exist on one run. */
export function compareReadings(r: Rig, figure: Figure, values: Values, fraction: number, align = false) {
  if (variableSection(r.id, figure.preset)) return
  if (!(fraction >= 0 && fraction <= 1)) return
  const sample = (label: string, input: Values, t: number) => {
    const v = r.normalize(input)
    return { label, v, t, result: r.solve(v, t) }
  }
  // An old run can have fewer controls. Unknown or out-of-bounds settings
  // cannot safely be replayed, even if defaults would still solve.
  if (Object.keys(values).some((key) => !Object.hasOwn(r.defaults, key))) return
  let trial: ReturnType<typeof sample>
  try {
    trial = sample('Your run', values, fraction)
  } catch (error) {
    if (error instanceof RangeError) return
    throw error
  }
  const instant = figure.fraction ?? 1
  const t = align ? fraction : instant
  const pair = figure.comparison
  const example = sample(pair?.first ?? 'Example', figure.preset, t)
  const runs = [example]
  if (pair) runs.push(sample(pair.second, pair.preset, t))
  runs.push(trial)
  const metrics = new Map<string, Metric>()
  for (const run of runs) {
    for (const m of run.result.metrics) if (!metrics.has(m.key)) metrics.set(m.key, m)
  }
  const rows = Array.from(metrics.values(), ({ key, label }) => ({
    key,
    label,
    cells: runs.map((run) => {
      const cell = run.result.metrics.find((m) => m.key === key)
      return cell ? measure(cell) : omitted(r.id, key)
    }),
  }))
  const controls = r.controls
    .filter((c) => runs.some((run) => run.v[c.key] !== example.v[c.key]))
    .map((c) => ({
      key: c.key,
      label: c.label,
      cells: runs.map((run) => setting(c, run.v[c.key])),
    }))
  return {
    rows,
    controls,
    runs,
    trial,
    mismatch: Math.abs(instant - fraction) > 1e-10,
    changed: r.controls.filter((c) => trial.v[c.key] !== example.v[c.key]),
  }
}

/** A generic scene can be an adjustable depth, a camera setup or a full bench.
 * Reject a wrong kind of draft before passing it to a numeric control. */
export function validInputs(r: Rig, raw: unknown, complete = false): raw is Values {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false
  const keys = Object.keys(raw)
  if (!keys.length || keys.some((k) => !Object.hasOwn(r.defaults, k))) return false
  if (complete && keys.length !== r.controls.length) return false
  try {
    r.normalize(raw as Values)
    return true
  } catch {
    return false
  }
}
export function usableScene(r: Rig, figure: Figure, raw: unknown): boolean {
  if (variableSection(r.id, figure.preset)) return typeof raw === 'number' && raw >= 6 && raw <= 24
  if (r.id === '06-03' && figure.camera === 'studio') return validInputs(r, raw, true)
  if (!validPayload('lab:' + r.id, raw)) return false
  const data = raw as { values: unknown; baseline: unknown }
  return validInputs(r, data.values) && (!data.baseline || validInputs(r, data.baseline))
}
