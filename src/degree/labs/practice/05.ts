import drawing from '../../figures/labs/practice/05'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Does the second pallet station earn its extra investment?',
  question:
    'A compact machining cell and a twin-pallet cell meet the same delivery commitment. The compact cell has a higher standalone percentage return. Which cell creates more value at the project rate?',
  predict:
    'Sketch the extra cash flows from enlarging a machine. What evidence would show that the extra investment earns the required rate even when the larger machine has a lower percentage return?',
  context: [
    t(
      'Choose one cell or retain an existing method with zero incremental worth. Both cells fit the budget. The table gives incremental cash flows relative to the existing method in fictional constant USD. Positive entries save money. Year zero is today and later entries occur at year-end.',
    ),
    t(
      'The study lasts four years with no further service. Add each cell’s net disposal receipt at year 4 to that year’s operating flow. Use a 10% effective annual rate on this same purchasing-power basis. Ignore tax and financing.',
      String.raw`\Delta W(i)=\sum_{t=0}^{4}\frac{B_t-A_t}{(1+i)^t}`,
    ),
    t(
      'Select the greatest nonnegative present worth among mutually exclusive choices. Use the extra investment from compact A to twin B to check the ranking. Reserve a revised disposal quote of 500 USD for B alone until the base analysis is complete.',
    ),
  ],
  record: {
    title: 'Signed flows by machining cell',
    method:
      'Synthetic annual receipts and costs rounded to whole USD and treated as exact forecasts. Main flow columns exclude disposal. Add each sale column once. Withhold the revised B quote for sensitivity analysis.',
    columns: ['Year', 'A flow (USD)', 'B flow (USD)', 'A sale (USD)', 'B sale (USD)'],
    rows: [
      [0, -4000, -9000, 0, 0],
      [1, 1600, 3400, 0, 0],
      [2, 1600, 3200, 0, 0],
      [3, 1600, 3100, 0, 0],
      [4, 1600, 2500, 200, 900],
    ],
  },
  tasks: [
    num(
      'Calculate the present worth of moving from A to B at the required rate.',
      'Incremental worth',
      'USD',
      178.47141588689,
      0.0055,
      'Subtract A from B for each date first. Combine both year-four differences before discounting.',
      [
        t(
          'The extra flows in USD are −5000 today, then +1800, +1600, +1500 and +1600. The final increment includes 700 from disposal.',
        ),
        t(
          'Discount each future value by its own year factor. Their total today is 5178.47 USD, leaving +178.47 USD after the extra purchase.',
        ),
      ],
      'At a zero rate the same ledger would give +1500 USD.',
      [[1500, 'The undiscounted sum treats year-four receipts as if they arrived today.']],
    ),
    num(
      'Find the unique nonnegative incremental return that makes the extra investment break even. Give a percentage to two decimals.',
      'Incremental return',
      '%',
      11.679861667512,
      0.0055,
      'The incremental worth is positive at 10% and negative at 12%. Bisect that interval and keep the sign change.',
      [
        t(
          'All flows after the initial extra purchase are positive. Their discounted sum decreases strictly as the nonnegative rate rises. At 12% incremental worth is about −32.85 USD.',
        ),
        t('Successive bisection of the rate interval gives 0.1167986 as a fraction, or 11.68%.'),
      ],
      'The extra investment earns more than the 10% requirement under the base disposal quote.',
      [[16.96, 'This is close to B’s standalone return. Use only the extra flows over A.']],
    ),
    num(
      'What minimum net B disposal receipt preserves a tie or a positive incremental worth at 10%, holding everything else fixed?',
      'Minimum B receipt',
      'USD',
      638.7,
      0.005,
      'Move the current incremental worth to year 4 before subtracting from B’s sale quote.',
      [
        t('The 178.4714 USD present margin can absorb a terminal loss of 178.4714 × 1.1⁴ ≈ 261.30 USD.'),
        t(
          'The minimum year-four B receipt is 900 − 261.30 = 638.70 USD. The existing A receipt is already included in the original comparison.',
        ),
      ],
      'A larger B receipt improves the result. The lower boundary should lie below the original quote.',
      [
        [
          721.53,
          'A present amount was directly subtracted from a future receipt. First move the margin to the final date.',
        ],
      ],
    ),
    decide(
      'How should the recommendation respond to the revised 500 USD quote?',
      [
        [
          'Keep A under either quote because it has the higher standalone return.',
          'The incremental investment clears 10% at the original quote. A standalone percentage misses this comparison.',
        ],
        [
          'Change the selection from B to A when the quote is revised.',
          'Both beat the existing method at the base rate. Reducing B’s terminal receipt reverses the incremental comparison.',
        ],
        [
          'Keep B under either quote because the undiscounted receipts are still larger.',
          'The discounted advantage falls below zero after the revised receipt is used.',
        ],
      ],
      1,
      'Compare 500 with the limiting receipt and confirm that A beats the existing method.',
      [
        t('A’s present worth is +1208.39 USD. B originally gives +1386.86 USD.'),
        t(
          'The 400 USD reduction at year 4 reduces B’s present worth by about 273.21 USD. This puts B behind A by 94.73 USD.',
        ),
      ],
      'The comparison assumes both cells deliver the same contracted service and share the four-year boundary.',
    ),
  ],
  report: assignment(
    'Reconcile two ranking methods',
    'Prepare a review note giving both standalone returns, the extra return and the two present-worth rankings. State which disposal evidence the buyer needs.',
    [
      'Report each sign-changing ledger with the disposal term included once.',
      'Check the present values at the required rate and after the quote change.',
      'Identify which quote controls the recommendation and explain why.',
    ],
    [
      python(
        'Compute each return by bisection of its own ledger.',
        `def worth(v, r):
    return sum(c/(1+r)**t for t,c in enumerate(v))
a = [-4000,1600,1600,1600,1800]
b = [-9000,3400,3200,3100,3400]
for v in (a, b, [y-x for x,y in zip(a,b)]):
    lo, hi = 0.0, 1.0
    for _ in range(50):
        m = (lo+hi)/2
        if worth(v,m) > 0:
            lo = m
        else:
            hi = m
    print(round(100*m,2), round(worth(v,.1),2))`,
        `23.06 1208.39
16.96 1386.86
11.68 178.47`,
        'Each row prints a percentage return and present worth in USD. The third row concerns only the increment.',
      ),
      t(
        'A’s 23.06% return exceeds B’s 16.96%, but the additional outlay earns 11.68%. With the revised quote B’s worth becomes 1113.65 USD against A’s unchanged 1208.39 USD.',
      ),
      t(
        'Confirm the buyer’s net year-four proceeds after removal and transaction costs. A quote above 638.70 USD favors B on these assumptions. At equality, the model is indifferent between the two investments.',
      ),
    ],
  ),
  readings: [
    reading(
      'Penn State EME 460 · Returns on mutually exclusive projects',
      'https://courses.ems.psu.edu/eme460/node/537',
      'Inspect the incremental comparison when mutually exclusive investments differ in scale.',
    ),
    reading(
      'OpenStax · The net present value method',
      'https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method',
      'Check the treatment of terminal receipts and the zero-worth alternative.',
    ),
  ],
} satisfies Investigation
