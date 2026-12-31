import type { Rig, Result } from '../rigs/types'
import { readable } from '../rigs/format'
import { transitionGap } from '../rigs/physics'
import { questions, requestedRuns } from './companionQuestions'
import { compareReadings } from './companionReadings'

// The bolt scene asks for 0.30 kN and U < 0.50. Its independent workshop
// challenge instead uses 0.50 kN and U ≤ 0.70. Preserve loss of contact and
// peak-stress warnings without applying the other exercise's acceptance rules.
export function sceneReport(id: string, run: Result, section?: number): Result {
  if (id !== '08-04' || !run.warning) return run
  if (section !== 5)
    return { ...run, warning: 'The separate chapter challenge adds these checks. ' + run.warning }
  const clamp = run.metrics.find((m) => m.key === 'clamp')!.value
  const peak = run.metrics.find((m) => m.key === 'peak')!.value
  const caution = []
  if (clamp <= 0)
    caution.push(
      'At least one tightening reaches zero clamp. After separation the bolt alone carries the pull.',
    )
  if (transitionGap(peak, 360) > 0)
    caution.push('Peak stress also exceeds the separate chapter challenge limit of 360 MPa.')
  return { ...run, warning: caution.join(' ') || undefined }
}

export type Comparison = NonNullable<ReturnType<typeof compareReadings>>
type Finding = { heading: string; text: string }
const setup = (text: string): Finding => ({ heading: 'A different setup', text })
const stop = (text: string): Finding => ({ heading: 'At this instant', text })
const result = (text: string): Finding => ({ heading: 'Your run', text })

/** Read the actual apparatus before explaining a result. A written design
 * brief can have stricter or different conditions than the chapter challenge.
 * Never call a grader here and never infer a learner belief from a trial. */
