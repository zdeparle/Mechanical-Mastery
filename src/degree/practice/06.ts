import figures from '../figures/practice/06'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Inflation, escalation and constant purchasing power',

  question:
    'A maintenance contract indexes its price to parts costs. A competing contract ties charges to general inflation but adds a fee today. Which price and discount assumptions make a fair comparison?',
  goals: [
    'Convert nominal and real discount rates through a general price index.',
    'Distinguish general inflation, item-specific escalation and a change in physical usage.',
    'Verify that constant- and current-price cash-flow models give the same present value.',
  ],
  needs: [
    'Discount an annual series with geometric growth.',
    'Find the fractional change by dividing the new value by the previous positive value and subtracting one. Express the change as a percentage.',
  ],
  sections: [
    {
      title: 'Label the purchasing-power basis',
      steps: [
        {
          text: 'A current-price payment is the amount expected to change hands on its payment date. A constant-price payment expresses the same buying power in the chosen base date’s units. Let the general price index equal one today and increase at effective annual rate f.',
        },
        {
          text: 'To express a year-t nominal payment Cₜ in today’s purchasing power, divide it by the accumulated general index. This conversion says how much the payment buys. Discounting then accounts for the time at which that purchasing power becomes available.',
          math: String.raw`C_{t,\rm real}=\frac{C_{t,\rm nominal}}{(1+f)^t}`,
        },
        {
          text: 'For the same present equivalent let i be the effective nominal annual discount rate and r the real annual rate. Equating the two reductions gives the multiplicative relationship below.',
          math: String.raw`1+i=(1+r)(1+f),\qquad r=\frac{i-f}{1+f}`,
        },
        {
          text: 'Subtracting inflation from the nominal rate is an approximation. The product rf matters when rates or study periods are large. A nominal rate expressed in current prices is a different idea from an annual interest quote convertible several times per year. Convert compounding periods before adjusting for purchasing power.',
        },
      ],
    },
    {
      title: 'Separate price escalation from physical demand',
      steps: [
        {
          text: 'An energy tariff or specialty alloy price can rise at a rate e that differs from general inflation f. With constant annual rates the item’s real escalation factor is its nominal factor divided by the general factor.',
          math: String.raw`1+e_{\rm real}=\frac{1+e}{1+f}`,
        },
        {
          text: 'If today’s unit price is p₀ and year-t demand is qₜ, the nominal expense is p₀qₜ(1 + e)ᵗ. Physical demand can change with production volume, efficiency or deterioration. Deflating a price does not remove changes in quantity.',
        },
        {
          text: 'Check the quoted date. A first-year payment already includes one year of price change when it is stated in first-year currency. Growing that amount from year one to year t takes t − 1 additional factors.',
        },
        {
          text: 'Predict whether a flat real tariff guarantees a flat real energy bill. Annual use is in MWh and today’s rate is USD 80 per MWh.',
          program: {
            source: `use = [100, 105, 110]
index = 1.03
cash = [80*q*index**t for t, q in enumerate(use, 1)]
real = [p/index**t for t, p in enumerate(cash, 1)]
print([round(x) for x in real])`,
            output: '[8000, 8400, 8800]',
            explain:
              'The tariff escalates exactly with the general index. After deflation the price per MWh is constant, but the rising consumption still raises real expenditure.',
          },
        },
      ],
    },
    {
      title: 'Reconcile two independent ledgers',
      steps: [
        {
          text: 'In a nominal ledger estimate each cash payment at its future price and discount with i. In a real ledger express the future expense in base purchasing power and discount with r. Compare each discounted term before comparing totals.',
          math: String.raw`\frac{C_{t,\rm nominal}}{(1+i)^t}=\frac{C_{t,\rm real}}{(1+r)^t}`,
        },
        {
          text: 'A fixed nominal payment loses buying power as general prices rise. A payment fixed in base purchasing power grows in nominal terms at the general inflation rate. Identify the exact contract language for any cap, lag, minimum or indexing base.',
        },
        {
          text: 'When annual rates vary, accumulate each year’s growth factors separately. If a contract has a price cap, apply the cap to the specified index in the correct period before any conversion. A reconciliation test catches calculation inconsistencies while leaving uncertainty about the underlying forecast.',
        },
      ],
    },
    {title:'A volume change and a price change arrive together',steps:[
      {text:'A workshop’s next two orders will consume 100 and 200 units, paid at successive year-ends. Today a unit costs one credit. For this exercise the unit price follows general inflation of 4% per year. Use a real annual comparison rate of 5%.'},
      {text:'In today’s purchasing power the two costs are 100 and 200 credits. In then-current credits the orders cost 104 and 216.32. The matching nominal discount rate is 9.2%.',
        math:'1+i=(1.04)(1.05)=1.092'},
      {text:'Both ledgers give a present cost of about 276.64 credits. The second order still contains twice as much material after deflation. Removing its volume increase as though it were inflation would change the physical service being priced.',
        math:'\\frac{104}{1.092}+\\frac{216.32}{1.092^2}=\\frac{100}{1.05}+\\frac{200}{1.05^2}'}
    ]},
  ],
  worked: [
    {
      title: 'Recover a real discount rate',
      prompt:
        'A constructed planning study uses 8.2% effective nominal annual discounting and 4% general inflation. Find its real rate and compare it with direct subtraction.',
      steps: [
        {
          text: 'Divide the nominal growth factor by the inflation factor. The real rate is 1.082/1.04 − 1 ≈ 0.0403846, or 4.0385%.',
        },
        { text: 'Direct subtraction would give 4.2%. The difference is about 0.162 percentage point.' },
      ],
      check: 'Multiplying the unrounded real factor by 1.04 recovers 1.082.',
    },
    {
      title: 'Deflate a fixed-price order',
      prompt:
        'A supplier guarantees a nominal USD 5000 payment at year 3. General prices increase by 3% annually. How much purchasing power at today’s prices does the payment represent?',
      steps: [
        {
          text: 'The three-year index is 1.03³. Divide the fixed USD 5000 by this index to get about USD 4575.71 in base purchasing power.',
        },
        {
          text: 'This is the year-three payment expressed in base units. For a present worth calculation it would still be discounted at the real rate for three years.',
        },
      ],
      check:
        'At positive inflation the fixed nominal payment buys less over time. Treating USD 5000 as a fixed real payment would describe another contract.',
    },
    {
      title: 'Combine wear and price escalation',
      prompt:
        'A process currently uses 1000 inserts at USD 2 each per year. Next year it will use 5% more inserts. The supplier’s unit price rises 4% while general prices rise 2%. Find nominal and base-price costs for next year.',
      steps: [
        { text: 'Next year requires 1050 inserts at USD 2.08, giving a nominal cost of USD 2184.' },
        {
          text: 'The base-purchasing-power amount is 2184/1.02 ≈ USD 2141.18. At the original unit price the 50 extra inserts add USD 100. Real price growth on all 1050 inserts adds another USD 41.18. These changes account for the rise from USD 2000 to USD 2141.18 in base purchasing power.',
        },
      ],
      check:
        'Dividing by 1.04 would remove the full item-specific escalation, which differs from deflating by the general index.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Effective nominal annual rate',
      unit: '%',
      value: 8.15,
      abs: 0.0005,
      slips: [
        {
          value: 8,
          feedback: 'Multiplying the real and inflation factors includes a cross term that addition loses.',
        },
      ],
      prompt:
        'A project uses 5% real annual discounting and 3% general annual inflation. What effective annual nominal percentage is equivalent?',
      hint: 'Multiply one plus each rate, then subtract one.',
      solution: [{ text: 'The nominal factor is 1.05·1.03 = 1.0815, giving 8.15%.' }],
      check: 'Deflating 1.0815 by 1.03 returns the real factor 1.05.',
    },
    {
      kind: 'choice',
      prompt:
        'A signed contract requires exactly USD 2000 in each of the next three years with no indexing. General inflation is positive. How should those year-end amounts appear in a constant-price ledger?',
      hint: 'Compare what each fixed payment can buy at its own date.',
      options: [
        {
          text: 'Identical at USD 2000 in base prices.',
          feedback: 'That would describe an indexed obligation maintaining its purchasing power.',
        },
        {
          text: 'Increasing at the general inflation rate.',
          feedback: 'The actual nominal payments are fixed.',
        },
        {
          text: 'Falling in base-year prices.',
          feedback: 'A fixed nominal payment represents less base purchasing power at later dates.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Divide each nominal amount by its own year’s index. Apply the real discount rate afterward if a present equivalent is required.',
        },
      ],
      check:
        'Multiplying the converted payments by their respective indices should reproduce three identical USD 2000 obligations.',
    },
    {
      kind: 'number',
      label: 'Real escalation rate',
      unit: '%',
      value: 100 * (1.05 / 1.02 - 1),
      abs: 0.00055,
      slips: [
        { value: 3, feedback: 'Use the ratio of the two growth factors for the exact escalation rate.' },
      ],
      prompt:
        'A replacement part rises by 5% per year in current prices while the general index rises by 2%. Find its annual real escalation percentage to three decimals.',
      hint: 'Remove the general index from the item-specific factor.',
      solution: [
        { text: 'The real factor is 1.05/1.02, giving approximately 2.941% annual real escalation.' },
      ],
      check: 'The positive result agrees with the item price rising faster than the general index.',
    },
    {
      kind: 'choice',
      prompt:
        'A maintenance quote gives USD 1200 at the end of year 1, already in year-one prices. Each later payment rises by 4%. Which amount belongs at the end of year 3?',
      hint: 'Count the changes between the quoted year and year three.',
      options: [
        { text: '1200·1.04²', feedback: 'The first increase is at year two and the second at year three.' },
        { text: '1200·1.04³', feedback: 'That treats the quoted year-one amount as a time-zero price.' },
        {
          text: '1200/1.04²',
          feedback:
            'That moves toward a lower earlier equivalent rather than following the quoted escalation.',
        },
      ],
      correct: 0,
      solution: [{ text: 'Year 2 costs USD 1248. Year 3 costs 1248·1.04 = USD 1297.92.' }],
      check: 'The ratio of adjacent annual payments is always 1.04.',
    },
    {
      kind: 'number',
      label: 'Present worth in base-year prices',
      unit: 'USD',
      value: 8000 / 1.05 ** 2,
      abs: 0.0055,
      slips: [
        {
          value: 8000,
          feedback: 'Base purchasing power fixes the price basis. It does not move the payment to today.',
        },
      ],
      prompt:
        'A year-two cost is already expressed as USD 8000 in base purchasing power. The real annual rate is 5%. Find present cost to cents.',
      hint: 'Use two real discount factors and no additional deflation.',
      solution: [{ text: 'Present cost is 8000/1.05² ≈ USD 7256.24.' }],
      check: 'Two years of real growth at 5% convert this amount back to 8000 in base purchasing power.',
    },
  ],
  assignment: {
    title: 'Price an escalation clause',
    brief:
      'Today’s price for one year of service is USD 12000. Four payments fall at the ends of years 1 through 4 for identical annual service. Contract A escalates from today at 5.5% annually. Contract B escalates from today with general inflation at 2.5% annually and requires a USD 3200 fee now. Use a 4% effective real annual discount rate and the stated deterministic inflation path.',
    deliverables: [
      'Derive the equivalent nominal discount rate and real escalation rate for A. Write both nominal payment schedules.',
      'Reduce each schedule in current prices and again in base purchasing power. Report present costs and the break-even fee for B.',
      'Compare the margin with the effect of accidentally discounting nominal A payments at the real rate. State what the narrow result means for a forecast-dependent choice.',
    ],
    review: [
      {
        text: 'The nominal rate is 1.04·1.025 − 1 = 6.6%. A’s real escalation is 1.055/1.025 − 1 ≈ 2.9268%. Payments are 12000·1.055ᵗ or 12000·1.025ᵗ beginning at t = 1. Nominal payments in USD for A are 12660.00, 13356.30, 14090.90 and 14865.90. For B they are 12300.00, 12607.50, 12922.69 and 13245.75. The fee is separate at time zero. Discount the unrounded amounts.',
      },
      {
        text: 'At 6.6% nominal, A has present cost about USD 46774.44. B’s operating cost has present value USD 43558.74 before the fee, yielding USD 46758.74 total. In base prices A grows at its real escalation and B stays at USD 12000 before discounting both at 4%.',
      },
      {
        text: 'The fee ceiling is approximately USD 3215.70. B wins by only about USD 15.70. Discounting nominal A payments at 4% would give USD 49755.91. The overstatement is roughly USD 2981.47, about 190 times the actual margin between bids. Check the price basis and the actual escalation clause carefully, then test alternative price paths before claiming a durable saving.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor:
        'Work through sections 3.3.1 through 3.3.5, especially the separate treatment of general inflation and individual price escalation.',
    },
    {
      title: 'OpenStax · Time value of money',
      url: 'https://openstax.org/books/principles-finance/pages/7-2-time-value-of-money-tvm-basics',
      lookFor:
        'Distinguish price-basis conversion from the time shift needed to move a cash flow between dates.',
    },
  ],
} satisfies Week
