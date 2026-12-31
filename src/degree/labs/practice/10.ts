import drawing from '../../figures/labs/practice/10'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Who waits longer at the new ferry gate?',
  question:
    'A faster ticket gate shortens the total queue but changes service at the staffed counter. Which proposal meets both the public-value test and the commitments to individual rider groups?',
  predict:
    'Imagine a queue charge that riders pay directly to the operator. Predict what changes on the operator’s ledger and what survives when both parties are included in the same analysis.',
  context: [
    t(
      'Consider one representative day with fixed trip counts and unchanged fares except for a new fee. Group 0 uses mobile tickets and group 1 uses the staffed counter. Each row reports a mean wait per trip. Value time at a fictional 18 USD per hour for both groups.',
    ),
    t(
      'Base automation costs 320 USD in additional daily resources and 20 USD in administration. It charges every trip 0.50 USD, paid to the operator. The public boundary includes all riders and the operator. Count time saved as a benefit and resource use as a cost.',
      String.raw`B_{\rm time}=\frac{18}{60}\sum_j N_j(t_{\rm old}-t_{\rm new})\quad\text{in USD per day}`,
    ),
    t(
      'A revised option restores each counter wait to its original value and waives counter fees. It adds 50 USD per day of real staffing cost. Mobile service stays as proposed. Require positive public net value, no negative rider-group net value after fees and operator net outlay at most 230 USD per day.',
    ),
  ],
  record: {
    title: 'Waiting times and counts by ticket type',
    method:
      'Synthetic counts and mean waits in three daily periods. Treat all printed numbers as exact scenario inputs and use each trip once. Analyze base automation before applying the revised counter terms.',
    columns: ['Period', 'Group', 'Trips', 'Old (min)', 'Automated (min)'],
    rows: [
      [1, 0, 100, 12, 7],
      [1, 1, 30, 11, 12],
      [2, 0, 150, 15, 9],
      [2, 1, 45, 12, 15],
      [3, 0, 80, 9, 6],
      [3, 1, 25, 8, 10],
    ],
  },
  tasks: [
    num(
      'For base automation, how many net person-minutes per day does the change save across all riders?',
      'Net labor per day',
      'person-minutes/day',
      1425,
      0.01,
      'Weight each time difference by the number of trips represented. Include longer waits as negative savings.',
      [
        t('Mobile riders save 100 × 5 + 150 × 6 + 80 × 3 = 1640 person-minutes.'),
        t(
          'Counter users lose 30 × 1 + 45 × 3 + 25 × 2 = 215 person-minutes. The net saving is 1425 person-minutes per day.',
        ),
      ],
      'The group totals have opposite signs. A positive daily sum can conceal a loss at the counter.',
      [[1640, 'This keeps the mobile benefit but overlooks additional waiting at the counter.']],
    ),
    num(
      'Under base automation, what is the signed daily public net value?',
      'Daily net value',
      'USD',
      87.5,
      0.005,
      'Assign the fee once as a payment and once as a receipt before consolidating the two accounts.',
      [
        t(
          'The time benefit is 1425 × 18/60 = 427.50 USD. Both daily resource and administrative costs remain in the consolidated account.',
        ),
        t(
          'Fees paid by riders are received by the operator, so they cancel inside this boundary. Net value is 427.50 − 320 − 20 = 87.50 USD.',
        ),
      ],
      'The operator alone receives 215 USD in fees on 430 trips. A transfer can change affordability without changing aggregate resources.',
      [
        [
          302.5,
          'Fee revenue has a matching rider payment. Counting the receipt alone overstates public value.',
        ],
      ],
    ),
    num(
      'Under the revised proposal what is the operator’s daily net outlay?',
      'Daily outlay',
      'USD',
      225,
      0.005,
      'Use the cost of the added staffing. Fee revenue now comes only from mobile tickets.',
      [
        t('Total incremental resource cost rises to 390 USD. The 330 mobile trips pay 165 USD.'),
        t('The resulting net outlay is 390 − 165 = 225 USD per day.'),
      ],
      'The revision removes 50 USD of fee income as well as adding 50 USD of staffing cost.',
      [
        [
          175,
          'Counter users no longer pay the proposed fee. Remove their revenue as well as adding staff cost.',
        ],
      ],
    ),
    decide(
      'Which proposal clears all three requirements?',
      [
        [
          'Base automation because it minimizes operator outlay.',
          'Counter riders lose 64.50 USD in time and pay another 50 USD per day. This fails the group requirement.',
        ],
        [
          'The revision because it protects both rider groups within budget.',
          'Mobile users retain a positive net time benefit and counter users break even. Public net value is positive with 5 USD of budget headroom.',
        ],
        [
          'Neither proposal because operator outlay is positive.',
          'The stated operator constraint permits a net outlay of up to 230 USD per day.',
        ],
      ],
      1,
      'Calculate mobile and counter net benefits separately. Then reconcile their sum with the operator outlay.',
      [
        t(
          'Under the revision, mobile users gain 1640 × 0.30 − 165 = 327 USD per day. Counter users have zero net change.',
        ),
        t(
          'Subtracting the 225 USD operator outlay gives public net value of +102 USD. This agrees with 492 USD of time benefit minus 390 USD of resource use.',
        ),
      ],
      'A group average cannot tell whether each individual traveler gains.',
    ),
  ],
  report: assignment(
    'Test the value assigned to time',
    'Lower the common time value to 14 USD per hour while retaining every trip, cost and fee. For the revised option find the time value at which public net value reaches zero. State what the day of supplied data cannot establish.',
    [
      'Reconcile group benefits and operator balances at 18 USD per hour.',
      'Find both public net values at the lower assumption and the revised break-even value.',
      'Explain which requirement governs the revised decision and what to measure next.',
    ],
    [
      t(
        'Under automation, mobile and counter net values are +327 and −114.50 USD and operator outlay is 125 USD. Under the revision they are +327, zero and 225 USD respectively.',
      ),
      t(
        'At 14 USD per hour the base public net is 1425 × 14/60 − 340 = −7.50 USD. The revised net is 1640 × 14/60 − 390 ≈ −7.33 USD. Neither clears the public criterion.',
      ),
      t(
        'The revised break-even value is 390 × 60/1640 ≈ 14.27 USD per hour. Positive net value requires a value above the exact boundary. Check representative wait distributions, access and trip changes before generalizing from one day.',
      ),
    ],
  ),
  readings: [
    reading(
      'OMB Circular A-94 · Transfer payments',
      'https://www.transportation.gov/sites/dot.gov/files/2025-12/A-94%20Guidance.pdf',
      'Identify a transfer inside a stated boundary and distinguish it from an administrative resource cost.',
    ),
    reading(
      'US Department of Transportation · Benefit-cost analysis',
      'https://www.transportation.gov/grants/dot-navigator/what-is-a-benefit-cost-analysis',
      'Compare benefits and real resource use across the alternatives.',
    ),
  ],
} satisfies Investigation
