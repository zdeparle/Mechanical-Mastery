import drawing from '../../figures/labs/capstone1/10'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Which patch controls the wait before a rescan?',
  question:
    'A reader requests another scan of the same disposable drawing. A dark patch warms more than a pale one on the first pass. Can the team set the rescan interval from that first peak alone?',
  predict:
    'If one patch cools much more slowly, sketch how the two peak temperatures could change rank over successive passes. Decide which temperature to keep as the original reference.',
  context: [
    t(
      'In simulation H10 a noncontact head traverses a stationary facsimile in 22 °C air. The sheet starts at air temperature. For this repeat trial, retain the original sheet temperature for the entire job. Require a peak rise no greater than 2 K at either of two monitored patches.',
    ),
    t(
      'A short illumination pulse adds h kelvins at a patch on each pass. Treat it as instantaneous on the cooling time scale. Between pulses let the local excess over air decay with its own constant time τ. Ignore heat transfer between patches. Time is local to each patch.',
      String.raw`\theta(t)=h e^{-t/\tau},\qquad r(d)=e^{-d/\tau}`,
    ),
    t(
      'Each patch is revisited every d seconds. If the peak after pass n is Pₙ, only a fraction r of it remains at the next pass. Reserve a fixed 0.05 K modeling allowance on the predicted peak for a preliminary screen. The allowance is charged once to the final result.',
      String.raw`P_1=h,\qquad P_{n+1}=h+rP_n,\qquad P_{\infty}=\frac{h}{1-r}`,
    ),
  ],
  record: {
    title: 'H10 · Dark patch A and pale patch B above initial temperature',
    method:
      'Synthetic trial 1 gives exact single-pulse model values sampled during cooling. Time zero is just after illumination. Hold out trial 2, a fresh two-pass simulation with 90 s between pulses. Its row gives peaks just after the second pulse with a total reading bound of ±0.05 K including rounding.',
    columns: ['Trial', 'Time (s)', 'A rise (K)', 'B rise (K)'],
    rows: [
      [1, 0, 1.5, 1.2],
      [1, 60, 0.375, 0.6],
      [1, 120, 0.09375, 0.3],
      [1, 180, 0.0234375, 0.15],
      [1, 240, 0.005859375, 0.075],
      [2, 90, 1.71, 1.67],
    ],
  },
  tasks: [
    num(
      'Fit patch B’s cooling time constant from trial 1. Use at least two intervals to check the model.',
      'Time constant of B',
      's',
      60 / Math.log(2),
      0.0051,
      'Compare successive excess temperatures at equal time spacing. Take the logarithm of their ratio.',
      [
        t(
          'Patch B retains 0.6/1.2 = 0.5 after 60 s. The same ratio appears in all three later intervals.',
        ),
        t('Solving exp(−60/τ) = 0.5 gives τ = 60/ln 2 = 86.56 s.'),
      ],
      'After one time constant the remaining fraction is about 0.368.',
      [
        [
          60,
          'That is the half-life. One exponential time constant leaves less than half the initial rise.',
        ],
      ],
    ),
    num(
      'Consider a 60 s revisit interval. Find the larger rise after the third pass before the modeling allowance.',
      'Third peak',
      'ΔK',
      2.1,
      0.00055,
      'At each patch sum the new pulse and what remains from the preceding two pulses.',
      [
        t(
          'Patch A retains one quarter per minute. Its third rise is 1.5(1 + 0.25 + 0.25²) = 1.96875 K.',
        ),
        t(
          'Patch B retains one half. Its third rise is 1.2(1 + 0.5 + 0.5²) = 2.10 K. The pale patch has overtaken the dark one.',
        ),
      ],
      'The two-pass peaks were 1.875 K and 1.8 K. A two-pass check alone misses the reversal.',
      [
        [1.96875, 'That is the dark patch. Compare the accumulated heat at the slower patch.'],
        [2.4, 'That is the limiting value at B after many passes. Only three pulses have arrived.'],
      ],
    ),
    num(
      'How far apart must successive pulses be to screen an unlimited sequence at both patches? Include the modeling allowance and report the minimum continuous interval.',
      'Minimum separation',
      's',
      (60 * Math.log(2.6)) / Math.log(2),
      0.0051,
      'Require each limiting peak to stay at or below 1.95 K. Solve for its largest permitted retained fraction.',
      [
        t('The limit is h/(1 − r) ≤ 1.95 K. Therefore r ≤ 1 − h/1.95 and d ≥ −τ ln(1 − h/1.95).'),
        t(
          'Patch A has τ = 60/ln 4 s and needs 63.46 s. Patch B needs 60 ln(2.6)/ln 2 = 82.71 s to the nearest hundredth. Use the larger threshold without rounding down when scheduling.',
        ),
      ],
      'An integer-second schedule would need at least 83 s in this model.',
    ),
    decide(
      'Which statement belongs in the design review for a proposed 90 s revisit interval?',
      [
        [
          'Reinitialize the temperature reference at the start of each pass.',
          'That would erase the contribution of the earlier passes to this job.',
        ],
        [
          'Approve the full sheet on the second pulse result.',
          'Two monitored points and one repeat count do not establish that claim.',
        ],
        [
          'Challenge the proposed 90 s interval in the reserved trial.',
          'Both limiting predictions fit the preliminary rule. The independent observations can still expose a model discrepancy.',
        ],
      ],
      2,
      'Distinguish the scope of a two-patch prediction from the coverage needed for a sheet-wide claim.',
      [
        t(
          'At 90 s the limiting rises are about 1.714 K at A and 1.856 K at B. Both leave room for the stated allowance.',
        ),
        t(
          'A monitoring plan still needs to address other locations, starting temperatures and operating conditions.',
        ),
      ],
      'The time between repeat exposures of one sheet differs from station time per accepted sheet.',
    ),
  ],
  report: assignment(
    'Compare the prediction with a reserved rescan',
    'Compare your two predicted peaks for trial 2 with the reserved readings. If you skipped the forecast, reconstruct it from trial 1 alone and label it retrospective. Use measurement bounds alone for this consistency check.',
    [
      'Record the residual fraction and predicted second peak for each patch.',
      'Give signed observed-minus-predicted residuals and judge compatibility with the bounded readings.',
      'Recommend a further thermal challenge and identify a cost of a longer interval.',
    ],
    [
      t(
        'At 90 s the retained fractions are 0.25 raised to 1.5, or 0.125, and 0.5 raised to 1.5, about 0.35355. The second peaks are 1.6875 K and 1.6243 K.',
      ),
      t(
        'Residuals are +0.0225 K and about +0.0457 K. Both predictions lie inside the respective reading intervals. The second has only about 0.0043 K of room.',
      ),
      t(
        'Test extended repeat sequences at other sheet locations and across the 20–24 °C air range in simulation. Track occupied time and retries separately. A longer interval can consume the station budget even when peak heating improves.',
      ),
    ],
  ),
  readings: [
    reading(
      'Herman · Newton’s law of cooling',
      'https://math.libretexts.org/Bookshelves/Differential_Equations/A_First_Course_in_Differential_Equations_for_Scientists_and_Engineers_%28Herman%29/01%3A_First_Order_ODEs/1.03%3A_Applications',
      'Follow the change of variable to excess above ambient. Explain why a constant cooling coefficient yields the same retained fraction after equal intervals.',
    ),
  ],
} satisfies Investigation
