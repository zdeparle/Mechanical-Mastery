import drawing from '../../figures/labs/numerical/12'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Why does a converged temperature field miss the wall heat rate?',
  question:
    'A verification run reproduces every nodal temperature exactly, yet its boundary heat rate fails acceptance. Which reporting formula can meet the requirement with the smallest tested grid?',
  predict:
    'A derivative uses a difference between neighboring values. Predict whether exact temperatures at two different positions guarantee an exact wall derivative on a curved profile.',
  context: [
    t(
      'A manufactured one-dimensional solution spans a 1 m slab. With x in metres, T in °C equals 20 + 100x − 64x² − 16x³. The conductivity is 1.5 W/(m·K) and the wall area is 0.4 m². The outward normal at x = 0 points toward negative x.',
    ),
    t(
      'Define positive heat rate leaving that wall. Multiply the positive-x temperature derivative by kA. Compare a one-interval slope D₁ with a quadratic endpoint derivative D₂. The uniform spacing is h = 1/N metres.',
      String.raw`D_1=\frac{T(h)-T(0)}h,\qquad D_2=\frac{-3T(0)+4T(h)-T(2h)}{2h}`,
    ),
    t(
      'Choose the smallest listed N for which computed outward heat rate differs from the analytic reference by at most 0.050 W. Use the first three grids to predict the trend, then test N = 32 and 64.',
    ),
  ],
  record: {
    title: 'Near-wall nodes from a manufactured solution',
    method:
      'Synthetic exact cubic nodal values shown without rounding. The boundary temperature is 20 °C on all five grids. Reserve the last two grids for a convergence check.',
    columns: ['Intervals N', 'T(h) (°C)', 'T(2h) (°C)'],
    rows: [
      [4, 40.75, 52],
      [8, 31.46875, 40.75],
      [16, 25.99609375, 31.46875],
      [32, 23.06201171875, 25.99609375],
      [64, 21.54681396484375, 23.06201171875],
    ],
  },
  tasks: [
    num(
      'Compute the outward rate using the one-interval slope at N = 16.',
      'Wall rate',
      'W',
      57.5625,
      0.00055,
      'Take the difference from the boundary, divide by h and apply both conductivity and area.',
      [
        t('The change of 5.99609375 K over 1/16 m gives a slope of 95.9375 K/m.'),
        t(
          'Fourier heat flow points toward negative x. On this left face the outward rate is positive, 0.6 × 95.9375 = 57.5625 W.',
        ),
      ],
      'The analytic slope at the wall is 100 K/m. The concave profile gives a smaller secant slope.',
      [
        [
          -57.5625,
          'That is the signed flow in the positive x direction. Project it onto the outward normal of the left wall.',
        ],
      ],
    ),
    num(
      'Estimate the observed order of the one-interval rate using the first three grids. Take the base-two logarithm of the absolute ratio of successive differences, coarse difference first.',
      'Observed order',
      '',
      Math.log2(8.75 / 4.1875),
      0.00055,
      'The same constant factor kA multiplies both differences and cancels.',
      [
        t('First slopes are 83, 91.75 and 95.9375 K/m. The two increases are 8.75 and 4.1875 K/m.'),
        t(
          'The logarithm of their ratio gives 1.063. A first-power error with a smaller quadratic contribution fits this observation.',
        ),
      ],
      'Substituting the cubic gives D₁ = 100 − 64h − 16h² when h is entered in metres.',
      [[2, 'A second-order interior stencil would not automatically give the same order at a boundary.']],
    ),
    num(
      'Using D₂, find the signed rate error at N = 32 as computed minus analytic.',
      'Signed error',
      'W',
      0.01875,
      0.000055,
      'Use both near-wall temperatures and retain the factor of two in the denominator.',
      [
        t('The new slope is 100.03125 K/m. Terms quadratic in x cancel in this stencil.'),
        t('The heat rate is 60.01875 W against an exact 60 W. Subtracting leaves +0.01875 W.'),
      ],
      'D₂ = 100 + 32h² for this cubic. Halving h should reduce its error by four.',
      [[0.03125, 'That is the derivative error in K/m. Apply kA to get a heat rate error.']],
    ),
    decide(
      'Which tested grid and formula satisfy the selection rule?',
      [
        [
          'N = 16 and the quadratic formula.',
          'This gives 60.075 W. The absolute error still exceeds 0.050 W.',
        ],
        [
          'N = 32 and the quadratic formula.',
          'It is the first grid for which the two-interval formula clears the heat-rate requirement.',
        ],
        ['N = 64 and the one-interval slope.', 'Even the finest secant estimate misses by more than 0.6 W.'],
      ],
      1,
      'Check the last rejected grid as well as the first pass. Compare the two formulas individually.',
      [
        t('The quadratic errors at 16, 32 and 64 intervals are 0.075, 0.01875 and 0.0046875 W.'),
        t(
          'The one-interval result stays below the reference by at least 0.60234 W on these grids. Select N = 32 with D₂.',
        ),
      ],
      'Grid refinement and the choice of wall derivative both affect the reported quantity.',
    ),
  ],
  report: assignment(
    'Design a boundary regression test',
    'Recommend a stencil and provide a second verification that cancels the leading error by combining the two finest results of that stencil. State which parts of a thermal solver remain untested.',
    [
      'Show both rates on all grids.',
      'Confirm the fine-grid error ratio and extrapolated limit.',
      'Explain how a real boundary-value solve could add error.',
    ],
    [
      python(
        'Compare both formulas at the left wall.',
        `def temp(x):
    return 20 + 100*x - 64*x*x - 16*x**3
for n in (4, 8, 16, 32, 64):
    a, b = temp(1/n), temp(2/n)
    print(n, round(0.6*n*(a-20), 7), round(0.3*n*(4*a-b-60), 7))`,
        `4 49.8 61.2
8 55.05 60.3
16 57.5625 60.075
32 58.790625 60.01875
64 59.3976562 60.0046875`,
        'The two-interval formula clears the gate at 32 intervals.',
      ),
      t(
        'The final two D₂ errors differ by a factor of four. Combining rates as (4 × 60.0046875 − 60.01875)/3 gives exactly 60 W with the tabulated values.',
      ),
      t(
        'These samples assess only the reporting operator. A separate test of the source term, boundary conditions and solver residual must show that the computed temperatures themselves converge.',
      ),
    ],
  ),
  readings: [
    reading(
      'Driscoll & Braun · Collocation for linear problems',
      'https://fncbook.com/python/linear/',
      'Separate the approximated boundary derivative from the interior finite difference equations.',
    ),
    reading(
      'NASA Glenn · Examining spatial convergence',
      'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',
      'Check how a sequence of systematically refined grids supports an observed order estimate.',
    ),
  ],
} satisfies Investigation
