import drawing from '../../figures/labs/practice/01'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How many scanning shifts does the order actually consume?',
  question:
    'A shop can send all parts to a scanning service or rent a scanner by the shift. Does an apparent saving survive the delivery schedule and the work displaced from the inspection bench?',
  predict:
    'Two batches together might fill one shift, yet each could require its own booking. Predict when dividing total parts by shift capacity understates cost.',
  context: [
    t(
      'Each release has a separate delivery window. A rented shift completes up to 24 accepted scans. Shifts cannot be shared between rows. Each window can accommodate up to three shifts. Both routes provide the same qualified scan, with no rework.',
    ),
    t(
      'Use the fictional one-period costs in USD. The external service charges 8 per scan. Rental requires one campaign setup of 180, plus 70 per booked shift and 1.50 per scan. Each booked shift also displaces work earning 20 in contribution after all avoidable costs.',
      String.raw`s_j=\left\lceil\frac{q_j}{24}\right\rceil,\qquad C_{\rm rent}=180+(70+20)\sum_j s_j+1.50\sum_j q_j`,
    ),
    t(
      'A monthly room allocation of 400 applies unchanged to either route. Choose one route for the entire campaign before setup. Compare releases 1 through 6, then reconsider before committing if the last two releases are confirmed. No discounting is needed.',
    ),
  ],
  record: {
    title: 'Accepted scan requirements by delivery window',
    method:
      'Synthetic integer work orders with separate release and due windows. Each row requires all listed scans before its own deadline. Treat releases 7 and 8 as an optional extension and keep them separate for the first comparison.',
    columns: ['Release', 'Required scans'],
    rows: [
      [1, 12],
      [2, 36],
      [3, 50],
      [4, 25],
      [5, 42],
      [6, 14],
      [7, 8],
      [8, 51],
    ],
  },
  tasks: [
    discrete(num(
      'How many shifts must be booked for releases 1 through 6?',
      'Required shifts',
      '',
      11,
      0.0001,
      'Round each release up to a whole number of shifts before adding.',
      [
        t(
          'The six windows require 1, 2, 3, 2, 2 and 1 shifts. A release of 25 needs a second shift for a single remaining part.',
        ),
        t('The total is 11. No release exceeds the three-shift limit.'),
      ],
      'Combining all 179 scans into one window would incorrectly indicate only eight shifts.',
      [[8, 'The unused time in one booked window cannot serve a different release.']],
    ),{count:['shift','shifts']}),
    num(
      'For the six releases calculate external cost minus full incremental rental cost, including displaced contribution.',
      'Rental advantage',
      'USD',
      -6.5,
      0.005,
      'A positive difference would favor renting. Include setup once and opportunity cost on each booked shift.',
      [
        t('The service costs 179 × 8 = 1432. Rental cash cost is 180 + 11 × 70 + 179 × 1.50 = 1218.50.'),
        t(
          'Add 220 in displaced contribution. Full rental cost is 1438.50, so the signed advantage is −6.50 USD.',
        ),
      ],
      'Adding 400 to both alternatives leaves their difference unchanged.',
      [[213.5, 'This is the cash difference before accounting for work displaced by the rented scanner.']],
    ),
    num(
      'If releases 7 and 8 are confirmed before the route is selected, what is the revised rental advantage for the entire campaign?',
      'Revised advantage',
      'USD',
      17,
      0.005,
      'The two additional releases require four more shifts. The campaign still has one setup.',
      [
        t('The extension adds 59 scans and 4 shifts. Totals are 238 scans and 15 shifts.'),
        t(
          'External service costs 1904 USD. Rental costs 180 + 15 × 90 + 238 × 1.50 = 1887 USD. The difference is +17 USD.',
        ),
      ],
      'The extension changes the advantage by 59 × 6.50 − 4 × 90 = 23.50 USD.',
      [
        [
          23.5,
          'That is the improvement from adding the extension. Include the original six-release difference.',
        ],
      ],
    ),
    decide(
      'What should the planner recommend before any cost is committed?',
      [
        [
          'Rent for either scope because the cash invoice is lower.',
          'Rental also consumes bench capacity with a specified alternative use.',
        ],
        [
          'Use the service for six releases, rent for eight.',
          'The sign changes at the two stated scopes. Both remain feasible under the shift cap.',
        ],
        [
          'Choose the service for either scope because the room charge increases rental cost.',
          'The same room expense is committed on both routes. It does not change this choice.',
        ],
      ],
      1,
      'Compare the signs for the two scopes while preserving delivery windows.',
      [
        t('The six-release saving from service is 6.50 USD. The eight-release saving from rental is 17 USD.'),
        t(
          'Both differences are small relative to the quoted cost. Confirm the displaced contribution and booking terms before choosing.',
        ),
      ],
      'An extension arriving after the setup decision would be a different incremental comparison.',
    ),
  ],
  report: assignment(
    'Write the purchasing condition',
    'For each scope solve for the largest displaced contribution per shift at which rental is no more expensive. Then test one additional booked shift in the eight-release plan, assuming it fits an available window.',
    [
      'State which costs change and which cancel.',
      'Compute both break-even contribution rates.',
      'Quantify the extra-shift effect and identify the booking term to verify.',
    ],
    [
      t(
        'The room allocation cancels. The external invoice, rental setup, shift charge, per-scan cost and displaced contribution change with the route.',
      ),
      t(
        'The thresholds are 213.50/11 USD per shift for six releases and 317/15 USD for eight. At whole cents, rental can absorb 19.40 and 21.13 USD respectively. At 19.41 USD, eleven shifts already cost a cent too much. The assumed 20 lies between the thresholds.',
      ),
      t(
        'One extra shift consumes another 90 USD including displaced work. The eight-release advantage becomes −73 USD. Verify whether setup or calibration can consume a separately billed shift.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax · Relevant information for decisions',
      'https://openstax.org/books/principles-managerial-accounting/pages/10-1-identify-relevant-information-for-decision-making',
      'Find the opportunity cost of using capacity that would otherwise earn a contribution.',
    ),
    reading(
      'OpenStax · Special orders and limited capacity',
      'https://openstax.org/books/principles-managerial-accounting/pages/10-2-evaluate-and-determine-whether-to-accept-or-reject-a-special-order',
      'Review the capacity assumption behind a special-order calculation.',
    ),
  ],
} satisfies Investigation
