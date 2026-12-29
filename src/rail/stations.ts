import { floorLimit, lens } from '../core/take'
import { parseQuantity } from '../bank/units'
import { digits } from '../rigs/format'

/** Standard one-metre rail. Stations and deflections on the bench are mm. */
export function survey(edge: boolean, carriage: number, probe: number) {
  if (typeof edge !== 'boolean' || ![carriage, probe].every((x) => Number.isFinite(x) && x >= 0 && x <= 1000))
    throw RangeError('Pick two positions on the one-meter rail.')
  const model = lens(edge, carriage / 1000)
  const stationary = model.maximumStation()
  const place = stationary === null ? null : 1000 * stationary
  const peak = stationary === null ? 0 : Math.max(model.sag, model.deflection(stationary))
  const reading = model.deflection(probe / 1000)
  const cameraExceeded = model.sag > floorLimit
  const spanExceeded = peak > floorLimit
  return { carriage, probe, edge, model, place, peak, reading, cameraExceeded, spanExceeded }
}

export function thresholds(edge: boolean) {
  // By reflection use distance from the nearer support. Both a²(L−a)²
  // and a(L²−a²)^(3/2) increase from 0 to L/2. Bisect only this branch.
  function boundary(channel: 'cameraExceeded' | 'spanExceeded') {
    const exceeds = (mark: number) => survey(edge, mark, 0)[channel]
    if (!exceeds(500)) return { limit: 500, last: 500, all: true }
    let lo = 0,
      hi = 500
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2
      if (exceeds(mid)) hi = mid
      else lo = mid
    }
    const rounded = Math.round(lo)
    return { limit: lo, last: exceeds(rounded) ? rounded - 1 : rounded, all: false }
  }
  return { camera: boundary('cameraExceeded'), scan: boundary('spanExceeded') }
}

export type Alarm = 'both' | 'neither' | 'camera' | 'span' | 'unsure' | ''
export const alarms: [Alarm, string][] = [
  ['neither', 'Neither instrument'],
  ['camera', 'Only the camera gauge'],
  ['span', 'Only the full-span scanner'],
  ['both', 'Both instruments'],
  ['unsure', 'I don’t know yet'],
]
export function alarmFeedback(value: Alarm) {
  if (value === 'neither')
    return 'The camera does stay within the limit. A scanner checks more than that one position. Try the dial near the middle of the span.'
  if (value === 'camera')
    return 'The scan includes the point under the camera. A camera alarm would have to trigger the scanner as well. Compare the readings.'
  if (value === 'both')
    return 'Which reading travels with the camera? The 0.50 mm limit is the same for both devices. Their measuring positions can differ.'
  if (value === 'span')
    return 'Only the scanner triggers. The camera sits near the pin while a longer piece of rail curves away to the right.'
  return 'Start with the probe under the camera. Then move just the probe toward B. Watch the reading rise and fall.'
}
export const alarmNames = (r: ReturnType<typeof survey>) =>
  r.cameraExceeded
    ? 'Both instruments trigger.'
    : r.spanExceeded
      ? 'Only the scanner triggers.'
      : 'Neither instrument triggers.'

export type Spot = { carriage: number; probe: number; edge: boolean }
export const initialSpot: Spot = { edge: false, carriage: 100, probe: 100 }
export type SurveyDraft = {
  version: 1
  prediction: Alarm
  opened: boolean
  spot: Spot
  baseline: Spot | null
  mark: string
  checked: boolean
}
export const freshSurvey: SurveyDraft = {
  version: 1,
  prediction: '',
  opened: false,
  spot: initialSpot,
  baseline: null,
  mark: '',
  checked: false,
}

export const bounds = thresholds(false)
export function checkPark(text: string) {
  const value = parseQuantity(text, 'mm')
  if ('error' in value) return { correct: false, message: value.error }
  const x = Math.round(value.value)
  if (x < 0 || x > 500 || Math.abs(x - value.value) > 1e-9)
    return { correct: false, message: 'Choose a whole millimeter mark from 0 to 500 mm.' }
  if (x === bounds.scan.last) {
    const next = survey(false, x + 1, 0)
    return {
      correct: true,
      message:
        'At ' +
        x +
        ' mm the scanner sees ' +
        digits(survey(false, x, 0).peak, 5) +
        ' mm. At ' +
        (x + 1) +
        ' mm it sees ' +
        digits(next.peak, 5) +
        ' mm. Only the first mark meets the limit.',
    }
  }
  const trial = survey(false, x, 0)
  if (!trial.spanExceeded)
    return {
      correct: false,
      message:
        'Both instruments stay quiet there. Try a mark closer to the center. Check the mark immediately after yours too.',
    }
  return {
    correct: false,
    message: trial.cameraExceeded
      ? 'Even the camera gauge reads ' + digits(trial.model.sag, 4) + ' mm at that mark. Move toward A.'
      : 'The camera stays within tolerance, but the scanner reads ' +
        digits(trial.peak, 4) +
        ' mm. Move a little closer to A.',
  }
}