export function evidenceFor(r: Rig, section: number, reading: Comparison): Finding {
  const code = r.id + '#' + section
  const { trial, changed, controls } = reading
  const { v, t, result: observation } = trial
  const question = questions[code]
  const feedback = result(observation.feedback)
  if (!question) return feedback
  const off = changed.filter((c) => !question.vary.includes(c.key))
  if (off.length) {
    const restore = off.map((c) => {
      const value = controls.find((row) => row.key === c.key)!.cells[0]
      return c.label + ' to ' + value
    })
    return setup(observation.feedback + ' For this question, reset ' + restore.join(', ') + '.')
  }
  if (question.finish && t < 1) return stop(question.finish + ' Choose “Read at end” and compare again.')
  const metric = (key: string) => {
    const hit = observation.metrics.find((m) => m.key === key)
    if (!hit) throw Error('Missing ' + key + ' for ' + code)
    return hit
  }
  const get = (key: string) => metric(key).value
  const show = (key: string) => {
    const m = metric(key)
    return readable(m.value, m.digits) + (m.unit === '%' ? '%' : m.unit ? ' ' + m.unit : '')
  }
  // Comparisons use unrounded results. Point out when the displayed digits
  // conceal a small difference from a limit.
  const near = (key: string, limit: number, scale = 0) => {
    const m = metric(key)
    return transitionGap(m.value, limit, scale) !== 0 &&
      readable(m.value, m.digits) === readable(limit, m.digits)
      ? ' The displayed value rounds to the limit. The model compares the unrounded reading.'
      : ''
  }
  switch (code) {
    case '01-01#6':
      return result(
        'At the stop the encoder has counted ' +
          readable(get('raw'), 1) +
          ' millimeters of travel. Each count represents one millimeter. Check the displayed unit separately.',
      )
    case '01-02#5':
      if (v.angle === 150)
        return result(
          'The signed offsets are ' +
            show('x') +
            ' eastward and ' +
            show('y') +
            ' northward. Reflecting a path about the north axis reverses only its east component.',
        )
      break
    case '01-03#5':
      return result(
        'At 6 s the tray is at ' +
          show('x') +
          '. Its mean velocity is ' +
          show('avgV') +
          ', even though its wheels rolled through ' +
          show('distance') +
          '.',
      )
    case '01-04#4': {
      if (transitionGap(get('arrival'), v.reverse) <= 0) return result(observation.feedback)
      const side = transitionGap(get('miss'), 0, 2.75)
      if (side === 0)
        return result(
          'The tray center reaches the chute at ' +
            show('arrival') +
            ', just as the parcel lands. The release precedes that instant by ' +
            show('fall') +
            '.',
        )
      if (transitionGap(Math.abs(get('miss')), 0.1, 2.75) <= 0)
        return result(
          'The parcel lands within the catch window, but the tray is still off center. ' +
            (side > 0
              ? 'Release a little later to let the tray move farther left.'
              : 'Release a little earlier to catch the tray farther right.'),
        )
      return feedback
    }
    case '01-04#6':
      return result('The parcel reaches the tray height at ' + show('arrival') + '. ' + observation.feedback)
    case '02-01#4':
      if (v.window === 2)
        return result(
          'Subtract ' +
            show('first') +
            ' from ' +
            show('last') +
            ' and divide by the ' +
            show('width') +
            ' interval. The tape offset cancels.',
        )
      break
    case '02-02#5':
      if (v.shutter === 75)
        return result(
          'The earlier interval gives ' +
            show('before') +
            ' and the later interval gives ' +
            show('after') +
            '. They bracket the velocity at the click, ' +
            show('local') +
            '.',
        )
      break
    case '02-04#4':
      if (transitionGap(v.v1, v.v3) !== 0)
        return setup(
          'The outer markers are unequal. A stop can lie inside the band without using the symmetric command requested here.',
        )
      return feedback
    case '03-02#1':
      if (v.mass === 12)
        return result(
          'At 12 kg the stop takes ' +
            show('stop') +
            ' and needs ' +
            show('stroke') +
            '. Repeat with twice the load and the same brake force.',
        )
      return result(
        'The starting speed and brake force are fixed. Both the time to rest and the braking distance scale with mass. Your stop takes ' +
          show('stop') +
          ' and uses ' +
          show('stroke') +
          '.',
      )
    case '03-02#4':
      if (v.mass === 24)
        return result(
          'The braking slope is −' +
            show('decel') +
            ' until the stop at ' +
            show('stop') +
            '. The sled needs ' +
            show('stroke') +
            '. After release the acceleration is zero.',
        )
      break
    case '03-03#1':
      if (t < 1)
        return stop(
          'The brake has absorbed ' +
            show('absorbed') +
            ' so far. Compare the two strokes at rest to account for all the incoming energy.',
        )
      return result(
        'The brake absorbs ' +
          show('absorbed') +
          ' by the stop. A longer stroke reduces the force needed to remove that energy.',
      )
    case '03-03#4':
      if (transitionGap(t, 0.5) !== 0)
        return stop(
          'The specified 1 m/s occurs halfway through this uniform stop. Restore the example to read the kinetic energy there.',
        )
      return result(
        'The sled retains ' +
          show('kinetic') +
          '. Check that this and the ' +
          show('absorbed') +
          ' already removed add to the original 24 J.',
      )
    case '03-04#5': {
      const peak = transitionGap(get('peak'), 100)
      const endpoint =
        v.profile === 0
          ? 'The force jumps on and off. A constant pulse misses both zero-force endpoints.'
          : v.profile === 3
            ? 'The falling ramp starts at peak force. The first endpoint needs to be zero.'
            : 'The force starts and ends at zero.'
      const force =
        peak >= 0
          ? 'The peak of ' + show('peak') + ' must fall below 100 N.'
          : 'The peak of ' + show('peak') + ' stays below 100 N.'
      const track =
        get('stroke') <= 0.45
          ? 'The ' + show('stroke') + ' stroke fits the track.'
          : 'The ' + show('stroke') + ' stroke exceeds the track.'
      return result(force + ' ' + track + ' ' + endpoint)
    }
    case '04-01#1':
      if (!t)
        return stop(
          'Load the handle before comparing two turning moments. Their ratio is undefined at zero force.',
        )
      return result(
        'The signed moment is ' +
          readable(get('pull') / (v.force * t * v.length), 4) +
          ' times the straight-up value at this force. Only the component across the handle contributes.',
      )

    case '04-02#4':
      return result(
        'At the end the pin reaction is ' +
          show('left') +
          ' and the roller reaction is ' +
          show('right') +
          '. Their signed sum balances the lamp. A loose foot could not pull down.',
      )
    case '04-03#1':
      return result(
        'Each rafter reads ' +
          show('rafter') +
          '. The minus sign denotes compression. Compare how much of that force acts vertically at each roof height.',
      )

    case '04-03#5':
      if (v.height === 0.5)
        return result(
          'The tie carries ' +
            show('chord') +
            ' in tension. It balances the horizontal component of either rafter at its foot.',
        )
      break
    case '04-04#4':
      if (v.position === 4)
        return result(
          'The left foot reaches zero normal force at ' +
            show('tip') +
            '. Sliding would require ' +
            show('slide') +
            ' with both feet down. Compare the smaller threshold with the actual push.',
        )
      break
    case '04-04#6': {
      const gap = transitionGap(get('tip'), get('slide'))
      if (gap !== 0)
        return result(
          gap > 0
            ? 'Sliding would start first. Move the lamp farther right to reduce the restoring moment without changing total weight.'
            : 'The left foot would lift first. Move the lamp back toward the left to increase the restoring moment.',
        )
      if (transitionGap(get('force'), get('slide')) < 0)
        return result(
          'Both thresholds are 320 N. The push has reached only ' +
            show('force') +
            '. Increase the push or finish the ramp to test the crossing.',
        )
      return result(
        'At 320 N the left normal is zero just as the right contact uses all its grip. This static model ends at onset.',
      )
    }
    case '05-01#4':
      if (v.gauge === 200)
        return result(
          'Extension divided by initial spacing gives ' +
            readable(get('strain') / 100, 6) +
            ' as a fraction, or ' +
            show('strain') +
            '.',
        )
      break
    case '05-02#4':
      return result(
        'At zero stress the remaining extension is ' +
          show('set') +
          '. That is the gap between the moving mark and its fixed reference. The final gauge length is 100 mm plus this gap, or ' +
          readable(100 + get('set'), 4) + ' mm.',
      )
    case '05-03#3':
      return result(
        'Initial contact needs ' +
          show('threshold') +
          '. At that load the pin has just taken up the slack. Tie B needs further extension to develop tension.',
      )
    case '05-04#1': {
      const net = v.outer ** 2 - get('inner') ** 2
      if (transitionGap(net, 20 ** 2) !== 0)
        return setup(
          'This shaft changes both the amount of metal and its distribution. Adjust the bore until the mass matches the original. Then compare polar moments.',
        )
      if (v.outer === 20)
        return result(
          'The solid section gives a polar moment of ' +
            show('J') +
            '. Try a larger outside diameter with a bore that preserves the mass.',
        )
      return result(
        'The area is unchanged. Metal farther from the axis contributes more to the polar moment, so the same applied torque produces less angular lag.',
      )
    }
    case '05-04#4': {
      const relative = (v.outer ** 2 - get('inner') ** 2) / 20 ** 2
      const direction = transitionGap(relative, 1)
      return result(
        'The bore is ' +
          show('inner') +
          '. ' +
          (direction === 0
            ? 'The remaining metal area matches the 20 mm solid shaft at the same length.'
            : direction > 0
              ? 'The shaft is still heavier than the original. Increase the bore to remove more metal.'
              : 'This removes too much metal. Try a smaller bore to restore the original mass.'),
      )
    }
    case '06-01#1':
      return result(
        'The cut is at ' +
          show('x') +
          '. Compare the readings on either side of 0.50 m. A cut exactly at the load uses the right-hand limit.',
      )
    case '06-01#5':
      return result(
        'Compare the local moment of ' +
          show('M') +
          ' with the peak of ' +
          show('peak') +
          '. The load line at 0.85 m separates positive and negative shear.',
      )
    case '06-03#1':
      return result(
        'At ' +
          readable(v.position, 5) +
          ' m from the pin the camera sags ' +
          show('sag') +
          '. Try a support and midspan with the same orientation.',
      )
    case '06-04#1':
      if (v.height !== 10 && v.height !== 40)
        return setup(
          'This changes the shape of the section. A quarter turn of the original bar exchanges its 10 mm and 40 mm dimensions. Compare the weak-axis values at those two heights.',
        )
      return result(
        'The smaller second moment is ' +
          show('I') +
          '. Turning this bar exchanges the two bending planes. The first buckling load still depends on the smaller value.',
      )
    case '06-04#5':
      if (v.ends === 1)
        return result(
          'With a fixed base and free tip the effective length is ' +
            show('effective') +
            '. Doubling that length divides the ideal buckling load by four. Compare ' +
            show('critical') +
            ' with 3 kN.',
        )
      break
    case '07-01#3':
      return result(
        'The ramp covers ' +
          readable(get('turns'), 5) +
          ' turns. Multiply by the travel per turn to check the ' +
          show('travel') +
          ' displacement.',
      )
    case '07-02#1':
      return result(
        'A ' +
          readable(v.radius, 5) +
          ' mm pitch radius gives ' +
          show('speed') +
          ' after 20 ms. Compare travel per turn with the extra inertia reflected to the shaft.',
      )
    case '07-02#3':
      return result(
        'At ' +
          readable(v.radius, 5) +
          ' mm, the head contributes ' +
          show('load') +
          ' out of ' +
          show('total') +
          ' total. Doubling radius multiplies the head term by four. The rotor term stays fixed.',
      )
    case '07-03#4':
      if (!v.trace)
        return setup('Show the simulated release to compare peak spacing and decay. A fit needs both traces.')
      return feedback
    case '07-04#3':
      if (v.profile !== 1)
        return setup(
          'Select two equal parts for this trial. The delay has no effect on a single command, and a compensated pair changes both step sizes.',
        )
      if (transitionGap(v.delay, Math.round(50000 / get('damped')) / 100) !== 0)
        return result(
          'Use half of 1,000 ms divided by the free oscillation frequency in hertz. Round the delay to 0.01 ms and check the bound again.',
        )
      return result(
        'This places the second step half a damped period later to the requested precision. The residual bound is ' +
          show('residual') +
          '. Equal steps ignore decay during the delay.',
      )
    case '07-04#6': {
      const corner = transitionGap(get('residual'), 0.001) < 0
      const steady = transitionGap(get('steady'), 0.025) < 0
      return result(
        (corner
          ? 'The corner residual bound is below 0.001 mm.'
          : 'The corner residual bound must fall below 0.001 mm. Check the delay against the free oscillation period.') +
          (steady
            ? ' The 82 Hz amplitude stays below 0.025 mm.'
            : ' The 82 Hz amplitude reaches or exceeds 0.025 mm. A quiet corner alone cannot certify the periodic drive.') +
          near('residual', 0.001) +
          near('steady', 0.025),
      )
    }
    case '08-02#1':
      if (v.scatter > 0)
        return result(
          'At 24 N·m the possible stretches run from ' +
            show('lowStretch') + ' to ' + show('highStretch') +
            '. The lower nut factor produces the longer stretch.',
        )
      if (v.factor !== 0.2)
        return result(
          'The stretch at K = ' + readable(v.factor, 4) + ' is ' + show('extension') +
            '. Compare that with the original bolt at K = 0.20. At fixed torque, a ' +
            (v.factor < 0.2 ? 'lower nut factor gives more tension and stretch.' : 'higher nut factor gives less tension and stretch.'),
        )
      return result('These bolts have the same nut factor and stiffness. Reduce the nut factor on one bolt and compare the stretches at 24 N·m.')
    case '08-02#4':
      if (v.scatter === 0 && [0.16, 0.24].some((k) => transitionGap(k, v.factor) === 0))
        return result(
          'At this single nut factor, preload is ' +
            show('nominal') +
            '. Set the other factor to compare the two endpoints or try the full 20% spread.',
        )
      if (v.factor === 0.2 && v.scatter === 20)
        return result(
          'The smaller K gives ' +
            show('high') +
            ' at the same torque. The larger K gives ' +
            show('low') +
            '. Because K divides the torque, the preload spread is asymmetric.',
        )
      break
    case '08-03#1':
      if (v.load === 12 && t < 1)
        return stop(
          'The separating force has reached ' +
            show('load') +
            '. Continue to the full 12 kN before comparing pull with preload.',
        )
      if (v.load === 12)
        return result(
          'The faces still carry ' +
            show('clamp') +
            ' of compression. The bolt tension rose to ' +
            show('bolt') +
            ' as the joint was pulled.',
        )
      break
    case '08-03#4':
      return result(
        'Clamp reaches zero at ' +
          show('threshold') +
          '. The displayed pull is ' +
          show('load') +
          '. After separation any additional force goes into the bolt.',
      )
    case '08-04#5': {
      const clamp = transitionGap(get('clamp'), 0.3, 10) >= 0
      const index = transitionGap(get('index'), 0.5) < 0
      const first = clamp
        ? 'The weakest tightening retains at least 0.30 kN of clamp.'
        : 'The weakest tightening retains less than 0.30 kN. Raising torque can restore contact.'
      const second = index
        ? 'The worst index stays below 0.50.'
        : 'The worst index must fall below 0.50. Inspect which end of the preload range governs.'
      return result(first + ' ' + second + near('clamp', 0.3, 10) + near('index', 0.5))
    }
    case '09-01#4':
      return result(
        'Absolute pressure stays positive at ' +
          show('p') +
          '. Subtract 100 kPa outside to obtain a gauge reading of ' +
          show('gauge') +
          '.',
      )
    case '09-03#3':
      return result(
        'The gas stores ' +
          show('stored') +
          ' and delivers ' +
          show('work') +
          ' to the piston. The heater must supply their sum, ' +
          show('heat') +
          ' using unrounded values.',
      )
    case '09-04#3':
      return result(
        'Divide the net cycle work of ' +
          show('cycle') +
          ' by the external heat input of ' +
          show('heatIn') +
          '. The ratio gives ' +
          show('efficiency') +
          '.',
      )
    case '10-01#4':
      if (t < 1)
        return stop(
          'The sweep has reached only ' +
            show('depth') +
            '. Use the full two meters to read the effect of the lid pressure.',
        )
      return result(
        'The gauge indicates ' +
          show('head') +
          ' of water head. Only the column below the lid contributes ' +
          show('column') +
          ' to the pressure.',
      )
    case '10-03#1':
      if (get('Re') === 0)
        return stop(
          'At rest the Darcy factor is undefined. The friction and fitting losses are both zero, so the required head equals the lift. Try a positive flow.',
        )
      return result(
        'The two tanks are vented. The positive pipe and fitting losses raise the required pump head above the 2 m lift.',
      )

    case '10-04#3':
      if (get('B') === 0)
        return stop(
          'Both branches are still at rest. A ratio of two zero flows is undefined. Run the pump before comparing them.',
        )
      return result(
        'Cooler A carries ' +
          readable(get('A') / get('B'), 4) +
          ' times the flow through B. The square of that ratio equals the inverse resistance ratio.',
      )
    case '11-02#5': {
      const gap = transitionGap(get('conductance'), 1.2)
      if (gap === 0)
        return result(
          'The smaller heat sink now gives 1.20 W/K. Verify that the fan can actually deliver the assumed coefficient.',
        )
      return result(
        'The conductance is ' +
          (gap < 0 ? 'below' : 'above') +
          ' the target. With effective area fixed, ' +
          (gap < 0 ? 'increase' : 'reduce') +
          ' h to match the original conductance.' +
          near('conductance', 1.2),
      )
    }
    case '11-03#5':
      if (v.surroundings !== 100 || ![0.3, 0.9].some((e) => transitionGap(v.emissivity, e) === 0))
        return setup(
          'Set the wall to 100 °C and compare the 0.30 and 0.90 finishes. A cooler wall reverses the direction of net heat transfer.',
        )
      return result(
        'The case gains ' +
          readable(-get('net'), 3) +
          ' W. A negative outward reading means a net inward transfer. Compare the absolute values at the two finishes.',
      )
    case '11-04#1': {
      if (v.duration < 120)
        return setup('Record at least 120 s to compare both minutes of this cooling test.')
      const temperature = (seconds: number) =>
        r.solve(v, seconds / v.duration).metrics.find((m) => m.key === 'T')!.value
      const middle = temperature(60)
      return result(
        'Over the recorded trace the first minute removes ' +
          readable(60 * (v.start - middle), 1) +
          ' J and the second removes ' +
          readable(60 * (middle - temperature(120)), 1) +
          ' J. The smaller temperature difference weakens convection.',
      )
    }
    case '11-04#5': {
      if (!v.trace)
        return setup(
          'Turn on the simulated reference. A single cooldown provides no RMS difference between traces.',
        )
      const gap = transitionGap(get('error'), 0.5)
      return result(
        (gap <= 0
          ? 'The two curves agree within 0.50 K RMS. Other coefficients may also meet that tolerance.'
          : 'The trace misses the 0.50 K RMS band. Compare the early slopes to decide whether to increase or decrease h.') +
          ' The error uses all 61 samples.' +
          near('error', 0.5),
      )
    }
    case '12-01#1': {
      const opening = get('slot') - v.slot,
        tongue = get('width') - v.width
      if (transitionGap(opening, tongue, v.slot) === 0)
        return result(
          'At 20 °C the nominal gap is ' +
            show('nominal') +
            '. Warm both parts. Compare their absolute changes in width.',
        )
      return result(
        'The opening changes by ' +
          readable(opening * 1000, 3) +
          ' μm and the tongue by ' +
          readable(tongue * 1000, 3) +
          ' μm. Subtract the tongue change from the opening change to get the change in gap.',
      )
    }

    case '12-03#3':
      return result(
        'Each wall allows ' +
          show('wall') +
          ' against the ' +
          show('required') +
          ' needed for four full paths. The pocket is already a finished dimension.',
      )
    case '12-04#3': {
      // The largest residual in the ledger is an absolute value. Recover
      // the signed result from the paired fixture readings at 60 °C.
      const series = observation.plots[0].series
      const at60 = (name: string) => series.find((s) => s.label === name)!.points.find(([x]) => x === 60)![1]
      const delta = at60('Model') - at60('Simulated')
      return result(
        'The signed residual at 60 °C is ' +
          (delta > 0 ? '+' : '') +
          readable(delta, 6) +
          ' mm, outside ±0.005 mm. The table reports the largest magnitude, which by itself carries no sign.',
      )
    }
    case '12-03#5': {
      const steps = v.bead * 100
      if (transitionGap(steps, Math.round(steps)) !== 0)
        return setup(
          'The model accepts finer pitch entries. This machine offers only 0.01 mm increments. Check the two neighboring settings.',
        )
      if (get('margin') < 0)
        return result(
          'The four paths need more than the available wall. Each 0.01 mm reduction in pitch frees 0.04 mm per wall.',
        )
      if (get('margin') >= 0.04)
        return result(
          'Four paths fit and leave enough room to try one step wider. Compare the remaining margin with 0.04 mm.',
        )
      return result(
        'The paths fit with ' +
          show('margin') +
          ' to spare. One wider step would need an additional 0.04 mm per wall. Check a printed sample before relying on this ideal geometry.',
      )
    }
  }
  const options = requestedRuns[code]
  if (
    options?.length === 1 &&
    !Object.entries(options[0].set).every(([k, x]) => transitionGap(v[k], x) === 0)
  ) {
    return setup(options[0].label + ' for the requested comparison.')
  }
  return feedback
}
