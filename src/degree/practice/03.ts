import figures from '../figures/practice/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Present worth of level and changing payments',

  question:
    'A furnace upgrade saves more energy each year but needs a major cleaning and a final removal credit. How much could the shop spend today before those future savings are exhausted?',
  goals: [
    'Derive the present worth of an ordinary annuity and place a deferred series on the right date.',
    'Distinguish a fixed annual increment from a fixed percentage change.',
    'Reconcile a factor calculation with a direct signed cash-flow ledger.',
  ],
  needs: [
    'Move a single payment between dates and evaluate a finite geometric sum.',
    'Separate incremental operating savings, one-time expenses and terminal recoveries.',
  ],
  sections: [
    {
      title: 'Build the signed ledger first',
      steps: [
        {
          text: 'Choose a baseline, a common service period and a comparison rate. From the decision maker’s perspective, record incremental receipts and avoided costs as positive, new payments as negative. Group entries by date before discounting. Include the initial cash flow at t = 0 once.',
        },
        {
          text: 'For effective rate i per period the present worth of the complete incremental project is a sum of single-payment equivalents. This also gives net present value, or NPV. Positive worth means the specified cash flows improve on the stated baseline at that rate.',
          math: String.raw`PW=\sum_{t=0}^n C_t(1+i)^{-t}`,
        },
        {
          text: 'Ensure the final period includes the last operating result as well as disposal, recovery or cleanup. A zero payment in an intermediate period is a dated entry. Deleting its position from the time line moves later payments earlier.',
        },
        {
          text: 'Predict which entry is unaffected by discounting, then trace the total. The first saved payment occurs two periods after the outlay.',
          program: {
            source: `flows = [-1500, 0, 1000, 900]
rate = 0.10
present = sum(c/(1+rate)**t for t, c in enumerate(flows))
print(round(present, 2))`,
            output: '2.63',
            explain:
              'The outlay at index zero has no discount. Holding the empty first period in the list makes the two receipts land at times two and three.',
          },
        },
      ],
    },
    {
      title: 'Place the annuity one period before its first payment',
      steps: [
        {
          text: 'Let v = 1/(1 + i). A uniform end-of-period series A at t = 1 through n has present worth A(v + v² + … + vⁿ). Subtract vP from P. All interior terms cancel, leaving (1 − v)P = Av(1 − vⁿ). For nonzero i, use v/(1 − v) = 1/i to obtain the ordinary annuity factor.',
          math: String.raw`P=A\frac{1-(1+i)^{-n}}{i}\equiv A(P/A,i,n)`,
        },
        {
          text: 'At i = 0 use nA directly. For a series paid at the beginning of each period, every payment moves one period earlier, multiplying the ordinary present worth by 1 + i. A permanent end-of-period series has limiting worth A/i only for i positive and credible indefinite payments.',
        },
        {
          text: 'If the first payment arrives at t = k, the ordinary factor places its result at k − 1. Discount this intermediate equivalent another k − 1 periods to reach zero. Test the date with a single-payment series before applying it to long schedules.',
        },
      ],
    },
    {
      title: 'Identify the pattern of change',
      steps: [
        {
          text: 'For an arithmetic gradient the payment grows by a fixed amount G per period. The first amount is A₁ and the first increment occurs at t = 2. Separate the uniform part from the extra amounts 0, G, 2G and so on.',
          math: String.raw`P=A_1(P/A,i,n)+G\sum_{t=1}^n(t-1)(1+i)^{-t}`,
        },
        {
          text: 'For a geometric gradient the payment grows by a fraction g of the previous payment. Factoring A₁/(1 + i) out of the discounted series leaves common ratio (1 + g)/(1 + i). For distinct i and g this yields a compact expression.',
          math: String.raw`P=\frac{A_1}{i-g}\left[1-\left(\frac{1+g}{1+i}\right)^n\right]`,
        },
        {
          text: 'If i = g, every discounted annual term equals A₁/(1 + i). Their sum is nA₁/(1 + i). For nearly equal rates a direct sum avoids cancellation in the formula. In all cases check the first and final actual amounts before using a factor.',
        },
      ],
    },
    {title:'A contract with a free first year',steps:[
      {text:'A maintenance plan has no payment at purchase or at the end of year one. Three charges of 800 credits follow at the ends of years two, three and four. Use a constant 10% effective annual rate.'},
      {text:'Stand immediately before the first paid interval, at year one. One ordinary three-payment annuity gives the value there. Move it back a further year to reach the order date.',
        math:'P_0=\\frac{800}{1.10}\\frac{1-1.10^{-3}}{0.10}'},
      {text:'The present cost is 1,808.62 credits to two decimals. Check the timing by moving the entire contract to year four. The three payments there sum to 800 times the sum of 1.10², 1.10 and 1. A one-year error in the annuity date will fail this check.'}
    ]},
  ],
  worked: [
    {
      title: 'Move an inspection contract to the beginning of the year',
      prompt:
        'An inspection package has four payments of USD 500. Compare year-end payments at years 1 through 4 with payments in advance at years 0 through 3. Use 8% effective annually and report positive costs.',
      steps: [
        { text: 'The ordinary series has present cost 500[1 − 1.08⁻⁴]/0.08 ≈ USD 1656.06.' },
        {
          text: 'Advance all four dates by one year. The new present cost is 1.08 times the unrounded result, about USD 1788.55.',
        },
      ],
      check: 'The advance arrangement costs more at a positive rate because each payment occurs earlier.',
    },
    {
      title: 'Defer a maintenance package',
      prompt:
        'Three service bills of USD 1000 each fall at the ends of years 3, 4 and 5. Find their present cost at 10% effective annually.',
      steps: [
        { text: 'The three-payment annuity has value 1000[1 − 1.10⁻³]/0.10 ≈ USD 2486.85 at year 2.' },
        { text: 'Discount the year-2 equivalent by 1.10² to get approximately USD 2055.25 today.' },
      ],
      check: 'Summing 1000/1.10³, 1000/1.10⁴ and 1000/1.10⁵ confirms the placement.',
    },
    {
      title: 'Audit a percentage forecast',
      prompt:
        'A maintenance cost starts at USD 1000 at the end of year 1 and grows by 3% annually for two more payments. Use 5% effective annually. Calculate present cost.',
      steps: [
        {
          text: 'The payments are 1000, 1030 and 1060.90 USD. The third payment includes 3% of the previous increase.',
        },
        {
          text: 'Use 1000[1 − (1.03/1.05)³]/(0.05 − 0.03) ≈ USD 2803.07. Direct discounting of all three gives the same amount.',
        },
      ],
      check:
        'Each discounted payment is smaller than the preceding one because the growth rate falls below the discount rate.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Present cost',
      unit: 'USD',
      value: (1500 * (1 - 1.06 ** -4)) / 0.06,
      abs: 0.0055,
      slips: [
        {
          value: 6000,
          feedback:
            'This is the undiscounted sum. Bring all four end-of-year costs back to the decision date.',
        },
      ],
      prompt:
        'An agreement requires USD 1500 at each year-end for four years, starting one year from now. At 6% effective annually, find present cost to cents.',
      hint: 'Use the ordinary annuity factor at year zero.',
      solution: [{ text: 'The present cost is 1500[1 − 1.06⁻⁴]/0.06 ≈ USD 5197.66.' }],
      check: 'At a positive rate it lies below the USD 6000 undiscounted sum.',
    },
    {
      kind: 'choice',
      prompt:
        'Six equal annual payments start at year 5. To what date does the ordinary six-payment present-worth factor move the series?',
      hint: 'The first payment lies one period after the factor’s reference date.',
      options: [
        { text: 'Year 4.', feedback: 'Year 4 is exactly one period before the first payment.' },
        { text: 'Year 5.', feedback: 'A year-5 equivalent would treat the first payment as immediate.' },
        { text: 'Year 0.', feedback: 'Four more years of discounting are required to reach today.' },
      ],
      correct: 0,
      solution: [
        {
          text: 'Applying the factor accounts for six payments at offsets one through six. Anchor those offsets at year 4 to match years 5 through 10.',
        },
      ],
      check: 'A one-payment factor in this arrangement would discount year 5 by exactly one year.',
    },
    {
      kind: 'number',
      label: 'Net present worth',
      unit: 'USD',
      value: (1800 * (1 - 1.1 ** -4)) / 0.1 - 5000,
      abs: 0.0055,
      slips: [
        {
          value: 2200,
          feedback:
            'This subtracts the initial cost from four undiscounted receipts. Later receipts have smaller present equivalents.',
        },
      ],
      prompt:
        'An upgrade costs USD 5000 now and returns USD 1800 in net savings at each of the next four year-ends. There is no salvage. At 10% effective annually find signed net present worth to cents.',
      hint: 'Keep the initial outlay at time zero and discount the savings.',
      solution: [
        {
          text: 'Savings have present worth about USD 5705.76. Subtracting USD 5000 gives net present worth +USD 705.76.',
        },
      ],
      check: 'A zero-salvage project can still have positive present worth when annual savings suffice.',
    },
    {
      kind: 'choice',
      prompt:
        'A maintenance quote promises annual increases of USD 120 beginning with the second payment. Which sequence follows if the first payment is USD 800?',
      hint: 'An absolute increment applies without multiplying by the preceding payment.',
      options: [
        { text: '800, 920, 1058', feedback: 'This applies 15% growth each year.' },
        { text: '920, 1040, 1160', feedback: 'This adds the first increment a year too early.' },
        {
          text: '800, 920, 1040',
          feedback: 'Each successive difference is 120 and the first payment is unchanged.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Use payment at t equal to 800 + 120(t − 1). The first three payments are USD 800, 920 and 1040. The two increases are both USD 120.',
        },
      ],
      check:
        'Compare year-to-year differences before deciding whether to use an arithmetic or geometric gradient.',
    },
    {
      kind: 'number',
      label: 'Present cost',
      unit: 'USD',
      value: 3000,
      abs: 0.005,
      slips: [
        {
          value: 3150,
          feedback: 'Each payment must first be discounted one period relative to the year-one base.',
        },
      ],
      prompt:
        'Three annual payments start at USD 1050 at year 1 and grow at 5% annually. The effective discount rate is also 5%. Find total present cost.',
      hint: 'Write out one discounted term and compare each following ratio.',
      solution: [
        {
          text: 'The first discounted value is 1050/1.05 = USD 1000. Each subsequent growth factor cancels one added discount factor, so the total is USD 3000.',
        },
      ],
      check: 'The closed formula for unequal rates has a zero denominator here. The direct sum stays finite.',
    },
  ],
  assignment: {
    title: 'Set a ceiling for furnace heat recovery',
    brief:
      'A proposed recovery module costs USD 17000 installed today. It saves USD 4000 at the end of year 1, with each later annual saving USD 300 larger through year 5. A deep cleaning costs USD 1800 at year 3. Net recovery at disposal is USD 1200 at year 5. Assume equal useful output, 8% effective annual discounting and no other incremental effects.',
    deliverables: [
      'Build the signed six-date ledger and compute present worth by direct discounting.',
      'Independently split the savings into a level annuity and arithmetic gradient. Account for cleaning and disposal on the correct dates.',
      'Find the largest initial price for zero net worth and state the price margin. Explain which physical assumptions deserve verification before a commitment.',
    ],
    review: [
      {
        text: 'The signed entries from years 0 to 5 are −17000, 4000, 4300, 2800, 4900 and 6400 USD. Their signed present worth is about +USD 570.37.',
      },
      {
        text: 'The uniform series contributes about USD 15970.84. The gradient contributes 300/1.08² + 600/1.08³ + 900/1.08⁴ + 1200/1.08⁵ ≈ USD 2211.73. The first increment occurs in year 2. Its last payment is distinct from the equal-sized disposal credit in year 5. Cleaning subtracts USD 1428.90 today and disposal adds USD 816.70.',
      },
      {
        text: 'The initial price ceiling is roughly USD 17570.37, leaving USD 570.37 above the quote. The break-even annual shortfall is the present margin divided by the five-year annuity factor, about USD 142.85 per year. A recurring USD 143 shortfall erases the margin. Compare that amount with the uncertainty in production hours and recoverable heat. Confirm the maintenance shutdown and disposal assumptions because the margin is small.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Annuities',
      url: 'https://openstax.org/books/principles-finance/pages/8-2-annuities',
      lookFor: 'Track the reference date for a level series paid at the beginning or end of a period.',
    },
    {
      title: 'OpenStax · The net present value method',
      url: 'https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method',
      lookFor: 'Examine the signs and dates of the cash flows entering net present value.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Compare the treatment of single, uniform and nonuniform amounts in section 3.2.',
    },
  ],
} satisfies Week
