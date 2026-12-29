import figures from '../figures/practice/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Depreciation, taxes and disposal proceeds',

  question:
    'A project’s final sale is below its remaining book value. Under the stated classroom tax rules, why can changing the timing of depreciation alter present worth without changing total cash received?',
  goals: [
    'Maintain a book-value schedule and distinguish depreciation from a cash payment.',
    'Construct operating and disposal cash flows under an explicit hypothetical tax model.',
    'Reconcile initial working capital, its recovery and the timing of tax effects.',
  ],
  needs: [
    'Use a dated cash-flow ledger and discount net receipts.',
    'Distinguish a purchase outlay from recurring expenses and a market sale value.',
  ],
  sections: [
    {
      title: 'Keep a separate book-value record',
      steps: [
        {
          text: 'Use a hypothetical project model throughout this week. Its rates, deductions and sale rules are teaching assumptions. Actual financial reporting and tax treatment depend on the applicable rules and may use separate schedules.',
        },
        {
          text: 'Let C be the installed depreciable basis at acquisition, R the specified residual book value after N full periods and Dₜ the period’s depreciation allowance. The opening book value is C. Reduce it by the allowed depreciation each period.',
          math: String.raw`B_t=B_{t-1}-D_t,\qquad D_{\rm straight}=\frac{C-R}{N}`,
        },
        {
          text: 'A straight-line schedule spreads the depreciable amount equally. An accelerated schedule assigns larger amounts earlier under the supplied convention. Check that the cumulative allowances and remaining book value sum to the opening basis.',
        },
        {
          text: 'Market value is a separate estimate of net sale proceeds. A machine can sell above or below book value. The disposal calculation needs the book value at the sale date after the deductions allowed up to that point.',
        },
      ],
    },
    {
      title: 'Convert a deduction into its cash effect',
      steps: [
        {
          text: 'Assume all incremental operating receipts and savings, less deductible cash expenses, give a pre-tax operating margin Mₜ. The hypothetical tax rate τ is constant and every permitted deduction immediately offsets taxable income. There are no financing flows or other taxes.',
        },
        {
          text: 'Taxable operating income is Mₜ − Dₜ. Subtracting its tax from the actual cash margin gives after-tax operating cash. The deduction reduces tax by τDₜ relative to the same margin without depreciation.',
          math: String.raw`F_t=M_t-\tau(M_t-D_t)=M_t(1-\tau)+\tau D_t`,
        },
        {
          text: 'Starting from income after depreciation and tax, add back Dₜ because the purchase was already paid for. Subtracting the original purchase and then deducting depreciation again as a cash expense would count the equipment twice.',
        },
        {
          text: 'Predict the sum of deductions and total tax reduction under two schedules. The program prints amounts in USD, assuming full immediate use and no discounting.',
          program: {
            source: `schedules = [[3000, 3000, 3000], [5000, 3000, 1000]]
for_tax = [sum(d*0.25 for d in row) for row in schedules]
print([sum(row) for row in schedules], for_tax)`,
            output: '[9000, 9000] [2250.0, 2250.0]',
            explain:
              'The two schedules have identical totals. At a positive rate the earlier tax reduction has greater present value, all else equal.',
          },
        },
      ],
    },
    {
      title: 'Close the asset and working-capital accounts',
      steps: [
        {
          text: 'Use a symmetric classroom disposal rule. Tax the difference between net sale S and remaining book value B at the same rate τ. A negative difference is an immediate offset only when the exercise expressly permits it.',
          math: String.raw`F_{\rm sale}=S-\tau(S-B)`,
        },
        {
          text: 'When S exceeds B the sale cash is reduced. At S = B the sale has no tax adjustment. When an offset cannot be used immediately, its amount and date require a different ledger. Reducing the book value faster can also increase tax on sale.',
        },
        {
          text: 'Working capital can tie up cash in materials and receivables net of supplier credit. Enter an increase in required working capital as an outflow when needed. Recover only the amount stated to be released at the end. These exercises treat that release as a return of the amount tied up, with no further tax.',
        },
        {
          text: 'Compare after-tax cash flows with a rate defined on the same after-tax and price basis. Keep receipts for disposal and working-capital release separate from the last operating cash flow until their signs and dates have been checked.',
        },
      ],
    },
    {title:'A deduction used a year later',steps:[
      {text:'Use a classroom accounting rule. A deduction reduces positive taxable income by its full amount. Any unused deduction carries into the next year with no interest. It produces no immediate refund. The hypothetical tax rate is 25%, with payments at year-end. Income before the deduction is 40 credits in year one and 100 in year two.'},
      {text:'A deduction of 80 in year one can offset only the first 40 credits then. The remaining 40 offset year-two income. Tax falls from 10 to zero in the first year and from 25 to 15 in the second.'},
      {text:'The total reduction is 20, split into two payments of 10. At a 10% effective rate the present benefit is about 17.36 credits. Treating the full 20 as available at year one would overstate that value.',
        math:'P=\\frac{10}{1.10}+\\frac{10}{1.10^2}'}
    ]},
  ],
  worked: [
    {
      title: 'Reconcile income with cash',
      prompt:
        'An installed tool has basis USD 18000 and residual book value USD 3000 after five years under straight-line depreciation. Its annual operating cash margin is USD 7000. Use a hypothetical tax rate of 20% with full deduction use. Find annual after-tax operating cash.',
      steps: [
        {
          text: 'Annual depreciation is (18000 − 3000)/5 = USD 3000. Taxable operating income is USD 4000, giving USD 800 of tax.',
        },
        {
          text: 'The operating cash is 7000 − 800 = USD 6200. Alternatively, after-tax accounting income is USD 3200 and adding USD 3000 depreciation gives USD 6200.',
        },
      ],
      check:
        'With zero depreciation the tax would be USD 1400. The deduction saves USD 600, exactly 20% of USD 3000.',
    },
    {
      title: 'Distinguish gain from gross proceeds',
      prompt:
        'An asset with remaining book value USD 8000 sells for USD 11000 net of selling expenses. Under the course rule, use 25% tax on the gain. Compare with a USD 6000 sale if a loss is immediately usable.',
      steps: [
        { text: 'The first sale realizes a USD 3000 gain. Tax is USD 750, leaving USD 10250 of cash.' },
        {
          text: 'The second sale realizes a USD 2000 loss. Its permitted tax offset is USD 500, giving USD 6500 of combined sale and tax cash.',
        },
      ],
      check:
        'A USD 2000 loss produces a USD 500 tax effect under this rule. It does not restore the full lost book value.',
    },
    {
      title: 'Price a temporary inventory requirement',
      prompt:
        'A project requires an extra USD 5000 in inventory now and releases the full amount at year 2. Assume no gain or tax effect. Find the positive present cost at 10% effective annually.',
      steps: [
        {
          text: 'The signed entries are −5000 today and +5000 at year 2. Their present worth is −5000 + 5000/1.10².',
        },
        { text: 'The positive present cost of tying up funds is about USD 867.77.' },
      ],
      check: 'At zero rate the two entries would cancel. The present cost here comes from timing.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Remaining book value',
      unit: 'USD',
      value: 14000,
      abs: 0.005,
      slips: [
        {
          value: 10000,
          feedback:
            'This is accumulated depreciation. Subtract it from the opening basis to obtain the remaining value.',
        },
      ],
      prompt:
        'Under a straight-line classroom schedule, a USD 24000 basis falls to USD 4000 after four years. What is book value immediately after two annual deductions?',
      hint: 'Compute the annual allocation of basis minus final residual.',
      solution: [
        {
          text: 'Annual depreciation is (24000 − 4000)/4 = USD 5000. After two years the remaining book value is 24000 − 10000 = USD 14000.',
        },
      ],
      check: 'Two further deductions of USD 5000 leave the specified USD 4000 residual.',
    },
    {
      kind: 'choice',
      prompt:
        'A project sheet records the installed price at time zero. It later subtracts full annual depreciation as a cash expense and also applies tax to income after depreciation. What correction is needed under the stated course model?',
      hint: 'Separate the purchase payment from the deduction used to calculate tax.',
      options: [
        {
          text: 'Apply depreciation in the tax calculation only.',
          feedback:
            'The purchase has already been paid. The annual deduction affects cash through its tax effect.',
        },
        {
          text: 'Remove the initial purchase instead.',
          feedback: 'The actual purchase payment belongs at its original date.',
        },
        {
          text: 'Add the sale price to each depreciation allowance.',
          feedback: 'Sale proceeds belong to disposal and do not supply recurring cash.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Compute operating cash by subtracting tax from cash margin. If starting with after-tax income, add back the noncash depreciation.',
        },
      ],
      check:
        'With a zero tax rate, depreciation should have no direct effect on this project’s operating cash.',
    },
    {
      kind: 'number',
      label: 'After-tax operating cash',
      unit: 'USD',
      value: 7600,
      abs: 0.005,
      slips: [
        {
          value: 5600,
          feedback:
            'This is income after depreciation and tax. Restore the noncash deduction to get operating cash.',
        },
      ],
      prompt:
        'Annual cash margin before depreciation is USD 10000. The allowed deduction is USD 2000 and the hypothetical tax rate is 30%. Assume full use of the deduction. Find annual after-tax operating cash.',
      hint: 'Tax the margin less the deduction, then subtract only the tax from the cash margin.',
      solution: [{ text: 'Tax is 0.30·8000 = USD 2400. Operating cash is 10000 − 2400 = USD 7600.' }],
      check: 'The alternative calculation 10000·0.70 + 2000·0.30 gives the same result.',
    },
    {
      kind: 'choice',
      prompt:
        'A sale price is below book value. The case supplies no rule for whether or when the loss can offset taxable income. What information is needed for a unique after-tax present value?',
      hint: 'A tax effect depends on both eligibility and timing.',
      options: [
        {
          text: 'The installation date and age of the sold equipment.',
          feedback: 'Age may affect a depreciation schedule but does not specify when a loss can be used.',
        },
        {
          text: 'Loss treatment, tax rate and timing of any offset.',
          feedback: 'These determine the amount and date of tax cash flows.',
        },
        {
          text: 'The depreciation schedule for its replacement.',
          feedback: 'That schedule does not establish the retiring asset’s sale treatment.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Preserve the known sale cash. Obtain the missing loss assumptions or show clearly labeled cases with and without the tax effect.',
        },
      ],
      check: 'An offset available years later has a different present value from an immediate one.',
    },
    {
      kind: 'number',
      label: 'Net disposal cash',
      unit: 'USD',
      value: 11000,
      abs: 0.005,
      slips: [
        {
          value: 9000,
          feedback: 'This taxes all sale receipts. The stated rule taxes only the gain above book value.',
        },
      ],
      prompt:
        'A machine sells for USD 12000 net. Its closing book value is USD 8000. Assume a hypothetical 25% tax on sale proceeds minus book value. Find cash after disposal tax.',
      hint: 'Compute the gain first, then deduct its tax from the sale proceeds.',
      solution: [{ text: 'The gain is USD 4000, so the tax is USD 1000. Net disposal cash is USD 11000.' }],
      check: 'The seller retains the USD 8000 book amount plus 75% of the gain.',
    },
  ],
  assignment: {
    title: 'Reconcile two depreciation schedules',
    brief:
      'A fictitious shop spends USD 30000 on installed equipment and ties up USD 3000 of working capital today. It earns a cash margin of USD 12000 at each of three year-ends. At year 3 after that year’s deduction, the asset sells for USD 6000 and working capital is fully released. Use a 25% hypothetical tax on margin less depreciation and on sale minus closing book value, including immediate loss offsets. No tax applies to working-capital recovery. Discount at 10% effective after tax. Compare deductions of USD (6000, 6000, 6000) with USD (12000, 6000, 3000).',
    deliverables: [
      'Prepare book values, taxable margins, operating cash, disposal and working-capital entries for both schedules.',
      'Compare undiscounted cash totals and present worths. Reconcile the difference through the timing of tax effects.',
      'Retest the first schedule assuming the disposal loss has no usable tax benefit. Explain why a real project needs a verified rule before adopting either result.',
    ],
    review: [
      {
        text: 'Both schedules start at −USD 33000. The first has closing book values of USD 24000, 18000 and 12000. Each year the taxable operating margin is 12000 − 6000 = USD 6000. Tax is USD 1500 and operating cash is USD 10500. The USD 6000 disposal loss adds a USD 1500 offset to sale proceeds. With working-capital recovery the final inflow is USD 21000.',
      },
      {
        text: 'The second has closing book values of USD 18000, 12000 and 9000. Taxable operating margins are USD 0, 6000 and 9000. Applying 25% gives cash taxes of USD 0, 1500 and 2250. Operating cash is USD 12000, 10500 and 9750. After-tax sale is USD 6750, so the final inflow is USD 19500. Both ledgers net USD 9000 undiscounted.',
      },
      {
        text: 'Present worths are about USD 1000.75 and USD 1237.42. The second schedule increases year-one operating cash by USD 1500. At year 3 it reduces operating cash by USD 750 and the sale offset by another USD 750. The timing advantage is 1500/1.10 − 1500/1.10³ ≈ USD 236.66 today. With no disposal-loss benefit, the first schedule’s final inflow falls to USD 19500 and present worth to about −USD 126.22. The fictional treatment is decisive.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Allocation of capitalized cost by depreciation',
      url: 'https://openstax.org/books/principles-financial-accounting/pages/11-3-explain-and-apply-depreciation-methods-to-allocate-capitalized-costs',
      lookFor:
        'Compare the depreciable amount with the asset’s remaining book value under different allocation schedules.',
    },
    {
      title: 'Penn State EME 460 · Depreciation and after-tax cash flow',
      url: 'https://courses.ems.psu.edu/eme460/book/export/html/527',
      lookFor:
        'Trace the distinction between depreciation and after-tax cash flow. Use the hypothetical treatment supplied here for all exercises.',
    },
    {
      title: 'University of Houston · Project cash flows with corporate taxes',
      url: 'https://www.bauer.uh.edu/singer/SumLe4.htm',
      lookFor:
        'Follow the inclusion of working capital and terminal cash flows when building a project ledger.',
    },
  ],
} satisfies Week
