import drawing from '../../figures/labs/calc2/05'
import {withWords} from '../../unitWords'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Can a finer contact mesh settle the edge load?',
  question:
    'A contact model predicts an ever higher pressure near one edge. Can it still predict the total normal force, and how much force is lost if the analysis discards a narrow strip?',
  predict:
    'Pressure varies as the inverse square root of distance from the edge. Sample pressure at the far boundary of the first strip measured from the edge and integrate pressure across the whole strip for its force. If the strip width drops to one quarter, what happens to each quantity? The length along the edge stays fixed.',
  context: [
    t(
      'A patch is 20 mm wide perpendicular to the coordinate s measured inward from its edge. At each station pressure is uniform across that width. Positive pressure acts in compression. Define x = s/(1 mm) so the candidate law uses a dimensionless argument.',
    ),
    t(
      'Use the first three pressure readings to estimate K by averaging the separate values of p√x. With pressure in kPa and lengths entered in mm, the factor 0.001 converts kPa to N/mm².',
      String.raw`p(x)=Kx^{-1/2},\qquad F(X)=0.001(20)K\lim_{\epsilon\to0^+}\int_{\epsilon}^{X} x^{-1/2}\,dx`,
    ),
    t(
      'F(X) is the total force from the edge up to s = X mm. The force column already gives a cumulative reading. Use it as a separate check. An acceptable force model must agree within 0.05 N at each of the final three stations.',
    ),
  ],
  record: {
    title: 'Pressure samples and cumulative patch force',
    method:
      'Synthetic pressure samples were generated at specified positions with exact values under the exercise convention. A separate synthetic force channel integrates the same patch with small deviations rounded to 0.01 N. Treat width and stations as exact. Reserve all force readings for comparison and the last three for acceptance.',
    columns: ['Station (mm)', 'Pressure (kPa)', 'Force (N)'],
    rows: [
      [0.25, 300, 3.02],
      [1, 150, 5.99],
      [2.25, 100, 8.99],
      [4, 75, 12.02],
      [6.25, 60, 14.99],
      [9, 50, 18.03],
    ],
  },
  tasks: [
    num(
      'Using the three designated calibration stations, find the mean fitted coefficient K.',
      'Pressure coefficient',
      'kPa',
      150,
      0.005,
      'The distance enters through the square root of its numerical value in millimeters.',
      [
        t(
          'The first three square roots are 0.5, 1 and 1.5. Their products with the pressures are 150, 150 and 150 kPa.',
        ),
        t('Their mean is 150 kPa. A pressure alone would depend on the station.'),
      ],
      'The model also predicts 150/2.5 = 60 kPa at 6.25 mm.',
      [[550 / 3, 'The arithmetic mean of the pressures alone mixes different distances from the edge.']],
    ),
    num(
      'Use the fitted improper integral to compute the force from the edge to the final station.',
      'Integrated force',
      'N',
      18,
      0.005,
      'Integrate from a positive lower bound and evaluate its limit last.',
      [
        t(
          'The antiderivative is 2√x. Its value tends to zero at the lower boundary even though the pressure grows without bound.',
        ),
        t('With the fitted coefficient, force in newtons is 6√X. At X = 9 the result is 18 N.'),
      ],
      'The largest printed force is a separate reading. It is not an input to the model.',
      [
        [
          9,
          'Applying the pressure at 9 mm uniformly to the whole width misses the larger pressures nearer the edge.',
        ],
      ],
    ),
    withWords(num(
      'Find the largest omitted edge width that would remove at most 1% of the full modeled force. Report in micrometers.',
      'Permissible omission',
      'μm',
      0.9,
      0.0005,
      'Use the ratio of the omitted and full improper integrals. The pressure coefficient cancels.',
      [
        t('The omitted force fraction is √(δ/9) with δ entered in mm. Require √(δ/9) ≤ 0.01.'),
        t('Squaring gives δ ≤ 9·0.01² = 0.0009 mm, or 0.9 μm.'),
      ],
      'At this width the modeled omitted force is 0.18 N.',
      [
        [
          90,
          'An area fraction would also be a force fraction for uniform pressure. This model concentrates force toward the edge.',
        ],
      ],
    )),
    decide(
      'What conclusion does the last part of the record justify?',
      [
        [
          'Accept the force prediction without assigning a measured edge peak.',
          'All three discrepancies are small while no measurement establishes a finite pressure right at the edge.',
        ],
        [
          'Approve a finite maximum pressure equal to the first sample.',
          'A pressure at a positive distance cannot establish a limiting value at the edge.',
        ],
        [
          'Treat both the pressure peak and total force as divergent.',
          'A singularity proportional to one over a square root is integrable here.',
        ],
      ],
      0,
      'Evaluate the force residuals separately from the pointwise limit.',
      [
        t(
          'At 4, 6.25 and 9 mm the predictions are 12, 15 and 18 N. The indicated-minus-predicted values are +0.02, −0.01 and +0.03 N.',
        ),
        t('All meet the 0.05 N criterion. The idealized singular law has no finite maximum at x = 0.'),
      ],
      'The smallest measured station is still 0.25 mm from the edge.',
    ),
  ],
  report: assignment(
    'Set a mesh acceptance condition',
    'A proposed postprocessor discards the first 0.01 mm of the model. Accept this shortcut only if its force loss is at most 1% and the cumulative checks pass.',
    [
      'Report the omitted force and percentage.',
      'Compare the first-strip forces at widths 0.01 and 0.0025 mm and the pressures at their outer ends.',
      'Recommend a numerical treatment and identify a physical assumption that would need new evidence.',
    ],
    [
      t(
        'At 0.01 mm the excluded force is 6√0.01 = 0.60 N, or about 3.33% of the modeled 18 N. Reject the shortcut even though the separate cumulative checks pass.',
      ),
      t(
        'Reducing width by four halves the strip force to 0.30 N while the modeled outer-end pressure doubles from 1500 to 3000 kPa.',
      ),
      t(
        'Integrate the first strip analytically or use x = u² to cancel the singular factor. Local rounding of the contact edge or a different material law could change the actual peak. The supplied record cannot settle that peak.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 2, 3.7 · Improper Integrals',
      'https://openstax.org/books/calculus-volume-2/pages/3-7-improper-integrals',
      'Look for the limiting procedure at a finite endpoint and compare the convergence threshold for a local power singularity.',
    ),
  ],
} satisfies Investigation
