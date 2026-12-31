import drawing from '../../figures/labs/controls/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Is the vibration in the stage or in its sensor?',
  question:
    'A metrology stage shows a persistent 6 Hz tone. The feedback encoder and an independent displacement probe disagree. Would reducing the mechanical disturbance alone bring both operating cases within tolerance?',
  predict:
    'At zero command a faulty encoder reports a periodic error. Can an independent probe see real vibration when no mechanical disturbance acts on the stage apart from the drive? Trace the feedback path.',
  context: [
    t(
      'At zero command a stable negative feedback loop has nominal loop value L = 1 − 2i at 6 Hz. The independent probe measures true position y. The feedback encoder reads m = y + n with additive sensor error n. An external disturbance contributes displacement d at the plant output.',
    ),
    t(
      'Use complex peak amplitudes in μm with the same clock and the convention exp(iωt). The feedback contribution to true motion is −Lm. Keep signs and phases until taking magnitudes.',
      String.raw`y=d-Lm,\qquad n=m-y,\qquad y=\frac{d-Ln}{1+L}`,
    ),
    t(
      'Candidate fixes halve d alone, n alone or both. Each is a real amplitude factor with no phase change. Require true peak displacement no greater than 2.00 μm in both reserved cases. Assume L stays unchanged.',
    ),
  ],
  record: {
    title: 'Two probes referenced to the same 6 Hz tone',
    method:
      'Synthetic exact in-phase and quadrature coefficients in micrometres. The first four trials activate one disturbance path at a time. Hold trials 5 and 6 for the operating decision. Treat the independent probe as exact.',
    columns: ['Trial', 'Real y (μm)', 'Imag y (μm)', 'Real m (μm)', 'Imag m (μm)'],
    rows: [
      [1, 2, 2, 2, 2],
      [2, 1, -1, 1, -1],
      [3, -3, 1, 1, 1],
      [4, -1, -3, -1, 1],
      [5, -1, 3, 3, 3],
      [6, 0, -2, 0, 2],
    ],
  },
  tasks: [
    num(
      'Recover the peak magnitude of the external disturbance in trial 1.',
      'External peak',
      'μm',
      8,
      0.005,
      'Reconstruct d by adding Lm to the independent probe phasor.',
      [
        t('Both readings equal 2 + 2i μm, so n is zero. Multiplication gives (1 − 2i)(2 + 2i) = 6 − 2i μm.'),
        t('Adding y gives d = 8 + 0i μm. Its peak magnitude is 8 μm.'),
      ],
      'The loop attenuates this output disturbance to √8 μm of true motion.',
      [
        [
          Math.sqrt(8),
          'That is the actual motion after feedback has acted. Recover the external contribution before taking its magnitude.',
        ],
      ],
    ),
    num(
      'Using the two sensor-only calibration trials, divide the sum of squared true amplitudes by the sum of squared sensor-error amplitudes.',
      'Squared transmission ratio',
      '',
      0.625,
      0.0005,
      'In each row subtract the complex reading y from m before taking the squared magnitude.',
      [
        t(
          'Trials 3 and 4 give n = 4 and 4i μm. In both cases y + Lm = 0, confirming that the external disturbance vanishes.',
        ),
        t('Each true motion has squared magnitude 10 μm². The ratio is (10 + 10)/(16 + 16) = 0.625.'),
      ],
      'The same ratio follows from |L|²/|1 + L|² = 5/8.',
      [[Math.sqrt(0.625), 'The requested ratio uses squared amplitudes in both numerator and denominator.']],
    ),
    num(
      'In trial 5, what peak motion would remain if only the external disturbance were halved?',
      'Predicted peak',
      'μm',
      Math.sqrt(8),
      0.00055,
      'Reconstruct n and d separately. Replace d by d/2 in the closed-loop expression.',
      [
        t('Trial 5 gives n = 4 μm and d = (−1 + 3i) + (1 − 2i)(3 + 3i) = 8 μm.'),
        t(
          'With d reduced to 4, the predicted motion is (4 − 4L)/(1 + L) = −2 + 2i μm. Its magnitude is 2.828 μm.',
        ),
      ],
      'The original reading has magnitude √10 μm. Reducing one source need not reduce the total by the same fraction.',
      [[Math.sqrt(10) / 2, 'Halving the whole motion assumes that both source phasors scale together.']],
    ),
    decide(
      'At the same loop response, which change meets the limit in both operating cases?',
      [
        [
          'Halve only the external disturbance d.',
          'Trial 5 still exceeds the 2.00 μm bound and trial 6 loses some cancellation.',
        ],
        ['Halve only the encoder error n.', 'Trial 5 would give 0.5 + 2.5i μm, still above the peak limit.'],
        [
          'Halve d and n together.',
          'Both phasors scale together. The two true peaks become about 1.581 and 1.000 μm.',
        ],
      ],
      2,
      'Try superimposing the pure trials to reconstruct each held case and then scale each contribution separately.',
      [
        t(
          'Trial 5 alone rules out either single change. The combined change scales the original true phasor by one half.',
        ),
        t('The reserved peaks then drop from √10 and 2 to √10/2 and 1 μm. Both pass.'),
      ],
      'A change to the controller would also change L and invalidate the fixed-response comparison.',
    ),
  ],
  report: assignment(
    'Explain the unexpected second trace',
    'Show why reducing the mechanical source alone can increase motion in trial 6. Record all three candidate peaks for that trial and name a check on the phase reference.',
    [
      'Reconstruct both source phasors.',
      'Compare mechanical-only, sensor-only and combined reductions.',
      'Explain the lost cancellation and the role of clock alignment.',
    ],
    [
      t(
        'With y = −2i and m = 2i μm, n = 4i and d = 4 μm. Their separate true-motion contributions are 1 + i and −1 − 3i μm.',
      ),
      t(
        'Halving only d gives −0.5 − 2.5i with magnitude 2.550 μm. Halving only n gives 0.5 − 0.5i with magnitude 0.707 μm. Halving both gives −i with magnitude 1.000 μm.',
      ),
      t(
        'The mechanical component partly cancels the sensor-induced motion. Scaling only that component can increase the resultant. Check both probes against a shared timing signal before attributing a phase difference to the plant.',
      ),
    ],
  ),
  readings: [
    reading(
      'Åström and Murray · Robust Performance',
      'https://fbswiki.org/wiki/index.php/Robust_Performance',
      'Compare the sensitivity and complementary sensitivity paths for signals acting at different locations.',
    ),
    reading(
      'Åström and Murray · Feedback Principles',
      'https://fbswiki.org/wiki/index.php/Feedback_Principles',
      'Trace which output the controller actually measures.',
    ),
  ],
} satisfies Investigation
