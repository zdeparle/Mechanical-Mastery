import drawing from '../../figures/labs/circuits/08'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Can one capacitor correct the current in two operating modes?',
  question:
    'A fixture has a high-load mode and an idle mode. The same parallel capacitor reduces the current in one and increases it in the other. Can a fixed capacitance meet both requirements?',
  predict:
    'Sketch two lagging current phasors of different lengths. Add the same positive imaginary component to each and predict when the smaller current could become leading.',
  context: [
    t(
      'The fictional fixture uses an ideal 24 V RMS, 50 Hz sinusoidal bus. Take the voltage as real and positive with exp(iωt). Current enters each load. Positive imaginary current leads the voltage. Only two parallel branches draw current in each mode.',
    ),
    t(
      'Add the complex branch currents. A lossless parallel capacitor adds positive imaginary current with C in farads. Real power is 24 times the real current in amperes.',
      String.raw`I=I_1+I_2+i\,2\pi fCV,\qquad \mathrm{PF}=\frac{\operatorname{Re} I}{|I|}`,
    ),
    t(
      'Require power factor at least 0.90 and no leading total current in either mode. Use the nominal phasors for design. Check held current measurements against the predicted real and imaginary components within 0.002 A each.',
    ),
  ],
  record: {
    title: 'RMS current components on the shared bus',
    method:
      'Synthetic branch currents are exact nominal phasors. Mode 1 is high load and mode 2 is idle. Channel 1 or 2 is a branch with no correction. Channel 0 is the total with a 47 μF capacitor, rounded to 0.001 A. Reserve those totals for validation.',
    columns: ['Mode', 'Channel', 'C (μF)', 'Real (A)', 'Imag (A)'],
    rows: [
      [1, 1, 0, 0.5, -0.4],
      [1, 2, 0, 0.3, -0.2],
      [2, 1, 0, 0.25, -0.1],
      [2, 2, 0, 0.15, -0.05],
      [1, 0, 47, 0.8, -0.246],
      [2, 0, 47, 0.4, 0.204],
    ],
  },
  tasks: [
    num(
      'Find the high-load real power before correction.',
      'Real power',
      'W',
      19.2,
      0.005,
      'Take the real part of the sum of the two currents. Voltage is the phase reference.',
      [
        t('High-load current is (0.5 + 0.3) − i(0.4 + 0.2) = 0.8 − 0.6i A. Its RMS magnitude is 1 A.'),
        t('Real power is 24 × 0.8 = 19.2 W. The uncorrected power factor is 0.80.'),
      ],
      'A lossless capacitor changes the imaginary current without affecting the branch real power at fixed voltage.',
      [[24, 'Voltage times total current magnitude gives apparent power in volt-amperes.']],
    ),
    num(
      'With 47 μF connected, what signed imaginary current does the complete idle fixture draw?',
      'Idle quadrature current',
      'A',
      0.20437165132492865,
      0.00055,
      'Add the capacitor contribution to the sum of both idle imaginary components.',
      [
        t(
          'The uncorrected idle total is 0.40 − 0.15i A. The capacitor adds 2π × 50 × 47 × 10⁻⁶ × 24 ≈ 0.354372 A in positive quadrature.',
        ),
        t('The resulting imaginary component is +0.204372 A, matching the held +0.204 A within the gate.'),
      ],
      'A positive imaginary current here means the supply sees a leading load.',
      [[0.354372, 'The capacitor branch still shares the bus with both original lagging load branches.']],
    ),
    num(
      'What minimum capacitance brings mode 1 up to power factor 0.90 on the lagging side?',
      'High-load minimum',
      'μF',
      28.18930019020407,
      0.0055,
      'Solve for the largest allowed magnitude of the residual imaginary current at fixed real component. Then supply the difference capacitively.',
      [
        t('At 0.90 the allowed lagging component magnitude is 0.8√(1/0.90² − 1) = 0.38746 A.'),
        t(
          'Supply the remaining 0.6 − 0.38746 = 0.21254 A. Dividing the unrounded difference by 2π × 50 × 24 gives 28.19 μF.',
        ),
      ],
      'Correcting all the way to unity power factor would require more capacitance.',
      [
        [
          (0.6 / (2 * Math.PI * 50 * 24)) * 1e6,
          'That value cancels all of the high-load imaginary current. The requirement is 0.90.',
        ],
      ],
    ),
    decide(
      'Which option satisfies the ideal steady-state requirements?',
      [
        [
          'Leave 47 μF connected in both modes.',
          'In idle mode this gives a positive imaginary current and about 0.891 power factor.',
        ],
        [
          'Connect 47 μF during high load alone.',
          'High load then gives about 0.956 power factor. Idle without correction gives about 0.936. Both remain lagging.',
        ],
        [
          'Use the idle unity-power-factor capacitance in both modes.',
          'The largest nonleading idle capacitance is about 19.89 μF. It falls below the required high-load minimum.',
        ],
      ],
      1,
      'Compare the nonleading upper bound in idle with the minimum needed at high load.',
      [
        t(
          'At idle the maximum allowed compensating current is 0.15 A, corresponding to 19.89 μF. No fixed value can also reach 28.19 μF.',
        ),
        t(
          'In high load the predicted corrected current is 0.800 − 0.24563i A, agreeing with the held total. Removing the correction in idle leaves 0.400 − 0.150i A.',
        ),
      ],
      'This steady-state screen does not address transients, losses or harmonic response.',
    ),
  ],
  report: assignment(
    'Reconcile the two total-current readings',
    'Compare the predicted RMS current magnitudes with and without the 47 μF capacitor in each mode. A colleague claims that lower current proves lower energy consumption by the fixture. Evaluate that claim for the ideal bus and for a hypothetical upstream resistance.',
    [
      'List the four RMS magnitudes.',
      'Compute real power in each mode and separate branch power from upstream losses.',
      'Compare approximate line losses for 0.20 Ω of upstream resistance with the bus regulated at 24 V.',
    ],
    [
      t(
        'High-load current falls from 1.000 to 0.83686 A. Idle current rises from 0.42720 to 0.44919 A. Both held complex totals support the predictions.',
      ),
      t(
        'At a regulated bus the loads still take 19.2 W or 9.6 W respectively. An ideal capacitor consumes zero mean real power. A reduction in apparent power does not establish reduced fixture energy use.',
      ),
      t(
        'With 0.20 Ω upstream the high-load loss I²R changes from 0.200 to 0.140 W. Idle loss changes from 0.0365 to about 0.0404 W. Separate these upstream effects from power delivered at the bus.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT 6.002 · Sinusoidal steady state',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l16/',
      'Use RMS phasors to combine phase-shifted sinusoidal currents at the same frequency.',
    ),
    reading(
      'MIT 6.002 · The impedance model',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l17/',
      'Check the sign and magnitude of the current through a capacitor under sinusoidal excitation.',
    ),
  ],
} satisfies Investigation
