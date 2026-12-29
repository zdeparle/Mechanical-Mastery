import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  title: 'How much gas fits outside the marked volume?',
  question:
    'A sealed bellows shows an apparent loss of gas when its stroke changes. Can an unmarked connecting volume explain the calibration record and both warm checks?',
  predict:
    'At fixed temperature, compare indicated volume with total gas volume. Predict whether ignoring a fixed connector makes the calculated amount vary most at the short or long end of the stroke.',
  context: [
    t(
      'A dry ideal gas fills an indicated bellows volume V and an unknown rigid connector volume D. Pressure is absolute and temperature is uniform after each change. Use R = 8.314 kPa·L/(mol·K). There is no condensation or reaction.',
    ),
    t(
      'The first four readings share the same amount of gas at 300 K. Solve for D with readings 1 and 4 using equal pressure-volume products. Use readings 2 and 3 for an internal check.',
      String.raw`P(V+D)=nRT,\qquad P_1(V_1+D)=P_4(V_4+D)`,
    ),
    t(
      'Use the fitted connector volume to evaluate the last two independent inventory checks. Each should agree with the calibration amount within 1% of that amount. The checks use the same nominal connector and the same gas species.',
    ),
  ],
  record: {
    title: 'Absolute pressure at each indicated volume',
    method:
      'Synthetic ideal-gas balances with a fixed additional volume. Treat volumes and temperatures as exact and pressure as rounded to 0.001 kPa. Reserve checks 5 and 6 at the higher temperature.',
    columns: ['Check', 'Indicated (L)', 'T (K)', 'P (kPa)'],
    rows: [
      [1, 1, 300, 166.28],
      [2, 1.5, 300, 124.71],
      [3, 2, 300, 99.768],
      [4, 2.5, 300, 83.14],
      [5, 1.5, 330, 137.181],
      [6, 1.5, 330, 126.207],
    ],
  },
  tasks: [
    num(
      'Find the connecting volume D from the endpoint calibration readings.',
      'Connector volume',
      'L',
      0.5,
      0.0005,
      'Move the two terms containing D to one side before dividing by the pressure difference.',
      [
        t(
          'The pressure ratio is 166.280/83.140 = 2. Equal products imply 2(1 + D) = 2.5 + D with volumes in litres.',
        ),
        t(
          'Solving gives D = 0.500 L. The total volume therefore changes from 1.5 to 3.0 L across the endpoint checks.',
        ),
      ],
      'Doubling the corrected total volume halves the absolute pressure for an isothermal ideal gas.',
      [[1.5, 'The change in bellows volume equals 1.5 L. The connector remains present at both endpoints.']],
    ),
    num(
      'Using the corrected volumes, infer the calibration inventory in millimoles from the mean of checks 2 and 3.',
      'Calibration amount',
      'mmol',
      100,
      0.005,
      'Compute P times total volume for each middle row before dividing by R and T.',
      [
        t('The two corrected products are 124.710 × 2.000 and 99.768 × 2.500. Both equal 249.420 kPa·L.'),
        t('Divide by 8.314 × 300 to obtain 0.100 mol, or 100 mmol.'),
      ],
      'The endpoint calculations reproduce this inventory independently.',
      [[0.1, 'The ideal gas constant used here returns moles. Convert the answer to millimoles.']],
    ),
    num(
      'For check 6 calculate the signed percentage change from the calibration amount.',
      'Inventory change',
      '%',
      100 * (126.207 / 137.181 - 1),
      0.0055,
      'At unchanged inventory and total volume, pressure would rise in direct proportion to absolute temperature.',
      [
        t(
          'The 300 K pressure at 1.5 L indicated volume is 124.710 kPa. At 330 K the unchanged prediction is 137.181 kPa.',
        ),
        t('The ratio 126.207/137.181 is about 0.92000. Subtract one and multiply by 100 for −8.00%.'),
      ],
      'A lower inferred inventory can coexist with pressure above the original cold pressure.',
      [[8, 'The requested change is later minus initial, so an apparent loss has negative sign.']],
    ),
    decide(
      'What does the connector correction establish?',
      [
        [
          'All six checks are consistent because both warm pressures exceed the cold pressure at the same stroke.',
          'The expected pressure rise depends on the temperature ratio. Check 6 falls short of it.',
        ],
        [
          'The connector explains the calibration trend and check 5. Investigate the discrepancy at check 6.',
          'Check 5 agrees with 100 mmol while check 6 gives about 92 mmol. The latter fails the 1% gate.',
        ],
        [
          'Check 6 proves that the connector leaked.',
          'A temperature or volume discrepancy could change the inferred amount as well. The record cannot locate a leak.',
        ],
      ],
      1,
      'Use the corrected inventory at each warm state and compare it with the permitted interval of 99 to 101 mmol.',
      [
        t(
          'At the same volume and temperature the ratio of the two warm pressures is also the ratio of their inferred amounts.',
        ),
        t(
          'One warm result falls outside the accepted range. Preserve the discrepancy and verify the state measurements independently.',
        ),
      ],
      'At fixed gas amount the pressure would vary inversely with the entire occupied volume.',
    ),
  ],
  report: assignment(
    'Audit the temperature explanation',
    'Assume the amount is still 100 mmol in check 6. Find the uniform gas temperature that would explain its pressure at the stated total volume. Contrast that change with the printed pressure resolution.',
    [
      'Show the apparent uncorrected inventories at the two calibration endpoints.',
      'Compute the required check 6 temperature and its difference from the reported value.',
      'Explain what pressure rounding can and cannot account for.',
    ],
    [
      t(
        'Using only marked volume would give 66.67 mmol at check 1 and 83.33 mmol at check 4. Including the connector restores 100 mmol to both.',
      ),
      t(
        'The temperature required at check 6 would be 126.207 × 2/(0.100 × 8.314) = 303.60 K, about 26.40 K below the reported 330 K.',
      ),
      t(
        'The 10.974 kPa pressure discrepancy is much larger than the 0.0005 kPa rounding half-width of a single reading. Review temperature equilibration and volume identification before inferring a physical gas loss.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Chemistry 2e · Ideal gas law',
      'https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law',
      'Use absolute temperature, absolute pressure and the entire occupied volume in the gas law.',
    ),
  ],
} satisfies Investigation
