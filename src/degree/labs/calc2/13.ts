import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  title: 'Which electrode limits the calibration series?',
  question:
    'A displacement pickup combines six small capacitor patches in parallel. Can a quadratic fit derived at zero travel replace the full model over the required approach?',
  predict:
    'Each patch adds C/(1 − x/h) to total capacitance. Its initial capacitance C and initial gap h are positive. The same displacement x closes every gap. When you expand about x = 0, which patch limits convergence? Could a convergent series still give a poor three-term estimate?',
  context: [
    t(
      'Use the supplied ideal model. A positive displacement x in mm closes all gaps by the same amount. Patch j has initial gap hⱼ and zero-displacement capacitance Cⱼ. Ignore fringing and any change in surface area. Capacitances add in parallel.',
      String.raw`C(x)=\sum_j\frac{C_j}{1-x/h_j}`,
    ),
    t(
      'Expand each denominator about x = 0 as a geometric series. The coefficient of xᵏ is the sum of Cⱼ divided by hⱼᵏ. The degree-two model uses powers zero, one and two. A geometric series converges only when the absolute ratio is below one.',
    ),
    t(
      'For the handoff, the allowable absolute error is 0.020 pF for every approach from 0 to 0.40 mm. Keep the full rational sum as the independent comparison. For a degree m polynomial the omitted part of one patch has this exact form.',
      String.raw`R_{m,j}=C_j\frac{(x/h_j)^{m+1}}{1-x/h_j}`,
    ),
  ],
  record: {
    title: 'Initial geometry and parallel contributions',
    method:
      'Synthetic patch data were assigned positive initial gaps and capacitances with different area weights. Treat printed parameters as exact model inputs. Use every patch to construct coefficients at zero. Check first at 0.20 mm and reserve 0.40 mm as the final travel test. No physical measurements or calibration uncertainties are implied.',
    columns: ['Patch ID', 'Gap (mm)', 'Initial C (pF)'],
    rows: [
      [1, 0.5, 0.04],
      [2, 0.8, 0.2],
      [3, 1, 0.3],
      [4, 1.2, 0.48],
      [5, 1.5, 0.6],
      [6, 2, 0.8],
    ],
  },
  tasks: [
    num(
      'Sum the first-order coefficients from all six patches. Report the slope of the expansion at zero in pF/mm.',
      'Slope in pF/mm',
      '',
      1.83,
      0.0005,
      'The linear term of a geometric series contains one power of the gap in the denominator.',
      [
        t('The six contributions in pF/mm are 0.08, 0.25, 0.30, 0.40, 0.40 and 0.40.'),
        t('Their sum is 1.83 pF/mm. Every patch gains capacitance as the gap closes.'),
      ],
      'Direct differentiation of each rational term at zero gives the same sum.',
      [[2.42, 'Adding the initial capacitances yields the constant coefficient in pF.']],
    ),
    num(
      'Evaluate the complete degree-two expansion at 0.20 mm. Report capacitance to four decimals.',
      'Quadratic prediction',
      'pF',
      2.8489,
      0.000055,
      'Compute the constant and quadratic coefficients using all patches before substituting travel.',
      [
        t(
          'The constant sum is 2.42 pF. Summing each initial contribution divided by squared gap gives 1.5725 pF/mm².',
        ),
        t('At x = 0.20 mm, the three terms sum to 2.42 + 1.83·0.20 + 1.5725·0.20² = 2.8489 pF.'),
      ],
      'The rational sum is about 2.86553 pF. The quadratic passes the first check with an error of about 0.01663 pF.',
      [[2.786, 'This includes only the constant and linear terms.']],
    ),
    num(
      'At the reserved 0.40 mm approach, find full model minus quadratic in pF to four decimals.',
      'Omitted capacitance',
      'pF',
      0.23458181818181822,
      0.000055,
      'Sum the geometric remainders, or recompute both complete models at this displacement.',
      [
        t(
          'The rational sum is about 3.638182 pF. The quadratic gives 2.42 + 1.83·0.40 + 1.5725·0.40² = 3.4036 pF.',
        ),
        t(
          'The omitted amount is about 0.2346 pF. All geometric ratios are positive here, so truncation is biased downward.',
        ),
      ],
      'Patch 1 alone contributes 0.04·0.8³/(1 − 0.8) = 0.1024 pF of the error.',
      [
        [
          0.1024,
          'That is only the smallest-gap contribution. The other five remainders add with the same sign.',
        ],
      ],
    ),
    decide(
      'Which statement about the complete power series and the requested quadratic follows?',
      [
        [
          'The largest capacitance sets a 2 mm convergence radius.',
          'Even a small positive coefficient can carry a nearer singularity.',
        ],
        [
          'The series converges for absolute travel below 0.50 mm, yet the quadratic misses the endpoint tolerance.',
          'Patch 1 fixes the nearest singularity and its geometric ratio is already 0.8 at the endpoint.',
        ],
        [
          'At x = −0.50 mm every term is finite, so the power series must converge there.',
          'The first rational term is finite there, but its series terms alternate with constant magnitude.',
        ],
      ],
      1,
      'Inspect each ratio and distinguish convergence of an infinite sum from an error bound for a finite polynomial.',
      [
        t(
          'The nearest positive pole is at 0.50 mm and no other patch cancels it. At the opposite boundary the first patch series fails the term test.',
        ),
        t('At 0.40 mm all six series converge but the quadratic error greatly exceeds 0.020 pF.'),
      ],
      'A higher degree or direct evaluation can be tested without changing the specified travel range.',
    ),
  ],
  report: assignment(
    'Choose the shortest adequate polynomial',
    'Select the lowest degree meeting the 0.020 pF absolute error criterion over the complete approach. Treat this as a model comparison only.',
    [
      'Justify the location of the largest remainder.',
      'Compute the remainders at two successive degrees bracketing the criterion.',
      'Recommend a degree or a direct evaluation and identify an unmodeled physical effect to investigate.',
    ],
    [
      t(
        'On the nonnegative approach interval each patch remainder increases with x and decreases with degree. The maximum total remainder is therefore at 0.40 mm.',
      ),
      t(
        'The sum there is approximately 0.021932 pF at degree 9 and 0.017401 pF at degree 10. Degree 10 is the smallest qualifying choice.',
      ),
      t(
        'A ten-degree polynomial requires eleven coefficients. Compare implementation cost with evaluating six rational terms. Validate fringing and nonuniform displacement separately before treating model agreement as device accuracy.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 2, 6.1 · Power Series and Functions',
      'https://openstax.org/books/calculus-volume-2/pages/6-1-power-series-and-functions',
      'Check how individual geometric ratios determine a common interval and why endpoints require separate tests.',
    ),
    reading(
      'OpenStax University Physics 2 · Capacitors and capacitance',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/capacitors-and-capacitance/',
      'Relate the inverse dependence on plate separation to the supplied small-patch model.',
    ),
  ],
} satisfies Investigation
