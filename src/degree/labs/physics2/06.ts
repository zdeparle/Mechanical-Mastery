import drawing from '../../figures/labs/physics2/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How long must the sampler wait after a channel switch?',
  question:
    'A multiplexed instrument reads a different voltage on each range. Can the 36 kΩ range give a settled reading within its 60 ms time slot?',
  predict:
    'A source with fixed positive series resistance charges the same initially empty capacitor on each trial. A load resistor of either 12 or 60 kΩ is connected across it. Which load takes longer to reach the same fraction of its own plateau? Can waiting remove a difference in plateaus?',
  context: [
    t(
      'Model the sensor as an ideal constant voltage S in series with an unknown positive resistance R. A range connects a known resistor L and a 2.00 μF capacitor in parallel from the output to ground. The capacitor starts discharged at each trial.',
    ),
    t(
      'A settled capacitor carries zero current. For the transient, set the ideal voltage source to zero to find the resistance seen by the capacitor. Use kΩ and μF to obtain milliseconds.',
      String.raw`V_\infty=S\frac{L}{R+L},\qquad V(t)=V_\infty(1-e^{-t/\tau}),\qquad \tau=C\frac{RL}{R+L}`,
    ),
    t(
      'Identify S and R using only the 12 and 60 kΩ plateaus. A time slot passes if the observed voltage reaches 98% of the 36 kΩ plateau. Treat readings within 2 mV of the predicted voltage as consistent with the model.',
    ),
  ],
  record: {
    title: 'Plateaus and one timed sweep',
    method:
      'Synthetic divider calculations with single-pole charging, rounded to 1 mV. A row marked settled = 1 is a DC measurement and has a dummy time of zero. Hold all 36 kΩ rows for validation.',
    columns: ['L (kΩ)', 'Settled (1/0)', 'Time (ms)', 'Output (V)'],
    rows: [
      [12, 1, 0, 1.8],
      [60, 1, 0, 3],
      [36, 1, 0, 2.7],
      [36, 0, 0, 0],
      [36, 0, 12, 1.314],
      [36, 0, 24, 1.988],
      [36, 0, 60, 2.604],
      [36, 0, 75, 2.658],
    ],
  },
  tasks: [
    num(
      'Infer the series resistance from the two calibration plateaus.',
      'Source resistance',
      'kΩ',
      12,
      0.01,
      'The ideal voltage equals the terminal voltage plus the drop from the measured load current through R.',
      [
        t(
          'The two load currents are 1.8/12 = 0.150 mA and 3/60 = 0.050 mA. The larger current pulls the terminal down by an additional 1.2 V.',
        ),
        t('The change of 0.100 mA through R accounts for 1.2 V. The resistance is 12 kΩ.'),
      ],
      'Each point extrapolates to the same open terminal voltage of 3.6 V.',
      [[24, 'Use the change in current between the two loads. The 60 kΩ range still takes current.']],
    ),
    num(
      'Predict the time constant on the 36 kΩ range.',
      'Time constant',
      'ms',
      18,
      0.01,
      'After zeroing the source, both resistors connect the output to ground.',
      [
        t('The parallel combination is 12 × 36 / (12 + 36) = 9 kΩ.'),
        t('Multiplying by 2 μF gives 18 ms. The fitted source predicts 3.6 × 36/48 = 2.7 V at equilibrium.'),
      ],
      'The two resistance paths give a smaller time constant than the 24 ms from the source resistance alone.',
      [[24, 'The range resistor stays connected throughout charging.']],
    ),
    num(
      'Find the earliest model time at which the 36 kΩ output reaches 98% of its plateau.',
      'Threshold time',
      'ms',
      -18 * Math.log(0.02),
      0.0055,
      'The missing fraction decays exponentially and starts at one.',
      [
        t('At the threshold the fraction remaining is 0.02. Solve exp(−t/18) = 0.02 with t in milliseconds.'),
        t('The crossing time is 18 ln(50) = 70.42 ms. The voltage then equals 2.646 V.'),
      ],
      'Four time constants leave approximately 1.83% missing.',
      [
        [
          72,
          'Four time constants are a useful upper estimate. Solve the logarithm for the earliest crossing.',
        ],
      ],
    ),
    decide(
      'Which recommendation do the reserved readings support?',
      [
        [
          'Retain 60 ms because its error from 2.7 V is below 0.1 V.',
          'The allowed error is 2% of 2.7 V, which is 54 mV.',
        ],
        [
          'Wait until this range reads at least 98% of 3.6 V.',
          'The resistive load keeps the plateau below 3.528 V for any delay.',
        ],
        [
          'Use 75 ms because the loaded threshold is reached.',
          'The later reading exceeds 2.646 V. Loading remains even after settling.',
        ],
      ],
      2,
      'Compare both timed readings with the loaded threshold and then with the open terminal voltage.',
      [
        t('The observed 2.604 V falls short by 42 mV. At 75 ms the reading of 2.658 V clears by 12 mV.'),
        t(
          'Both agree with the charging law. Increasing time alone cannot recover the unloaded source voltage.',
        ),
      ],
      'The plateau ratio is 0.75, independent of the capacitor size in this model.',
    ),
  ],
  report: assignment(
    'Write a timing and calibration note',
    'Document the slot decision and assess an alternate 1.50 μF capacitor without claiming to have tested it. Keep the source, range and initial voltage fixed.',
    [
      'Check all four positive-time readings against the 2 mV criterion.',
      'State a scale multiplier for a fully settled reading.',
      'Predict the revised crossing time and identify a remaining check.',
    ],
    [
      t(
        'Predictions at 12, 24, 60 and 75 ms are 1.31377, 1.98829, 2.60368 and 2.65814 V. The largest absolute discrepancy is about 0.32 mV.',
      ),
      t(
        'Use 75 ms with the original capacitor. A fully settled reading scales by 3.6/2.7 = 4/3. Multiplying a transient reading by this factor leaves its fractional settling error intact.',
      ),
      t(
        'The smaller capacitor shortens the threshold time to 13.5 ln(50) ≈ 52.81 ms. Check a fresh 60 ms trial and actual starting voltage before revising the schedule.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax University Physics 2 · 10.4 Electrical Measuring Instruments',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electrical-measuring-instruments/',
      'Check how finite instrument resistance changes a terminal voltage.',
    ),
    reading(
      'OpenStax University Physics 2 · 10.5 RC Circuits',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/rc-circuits/',
      'Find the exponential fraction still missing after one time constant.',
    ),
  ],
} satisfies Investigation
