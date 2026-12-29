import figures from '../figures/practice/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Cash-flow timing and equivalent interest rates',

  question:
    'Two bids deliver the same tooling today. One requires a lower total payment, the other postpones most of the cost. At what rate does the preferred bid change?',
  goals: [
    'Move a single payment to an equivalent date using compound interest.',
    'Convert nominal, periodic, effective and continuously compounded rates without mixing periods.',
    'Compare staged bids at one date and solve for a crossover rate.',
  ],
  needs: [
    'Evaluate positive real powers and logarithms.',
    'Label decision dates, payment directions and the perspective of the buyer.',
  ],
  sections: [
    {
      title: 'Locate the payment before applying a rate',
      steps: [
        {
          text: 'Call the valuation date time zero. Label a receipt positive and a payment negative when tracking net cash flow. A cost-only comparison can instead use positive cost magnitudes throughout. A year-end payment at year three is three periods from today, even if operation begins immediately.',
        },
        {
          text: 'An effective rate i per period converts a value P to P(1 + i) after one period. Compounding applies the next period’s rate to the entire preceding balance. Iterating gives a future equivalent F and reversing the operation gives the present equivalent.',
          math: String.raw`F=P(1+i)^n,\qquad P=F(1+i)^{-n}`,
        },
        {
          text: 'Assume i exceeds −1. At zero rate the dates have the same value. At positive rates a fixed future receipt has a smaller present equivalent. A future payment of fixed magnitude is also smaller in present cost. The obligation still exists at its stated date.',
        },
        {
          text: 'Simple interest is a different agreement. It adds iP per period on the original amount, giving P(1 + ni). Use it only if the problem explicitly specifies that convention.',
        },
      ],
    },
    {
      title: 'Convert rates through a common growth factor',
      steps: [
        {
          text: 'A nominal annual rate j compounded m times per year specifies a periodic rate j/m. After m periods the annual growth factor is (1 + j/m)ᵐ. An effective annual rate iₐ already includes the effect of compounding.',
          math: String.raw`i_a=(1+j/m)^m-1,\qquad i_{\rm period}=(1+i_a)^{1/m}-1`,
        },
        {
          text: 'Dividing an effective annual rate by twelve generally gives the wrong monthly rate. Instead find the monthly factor whose twelfth power reproduces the annual factor. For a continuous annual force δ the one-year factor is exp(δ), so δ = ln(1 + iₐ).',
        },
        {
          text: 'Predict the effective annual percentage for three compounding frequencies at one nominal annual rate. The program uses decimal fractions internally.',
          program: {
            source: `j = 0.12
periods = [1, 4, 12]
rates = [100*((1+j/m)**m-1) for m in periods]
print([round(r, 3) for r in rates])`,
            output: '[12.0, 12.551, 12.683]',
            explain:
              'Holding the nominal rate fixed while compounding more frequently increases the annual factor for this positive rate. Holding the effective annual rate fixed instead would require different nominal rates.',
          },
        },
        {
          text: 'When the rate changes, multiply the growth factors for the periods each amount is actually on the books. A payment made after the first rate change misses the earlier growth factor. Averaging quoted percentages arithmetically can miss the cumulative effect, especially when a decline follows an increase.',
        },
      ],
    },
    {
      title: 'Compare dated offers at either endpoint',
      steps: [
        {
          text: 'A buyer comparing amount A today with a deposit D today plus balance B after n periods can discount the balance or accumulate the immediate amounts. With the same positive growth factors both comparisons give the same ranking.',
          math: String.raw`C_0=D+\frac{B}{(1+i)^n},\qquad C_n=D(1+i)^n+B`,
        },
        {
          text: 'If A exceeds D and B is positive, solve the equality by treating A − D as the amount left available today. Its value after n periods must cover B. This produces one crossover rate above −1.',
          math: String.raw`i_*=\left(\frac{B}{A-D}\right)^{1/n}-1`,
        },
        {
          text: 'The chosen comparison rate should reflect the stated project perspective and available use of the money. A discounted comparison assumes the same scope, dates of service, risk treatment and other terms. A financing constraint or an uncertain late payment calls for further analysis.',
        },
      ],
    },
    {title:'Use one rate for each interval',steps:[
      {text:'Two equal-service offers cost 1,050 credits today or 1,120 credits in two years. The exercise specifies 2% effective growth during year one and 6% during year two. There are no intermediate payments.'},
      {text:'Carry the first offer to the date of the second. Each interval multiplies the balance it receives.',
        math:'1050(1.02)(1.06)=1135.26'},
      {text:'The delayed offer costs 15.26 fewer credits at the end of year two. Discounting 1,120 through both factors gives about 1,035.89 today. The two savings differ because their dates differ. The single annual rate that preserves the comparison has growth factor equal to the geometric mean of the two factors.'}
    ]},
  ],
  worked: [
    {
      title: 'Value a future overhaul',
      prompt:
        'A hypothetical overhaul costs USD 18000 at the end of month six. Use 1% effective per month with no other cash flows. Find the cost equivalent today.',
      steps: [
        {
          text: 'The monthly growth factor is 1.01 and six periods separate the dates. Discounting gives 18000/1.01⁶ ≈ USD 16956.81.',
        },
        {
          text: 'Reversing the comparison, that present amount grows to about USD 18000 by month six at the stated monthly rate.',
        },
      ],
      check:
        'Dividing by 1.06 instead would use simple interest and omit interest on previous monthly increments.',
    },
    {
      title: 'Convert an effective annual rate',
      prompt:
        'A planning model gives 10.25% effective per year. What constant six-month rate reproduces it? Compare with a nominal annual quote of 10.25% compounded twice per year.',
      steps: [
        { text: 'For the effective quote take √1.1025 − 1 = 0.05, or 5% per half-year.' },
        {
          text: 'The nominal quote instead gives 10.25%/2 = 5.125% per half-year. Its annual factor is 1.05125² ≈ 1.10513, or about 10.513% effective per year. This exceeds 10.25% effective by about 0.263 percentage points.',
        },
      ],
      check:
        'Two periods at exactly 5% give 1.05² = 1.1025. The two annual labels alone do not specify the same economics.',
    },
    {
      title: 'Reverse a tempting average',
      prompt:
        'An internal equipment reserve starts at USD 10000. Under a constructed two-period scenario it grows by 20% in the first period and then falls by 20%. Find the ending balance and equivalent constant periodic rate.',
      steps: [
        { text: 'The factors multiply to 1.2·0.8 = 0.96. The ending balance is USD 9600.' },
        { text: 'The constant periodic factor is √0.96, giving a rate of about −2.0204% per period.' },
      ],
      check:
        'The second 20% applies to a larger base. An arithmetic average of zero would falsely predict no overall change.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Future equivalent',
      unit: 'USD',
      value: 2000 * 1.02 ** 8,
      abs: 0.0055,
      slips: [
        {
          value: 2320,
          feedback: 'This uses simple interest. Compound each period on the preceding balance.',
        },
      ],
      prompt:
        'Move USD 2000 forward eight quarters at 2% effective per quarter. Report the future equivalent to the nearest cent.',
      hint: 'Use the quarterly factor eight times.',
      solution: [{ text: 'The amount is 2000·1.02⁸ ≈ USD 2343.32.' }],
      check:
        'The compound value exceeds the simple-interest amount for this positive rate and multiple periods.',
    },
    {
      kind: 'choice',
      prompt:
        'A supplier labels a rate “8% annual, compounded quarterly.” The contract explicitly calls 8% a nominal annual rate. Which periodic rate belongs in a quarterly schedule?',
      hint: 'Distinguish a nominal annual quote from a one-year growth factor.',
      options: [
        { text: '8% every quarter.', feedback: 'The quoted rate is annualized.' },
        {
          text: 'The fourth root of 1.08 minus one.',
          feedback: 'This conversion treats 8% as an effective annual rate.',
        },
        {
          text: '2% every quarter.',
          feedback: 'The nominal rate divided by four gives the specified periodic rate.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Each quarter applies 0.08/4 = 0.02. The annual growth factor is 1.02⁴, giving about 8.2432% effective annually.',
        },
      ],
      check:
        'Four simple increments total 8%, but quarterly compounding also earns the intermediate increments.',
    },
    {
      kind: 'number',
      label: 'Present equivalent',
      unit: 'USD',
      value: 5000 / 1.08 ** 2,
      abs: 0.0055,
      slips: [
        {
          value: 5832,
          feedback:
            'That amount moves today’s value forward. This problem calls for discounting a future payment.',
        },
      ],
      prompt:
        'What positive present cost is equivalent to a USD 5000 payment two years from now at 8% effective per year? Round to cents.',
      hint: 'Find the current amount whose two-year accumulated value is 5000.',
      solution: [{ text: 'Solve P·1.08² = 5000. This gives P ≈ USD 4286.69.' }],
      check: 'For a positive discount rate the present cost is smaller than the future payment.',
    },
    {
      kind: 'choice',
      prompt:
        'Two alternatives contain payments at years zero, one and two. Both are valued with the same 6% annual rate. Moving all equivalent totals from year zero to year two has what effect on their ranking?',
      hint: 'The same two-year factor multiplies both totals.',
      options: [
        {
          text: 'The ranking is unchanged.',
          feedback: 'Multiplying both values by a common positive factor preserves their order.',
        },
        {
          text: 'The earlier deposit gains rank.',
          feedback: 'Its timing is already included in its year-zero equivalent.',
        },
        {
          text: 'Both totals become equal.',
          feedback: 'A common factor cannot remove a nonzero difference.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The year-two difference equals the year-zero difference times 1.06². Its sign is preserved.',
        },
      ],
      check:
        'Changing the comparison rate could change a ranking. Changing the valuation date consistently cannot.',
    },
    {
      kind: 'number',
      label: 'Effective annual rate',
      unit: '%',
      value: 100 * Math.expm1(0.06),
      abs: 0.00055,
      slips: [
        {
          value: 6,
          feedback: 'The quoted continuous force must be converted through an exponential growth factor.',
        },
      ],
      prompt:
        'A synthetic reserve accrues continuously at an annual force of 0.06. What is its effective annual percentage rate to three decimals?',
      hint: 'Evaluate the one-year growth factor exp(0.06) and subtract one.',
      solution: [{ text: 'The effective rate is exp(0.06) − 1 ≈ 0.0618365, or 6.184%.' }],
      check: 'The effective percentage is slightly greater than six for positive continuous compounding.',
    },
  ],
  assignment: {
    title: 'Audit the payment terms for a tooling order',
    brief:
      'Two qualified bids deliver and warrant identical tooling immediately. A requires USD 14500 today. B requires USD 3000 today plus USD 12100 at the end of quarter eight. Use a hypothetical nominal annual comparison rate of 6% compounded quarterly, no fees and sufficient funding. Keep full precision until final display.',
    deliverables: [
      'State the quarterly and effective annual rates. Compare present costs and repeat the comparison at the end of quarter eight.',
      'Find the maximum balance B could require at quarter eight and still tie A at today’s comparison rate.',
      'Solve for the effective annual crossover rate on the original bids. State which bid wins at zero rate and identify one assumption that could alter the recommendation.',
    ],
    review: [
      {
        text: 'The quarterly rate is 1.5% and the effective annual rate about 6.1364%. B costs 3000 + 12100/1.015⁸ ≈ USD 13741.30 today, about USD 758.70 less than A.',
      },
      {
        text: 'At quarter eight A is equivalent to USD 16334.14 and B to USD 15479.48. Only the USD 11500 difference between the two initial outlays can finance the later payment. Its quarter-eight equivalent is 11500(1.015)⁸ ≈ USD 12954.66. That exceeds the quoted balance by USD 854.66, the same advantage that discounted to USD 758.70.',
      },
      {
        text: 'Over two years the tie factor is 12100/11500. Its square root minus one gives about 2.5755% effective annually. A wins at zero rate because its total is lower. At the stated rate B wins. A financing fee or different delivery terms would need a new ledger.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Time value of money',
      url: 'https://openstax.org/books/principles-finance/pages/7-2-time-value-of-money-tvm-basics',
      lookFor:
        'Locate present and future values on the same time line and identify which way the compounding factor acts.',
    },
    {
      title: 'OpenStax · Stated and effective rates',
      url: 'https://openstax.org/books/principles-finance-2e/pages/8-4-stated-versus-effective-rates',
      lookFor: 'Recover an effective annual rate from a nominal quote and the number of compounding periods.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Read sections 3.1 and 3.2.1 on discounting one-time amounts at specified dates.',
    },
  ],
} satisfies Week
