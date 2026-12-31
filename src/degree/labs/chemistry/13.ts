import drawing from '../../figures/labs/chemistry/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How precisely can the cell compare two ion activities?',
  question:
    'A concentration cell compares a process stream with a reference. Does a reading near a fourfold activity ratio justify the narrow acceptance band in a proposed monitor?',
  predict:
    'Swap the meter leads while leaving the two chemical states unchanged. Predict which part of a reading reverses sign and which part stays fixed if the meter has an internal offset.',
  context: [
    t(
      'The two electrodes share the same reversible reduction of a metal ion to a pure solid. The standard potentials cancel. Assume 298.15 K, negligible junction potential and open-circuit readings. The dimensionless ratio R is process ion activity divided by reference ion activity.',
    ),
    t(
      'Positive wiring measures the process electrode relative to the reference. Reverse wiring negates only the cell signal. The meter adds the same offset b in both directions. Use the stated rounded factor as exact in this model. The half-reaction transfers n electrons per metal ion, with n equal to 1 or 2.',
      String.raw`V_+=b+E,\qquad V_-=b-E,\qquad E=\frac{59.2\ \mathrm{mV}}n\log_{10} R`,
    ),
    t(
      'Use standards 1 through 3 to choose n and standard 4 for a check. Pair 5 is unknown. Its corrected cell voltage has a combined bounded error of ±0.100 mV including rounding. Claim conformity only if the entire inferred R interval fits within 3.98 to 4.02.',
    ),
  ],
  record: {
    title: 'Reversed-lead cell potentials',
    method:
      'Synthetic open-circuit responses with a constant meter offset. Standard ratios are assigned exactly and voltages are printed to 0.001 mV. The zero in the last row of the ratio column is a missing-value code for the unknown sample. Hold out pairs 4 and 5.',
    columns: ['Pair', 'Known ratio or 0', 'Positive (mV)', 'Reversed (mV)'],
    rows: [
      [1, 1, 1.2, 1.2],
      [2, 10, 30.8, -28.4],
      [3, 100, 60.4, -58],
      [4, 0.1, -28.4, 30.8],
      [5, 0, 19.021, -16.621],
    ],
  },
  tasks: [
    num(
      'Estimate the slope of corrected voltage per tenfold increase in R across standards 1 to 3.',
      'Voltage per decade',
      'mV',
      29.6,
      0.0005,
      'Half the difference of the two lead readings removes the offset. The endpoint ratios span two decades.',
      [
        t(
          'The half-differences in order are 0, 29.6 and 59.2 mV. The common offset is the half-sum, 1.2 mV.',
        ),
        t(
          'The change from R = 1 to R = 100 is 59.2 mV across two decades. Each decade contributes 29.6 mV, consistent with n = 2.',
        ),
      ],
      'Reversing the concentration ratio to 0.1 gives the held corrected voltage of −29.6 mV.',
      [
        [
          59.2,
          'The end standards differ by two tenfold changes. Include both decades in the slope calculation.',
        ],
      ],
    ),
    num(
      'What is the central activity ratio of the unknown pair from the two signed readings?',
      'Activity ratio',
      '',
      10 ** (17.821 / 29.6),
      0.00055,
      'Take the half-difference and invert the base-ten logarithm with the calibrated slope.',
      [
        t(
          'The signal is (19.021 − (−16.621))/2 = 17.821 mV. Its positive sign places the process activity above the reference activity.',
        ),
        t('The ratio is 10 raised to 17.821/29.6, giving approximately 4.00001.'),
      ],
      'Halving the calibrated slope would greatly change the ratio. Verify the electron count before inverting the voltage.',
      [[2, 'A one-electron model would give about two. The calibration slope indicates two electrons.']],
    ),
    num(
      'What upper ratio follows from the stated voltage error bound?',
      'Upper activity ratio',
      '',
      10 ** (17.921 / 29.6),
      0.000055,
      'The exponential mapping is increasing. Add the voltage bound before converting to a ratio.',
      [
        t('The largest allowed corrected voltage is 17.921 mV.'),
        t('The corresponding ratio is 10 raised to 17.921/29.6 ≈ 4.03124. This exceeds 4.02.'),
      ],
      'The lower voltage of 17.721 mV gives a ratio of about 3.96901.',
      [
        [
          4.1,
          'The ±0.100 interval applies to millivolts. Convert both endpoints through the logarithmic calibration.',
        ],
      ],
    ),
    decide(
      'What should the monitor display for the unknown?',
      [
        [
          'Conforming because the central estimate rounds to 4.00.',
          'The acceptance rule applies to the full interval. The upper and lower edges extend beyond the band.',
        ],
        [
          'Confirmed outside because the upper ratio exceeds 4.02.',
          'The interval also contains values inside the band. An upper bound alone does not prove an out-of-band state.',
        ],
        [
          'Indeterminate because the ratio interval crosses a limit.',
          'The calibration and reversed standard agree, yet the bounded uncertainty prevents the requested classification.',
        ],
      ],
      2,
      'Check both interval edges and ask which values are still plausible.',
      [
        t(
          'The interval spans approximately 3.96901 to 4.03124. It overlaps the required band but extends beyond it in both directions.',
        ),
        t(
          'An open-circuit voltage constrains activity under the assumed electrode model. Interpreting the result directly as a concentration ratio would also require information about activity coefficients.',
        ),
      ],
      'The known ratio marker of zero in the final row represents missing information. Never apply a logarithm to it.',
    ),
  ],
  report: assignment(
    'Set a voltage-resolution budget',
    'Keep the corrected central reading fixed at 17.821 mV and the slope exact. Determine the largest symmetric voltage error allowance that can fit the ratio band. Distinguish this allowance from the printed number of digits.',
    [
      'Verify the offset and slope with the reversed standard.',
      'Convert both ratio limits back to millivolts and identify the tighter margin.',
      'Recommend an additional check before claiming conformity.',
    ],
    [
      t('The fourth pair gives a 1.200 mV offset and −29.600 mV of cell signal as predicted for R = 0.1.'),
      t(
        'The band endpoints give 29.6 log₁₀(3.98) and 29.6 log₁₀(4.02), about 17.7565 and 17.8851 mV. The upper side is tighter. The largest symmetric allowance is 29.6 log₁₀(4.02) − 17.821, about 0.0641 mV. A ±0.064 mV specification fits.',
      ),
      t(
        'The proposed ±0.100 mV exceeds that allowance even though three decimals are displayed. Check repeat behavior, offset stability and the assumed negligible junction potential against separate near-band references.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Chemistry 2e · Potential, free energy, and equilibrium',
      'https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium',
      'Check the base-ten Nernst factor and how a concentration cell cancels the standard potentials.',
    ),
    reading(
      'OpenStax Chemistry 2e · Electrode and cell potentials',
      'https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials',
      'Verify the potential sign by subtracting the reference reduction potential.',
    ),
  ],
} satisfies Investigation
