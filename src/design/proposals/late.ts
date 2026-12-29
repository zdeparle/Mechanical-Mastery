import type { Rig, Values } from '../../rigs/types'
import type { Trial } from '../trial'
import { neighbor } from './shift'

/** Choose a comparison from the current settings, without consulting a
 * worked design or which recommendation will score. A neighboring setting
 * may fail the brief. Never change the supplied operating conditions. */
export function late(r: Rig, a: Trial, revised: boolean): Values {
  const v = a.values
  const shift = (key: string, ticks: number) => neighbor(r, v, key, ticks)
  switch (r.id) {
    case '07-04': {
      if (!v.profile) return { ...v, profile: 2 }
      // Half a damped period is 500/f in milliseconds. With the heavier
      // head, shorten the command and test the price in residual motion.
      const halfPeriod = 500 / a.read('damped')
      return shift('delay', revised ? -2 : v.delay < halfPeriod ? 1 : -1)
    }
    case '08-04':
      // Contrast stiffness ratios on either side of C = 0.25. At that
      // reference value try a lower torque and check contact separately.
      if (v.fraction !== 0.25) return shift('fraction', v.fraction < 0.25 ? 1 : -1)
      return shift('torque', -1)
    case '09-04': {
      // With spare volume and imperfect recovery, compare regenerators
      // at unchanged pressure. Otherwise vary the heater temperature.
      const spare = v.ratio < (revised ? 2.25 : 2)
      if (!revised && spare && v.recovery < 95)
        return { ...v, recovery: Math.min(95, shift('recovery', 1).recovery) }
      return shift('hot', spare ? 1 : -1)
    }
    case '10-04':
      // Try to offset diversion above a quarter opening. At smaller
      // openings try a slower pump to see how much power could be saved.
      return shift('speed', v.bypass > 25 ? 1 : -1)
    case '11-04':
      // Compare a whole coefficient with the half step below it in the
      // fit. In the studio, trade film conductance against radiative loss
      // at the airflow ceiling, or extra airflow against a smaller sink.
      if (!revised) return shift('h', Number.isInteger(v.h) ? -1 : 1)
      if (v.h >= 16) return { ...shift('h', -1), emissivity: 1 }
      return shift('h', v.fins < 500 ? 1 : -2)
    case '12-04': {
      // Take one step toward centering the gap band. This is deliberately
      // independent of whether the priority is less play or less binding.
      const bindingMargin = a.read('min') - 0.1
      const playMargin = 0.42 - a.read('max')
      return shift('cad', bindingMargin > playMargin ? 1 : -1)
    }
    default:
      throw new RangeError('This comparison requires a chapter 07–12 design.')
  }
}
