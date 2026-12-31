import drawing from '../../figures/labs/chemistry/01'
import {withWords} from '../../unitWords'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which fraction belongs on the hydrate inventory?',
  question:
    'A supplier describes a blend as 65% of the more hydrated salt. Does the mass record support that number as a fraction of formula units, and is the blend uniform across later samples?',
  predict:
    'Two jars contain the same number of salt formula units. One has more bound water per unit. Predict which jar contributes the larger share when the contents are compared by mass.',
  context: [
    t(
      'Assume this fictional store contains only X·H₂O and X·7H₂O. Each formula unit contains one X. Use molar masses of 120 g/mol for dry X and 18 g/mol for water. Every mass decrease is assigned to bound water and the dry residue contains all the original X.',
    ),
    t(
      'Each row lists a container tare and two gross masses for the same portion. Subtract the tare before counting dry formula units. Let x be the fraction of X units originally in X·7H₂O.',
      String.raw`r=\frac{n_{\mathrm{water}}}{n_X}=1(1-x)+7x`,
    ),
    t(
      'The claim refers to formula units. Pool portions 1 through 4 by combining the material, then require the pooled estimate and each of portions 5 and 6 individually to fall from 60% through 70% inclusive. Treat this as an inventory check under the stated composition assumption.',
    ),
  ],
  record: {
    title: 'Container and material masses',
    method:
      'Synthetic mass balances for two assigned hydrates. The numbers are exact to the printed 0.001 g for this calculation. Use the first four portions together. Keep the last two separate for the uniformity check.',
    columns: ['Portion', 'Tare (g)', 'Gross initial (g)', 'Gross dry (g)'],
    rows: [
      [1, 15, 27.816, 22.2],
      [2, 18, 25.68, 22.8],
      [3, 14, 25.22, 20],
      [4, 23, 43.28, 35],
      [5, 10, 30.82, 22],
      [6, 16, 25.06, 22],
    ],
  },
  tasks: [
    withWords(num(
      'How many moles of X are present in the first four portions together?',
      'Dry amount',
      'mol',
      0.25,
      0.00005,
      'Count the dry mass after removing each container. Both hydrates contribute one X per formula unit.',
      [
        t('The net dry masses are 7.2, 4.8, 6.0 and 12.0 g. Together they give 30.0 g of X.'),
        t('Dividing by 120 g/mol gives 0.250 mol of X.'),
      ],
      'Using an initial hydrated mass here would assign water to the dry salt inventory.',
      [[0.4333, 'Use the pooled dry mass. The initial mass includes 21.996 g of water.']],
    )),
    num(
      'What percentage of the pooled X formula units belonged to the seven-water form?',
      'Formula-unit percentage',
      '%',
      64.8,
      0.005,
      'Use initial mass minus dry mass for water. Each unit carries at least one water molecule and the more hydrated form adds six more.',
      [
        t(
          'The gross mass losses total 21.996 g, equal to 1.222 mol of water. The ratio is 1.222/0.250 = 4.888.',
        ),
        t('Solving 1 + 6x = 4.888 gives x = 0.648, or 64.8% of the X units.'),
      ],
      'An equal average of the four individual percentages would give every portion equal influence despite the unequal dry amounts.',
      [
        [
          65,
          'An unweighted average of four portion percentages gives 65%. Pool the mole counts before dividing.',
        ],
      ],
    ),
    num(
      'Now express that same seven-water material as a percentage of the initial pooled material mass, excluding containers.',
      'Mass percentage',
      '%',
      76.64435725825,
      0.0055,
      'One mole of the seven-water form has mass 120 + 7 × 18 grams. Include its bound water in both the component and total masses.',
      [
        t('The seven-water amount is 0.648 × 0.250 = 0.162 mol, giving 0.162 × 246 = 39.852 g.'),
        t(
          'The pooled initial material weighed 30.000 + 21.996 = 51.996 g. Its seven-water mass fraction is 39.852/51.996 ≈ 76.64%.',
        ),
      ],
      'The remaining 0.088 mol of one-water material weighs 12.144 g. The two masses sum to 51.996 g.',
      [
        [
          64.8,
          'The seven-water units are heavier. Weight each form by its own molar mass for the mass fraction.',
        ],
      ],
    ),
    decide(
      'Which statement fits the reserved portions?',
      [
        [
          'The pool and portion 5 pass, but portion 6 fails.',
          'The last two portions give seven-water formula fractions of 65% and 40%. A pooled agreement can mask a local discrepancy.',
        ],
        [
          'The pool and each portion pass.',
          'The agreed test checks two unpooled portions independently.',
        ],
        [
          'The pool fails on the seven-water mass fraction.',
          'The tolerance was specified for the number of formula units.',
        ],
      ],
      0,
      'Compute each reserved water-to-X mole ratio and compare each derived x with the same limits.',
      [
        t(
          'Portion 5 loses 8.82 g of water from 12 g dry salt, giving r = 4.9. Portion 6 loses 3.06 g from 6 g dry salt, giving r = 3.4.',
        ),
        t(
          'Their respective fractions are (4.9 − 1)/6 = 0.65 and (3.4 − 1)/6 = 0.40. The second is below the required lower bound.',
        ),
      ],
      'A mass balance cannot distinguish an unmodeled volatile component from water without additional evidence.',
    ),
  ],
  report: assignment(
    'Reconcile the stock record',
    'Find the fraction that would result from pooling all six portions after the individual check. Explain why that pooled value cannot replace the signed-off test. Identify one composition assumption to check independently.',
    [
      'Report separate formula and mass fractions for the first pool.',
      'Calculate the six-portion amount of X and the total amount in the seven-water form.',
      'Explain the discrepancy and propose an independent composition check.',
    ],
    [
      t(
        'The original pool gives 64.8% by formula count and 76.64% by mass. Both describe the same 0.162 mol of seven-water material.',
      ),
      t(
        'The new portions add 0.100 and 0.050 mol of X, with seven-water amounts of 0.065 and 0.020 mol. The six-portion fraction is 0.247/0.400 = 61.75%.',
      ),
      t(
        'The larger pool would meet the numerical limits but conceal portion 6. Preserve the individual failure and request an independent identification of the hydrate forms or evidence that only water left the material.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Chemistry 2e · Chemical formulas',
      'https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas',
      'Check how subscripts and hydration numbers change the atom inventory.',
    ),
    reading(
      'OpenStax Chemistry 2e · Formula mass and the mole concept',
      'https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept',
      'Compare formula count, amount and mass using the molar mass of each hydrate.',
    ),
  ],
} satisfies Investigation
