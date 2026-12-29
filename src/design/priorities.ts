import type { Trial } from './trial'

/** The hard brief is checked first, against every requirement. The following
 * priorities rank two passing designs only. A tie is allowed at the explicitly
 * stated resolution. The other reading quantifies what the preference costs. */
export type Reading = {
  label: string
  unit: string
  places: number
  at: (trial: Trial) => number
}
export type Priority = {
  instruction: string
  criterion: Reading
  other: Reading
  higher: boolean
  explanation: string
}

function read(label: string, unit: string, places: number, pick: string | Reading['at']): Reading {
  return { label, unit, places, at: typeof pick === 'string' ? (x) => x.read(pick) : pick }
}
const key = (name: string) => (x: Trial) => x.values[name]
const late = read('Room for a later catch', 'mm', 1, (x) => 100 + 1000 * x.read('miss'))
const early = read('Room for an earlier catch', 'mm', 1, (x) => 100 - 1000 * x.read('miss'))
const peakSpeed = read('Peak speed', 'm/s', 3, 'peak')
const slope = read('Largest ramp magnitude', 'm/s²', 3, 'acceleration')
const peakForce = read('Braking peak', 'N', 2, 'peak')
const stroke = read('Stroke', 'mm', 1, (x) => 1000 * x.read('stroke'))
const reach = read('Lamp reach', 'm', 3, key('position'))
const onset = read('First limiting push', 'N', 1, (x) => Math.min(x.read('slide'), x.read('tip')))
const mass = read('Shaft mass', 'kg', 3, 'mass')
const lag = read('Coupling lag', '°', 3, 'twist')
const depth = read('Section height', 'mm', 1, key('height'))
const capacity = read('Weak-axis threshold', 'kN', 3, 'critical')
const residual = read('Residual bound', 'µm', 2, (x) => 1000 * x.read('residual'))
const cycle = read('Command time', 'ms', 2, 'duration')
const clamp = read('Minimum clamp', 'kN', 3, 'clamp')
const stress = read('Highest tensile stress', 'MPa', 1, 'peak')
const pressure = read('Peak absolute pressure', 'kPa', 2, 'peak')
const work = read('Work per cycle', 'J', 2, 'cycle')
const watts = read('Pump input', 'W', 2, 'power')
const cooler = read('Smaller cooler surplus', 'L/min', 3, (x) => Math.min(x.read('A') - 6, x.read('B') - 4))
const film = read('Convection coefficient', 'W/(m²·K)', 1, key('h'))
// A gap is the small difference of two lengths near 40 mm. Suppress the
// subtraction noise at a half-tick in the *ranking* only. The unchanged
// production gap is still used for feasibility and numerical answers.
const gap = (name: string) => (x: Trial) => Number(x.read(name).toFixed(12))
const low = read('Smallest service gap', 'mm', 4, gap('min'))
const high = read('Largest service gap', 'mm', 4, gap('max'))

function prefer(
  instruction: string,
  criterion: Reading,
  higher: boolean,
  other: Reading,
  explanation: string,
): Priority {
  return { instruction, criterion, higher, other, explanation }
}

