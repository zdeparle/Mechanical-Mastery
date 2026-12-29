import { round } from '../rigs/factory'
import { liftReserve } from './rover'
import { certifySpacing, printBounds } from './ghost'
import { studioAllowance } from './cooling'
import { bound, type Case, type Values } from './types'

/** These statements qualify one specific model and its declared variation.
 * They do not grade a wider requirement or modify the nominal result.
 */
export type Sensitivity = {
  prompt: string
  assumption: string
  steps: string[]
  outcome: 'covered' | 'miss' | 'inconclusive'
  test: string
}

export function sensitivity(c: Case, values: Values): Sensitivity {
  if (c.id === 'rover') {
    const z = liftReserve(values.section, c.revised)
    return {
      prompt: 'If line tension rises, which limit controls the lift?',
      assumption:
        'Hold the cut, support locations and rail weight fixed. Let the prop mass vary by ±2 kg and acceleration at the design instant by ±0.10 m/s².',
      steps: [
        'Compare both margins in newtons of extra line pull. An additional force ΔT at the center adds ΔT·L/4 to the moment and ΔT·L³/(48EI) to the sag.',
        `Solving separately for the two cutoffs gives a stress reserve of ${round(z.stress, 2)} N and a sag reserve of ${round(z.sag, 2)} N. The smaller value governs. A negative reserve means the nominal pull already exceeds that limit.`,
        `The heaviest prop at the highest acceleration adds ${round(z.extra, 2)} N. ${
          z.margin >= 0
            ? `The ${z.governs} limit still has ${round(z.margin, 2)} N in reserve.`
            : `The line pull exceeds the ${z.governs} allowance by ${round(-z.margin, 2)} N.`
        }`,
      ],
      outcome: z.margin >= 0 ? 'covered' : 'miss',
      test: 'If the supports also flexed, which measurement would separate rail curvature from support settlement?',
    }
  }
  if (c.id === 'ghost') {
    const [low, nominal, high] = printBounds(values, c.revised)
    const noSplit = values.profile === 0
    const certificate = certifySpacing(values, c.revised)
    const { witness, outcome, pieces, upper } = certificate
    const result = witness
      ? noSplit
        ? 'The single command leaves more vibration than the residual allowance even with perfect timing.'
        : `${witness.errorMs === 0 ? 'The programmed spacing' : (witness.errorMs < 0 ? 'Advancing' : 'Delaying') + ' the second step by ' + round(Math.abs(witness.errorMs), 7) + ' ms'} gives ${round(witness.residual, 6)} mm residual and ${round(witness.duration * 1000, 5)} ms command duration.${!witness.timeOk ? ' The command runs late.' : ''}${!witness.errorOk ? ' The residual exceeds its limit.' : ''}`
      : outcome === 'covered'
        ? (pieces > 1
            ? `The first bound alone cannot decide this. Applying the same local bound to each of ${pieces} equal timing intervals lowers the maximum bound to ${bound(upper, 6, 1)} mm. `
            : '') +
          'Every spacing clears both timing limits. The residual is already inside the wider settling band when the last command arrives.'
        : 'The tested timings pass, but the upper bound still exceeds the limit after subdivision. The calculation cannot decide whether every intermediate spacing works.'
    return {
      prompt: noSplit
        ? 'Which uncertainty still matters with a single step?'
        : 'Can the controller tolerate a small timing error?',
      assumption:
        'Hold command weights fixed. Shift each split spacing by the same amount, up to ±0.05 ms. Allow ±5% mounting preload. The release fit stays separate.',
      steps: [
        noSplit
          ? `There is no spacing to perturb. The command leaves ${round(nominal.residual, 5)} mm residual.`
          : `Keep the programmed weights. Bound the change in the damped response using its largest rate over the interval. The upper residual bound is ${bound(high.residual, 6, 1)} mm and the latest command ends at ${bound(high.duration * 1000, 4, 1)} ms.`,
        result,
        `At the lower preload the joint retains ${round(low.clamp, 2)} kN of clamp under the specified service load. This check treats the mount and print dynamics independently.`,
      ],
      outcome,
      test: 'How would you check the timing assumption if the two edges had independent clock errors?',
    }
  }
  const z = studioAllowance(values, c.revised)
  const peak = studioAllowance({ ...values, repair: c.revised ? 2 : 1, speed: 20 }, c.revised)
  return {
    prompt: 'How much nominal heat could these settings handle on a warmer set?',
    assumption:
      'Hold airflow fixed. Let room temperature rise by 0.5 K, heat input by 0.5 W and contact resistance by 0.02 K/W. All three changes warm the module.',
    steps: [
      'Use the warmest room and the highest contact resistance in the steady equation. Divide the remaining temperature rise by total resistance. Subtract 0.5 W for the heat-input allowance.',
      `The specified ${z.nominal} W becomes ${z.nominal + 0.5} W in that case. Your module approaches ${round(z.warm, 3)} °C. The maximum nominal input is ${bound(z.maximum, 3, -1)} W, rounded down.`,
      z.margin >= 0
        ? `This leaves ${bound(z.margin, 3, -1)} W of nominal headroom under the wider condition. A lower fan setting may still pass the original brief.`
        : peak.margin >= 0
          ? `The selected setup falls short by ${round(-z.margin, 3)} W of nominal input. With the fault repaired and fan at full speed the same test permits ${bound(peak.maximum, 3, -1)} W. A different setting could cover the wider range.`
          : `Even with the fault repaired and fan at full speed the maximum nominal input is ${bound(peak.maximum, 3, -1)} W. The air path cannot carry more heat under the allowed controls. The wider requirement has no feasible setting.`,
    ],
    outcome: z.margin >= 0 ? 'covered' : 'miss',
    test: 'Which pair of temperature readings would show whether the next improvement belongs at the interface or on the air side?',
  }
}
