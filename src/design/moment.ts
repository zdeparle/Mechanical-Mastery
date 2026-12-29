import type { Trial } from './trial'
import { readable } from '../rigs/format'
import { transitionGap } from '../rigs/physics'

export type Moment = { at: number; label: string; detail: string }
function moment(at: number, label: string, detail: string): Moment {
  if (!Number.isFinite(at) || at < 0 || at > 1) throw new RangeError('Invalid replay position.')
  return { at, label, detail }
}

/** Show the physical event behind one decisive observation. Some checks
 * (RMS, envelope or a full cycle) belong to a range, never to a single frame.
 * State this distinction at the replay marker. */
export function inspection(id: string, t: Trial, revised: boolean): Moment {
  const { read, values: v, result } = t
  switch (id) {
    case '01-04': {
      const phase = transitionGap(read('arrival'), v.reverse)
      return moment(
        1,
        'Arrival at tray height',
        phase < 0
          ? 'The parcel arrives on the outward run. Even perfect alignment here would miss the return requirement.'
          : phase === 0
            ? 'The parcel arrives exactly at the turn. The catch must occur after the tray starts back.'
            : 'Read the tray center against the chute at arrival. Compare the panel with the signed position after the turn.',
      )
    }
    case '02-04': {
      const speeds = [0, v.v1, v.v2, v.v3, 0]
      const slopes = speeds.slice(1).map((x, i) => (Math.abs(x - speeds[i]) * 4) / v.duration)
      const steep = slopes.indexOf(Math.max(...slopes))
      if (transitionGap(read('acceleration'), v.accel) > 0)
        return moment(
          (steep + 0.5) / 4,
          'Steepest ramp',
          'The velocity changes linearly over this interval. Its slope magnitude is the acceleration demand.',
        )
      if (read('peak') > v.limit)
        return moment(
          speeds.map(Math.abs).indexOf(Math.max(...speeds.map(Math.abs))) / 4,
          'Fastest marker',
          'The speed cap also applies at the joins between ramps.',
        )
      return moment(
        1,
        'Final stop',
        'Check the area under all four ramps against the requested 2.000 m. A negative error means the lens stopped short.',
      )
    }
    case '03-04': {
      if (revised && (v.profile === 0 || v.profile === 3))
        return moment(
          0,
          'Brake engagement',
          'The first force is already nonzero. The revised mount requires a pulse that begins and ends at zero.',
        )
      if (transitionGap(read('stroke'), revised ? 0.55 : 0.52) > 0)
        return moment(
          1,
          'Buffer travel',
          'Read position when speed reaches zero. The integrated speed sets the required stroke.',
        )
      return moment(
        v.profile === 3 ? 0 : 0.5,
        'Peak braking',
        'Compare the magnitude of the signed brake force with the peak limit. A constant pulse has this same magnitude throughout the stop.',
      )
    }
    case '04-04': {
      const first = Math.min(read('slide'), read('tip'))
      return transitionGap(v.push, first) >= 0
        ? moment(
            Math.min(1, first / v.push),
            'First contact limit',
            'This is the last modeled equilibrium. The model cannot give a sliding distance or a fall trajectory.',
          )
        : moment(
            1,
            'Full push',
            'Read the remaining left normal and compare the two thresholds. Neither threshold is an allowable operating point.',
          )
    }
    case '05-04': {
      const lag = read('twist'),
        stress = read('stress')
      if (transitionGap(lag, 2) > 0 || transitionGap(stress, 65) > 0) {
        const angleFirst = lag / 2 >= stress / 65
        return moment(
          1 / Math.max(lag / 2, stress / 65),
          angleFirst ? 'Twist reaches 2°' : 'Shear reaches 65 MPa',
          'The two elastic readings scale with torque. This frame is at the allowed boundary. Advance the load to see the excess.',
        )
      }
      return moment(
        1,
        'Full torque',
        'Use the elastic readings at full torque. The diameter and mass checks apply throughout.',
      )
    }
    case '06-04': {
      const threshold = read('critical')
      if (transitionGap(threshold, v.load * 1.5) < 0)
        return moment(
          threshold / (v.load * 1.5),
          'Required reserve runs out',
          'At this load the ideal Euler threshold is exactly 1.5 times the load. Crossing the design margin occurs before ideal buckling.',
        )
      return moment(
        1,
        'Service compression',
        'Compare service load multiplied by 1.5 with the smaller Euler threshold. Any mode shape has arbitrary amplitude.',
      )
    }
    case '07-04':
      return v.profile
        ? moment(
            v.delay / 100,
            'Second command',
            'The corner trace covers 100 ms after the first step. The residual is a bound from this instant onward. The steady periodic reading comes from a separate test.',
          )
        : moment(
            0,
            'Single step',
            'This command has no second release to cancel ringing. The periodic reading comes from a separate test.',
          )
    case '08-04':
      return moment(
        0.5,
        'Maximum pull',
        'The peak pull tests clamp at the low preload and stress at the high preload. Fatigue also uses the low pull at the other end of the cycle.',
      )
    case '09-04': {
      if (read('peak') > 220 + 1e-9 || t.feasible)
        return moment(
          0.25,
          'End of heating',
          'The hot gas still occupies its minimum volume here. This state sets the highest absolute pressure.',
        )
      if (v.ratio > (revised ? 2.25 : 2) + 1e-9)
        return moment(
          0.5,
          'End of expansion',
          'The gas has reached the largest cylinder volume. Compare it with the stroke allowance.',
        )
      return moment(
        1,
        'Closed cycle',
        'Both the gas and the heat store return to their starting states. Compare net cycle work with external heat input.',
      )
    }
    case '10-04': {
      const power = read('power'),
        cap = revised ? 28 : 20
      if (power > cap + 1e-9)
        return moment(
          Math.cbrt(cap / power),
          'Input power limit',
          'At fixed resistance the head scales with speed squared and flow with speed. This is the last speed inside the power budget.',
        )
      return moment(
        1,
        'Selected pump speed',
        'Check the three flow minima at the commanded speed. The low-speed frames are separate steady operating points.',
      )
    }
    case '11-04': {
      if (!revised && v.trace) {
        const [model, target] = result.plots[0].series
        const errors = model.points.map((p, i) => Math.abs(p[1] - target.points[i][1]))
        const worst = Math.max(...errors)
        if (worst > 1e-10)
          return moment(
            model.points[errors.indexOf(worst)][0] / v.duration,
            'Largest sample error',
            'This point has the largest absolute discrepancy. The 0.50 K tolerance applies to RMS over all 61 samples.',
          )
        return moment(
          1,
          'End of the fitted record',
          'The traces agree across the record. This alone cannot identify all the thermal properties independently.',
        )
      }
      return moment(
        1,
        'End of the timed run',
        revised
          ? 'Compare the final temperature with 54 °C and read stored power to see whether the case is still warming.'
          : 'The simulated target is hidden. Turn it on to inspect the fitted record.',
      )
    }
    case '12-04': {
      if (read('max') > 0.42 + 1e-9 && v.model)
        return moment(
          0,
          'Cold fit',
          'The loosest pair has its largest gap at the cold end for these separate material coefficients.',
        )
      if (read('wall') < 1.6 - 1e-9)
        return moment(0, 'Wall budget', 'Inspect the thinnest wall at 20 °C before comparing the hot fit.')
      return moment(
        1,
        'Upper service temperature',
        'Inspect the tight service pair and distinguish the production prediction from the separate fixture residual.' +
          (v.hot > 60 ? ' The fixture observations end at 60 °C.' : ''),
      )
    }
    default:
      throw new RangeError('Unknown replay.')
  }
}

/** Time is physical only for true time histories. A force, speed, temperature
 * or cycle sweep is labeled in its own independent coordinate. */
export function station(id: string, trial: Trial, t: number): string {
  const v = trial.values
  switch (id) {
    case '01-04':
      return readable(t * trial.read('arrival'), 5) + ' s'
    case '02-04':
    case '03-04':
    case '11-04':
      return readable(t * v.duration, 5) + ' s'
    case '04-04':
      return readable(t * v.push, 4) + ' N requested'
    case '05-04':
      return readable(t * v.torque, 4) + ' N·m'
    case '06-04':
      return readable(t * v.load, 5) + ' kN'
    case '07-04':
      return readable(t * 100, 4) + ' ms after the first step'
    case '08-04':
    case '09-04':
      return readable(100 * t, 3) + '% of cycle'
    case '10-04':
      return readable(v.speed * t, 4) + '% of rated speed'
    case '12-04':
      return readable(20 + (v.hot - 20) * t, 4) + ' °C'
    default:
      throw new RangeError('Unknown sweep.')
  }
}
