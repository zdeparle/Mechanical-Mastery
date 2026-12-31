import drawing from '../../figures/labs/calc3/09'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Reconcile a coating map with the scale',
  question:
    'A scanner reports an ordinary average coating density on a widening strip. Does giving each scan station equal weight reproduce the mass measured over the actual coating area?',
  predict:
    'The strip widens linearly along its length while the coating mass per unit area falls linearly. Which equal-length slices represent more area? Predict whether weighting scan densities equally will overestimate or underestimate the area-weighted mean.',
  context: [
    t(
      'A dimensionless scanner coordinate u advances along the strip and v runs from 0 to 1 across its width. The physical map in centimeters has x = au and y = 0.2u² + W(u)v. Infer a and the affine functions W and σ from the position, width and density columns. Density σ is uniform across v at fixed u.',
    ),
    t(
      'Construct the area factor from the determinant. The quantity integrated against the scanner coordinates must represent density per physical area multiplied by physical area per coordinate pair.',
      String.raw`dA=\left|\det\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv,\qquad M(U)=\int_0^U\int_0^1\sigma(u)\,dA`,
    ),
    t(
      'The final column is a separate scale indication for the cumulative coating up to each station. Keep all scale values out of the density and geometry calculations. Require a discrepancy no larger than 0.50 mg at each of the final three stations.',
    ),
  ],
  record: {
    title: 'Travel, width and deposited coating',
    method:
      'Synthetic geometry and density follow affine functions of u and are treated as exact. Simulated cumulative scale indications include small deviations and were rounded to 0.1 mg. Fit geometry and density using the first two rows and check their continuation with later rows. Reserve the scale column for independent comparisons.',
    columns: ['u (index)', 'x (cm)', 'Width (cm)', 'Density (mg/cm²)', 'Scale (mg)'],
    rows: [
      [0, 0, 2, 8, 0],
      [1, 2, 3, 7, 37.4],
      [2, 4, 4, 6, 82.5],
      [3, 6, 5, 5, 132.1],
      [4, 8, 6, 4, 181.5],
      [5, 10, 7, 3, 226.4],
      [6, 12, 8, 2, 264.3],
    ],
  },
  tasks: [
    num(
      'Reconstruct the strip map and calculate the total physical area through the last station.',
      'Strip area',
      'cm²',
      60,
      0.005,
      'The x-coordinate is independent of v, so only one product contributes to the determinant.',
      [
        t(
          'The first two rows give a = 2 and W = 2 + u, consistent with the remaining widths. The area factor is 2(2 + u). The shift 0.2u² in y does not change this determinant.',
        ),
        t('Integrating over 0 ≤ v ≤ 1 and 0 ≤ u ≤ 6 gives 4·6 + 6² = 60 cm².'),
      ],
      'The axial extent is 12 cm and the mean width is 5 cm, confirming the same area.',
      [[30, 'The scanner index advances two physical centimeters per unit. Include that scale factor.']],
    ),
    num(
      'Use the measured density trend and the Jacobian to calculate the modeled total mass.',
      'Coating mass',
      'mg',
      264,
      0.005,
      'Infer the linear density from its first two rows, then multiply by the local area factor before integrating.',
      [
        t(
          'The density is 8 − u in mg/cm². Integrating across v leaves the polynomial 2(2 + u)(8 − u) = 32 + 12u − 2u².',
        ),
        t('Its cumulative mass is 32U + 6U² − 2U³/3. At U = 6 this gives 264 mg.'),
      ],
      'The area-weighted mean is 264/60 = 4.4 mg/cm², within the observed density range.',
      [[300, 'This is the result from equal weighting of stations. The widest stations have lower density.']],
    ),
    num(
      'Find the largest absolute discrepancy of the integrated model from the three reserved scale readings. Report in mg to two decimals.',
      'Worst scale error',
      'mg',
      0.3,
      0.0055,
      'Compare cumulative quantities at U = 4, 5 and 6. Do not sum cumulative readings.',
      [
        t('The model predicts approximately 181.333, 226.667 and 264.000 mg.'),
        t(
          'The absolute discrepancies from the printed record are about 0.167, 0.267 and 0.300 mg. The maximum is 0.30 mg.',
        ),
      ],
      'With nearest-tenth rounding the maximum possible discrepancy remains at most 0.35 mg.',
      [
        [
          0.26666667,
          'That discrepancy occurs one station before the largest. Include the terminal measurement.',
        ],
      ],
    ),
    decide(
      'Which reduction should be used for this strip under the stated model?',
      [
        [
          'Use the printed density mean because the u stations are equally spaced.',
          'Equal axial spacing covers unequal areas as width changes.',
        ],
        [
          'Use the Jacobian because equal u steps span unequal areas.',
          'The determinant tracks the changing physical area and the check residuals meet the screen.',
        ],
        [
          'Add the seven scale readings to estimate the coating mass.',
          'Each scale indication already contains all preceding material.',
        ],
      ],
      1,
      'Compare the two implied total masses against the independent final indication.',
      [
        t(
          'The station mean is 5 mg/cm² and would imply 300 mg. This differs from the last scale reading by 35.7 mg.',
        ),
        t('The weighted prediction differs by just 0.3 mg and meets every specified check.'),
      ],
      'A new coating with substantial variation across its width would need density data at several values of v.',
    ),
  ],
  report: assignment(
    'Correct the material-use report',
    'Approve the calculation only if the three reserved scale comparisons pass. Distinguish the effect of centerline bending from the effect of width variation.',
    [
      'Show the two partial derivatives forming each Jacobian column.',
      'Reconcile the weighted result with the equal-station calculation and express the latter’s excess relative to modeled mass.',
      'State how you would test the assumption of transverse uniformity.',
    ],
    [
      t(
        'The map columns are (2,0.4u + v) and (0,2 + u). Their determinant is 2(2 + u). The centerline shift shears each slice without changing its area in this coordinate model.',
      ),
      t(
        'The weighted prediction passes. Equal station weighting adds 36 mg relative to 264 mg, an overestimate of about 13.64%.',
      ),
      t(
        'Reserve additional density readings near both edges and at the center for several u stations. A transverse trend would require integrating σ(u,v) over the measured width.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 3, 5.7 · Change of Variables in Multiple Integrals',
      'https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals',
      'Track how the determinant converts a rectangular parameter domain to a nonuniform physical area.',
    ),
  ],
} satisfies Investigation
