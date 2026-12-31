import drawing from '../../figures/labs/computing/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Separate setup time from seconds per part',
  question:
    'A scheduling program attributes nearly all delay to batch size. Does one line predict both warm and cold starts, or should the software request the start condition?',
  predict:
    'If larger batches are usually the first runs of the day, predict which way a single fitted slope might move when cold starts require extra setup.',
  context: [
    t(
      'For a batch containing x accepted parts let y be elapsed seconds. Fit elapsed time as the response. Compare a pooled line y = a + bx with separate lines fitted to warm and cold training runs. Retain a free intercept in each fit.',
    ),
    t(
      'Use the sample means belonging to the same rows as the fitted line. Subtracting these means reduces the least-squares calculation to two centered sums.',
      String.raw`b=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2},\qquad a=\bar y-b\bar x`,
    ),
    t(
      'A model passes the scheduling screen if the absolute prediction error on each reserved run is at most 2 s. Define residual as observed minus predicted. A check outside the training range for one group is an extrapolation even if its size lies inside the pooled range.',
    ),
  ],
  record: {
    title: 'Warm and cold production runs',
    method:
      'Synthetic elapsed times were created from batch size, a start-condition effect and small timing perturbations. Counts and binary flags are exact. Times are recorded to the nearest second. Cold = 1 indicates cold startup. Use only Check = 0 for all fitting and reserve Check = 1 for verification.',
    columns: ['Parts (count)', 'Cold (0/1)', 'Elapsed (s)', 'Check (0/1)'],
    rows: [
      [2, 0, 21, 0],
      [3, 0, 22, 0],
      [4, 0, 29, 0],
      [7, 1, 59, 0],
      [8, 1, 66, 0],
      [9, 1, 67, 0],
      [6, 0, 37, 1],
      [6, 1, 55, 1],
    ],
  },
  tasks: [
    num(
      'Find the pooled least-squares slope from the six training runs. Round to three decimals.',
      'Processing time slope',
      's/part',
      316 / 41.5,
      0.0005,
      'Calculate the two means across training runs only and use centered products.',
      [
        t(
          'The training means are 5.5 parts and 44 s. The sum of squared size deviations is 41.5 and the sum of the paired centered products is 316.',
        ),
        t('The pooled slope is 316/41.5 ≈ 7.614 s per additional part.'),
      ],
      'The line goes through the pooled mean and has intercept about 2.120 s.',
      [
        [
          4,
          'This is the within-group rate. The pooled line also absorbs the association between startup condition and batch size.',
        ],
      ],
    ),
    num(
      'Fit each training subgroup separately. Find the cold intercept minus the warm intercept.',
      'Additional fitted startup time',
      's',
      20,
      0.005,
      'For three equally spaced x values in each group, the centered middle x contributes zero to the slope numerator.',
      [
        t('Both slopes are 4 s per part. The warm mean is (3, 24) and the cold mean is (8, 64).'),
        t('The intercepts are 24 − 4·3 = 12 s and 64 − 4·8 = 32 s. Their difference is 20 s.'),
      ],
      'At the same batch size the two fitted lines differ by this amount.',
      [[40, 'The difference of the mean times also includes five additional parts in the cold group.']],
    ),
    num(
      'Using the pooled fit without intermediate rounding, find its largest absolute residual for the reserved runs. Give seconds to three decimals.',
      'Pooled worst error',
      's',
      7 + (0.5 * 316) / 41.5,
      0.00055,
      'Both checks have the same part count. Compute their common prediction from the centered line.',
      [
        t('At six parts the pooled line predicts 44 + 0.5·316/41.5 ≈ 47.807 s.'),
        t('The warm and cold residuals are about −10.807 and +7.193 s. The larger magnitude is 10.807 s.'),
      ],
      'The signs differ. Pooling can conceal an error associated with the start condition.',
      [
        [
          7.192771084,
          'This is the cold-start discrepancy. Also compare the magnitude of the warm-start discrepancy.',
        ],
      ],
    ),
    decide(
      'Which release recommendation is supported by the two reserved runs?',
      [
        [
          'Adopt the pooled fit on the strength of its larger sample.',
          'A larger pooled fit still misses both checks by more than the allowance.',
        ],
        [
          'Extend both fitted lines to untested batch sizes.',
          'The checks cover one size. Neither training group includes that exact size.',
        ],
        [
          'Retain the start flag for the demonstrated predictions.',
          'The conditional fits meet the stated screen while broader application needs more data.',
        ],
      ],
      2,
      'Use each fitted subgroup line at the same held-out part count.',
      [
        t('Warm prediction is 12 + 4·6 = 36 s. Cold prediction is 32 + 4·6 = 56 s.'),
        t(
          'The respective errors are +1 and −1 s. Both meet the 2 s rule. The training ranges were 2–4 and 7–9, so both predictions involved extrapolation.',
        ),
      ],
      'Further checks at matched sizes can distinguish a setup effect from a nonlinear batch-size relationship.',
    ),
  ],
  report: assignment(
    'Hand off a conditional estimator',
    'Document the estimator, the maximum held-out errors, the required input flags and the range of evidence. Include one new comparison that addresses confounding.',
    [
      'Show the two conditional equations and a pooled residual audit.',
      'Test a missing start flag and a training subset with constant batch size.',
      'Specify at least two sizes to compare under both starts and explain what that would reveal.',
    ],
    [
      python(
        'Check the predictions with a direct centered fit. The function refuses a slope when all sizes are equal.',
        `runs = [(2,0,21),(3,0,22),(4,0,29),(7,1,59),(8,1,66),(9,1,67)]
def fit(rows, x):
    if not rows:
        return None
    xm = sum(r[0] for r in rows)/len(rows)
    ym = sum(r[2] for r in rows)/len(rows)
    xx = sum((r[0]-xm)**2 for r in rows)
    if xx == 0:
        return None
    xy = sum((r[0]-xm)*(r[2]-ym) for r in rows)
    return ym + xy/xx*(x-xm)
def estimate(rows, x, cold):
    if cold not in (0, 1):
        return None
    return fit([r for r in rows if r[1] == cold], x)
assert estimate(runs, 6, None) is None
assert estimate([(3,0,22),(3,0,23)], 6, 0) is None
by_start = [estimate(runs, 6, s) for s in (0,1)]
print(round(fit(runs,6),3), by_start)`,
        '47.807 [36.0, 56.0]',
        'With x parts, the warm line gives 12 + 4x seconds and the cold line gives 32 + 4x. At six parts their residuals are +1 and −1 s. Pooling gives about −10.807 and +7.193 s. Both subgroup predictions extend beyond their own training ranges.',
      ),
      t(
        'A missing start flag leaves the subgroup unidentified. Return an unresolved result instead of silently substituting the pooled estimate. A constant-size training set cannot identify both slope and intercept.',
      ),
      t(
        'Repeat independent warm and cold runs at three and eight parts, varying order where the startup protocol allows. Compare intercept shifts and slopes across the matched sizes before extending the model.',
      ),
    ],
  ),
  readings: [
    reading(
      'Fundamentals of Numerical Computation · Fitting functions',
      'https://fncbook.com/python/fitting/',
      'Compare the residual objective for one line with a fit using different groups of observations.',
    ),
    reading(
      'Python standard library · Averages and measures of spread',
      'https://docs.python.org/3/library/statistics.html',
      'Check how simple linear regression specifies the input and response variables.',
    ),
  ],
} satisfies Investigation
