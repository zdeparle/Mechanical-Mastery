import drawing from '../../figures/labs/calc3/12'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Why does the flux check pass when circulation fails?',
  question:
    'A velocity survey around a rectangular window agrees with the predicted outward flux. Is the same record consistent with the assumed local rotation?',
  predict:
    'On the upper edge of a counterclockwise loop, predict which measured velocity component contributes to circulation and which contributes to outward flux. Could only one integral be affected by a local error?',
  context: [
    t(
      'The window is a simply connected rectangle in a horizontal plane, with x rightward and y upward on the map. The record follows its boundary counterclockwise. The candidate field has affine components U(x,y) and V(x,y) along these axes. Use the corners to infer their partial derivatives.',
    ),
    t(
      'For a continuously differentiable planar field, Green’s theorem relates circulation to the area integral of scalar curl and outward flux per unit depth to the area integral of divergence. Both rates are constant for the candidate affine field.',
      String.raw`\Gamma=\oint(U\,dx+V\,dy),\qquad \Phi=\oint(U\,dy-V\,dx)`,
    ),
    t(
      'Evaluate each boundary integral again from every printed segment. Assume linear interpolation between adjacent readings and use their average velocity dotted with the appropriate signed displacement. Require the absolute discrepancy of each integral from its corner prediction to be no more than 0.10 m²/s.',
    ),
  ],
  record: {
    title: 'Velocity around the survey window',
    method:
      'Synthetic corner readings follow an affine field. Intermediate readings were supplied separately to test that model. Use printed positions and velocities as exact case values. Flag 1 marks the reserved edge midpoints. The last row repeats the first to close the path.',
    columns: ['x (m)', 'y (m)', 'U (m/s)', 'V (m/s)', 'Check'],
    rows: [
      [0, 0, 0, 0, 0],
      [1.5, 0, 0.3, 0.6, 1],
      [3, 0, 0.6, 1.2, 0],
      [3, 1, 0, 1.3, 1],
      [3, 2, -0.6, 1.4, 0],
      [1.5, 2, -0.3, 0.8, 1],
      [0, 2, -1.2, 0.2, 0],
      [0, 1, -0.6, 0.1, 1],
      [0, 0, 0, 0, 0],
    ],
  },
  tasks: [
    num(
      'From the corner-derived scalar curl and window area, predict the counterclockwise circulation.',
      'Predicted circulation',
      'm²/s',
      6,
      0.005,
      'Use ∂V/∂x minus ∂U/∂y and preserve the signs of both derivatives.',
      [
        t(
          'Along the bottom edge V changes by 1.2 m/s across 3 m. Along the left edge U changes by −1.2 m/s over 2 m of increasing y.',
        ),
        t('The inferred curl is 0.4 − (−0.6) = 1.0 per second. Multiplying by 6 m² gives 6 m²/s.'),
      ],
      'The opposite parallel edges give the same corresponding slopes from their endpoint values.',
      [[1, 'That is the local scalar curl in inverse seconds. Include the window area.']],
    ),
    num(
      'Use all eight directed segments with linear interpolation. What is the actual circulation of this boundary interpolant?',
      'Interpolated circulation',
      'm²/s',
      5.1,
      0.005,
      'On a horizontal edge use the mean U times signed Δx. On a vertical edge use the mean V times signed Δy.',
      [
        t(
          'The lower and right edges contribute +0.9 and +2.6 m²/s. The upper edge runs leftward. Its U values −0.6, −0.3 and −1.2 multiply two negative steps, giving +1.8 m²/s in total.',
        ),
        t('The left edge contributes −0.2 m²/s. Adding the four contributions gives 5.1 m²/s.'),
      ],
      'The upper-edge midpoint differs from the affine prediction and changes the total.',
      [
        [
          6,
          'This uses the corner field or skips the extra midpoint information. Include all eight segments.',
        ],
      ],
    ),
    num(
      'Evaluate outward flux per unit depth from the full boundary record.',
      'Outward flux per depth',
      'm²/s',
      1.8,
      0.005,
      'For counterclockwise traversal the outward normal displacement is (Δy, −Δx).',
      [
        t(
          'The bottom and top contributions are −1.8 and +2.4 m²/s from the vertical velocity. The right and left contributions are 0 and +1.2 m²/s from the horizontal velocity.',
        ),
        t(
          'The total is 1.8 m²/s. The affine divergence is 0.2 + 0.1 = 0.3 per second, giving the same result over 6 m².',
        ),
      ],
      'The upper-edge U component is tangential and cannot alter its outward contribution.',
      [[-1.8, 'This sign corresponds to the inward normal. The stated loop is counterclockwise.']],
    ),
    decide(
      'What does the pair of comparisons establish?',
      [
        [
          'Flux agreement verifies the whole velocity field.',
          'That integral is insensitive to tangential discrepancies on the upper edge.',
        ],
        [
          'A tangential reading conflicts with the affine model.',
          'The circulation discrepancy is 0.9 m²/s while the outward-flux discrepancy is zero.',
        ],
        [
          'The corners invalidate the circulation identity.',
          'Piecewise smooth closed boundaries are permitted. The two reductions use different field information.',
        ],
      ],
      1,
      'Compare the upper-edge midpoint with the value predicted by its two adjacent corners.',
      [
        t(
          'At (1.5,2) the affine U prediction is −0.9 m/s while the record gives −0.3 m/s. V agrees at 0.8 m/s.',
        ),
        t(
          'The difference is parallel to that edge. The two criteria are not both met, so retain the discrepancy for investigation.',
        ),
      ],
      'A real local velocity departure and an instrument error can both fit a single inconsistent observation.',
    ),
  ],
  report: assignment(
    'Localize the disputed component',
    'Preserve all supplied rows. Quantify the effect of replacing the suspect component with the affine prediction in a diagnostic copy only. Require both boundary checks before accepting the affine reduction.',
    [
      'List the midpoint residual vectors and name the component that differs.',
      'Show the induced change to each integral and check against the tolerance.',
      'Recommend a follow-up comparison to distinguish a real flow variation from a measurement problem.',
    ],
    [
      t(
        'Only the upper midpoint has a nonzero residual vector, (+0.6, 0) m/s. The two adjacent steps each have Δx = −1.5 m.',
      ),
      t(
        'The extra tangential contribution is 2·(0.6/2)·(−1.5) = −0.9 m²/s and the flux change is zero. Substitution would restore 6 and 1.8 m²/s, but the unmodified record fails the circulation test.',
      ),
      t(
        'Retain the original and compare independent velocity observations at that location and nearby offsets. A repeatable spatial pattern would challenge the affine assumption. A channel-specific discrepancy would motivate a calibration review.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 3, 6.4 · Green’s Theorem',
      'https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem',
      'Compare circulation and the outward flux form of Green’s theorem for a positively oriented boundary.',
    ),
    reading(
      'OpenStax Calculus Volume 3, 6.5 · Divergence and Curl',
      'https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl',
      'Distinguish local rotation from expansion in a two-component field.',
    ),
  ],
} satisfies Investigation
