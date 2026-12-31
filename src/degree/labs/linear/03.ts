import drawing from '../../figures/labs/linear/03'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Can a bracket’s combined deflection be predicted from two loads?',
  question:
    'Two test loads deflect a bracket in two measured directions. Can a single linear compliance map predict combined loading after the instrument baseline is removed?',
  predict:
    'Suppose both measured displacement vectors contain the same zero-load offset. Predict the error introduced by adding the two raw vectors to forecast the response to a sum of loads.',
  context: [
    t(
      'Horizontal and vertical load components are signed in newtons. The two displacement channels are in micrometers, positive along the same respective axes. Model the indicated displacement by a constant offset b plus a linear response C to the load vector F.',
      String.raw`\mathbf d=\mathbf b+C\mathbf F`,
    ),
    t(
      'Use the unloaded indication for b. The two nonzero calibration loads are independent combinations of the coordinate directions. Combine their corrected responses to infer the columns of C. Each column gives displacement per newton along one load direction.',
    ),
    t(
      'For verification, predict both raw displacement channels and compare with the reserved record. A load passes when neither channel has an absolute residual exceeding 1 μm. Require every load in a proposed operating set to pass.',
    ),
  ],
  record: {
    title: 'Two-axis loading with a fixed indicator origin',
    method:
      'Synthetic signed loads are exact. Displacement indications were constructed from a baseline and coupled responses with possible departures in the verification set. Treat the printed values as exact for this model exercise. Fit only Check = 0. Assess the remaining rows in the order supplied.',
    columns: ['Fx (N)', 'Fy (N)', 'dx (μm)', 'dy (μm)', 'Check'],
    rows: [
      [0, 0, 4, -3, 0],
      [10, 10, 29, 12, 0],
      [10, -10, 19, -8, 0],
      [0, 10, 9, 7, 1],
      [-10, 0, -16, -8, 1],
      [20, 10, 49, 17, 1],
      [20, 20, 59, 29, 1],
    ],
  },
  tasks: [
    num(
      'Recover the horizontal displacement per newton of a pure vertical load. Enter the signed coefficient in μm/N.',
      'Cross response',
      'μm/N',
      0.5,
      0.0005,
      'Subtract the two nonzero calibration responses. Their horizontal loads agree and their vertical loads differ by 20 N.',
      [
        t(
          'The raw horizontal readings differ by 29 − 19 = 10 μm. The common baseline cancels in this subtraction.',
        ),
        t(
          'The load difference is (0,20) N. The horizontal response to one newton vertically is 10/20 = +0.5 μm/N.',
        ),
      ],
      'The vertical response from the same subtraction is (12 + 8)/20 = 1 μm/N.',
      [
        [
          1,
          'The two vertical loads span 20 N because one is negative. Using a 10 N span doubles this coefficient.',
        ],
      ],
    ),
    num(
      'Predict the raw horizontal indication at the reserved load (20,10) N.',
      'Predicted horizontal reading',
      'μm',
      49,
      0.005,
      'Adding the two corrected calibration responses gives the response to (20,0) N. Add the pure vertical contribution and restore the baseline once.',
      [
        t(
          'Corrected horizontal calibration readings are 25 and 15 μm. Their sum gives 40 μm for 20 N horizontally.',
        ),
        t('The additional 10 N vertically contributes 5 μm. Restoring the 4 μm offset gives 49 μm.'),
      ],
      'The predicted vertical reading is −3 + 0.5·20 + 1·10 = 17 μm.',
      [
        [
          45,
          'This is the physical displacement relative to zero. The requested instrument indication includes its original offset.',
        ],
      ],
    ),
    num(
      'Across all reserved loads and both axes, find the largest absolute residual.',
      'Maximum residual',
      'μm',
      5,
      0.005,
      'A doubled load doubles the corrected displacement. The raw instrument offset stays fixed.',
      [
        t(
          'The first three checks match (9,7), (−16,−8) and (49,17) μm. The last load doubles the first nonzero calibration load.',
        ),
        t(
          'The last prediction is (4,−3) + 2(25,15) = (54,27) μm. Its measured-minus-predicted vector is (5,2) μm. The largest absolute component is 5 μm.',
        ),
      ],
      'The applicable screen uses the largest component, not the vector length.',
      [
        [
          Math.sqrt(29),
          'This is the Euclidean length of the final residual. The acceptance rule checks each channel separately.',
        ],
      ],
    ),
    decide(
      'Which statement should accompany the reconstructed map?',
      [
        [
          'Extend the map to larger loads based on the three exact matches.',
          'An observed departure remains at the larger combined load.',
        ],
        [
          'Attribute the large-load residual to permanent damage.',
          'One residual cannot distinguish structural behavior from sensing, offset or setup changes.',
        ],
        [
          'Investigate the mismatch at the largest load.',
          'The final reserved response exceeds the per-channel limit.',
        ],
      ],
      2,
      'Separate evidence of disagreement from a claim about its cause.',
      [
        t('The full reserved set fails because the final discrepancies are 5 and 2 μm, both above 1 μm.'),
        t(
          'The successful lower-load checks remain useful. They do not validate every direction or magnitude inside an assumed operating region.',
        ),
      ],
      'A repeated unloaded reading after the high-load case could identify a baseline shift.',
    ),
  ],
  report: assignment(
    'Write a model validity statement',
    'Report both compliance columns and test whether one adjusted constant offset could bring the first and last verification cases within the 1 μm rule.',
    [
      'Show the linear combinations producing each column and their units.',
      'Bound the horizontal offset changes that would preserve the first check and repair the last one.',
      'Propose a sequence of independent measurements to distinguish an offset change from a reproducible load-dependent response.',
    ],
    [
      t(
        'The two corrected calibration vectors are (25,15) and (15,−5) μm. Their sum and difference divided by 20 give the columns (2,0.5) and (0.5,1) μm/N.',
      ),
      t(
        'The first horizontal residual is zero, permitting a prediction shift from −1 to +1 μm. The final residual is +5 μm, requiring a shift from +4 to +6 μm. Those intervals do not intersect.',
      ),
      t(
        'Keep the failed record. Compare repeated zero, low and high readings in both loading orders with an independent displacement reference. A time-varying zero and a repeatable nonlinear response give different patterns.',
      ),
    ],
  ),
  readings: [
    reading(
      'Georgia Tech Interactive Linear Algebra · Linear Transformations',
      'https://textbooks.math.gatech.edu/ila/linear-transformations.html',
      'Apply additivity and scalar multiplication to displacement after removing the constant baseline.',
    ),
    reading(
      'Georgia Tech Interactive Linear Algebra · Matrix Multiplication',
      'https://textbooks.math.gatech.edu/ila/matrix-multiplication.html',
      'Interpret each output as a linear combination of the columns with the input components as weights.',
    ),
  ],
} satisfies Investigation
