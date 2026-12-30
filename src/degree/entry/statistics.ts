import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Distinguish signed errors from error magnitudes',
    repair: {
      title: 'Preserve the signs until the question is clear',
      why: 'The residuals used to check a fitted sensor model can cancel in the mean. Statistics needs a separate description of how widely the readings differ.',
      url: '/courses/computing/13',
      steps: [
        text('A 50 N reference produces readings of 48, 50 and 52 N. Subtract the reference from each to get errors of −2, 0 and +2 N.'),
        text('The mean signed error is zero. The mean absolute error is (2 + 0 + 2)/3 ≈ 1.33 N.'),
        text('Shift every reading up by 1 N. The mean signed error also rises by 1 N, although the spacing between readings stays fixed.')
      ]
    },
    checks: [
      numerical('A gauge reads 11.8, 12.1, 12.0 and 11.9 mm on one 12.0 mm reference. Define signed error as reading minus reference. Find the mean signed error.',
        'Mean signed error', 'mm', -0.05, 0.0001, 'Keep each sign when adding the four deviations.',
        [text('The deviations in millimeters are −0.2, +0.1, 0 and −0.1.'),text('Their sum is −0.2 mm. Dividing by four gives −0.05 mm.')],
        'The mean reading is 11.95 mm, which lies 0.05 mm below the reference.',
        [[0.1, '0.10 mm is the mean absolute error. The signed deviations can cancel.'], [-0.2, '−0.2 mm is the sum over all four checks.']]),
      decide('A calibration run on a fixed reference produces signed errors in newtons of −3, +1 and +2. What follows from these three readings alone?',
        [['This gauge has no bias in future service.', 'One short run cannot establish the long-term average error across other conditions.'],
         ['The mean absolute error is zero.', 'Taking absolute values before averaging leaves positive contributions.'],
         ['The mean error is zero in this run.', 'The signed sum vanishes for this specific set of observations.']],
        2, 'Separate a statement about these data from a statement about future measurements.',
        [text('The signed mean is (−3 + 1 + 2)/3 = 0 N.'),text('The mean magnitude is 2 N. A future run could have a different mean.')],
        'An additional +4 N observation would move the signed mean to +1 N.')
    ]
  },
  {
    skill: 'Find a mean with one value unresolved',
    repair: {
      title: 'Distinguish an unobserved reading from a measured zero',
      why: 'The missing-data treatment from Computing matters when the question refers to an entire sample rather than just the rows that survived.',
      url: '/courses/computing/07',
      steps: [
        text('A four-run trial reports 6, 9, missing and 12 seconds. The mean of the three recorded times is 9 s.'),
        text('If the missing duration lies from 4 to 8 s, the original four-run mean lies from (27 + 4)/4 to (27 + 8)/4, or 7.75 to 8.75 s.'),
        text('Entering zero would put the estimate below this interval. Document which trials a reported mean covers.')
      ]
    },
    checks: [
      decide('A record contains five scheduled force observations. The values in newtons are 10, 0, missing, 12 and 14. The zero is a valid reading. What is the arithmetic mean of the recorded observations only?',
        [['9 N', 'Four recorded observations contribute 36 N, including the genuine zero.'],
         ['12 N', 'Omitting the measured zero changes the population of readings being averaged.'],
         ['7.2 N', 'Dividing by five treats the unknown observation as zero.']],
        0, 'Count available measurements before dividing the total.',
        [text('The measured set is 10, 0, 12 and 14 N. Their sum is 36 N.'),text('The recorded mean is 36/4 = 9 N. The scheduled mean is still unknown.')],
        'If the missing reading later proved to be 9 N, the two means would agree.'),
      {...numerical("Six parts were tested. Five measured masses total 210 g. The sixth mass is only known to lie between 36 and 48 g inclusive. What is the largest possible mean mass of all six?",
        "Maximum mean", "g", 43, 0,
        "The denominator counts all six parts for every possible value of the last mass.", [
          text("The sample total grows with the missing mass and reaches 210 + 48 = 258 g."),
          text("Divide by six to get 43 g."),
        ],
        "The five known masses average 42 g. A sixth mass 6 g above that average raises the mean by 1 g.",
        [[42, "42 g is the mean of the available five measurements."], [41, "41 g is the lower endpoint obtained with a sixth mass of 36 g."]]),context:"specified limit",
        limitFeedback:{
          below:"The sixth part could be at the top of its allowed interval, producing a greater mean. Include all six parts when testing that endpoint.",
          above:"Multiply this mean by the part count and subtract the known total. The implied sixth mass exceeds its upper bound.",
        }}
    ]
  },
  {
    skill: 'Sum a sequence of shrinking contributions',
    repair: {
      title: 'Track the first term and the common ratio',
      why: 'Probability models for repeated trials can assign weight to arbitrarily late outcomes. The geometric series from Calculus II tells whether those weights add to the required total.',
      url: '/courses/calc2/10',
      steps: [
        text('Consider weights 0.6, 0.24, 0.096 and so on. Each successive weight is 0.4 times the preceding one.'),
        text('Writing the sum S twice gives S = 0.6 + 0.4S. Since the ratio has magnitude below one, the sum is 1.'),
        text('The first two weights account for 0.84. The remainder is 0.16, or 0.4² times the original sum.')
      ]
    },
    checks: [
      numerical('Nonnegative weights for counts 0, 1, 2, … have the form a(0.75)ⁿ starting at n = 0. Find a so the infinite sum is 1.',
        'First weight', '', 0.25, 0.0001, 'Subtract 0.75 times the sum from the sum itself.',
        [text('The first term is a. Every later term appears in 0.75 times the whole sum.'),
         text('Therefore a = 1 − 0.75 × 1 = 0.25.')],
        'The weights after the first have total 0.75. Their first term is 0.1875.',
        [[0.75, '0.75 is the multiplier between successive weights.'], [4, '4 is the sum when the first term is 1. To normalize, divide by that sum.']]),
      decide('A normalized sequence starts with weight 1/2 at count zero, then halves each time. What total weight remains for counts 3 and higher?',
        [['1/16', 'This is the weight for count 3 alone. Later counts still contribute.'],
         ['1/8', 'The retained tail begins three halvings later than the original sequence.'],
         ['1/4', 'This tail would begin at count 2.']],
        1, 'List the counts excluded from the requested total.',
        [text('Counts 0, 1 and 2 carry weights 1/2, 1/4 and 1/8.'),text('Subtracting their sum of 7/8 from 1 leaves 1/8.')],
        'The first term of the tail is 1/16. Dividing by 1 − 1/2 recovers 1/8.')
    ]
  }
] satisfies Entry[]
