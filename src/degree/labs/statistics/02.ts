import drawing from '../../figures/labs/statistics/02'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which packing line meets the incoming mix?',
  question:
    'Two lines handle both light and heavy assemblies. The planner wants to reserve one line for a new order. Are the two historical on-time percentages enough to choose?',
  predict:
    'Imagine a slow line assigned mostly light orders. Could it show a better pooled on-time rate than a faster line? Predict which comparison holds the workload fixed.',
  context: [
    t(
      'Every historical job appears once. Line 1 and line 2 faced different mixes. Class 0 denotes a light assembly and class 1 a heavy one. Count on-time jobs as successes and use all jobs within the relevant class as the denominator.',
    ),
    t(
      'Treat each historical class rate as the empirical probability of an on-time job of that class. Assume those rates carry over to a proposed order containing 40% light and 60% heavy work.',
      String.raw`P_{\rm mix}(T\mid L)=P(T\mid L,0)w_0+P(T\mid L,1)w_1`,
    ),
    t(
      'Recommend the line with the larger mix-adjusted probability if it reaches 70%. For a separate check, withhold the trial at the proposed mix and flag either line if its on-time fraction misses its prediction by more than 4 percentage points.',
    ),
  ],
  record: {
    title: 'Assembly jobs by period, line and weight class',
    method:
      'Synthetic integer counts for two historical periods and a smaller trial. Pool counts for periods 1 and 2 within each line and class. Hold out period 3. There is no rounding in the counts.',
    columns: ['Period', 'Line', 'Class', 'Jobs', 'On time'],
    rows: [
      [1, 1, 0, 40, 36],
      [1, 1, 1, 120, 70],
      [1, 2, 0, 100, 89],
      [1, 2, 1, 30, 15],
      [2, 1, 0, 60, 54],
      [2, 1, 1, 80, 50],
      [2, 2, 0, 150, 131],
      [2, 2, 1, 20, 10],
      [3, 1, 0, 20, 18],
      [3, 1, 1, 30, 17],
      [3, 2, 0, 20, 17],
      [3, 2, 1, 30, 15],
    ],
  },
  tasks: [
    num(
      'Ignoring class at first, what percentage of line 2 jobs finished on time in the two historical periods together?',
      'Historical line 2 rate',
      '%',
      245 / 3,
      0.0055,
      'Divide the combined on-time count on line 2 by the combined number of its jobs.',
      [
        t('Line 2 handled 250 light jobs with 220 successes and 50 heavy jobs with 25 successes.'),
        t('Across both classes 245 of 300 jobs met the deadline, or 81.67%.'),
      ],
      'The pooled percentage is closer to the light-job rate because most jobs were light.',
      [
        [
          69,
          'Averaging the two class percentages equally gives them equal weight, unlike this historical record.',
        ],
      ],
    ),
    num(
      'What on-time percentage does line 1 predict for the new order?',
      'Line 1 forecast',
      '%',
      72,
      0.005,
      'Use historical class rates for line 1 with the proposed order weights.',
      [
        t('Light work met the deadline 90 times in 100. Heavy work met it 120 times in 200.'),
        t('The new mix predicts 0.4 × 0.90 + 0.6 × 0.60 = 0.72, or 72%.'),
      ],
      'The historical pooled rate is 70% because two thirds of line 1 jobs were heavy.',
      [[70, 'The order has a different heavy fraction from line 1’s original schedule.']],
    ),
    num(
      'For the new mix, how many more on-time completions does line 1 predict than line 2 per 1000 jobs?',
      'Expected advantage per 1000 jobs',
      'jobs',
      68,
      0.01,
      'Apply the same mix to line 2 before subtracting its expected count.',
      [
        t('Line 2 predicts 0.4 × 0.88 + 0.6 × 0.50 = 0.652.'),
        t('The difference is 0.068 per job. In 1000 jobs the expected count difference is 68.'),
      ],
      'Line 1 leads by 2 percentage points for light jobs and 10 for heavy jobs. The weighted difference falls between these.',
      [[6.8, 'The difference is 6.8 percentage points. Convert it to a count for 1000 jobs.']],
    ),
    decide(
      'Which allocation follows the planning rule and the reserved trial?',
      [
        [
          'Reserve line 2 because of its higher historical pooled rate.',
          'The historical schedule gave line 2 a much larger share of light work.',
        ],
        [
          'Treat the trial as proof that switching equipment causes faster completion.',
          'Class adjustment alone cannot exclude operator, staffing or assignment effects.',
        ],
        [
          'Reserve line 1 because its adjusted advantage survives the trial.',
          'Its adjusted rate clears 70%, and both trial percentages stay inside their prediction gates.',
        ],
      ],
      2,
      'For each line, pool the on-time and total counts in period 3. Compare the resulting percentage with your forecast at the trial mix.',
      [
        t('Line 1 delivers 35 of 50 on time, or 70%. Line 2 delivers 32 of 50, or 64%.'),
        t(
          'The respective misses of 2 and 1.2 percentage points are below 4. The planning preference survives this check.',
        ),
      ],
      'A trial this small can check arithmetic and reveal large discrepancies. It cannot establish a causal effect.',
    ),
  ],
  report: assignment(
    'Prepare a mix sensitivity note',
    'The order may shift to 80% heavy assemblies. Show whether either line would still qualify, then find the largest heavy fraction line 1 can accept under the forecast rule.',
    [
      'Report both conditional rate pairs and original mix forecasts.',
      'Evaluate the revised mix and solve for the line 1 boundary.',
      'Name a factor that would challenge transfer to the next order.',
    ],
    [
      t(
        'Light and heavy probabilities are 0.90 and 0.60 on line 1, and 0.88 and 0.50 on line 2. These gave 72% and 65.2% at 60% heavy.',
      ),
      t(
        'At 80% heavy the forecasts fall to 66% and 57.6%. Both fail. For line 1, solve 0.90 − 0.30w ≥ 0.70 to obtain w ≤ 2/3.',
      ),
      t(
        'Track staffing and job complexity within each class. A larger share of difficult heavy jobs could change the conditional probability even at a fixed overall mix.',
      ),
    ],
  ),
  readings: [
    reading(
      'Penn State STAT 414 · Bayes’ Theorem',
      'https://online.stat.psu.edu/stat414/Lesson06',
      'Review the law of total probability and how changing category weights changes a marginal rate.',
    ),
  ],
} satisfies Investigation