export const priorities: Record<string, [Priority, Priority]> = {
  '01-04': [
    prefer(
      'Allow for a sticky gate. Which setting leaves more room for a late release?',
      late,
      true,
      early,
      'On the return, a delay carries the tray left. Starting farther right buys time before it reaches 2.65 m and leaves less room for an early release.',
    ),
    prefer(
      'At the higher chute, leave as much room as possible for an early release.',
      early,
      true,
      late,
      'At the higher chute a premature drop can land while the tray is still to the right. A smaller tray position gives more room before the 2.85 m edge.',
    ),
  ],
  '02-04': [
    prefer(
      'Choose the lower peak speed to leave room below the speed cap.',
      peakSpeed,
      false,
      slope,
      'Moving area away from the middle marker can lower peak speed. Check both end ramps, since each must reach a marker from rest or return to rest.',
    ),
    prefer(
      'For the shorter take, reduce the largest acceleration magnitude on any of the four ramps.',
      slope,
      false,
      peakSpeed,
      'Dividing each velocity change by the shorter interval gives the four slopes. A taller middle marker can ease the end ramps without losing travel.',
    ),
  ],
  '03-04': [
    prefer(
      'Protect the instrument by minimizing peak braking force.',
      peakForce,
      false,
      stroke,
      'For a fixed pulse shape, a longer stop spreads the same impulse over more time. The peak falls and the sled uses more track.',
    ),
    prefer(
      'Save buffer space with a shorter stroke. The brake still has to start and finish at zero force.',
      stroke,
      false,
      peakForce,
      'With a symmetric pulse the average speed is half the starting speed. At 2 m/s, trimming 0.01 s saves 10 mm of stroke. For the same shape the peak rises.',
    ),
  ],
  '04-04': [
    prefer(
      'Bring the lamp as far toward the front row as the stand allows.',
      reach,
      true,
      read('Lift threshold', 'N', 3, 'tip'),
      'Moving right reduces the lamp’s stabilizing moment. The sliding threshold stays fixed, so a smaller lift threshold may leave the first failure unchanged.',
    ),
    prefer(
      'Which reach lets the higher deck take a larger push before the first slip or lift?',
      onset,
      true,
      reach,
      'The reserve ends at the smaller threshold. Grip raises the sliding threshold while height magnifies the overturning moment.',
    ),
  ],
  '05-04': [
    prefer(
      'Choose the lighter shaft.',
      mass,
      false,
      lag,
      'At a fixed bore fraction, mass scales with the square of the outside diameter. Torsional stiffness scales with its fourth power, so a small mass saving can cost considerable lag.',
    ),
    prefer(
      'Keep the two index marks close together by minimizing angular lag.',
      lag,
      false,
      mass,
      'For the same torque and span, increasing polar moment reduces lag. A larger section at the same bore fraction also adds mass.',
    ),
  ],
  '06-04': [
    prefer(
      'Choose the smaller section height for a shallow slot. There is room to spare across the width.',
      depth,
      false,
      capacity,
      'Width increases as height falls. Flattening an already shallow section costs weak-axis capacity even though the area stays constant.',
    ),
    prefer(
      'Without the guide, maximize the critical load in the weaker direction.',
      capacity,
      true,
      depth,
      'Check both directions. A square maximizes the smaller section dimension at fixed area. Extra depth beyond the square reduces the width that resists the other mode.',
    ),
  ],
  '07-04': [
    prefer(
      'Finish the corner command in the least time the vibration limits allow.',
      cycle,
      false,
      residual,
      'A shorter delay trims the command time. It may move the second impulse away from the phase that cancels the first oscillation.',
    ),
    prefer(
      'For a fine edge, minimize the residual bound after the last step of the heavier head.',
      residual,
      false,
      cycle,
      'The free residual depends on delay and decay. A pair that nearly cancels the corner must still pass the separate periodic test at 90 Hz.',
    ),
  ],
  '08-04': [
    prefer(
      'Reduce the highest tensile stress the bolt sees across the full spread.',
      stress,
      false,
      clamp,
      'Less torque reduces the highest preload. At the other end of the spread it can consume the clamp needed to keep the faces together.',
    ),
    prefer(
      'Allow for a small loss of preload after installation. Which setup leaves more clamp at the weak end?',
      clamp,
      true,
      stress,
      'The smallest preload sets the clamp reserve. Tightening harder raises that reserve and also raises peak stress at the opposite end of the spread.',
    ),
  ],
  '09-04': [
    prefer(
      'Leave the largest possible margin below the cylinder pressure ceiling.',
      pressure,
      false,
      work,
      'At the same minimum volume, lower hot temperature reduces peak pressure. The narrower temperature difference also shrinks the loop area.',
    ),
    prefer(
      'Recover as much net work per cycle as possible with the warmer sink.',
      work,
      true,
      pressure,
      'Raising the hot temperature opens up the two isotherms, increasing loop area. The gas also reaches a higher pressure before expansion.',
    ),
  ],
  '10-04': [
    prefer(
      'Allow for a small loss of coolant flow. Maximize the smaller of the two cooler surpluses in L/min.',
      cooler,
      true,
      watts,
      'Subtract each cooler’s own minimum before comparing paths. Higher speed raises flow and consumes power. The bypass still needs its own 1 L/min.',
    ),
    prefer(
      'Use the least pump input power that will keep all three paths supplied.',
      watts,
      false,
      cooler,
      'With these quadratic curves, flow scales with speed and power with its cube. A small speed reduction saves energy but can starve the restricted branch.',
    ),
  ],
  '11-04': [
    prefer(
      'For a conservative cooling estimate, choose the lower coefficient among fits inside the RMS tolerance.',
      film,
      false,
      read('RMS error', 'K', 3, 'error'),
      'A lower h predicts weaker convection. Check the 0.50 K RMS limit first. A more conservative fit can have a larger residual and still meet that limit.',
    ),
    prefer(
      'Which setup keeps the case cooler at the end of the timed run?',
      read('Final case', '°C', 2, 'T'),
      false,
      film,
      'With the same fins and finish, stronger convection lowers the temperature reached in 180 s. Compare the end slope with the steady temperature before extending the run.',
    ),
  ],
  '12-04': [
    prefer(
      'Reduce play by choosing the smaller maximum service gap.',
      high,
      false,
      low,
      'A wider tongue takes up play in the loosest pair and brings the tightest pair closer to binding. The separate fixture check still has to pass.',
    ),
    prefer(
      'Protect against hot binding by leaving more clearance in the tightest pair.',
      low,
      true,
      high,
      'Narrowing the print adds hot clearance but also opens the loosest cold pair. The hotter result remains an extrapolation even for a passing design.',
    ),
  ],
}

