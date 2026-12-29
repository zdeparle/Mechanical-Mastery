import type { Control, Rig, Values } from '../../rigs/types'

// One move is an increment relative to the current setting, including manual
// entries between ticks. All six experiments use decimal control increments.
export function field(r: Rig, key: string): Control {
  const control = r.controls.find((c) => c.key === key)
  if (!control) throw new RangeError('No control ' + key + ' on ' + r.id)
  return control
}

// Keep decimal grid entries on the grid. For a high-precision manual
// input, preserve the increment without rounding a real excess to the cap.
function shifted(from: number, by: number) {
  const places = (x: number) => String(x).split('.')[1]?.length ?? 0
  const unit = 10 ** Math.min(15, Math.max(places(from), places(by)))
  const a = Math.round(from * unit),
    b = Math.round(by * unit)
  const exact = a / unit === from && b / unit === by && [a, b, a + b].every(Number.isSafeInteger)
  return exact ? (a + b) / unit : from + by
}

export function move(r: Rig, v: Values, changes: Values) {
  const next = { ...v }
  for (const [key, ticks] of Object.entries(changes)) {
    if (!ticks) continue
    const c = field(r, key)
    const x = shifted(v[key], ticks * c.step)
    if (x < c.min || x > c.max) return
    next[key] = x
  }
  return next
}

export function neighbor(r: Rig, v: Values, key: string, ticks: number) {
  const candidate = move(r, v, { [key]: ticks }) ?? move(r, v, { [key]: -ticks })
  if (!candidate) throw new RangeError('No neighboring ' + key + ' on ' + r.id)
  return candidate
}
