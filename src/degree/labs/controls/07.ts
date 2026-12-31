import drawing from '../../figures/labs/controls/07'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Which gain setting matches the sweep?',
  question:
    'Three controller gains are available for a scanning mirror. Which one places the loop crossover above 3 Hz while retaining the required phase and gain margins?',
  predict:
    'Sketch a falling loop magnitude with increasingly negative phase. Predict how doubling the gain changes the crossover frequency and the phase available there.',
  context: [
    t(
      'Use negative unity feedback and a scalar gain multiplier k chosen from 0.5, 1 and 2. In test 0 the measured ratio is the nominal open-loop response L. Divide response amplitude by input amplitude. Phase is unwrapped response relative to input.',
    ),
    t(
      'The nominal closed loop is stable. Assume a continuous, strictly decreasing magnitude and phase in the crossing region, with no additional relevant crossings. Gain multiplies the magnitude and leaves phase unchanged. Use phase margin at unit magnitude and gain margin as a factor at −180°.',
      String.raw`|kL(f_c)|=1,\qquad \mathrm{PM}=180^\circ+\angle L(f_c),\qquad \mathrm{GM}=\frac{1}{|kL(f_{180})|}`,
    ),
    t(
      'Require crossover above 3 Hz, phase margin at least 50° and gain margin at least a factor of 2. Test 1 independently measures the nominal closed response from command to output. Check its amplitude ratios against the predicted values to within 0.010 each.',
    ),
  ],
  record: {
    title: 'Nominal loop and command-response sweeps',
    method:
      'Synthetic sinusoidal ratios at selected frequencies. Test 0 settings are exact in this exercise. Test 1 uses small response offsets with amplitudes rounded to 0.001 V and phases to 1°. Reserve all of test 1 for validation.',
    columns: ['Test', 'Frequency (Hz)', 'Input (V)', 'Response (V)', 'Phase (°)'],
    rows: [
      [0, 1, 0.1, 0.4, -60],
      [0, 2, 0.2, 0.4, -90],
      [0, 4, 0.25, 0.25, -120],
      [0, 8, 0.4, 0.2, -150],
      [0, 16, 0.4, 0.1, -180],
      [1, 2, 1, 0.895, -27],
      [1, 4, 1, 1.002, -60],
      [1, 8, 1, 0.803, -126],
      [1, 16, 1, 0.333, -180],
    ],
  },
  tasks: [
    num(
      'Find the nominal phase margin using the amplitude sweep.',
      'Phase margin',
      '°',
      60,
      0.01,
      'Locate the row with equal input and response amplitudes. Its listed angle is the phase at unit gain.',
      [
        t(
          'The first five amplitude ratios are 4, 2, 1, 0.5 and 0.25. At 4 Hz the unit ratio occurs with phase −120°.',
        ),
        t('The remaining angle to −180° is 180° − 120° = 60°.'),
      ],
      'Changing both voltage amplitudes by the same factor would leave the linear ratio unchanged.',
      [[120, 'The lag is 120°. The margin is the angle left before reaching 180°.']],
    ),
    num(
      'What gain margin factor remains if k is increased to 2?',
      'Gain margin factor',
      '',
      2,
      0.001,
      'At the phase crossing, apply the proposed gain before inverting the magnitude.',
      [
        t('At 16 Hz the nominal ratio is 0.1/0.4 = 0.25 and phase is −180°.'),
        t('Doubling gain makes the magnitude 0.5 there. Its reciprocal gives a factor of 2.'),
      ],
      'That factor is additional to the doubling already applied.',
      [[4, 'Four is the nominal margin. Apply the proposed multiplier as well.']],
    ),
    num(
      'Predict the nominal closed command-to-output amplitude ratio at 8 Hz.',
      'Closed amplitude ratio',
      '',
      0.5 / Math.sqrt(1.25 - Math.sqrt(3) / 2),
      0.00055,
      'The denominator is the magnitude of the complex sum 1 + L. Square it using the measured phase.',
      [
        t(
          'Negative feedback gives L/(1 + L). The squared denominator magnitude is 1 + 0.5² + 2 × 0.5 cos(−150°) = 0.383975.',
        ),
        t('Divide 0.5 by the square root to obtain 0.8069. The held ratio is 0.803.'),
      ],
      'A direct sum of scalar magnitudes in the denominator would ignore the phase entirely.',
      [[1 / 3, 'A return signal at −150° cannot be added to unity as a positive real number.']],
    ),
    decide(
      'Which candidate clears the three open-loop screening criteria?',
      [
        [
          'k = 0.5 for the largest margins.',
          'At half gain the crossing is 2 Hz, below the specified minimum.',
        ],
        [
          'k = 2 because its gain margin just meets the limit.',
          'Its crossover moves to 8 Hz, giving only 30° of phase margin.',
        ],
        [
          'k = 1 at the 4 Hz crossover.',
          'At 4 Hz it has 60° phase margin and a gain margin factor of 4.',
        ],
      ],
      2,
      'Locate the row where the nominal ratio equals the reciprocal of each trial gain.',
      [
        t('For k = 0.5, 1 and 2 the corresponding crossover frequencies are 2, 4 and 8 Hz.'),
        t(
          'The corresponding phase margins are 90°, 60° and 30°. Only k = 1 clears both frequency and phase requirements, with a gain margin factor of 4.',
        ),
      ],
      'The stated crossing assumptions matter. A short sweep alone cannot exclude an unseen resonance.',
    ),
  ],
  report: assignment(
    'Reconcile open and closed tests',
    'Report all nominal closed amplitude checks and the largest absolute discrepancy. Explain whether the held record validates the alternate gain settings.',
    [
      'Name the selected setting and margins.',
      'Compute all four nominal ratios and their errors.',
      'Identify a follow-up sweep before extending the conclusion.',
    ],
    [
      t('Keep k = 1 for this screen. Its crossover is 4 Hz, phase margin 60° and gain margin factor 4.'),
      python(
        'Check all four held amplitude ratios with complex arithmetic.',
        `from cmath import rect
from math import radians
for m, p, y in [(2,-90,.895),(1,-120,1.002),(.5,-150,.803),(.25,-180,.333)]:
    loop = rect(m, radians(p))
    ratio = abs(loop/(1+loop))
    print(round(ratio, 4), round(abs(ratio-y), 4))`,
        `0.8944 0.0006
1.0 0.002
0.8069 0.0039
0.3333 0.0003`,
        'The largest discrepancy is about 0.0039 at 8 Hz. All four pass the 0.010 gate.',
      ),
      t(
        'These checks support the nominal amplitude model at the sampled points. A denser sweep near crossings and beyond 16 Hz would help test the single-crossing assumption. Test the other gains separately if they are reconsidered.',
      ),
    ],
  ),
  readings: [
    reading(
      'Åström and Murray · Frequency Domain Analysis',
      'https://fbswiki.org/wiki/index.php/Frequency_Domain_Analysis',
      'Connect the open-loop gain and phase at crossover to classical stability margins.',
    ),
    reading(
      'Åström and Murray · Robust Performance',
      'https://fbswiki.org/wiki/index.php/Robust_Performance',
      'Relate the complex distance from the critical point to closed-loop sensitivity.',
    ),
  ],
} satisfies Investigation