/** Interpret the change the learner actually saw. The ranking principle
 * stays fixed. Move the second instrument to a useful quantity when the
 * proposal changes the mechanism instead of adjusting its strength. */
export function priorityFor(id: string, a: Trial, b: Trial): Priority {
  const priority = priorities[id][a.revised ? 1 : 0]
  const changed = (key: string) => a.values[key] !== b.values[key]
  switch (id) {
    case '02-04': {
      const sum = (v: Trial) => v.values.v1 + v.values.v2 + v.values.v3
      if (Math.abs(sum(a) - sum(b)) > 1e-10)
        return { ...priority, explanation:
          'At this end stop there is no full step to transfer between markers. A change to one marker alone changes the area under the trace. Check the stopping position again.' }
      break
    }
    case '03-04':
      if (changed('profile')) {
        const ratio = ['one', 'two', 'π/2', 'two'][b.values.profile]
        const mechanism = b.values.profile === 3
          ? 'The ramp delivers more of the impulse early. The sled covers one third of its initial speed times the duration, compared with one half for a symmetric pulse.'
          : 'A half sine starts and finishes at zero force. The sled travels at half its initial speed on average over the pulse.'
        return { ...priority, explanation:
          'Impulse fixes mean braking force once the duration is known. B’s peak is ' + ratio +
          ' times its mean. ' + mechanism }
      }
      break
    case '05-04':
      if (changed('bore'))
        return { ...priority, explanation:
          'The nearest stock size changes both diameters. Compare the difference of their squares for mass and of their fourth powers for torsional stiffness. Two shafts can tie on displayed mass and still twist by different amounts.' }
      break
    case '07-04':
      if (changed('profile'))
        return { ...priority, explanation:
          'A single command has no second impulse to oppose the first oscillation. The split adds a delay. Compare the free residual after that delay with the separate steady vibration test.' }
      break
    case '08-04':
      if (changed('fraction'))
        return { ...priority, explanation:
          'The installed preload range stays the same. While the faces touch, a larger C sends more of each pull into bolt tension and removes less clamp. Once the faces part, the bolt takes the whole pull.' }
      break
    case '09-04':
      if (changed('recovery'))
        return { ...priority, other: read('External heat in', 'J', 2, 'heatIn'), explanation:
          'Both cycles visit the same pressure and volume states. Better recovery supplies more of the heating from storage. It reduces external heat input and raises efficiency at unchanged work and peak pressure.' }
      break
    case '11-04':
      if (changed('emissivity'))
        return { ...priority, explanation:
          'The proposed finish emits and absorbs as an ideal black surface. Above ambient it loses more net heat by radiation, while the lower h weakens convection. Both losses act throughout the 180 seconds.' }
      break
  }
  return priority
}
