import drawing from '../../figures/labs/statistics/08'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Does a second inspection get a second chance to trigger?',
  question:
    'A grinding team specifies one nine-part screen for an upward shift in bore diameter. A second sample gives a different result. Which claim can carry the original false alarm rate?',
  predict:
    'Suppose the process has not shifted. Would allowing either of two independent inspections to trigger a review increase the chance of at least one false alarm?',
  context: [
    t(
      'Readings are signed bore deviations above nominal in micrometres. Treat parts as independent normal observations with known process standard deviation 6 μm, including measurement variation. Plan a one-sided test of mean deviation at most zero against a positive shift.',
    ),
    t(
      'Only sample A determines the original decision. Trigger when its mean exceeds 1.645 standard errors. Use 0.05 as the nominal probability of a false alarm at zero. Sample B is a separate diagnostic check, independent of A and unpaired despite the common row labels.',
      String.raw`\mathrm{SE}=\frac{6}{\sqrt n}\ \mathrm{\mu m},\qquad z=\frac{\bar x}{\mathrm{SE}}`,
    ),
    t(
      'For future planning use a meaningful shift of +4 μm and seek at least 80% detection probability in a single fixed sample. Take the 80th percentile of a standard normal as 0.842.',
    ),
  ],
  record: {
    title: 'Two independent samples from a bore process',
    method:
      'Synthetic deviations in two independent sets of nine parts. Treat printed micrometres as the data for the normal model. Reserve all of B until the prespecified A decision has been recorded.',
    columns: ['Index', 'A (μm)', 'B (μm)'],
    rows: [
      [1, -5, 7],
      [2, 7, 5],
      [3, 0, -3],
      [4, 12, 8],
      [5, -1, 13],
      [6, 5, 2],
      [7, 4, 4],
      [8, 1, -1],
      [9, 6, 6],
    ],
  },
  tasks: [
    num(
      'Calculate the standardized statistic for A against the boundary mean of zero.',
      'Observed z',
      '',
      29 / 18,
      0.00055,
      'Average the nine signed readings and divide by the standard deviation of the mean.',
      [
        t(
          'The total in A is 29 μm, so the observed mean is 29/9 = 3.2222 μm. Its standard error is 6/3 = 2 μm.',
        ),
        t('The ratio is 1.6111. This falls just below the one-sided threshold of 1.645.'),
      ],
      'The corresponding trigger level on the original scale is 3.290 μm.',
      [
        [
          29 / 54,
          'Use the scatter of a nine-part mean. A single-part standard deviation is three times as large.',
        ],
      ],
    ),
    num(
      'Under a zero shift, what nominal percentage of reviews would trigger if either of the two independent screens could raise an alarm?',
      'Family false alarm rate',
      '%',
      9.75,
      0.005,
      'Find the probability that both tests stay below their cutoffs and then take its complement.',
      [
        t(
          'Under the specified nominal probabilities each independent screen stays quiet with probability 0.95.',
        ),
        t('The chance of at least one alarm is 1 − 0.95² = 0.0975, or 9.75%.'),
      ],
      'Adding 5% twice counts a pair of simultaneous alarms twice.',
      [[10, 'Remove the overlap of two independent 5% events.']],
    ),
    discrete(num(
      'How many independent parts are needed in one future screen to meet the 80% detection goal? Give the smallest whole number.',
      'Parts',
      '',
      14,
      0.0001,
      'At the design shift the trigger must lie at least 0.842 standard errors below the shifted mean.',
      [
        t('The separation in standard errors must reach 1.645 + 0.842 = 2.487. Equate this to 4√n/6.'),
        t('The continuous requirement is n ≥ (2.487 × 6/4)² = 13.91663. Round upward to 14 parts.'),
      ],
      'For 13 parts the standardized separation is only 2.404, below 2.487.',
      [[13, 'Rounding down leaves detection probability below the design requirement.']],
    ),{count:['part','parts','specimen','specimens']}),
    decide(
      'What conclusion is supported after examining sample B?',
      [
        [
          'The original rule detected a shift because at least one sample crossed the threshold.',
          'That uses a second opportunity absent from the original fixed-sample rule.',
        ],
        [
          'Treat B as follow-up evidence after A missed the threshold.',
          'The sample roles stay intact and a failure to trigger does not establish zero shift.',
        ],
        [
          'The process is centered because A stayed below the threshold.',
          'A small screen can fail to detect a real upward shift.',
        ],
      ],
      1,
      'Calculate the B mean with the same threshold while keeping its assigned role.',
      [
        t(
          'The B total is 41 μm and its mean is 4.556 μm. That would exceed 3.290 μm if B had been the prespecified screen.',
        ),
        t(
          'Record the discrepancy and plan the next sample before collecting it. The original A decision stays unchanged.',
        ),
      ],
      'A pooled test chosen after opening both sets would also need a separate justification.',
    ),
  ],
  report: assignment(
    'Plan one fresh inspection',
    'For a new independent screen calculate the mean trigger and verify detection probabilities at n = 9, 13 and 14. Use the standard normal cumulative distribution or the supplied program. Document what could invalidate the calculation.',
    [
      'List the original and diagnostic means with their distinct roles.',
      'Show the planned trigger and verify the smallest acceptable n.',
      'Identify an assumption that needs evidence on the production line.',
    ],
    [
      t(
        'The primary mean 3.222 μm did not trigger. The diagnostic mean 4.556 μm warrants follow-up. For 14 parts the new threshold is 1.645 × 6/√14 = 2.638 μm.',
      ),
      python(
        'Under a +4 μm shift, evaluate the probability of exceeding each planned threshold.',
        `from math import sqrt, erf
for n in (9, 13, 14):
    z = 4*sqrt(n)/6 - 1.645
    power = (1 + erf(z/sqrt(2)))/2
    print(n, round(power, 4))`,
        `9 0.6387
13 0.776
14 0.8022`,
        'Detection improves monotonically with sample size in this fixed-variance model. Fourteen parts meet the requirement.',
      ),
      t(
        'Consecutive bores might share a tool setting or thermal drift. Check time order and the historical 6 μm scatter before using the independent normal model for the new plan.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Testing a process mean',
      'https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm',
      'Compare a process mean with a specified value under a known standard deviation.',
    ),
    reading(
      'NIST · Sample sizes required',
      'https://www.itl.nist.gov/div898/handbook/prc/section2/prc222.htm',
      'Check how the desired shift and detection probability enter the sample size.',
    ),
  ],
} satisfies Investigation
