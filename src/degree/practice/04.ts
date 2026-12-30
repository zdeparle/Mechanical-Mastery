import figures from '../figures/practice/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Annual worth and unequal service lives',

  question:
    'A compressor with a six-year life has the lower annual cost, yet a shorter-lived model could win a four-year contract. Which service assumption changes the result?',
  goals: [
    'Convert present cost and terminal recovery to an equivalent annual cost.',
    'Compare repeatable unequal lives by annual worth and by an explicit replacement chain.',
    'Model a fixed study period with actual replacement dates and remaining market value.',
  ],
  needs: [
    'Discount a uniform end-of-year series and a terminal receipt.',
    'Separate required service duration from equipment operating life.',
  ],
  sections: [
    {
      title: 'Recover a capital amount over a service interval',
      steps: [
        {
          text: 'A uniform annual cost A is equivalent to a present cost P if the two have the same present value at the chosen rate. Solving the ordinary annuity equation gives the capital recovery factor. Use a consistent cost-positive convention.',
          math: String.raw`A=P(A/P,i,n),\qquad (A/P,i,n)=\frac{i}{1-(1+i)^{-n}}`,
        },
        {
          text: 'An initial price C and net resale value S after n years give a capital present cost C − S/(1 + i)ⁿ. A constant year-end operating outlay M adds directly to annual cost.',
          math: String.raw`AC=\left[C-\frac{S}{(1+i)^n}\right](A/P,i,n)+M`,
        },
        {
          text: 'Split the present capital cost into C − S plus S[1 − (1 + i)⁻ⁿ]. Multiplying the second piece by the capital recovery factor gives iS. The resulting equivalent annual cost is (C − S)(A/P,i,n) + iS + M. The amount recovered by resale still ties up capital during service. Omitting the iS term would make the second expression understate cost at positive rates.',
        },
        {
          text: 'At zero interest the capital component becomes (C − S)/n. At positive rates an asset sold for exactly its purchase price still has an annual capital cost of iC. Operating outlays that change over time must be discounted first and then annualized.',
        },
      ],
    },
    {
      title: 'State the replacement assumption',
      steps: [
        {
          text: 'If the same service is required indefinitely and a machine can be replaced by an identical cost and performance cycle, repeat its cycle. Present cost over two equal cycles is the first cycle’s value plus the same value discounted to the second purchase date.',
        },
        {
          text: 'For lives of three and six years, a six-year comparison contains two three-year cycles and one six-year cycle. At year three the shorter route receives first-machine salvage and pays the next purchase price. At year six it receives salvage without buying a third unit.',
        },
        {
          text: 'Annualizing on the common horizon produces each machine’s one-cycle annual cost. This follows because replacing each cycle by its own equivalent uniform series creates the same annual payment throughout the comparison. An obsolete technology, anticipated design change or uncertain follow-on work can invalidate the repetition assumption.',
        },
        {
          text: 'Predict the dated capital costs of three identical two-year cycles. The code stores outlays as positive. Operating cost is omitted.',
          program: {
            source: `capital = [0]*7
for first in [0, 2, 4]:
    capital[first] += 4000
    capital[first+2] -= 600
print(capital)`,
            output: '[4000, 0, 3400, 0, 3400, 0, -600]',
            explain:
              'Two intermediate dates have both a purchase and a recovery. The final recovery stands alone because the comparison ends there.',
          },
        },
      ],
    },
    {
      title: 'Respect a fixed end date',
      steps: [
        {
          text: 'When a contract ends at a fixed date H, model what actually happens inside that period. Replace equipment only when further service is required. Estimate its remaining market value at H after transport, selling expense and any removal obligation.',
        },
        {
          text: 'Book depreciation schedules and unused fractions of rated life do not necessarily predict market value. Use a specific resale assumption or a sensitivity range. A remaining asset with no market might have a negative net recovery because of disposal cost.',
        },
        {
          text: 'For alternatives supplying the same service over H, minimizing present cost and minimizing its H-year equivalent annual cost give the same ranking. Both multiply by the same positive annualization factor.',
          math: String.raw`AC_H=PC_H(A/P,i,H)`,
        },
        {
          text: 'A common-horizon comparison may legitimately reverse a one-cycle ranking. Explain the actual service commitment and terminal cash assumptions behind each recommendation.',
        },
      ],
    },
    {title:'Recover the terminal credit that would change the choice',steps:[
      {text:'A two-year test program can rent an instrument for 300 credits at each year-end. Buying costs 560 now and 70 at each year-end for service. The buyer receives an unknown resale credit S after the second service payment. Use an effective annual rate of 10%. Both choices give the same test coverage.'},
      {text:'At the common end date the rental payments cost 630. The purchase commitment grows to 677.60 before service. The two service payments add 147.',
        math:'630=560(1.10)^2+70(1.10)+70-S'},
      {text:'A resale credit of 194.60 makes the alternatives equal. Below that value, renting costs less over this program. Converting both sides to a uniform annual amount cannot change the break-even resale figure.'}
    ]},
  ],
  worked: [
    {
      title: 'Include resale in the annual equivalent',
      prompt:
        'A service tool costs USD 12000 today, returns USD 2000 net after four years and costs USD 700 each year-end to operate. Use 8% effective annually. Find the annual cost.',
      steps: [
        {
          text: 'The net capital present cost is 12000 − 2000/1.08⁴. Multiply by 0.08/[1 − 1.08⁻⁴] to obtain annual capital recovery of about USD 3179.21.',
        },
        { text: 'Add the level annual operation amount. Equivalent annual cost is USD 3879.21.' },
      ],
      check: 'The alternative decomposition gives (12000 − 2000)(A/P,8%,4) + 0.08·2000 + 700, which agrees.',
    },
    {
      title: 'Match a rental quote to a purchase',
      prompt:
        'A required machine can be bought for USD 10000 today with zero recovery after four years or rented for four equal year-end payments. All other service terms match. Find the break-even annual rental at 10%.',
      steps: [
        {
          text: 'Set the present value of the four rents equal to USD 10000. The factor for four year-end payments is [1 − 1.10⁻⁴]/0.10.',
        },
        {
          text: 'Divide 10000 by that factor to get about USD 3154.71 per year. A lower rental has lower present cost.',
        },
      ],
      check:
        'A rent payable in advance would need a different factor because each payment occurs one year earlier.',
    },
    {
      title: 'Stop a replacement chain mid-cycle',
      prompt:
        'Service is required for five years. A machine costs USD 4000, lasts three years and returns USD 600 at age three. Its age-two resale is USD 1800. Operation costs USD 500 each year-end. Use 10% effective annually. What present cost covers the five years?',
      steps: [
        {
          text: 'Buy at year zero. At year three add operation, purchase and resale to get 500 + 4000 − 600 = USD 3900. The second machine is only two years old at contract end.',
        },
        {
          text: 'The complete cost ledger is 4000, 500, 500, 3900, 500, −1300 USD. Discounting it gives about USD 7332.21.',
        },
      ],
      check:
        'The final entry includes one last operating payment and the age-two resale. Using the three-year recovery there would overstate cost.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Annual cost',
      unit: 'USD/yr',
      value: 1210,
      abs: 0.005,
      slips: [{ value: 1050, feedback: 'Straight division omits the positive time value of the purchase.' }],
      prompt:
        'A two-year fixture costs USD 2100 today and has zero salvage or operating charges. At an effective annual rate of 10%, find the equivalent annual cost in USD per year. Assume both payments occur at year-end.',
      hint: 'Set the sum of two equal discounted payments equal to 2100.',
      solution: [{ text: 'Divide 2100 by 1/1.10 + 1/1.10². This yields USD 1210 per year.' }],
      check: 'The discounted payments are USD 1100 and USD 1000, totaling USD 2100.',
    },
    {
      kind: 'choice',
      prompt:
        'Machines with lives of four and six years provide identical annual output. When is comparing one-cycle annual costs directly defensible for continuing service?',
      hint: 'Ask what replaces a machine at the end of each cycle.',
      options: [
        {
          text: 'When the shorter machine has a smaller initial cost.',
          feedback: 'Purchase price alone does not specify the replacement sequence.',
        },
        {
          text: 'When both cycles can repeat on the same terms for the service life.',
          feedback: 'Repeated equivalent annual payments then cover the same required service.',
        },
        {
          text: 'When both book values reach zero at retirement.',
          feedback: 'Book value does not establish repeated availability, price or net resale.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'A twelve-year chain can repeat four-year machines three times and six-year machines twice. Under identical repeat cycles, annualization yields the one-cycle annual costs.',
        },
      ],
      check:
        'A binding five-year contract instead needs specific year-five values and any intermediate replacement.',
    },
    {
      kind: 'number',
      label: 'Annual cost',
      unit: 'USD/yr',
      value: 800 + ((5000 - 1000 / 1.1 ** 3) * 0.1) / (1 - 1.1 ** -3),
      abs: 0.0055,
      slips: [
        {
          value: 2408.4592145,
          feedback:
            'Recovering only the purchase-minus-salvage amount omits interest on the capital tied up until resale.',
        },
      ],
      prompt:
        'A unit costs USD 5000, returns USD 1000 after three years and requires USD 800 per year-end. Find equivalent annual cost at 10% effective annually to cents.',
      hint: 'Discount salvage before annualizing the capital amount.',
      solution: [{ text: 'Credit the resale at year three. The equivalent annual cost is (5000 − 1000/1.10³)·0.10/[1 − 1.10⁻³] + 800 ≈ USD 2508.46 per year.' }],
      check:
        'Recovering the USD 4000 difference plus annual interest of USD 100 on the terminal amount gives the same capital component.',
    },
    {
      kind: 'choice',
      prompt:
        'A machine reaches the end of a four-year life on the exact date a service contract ends. Its net sale proceeds are known. Which final capital entry belongs in the cost ledger if no later service is required?',
      hint: 'Identify whether another cycle is actually purchased.',
      options: [
        {
          text: 'A credit for the net sale proceeds only.',
          feedback: 'The service obligation ends and the current asset is sold.',
        },
        {
          text: 'The price of a new machine less the sale proceeds.',
          feedback: 'That entry assumes an unrequested additional cycle.',
        },
        {
          text: 'A zero terminal entry.',
          feedback: 'The stated sale can still recover material or other value.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Record sale proceeds as a negative cost at year four. Include any last operation amount separately.',
        },
      ],
      check: 'Adding another asset would also require accounting for its value at the same boundary.',
    },
    {
      kind: 'number',
      label: 'Annual capital cost',
      unit: 'USD/yr',
      value: 480,
      abs: 0.005,
      slips: [
        {
          value: 0,
          feedback: 'The investment is tied up until resale even though the purchase amount is recovered.',
        },
      ],
      prompt:
        'A tool costs USD 6000 today and returns exactly USD 6000 in four years. Ignore operating costs. At 8% effective annually find its equivalent annual capital cost.',
      hint: 'Use the decomposition into recovery of lost value and interest on retained value.',
      solution: [
        {
          text: 'Resale recovers the full purchase price. Annual interest on the capital tied up gives 0.08 × 6000 = USD 480 per year.',
        },
      ],
      check: 'Discounting four USD 480 payments equals 6000 minus the discounted resale.',
    },
  ],
  assignment: {
    title: 'Choose a compressor for a contract with a fixed end',
    brief:
      'Both portable compressors meet the same duty. Use 8% effective annually and positive costs. A costs USD 6200, operates for USD 1200 per year-end and lasts three years with USD 500 net recovery. B costs USD 10800, operates for USD 850 per year-end and lasts six years with USD 900 recovery. Identical replacement cycles are available. For a separate four-year service contract, an age-one A can be sold for USD 5100 and an age-four B for USD 3400.',
    deliverables: [
      'Compare one-cycle annual costs and check the ranking with a six-year replacement ledger.',
      'Build the four-year ledgers and explain the effect of terminal values.',
      'Find the age-one resale for A that gives a four-year tie with B. Recommend a route for each horizon and state which market evidence matters.',
    ],
    review: [
      {
        text: 'The annual costs are about USD 3451.79 for A and USD 3063.52 for B. Over six years the A ledger in USD is 6200, 1200, 1200, 6900, 1200, 1200, 700. The fourth entry covers year 3 operation and replacement net of first resale. B pays 10800 now and 850 each year-end, with 900 recovered at year 6. The present costs are about USD 15957.21 for A and USD 14162.30 for B. B wins with repeatable service.',
      },
      {
        text: 'For the four-year contract A’s cost entries are 6200, 1200, 1200, 6900 and −3900 USD. B’s are 10800, 850, 850, 850 and −2550 USD. Present costs are about USD 10950.74 and USD 11116.21. The unrounded present costs favor A by about USD 165.46.',
      },
      {
        text: 'A dollar less in A’s resale increases its present cost by 1/1.08⁴ dollars. The age-one resale could fall by about 165.46(1.08)⁴ ≈ USD 225.11 before the comparison reversed. Its tie resale is about USD 4874.89. Verify the age-one net resale and any contract-end removal cost, since a modest decline could erase A’s advantage.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Choosing between projects',
      url: 'https://openstax.org/books/principles-finance/pages/16-5-choosing-between-projects',
      lookFor:
        'Compare the replacement-chain and annual-equivalent approaches and identify the repeatability assumption.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Read sections 2.4 and 4.5 for study-period, replacement and residual-value assumptions.',
    },
    {
      title: 'OpenStax · Annuities',
      url: 'https://openstax.org/books/principles-finance/pages/8-2-annuities',
      lookFor: 'Use the ordinary annuity factor in reverse to obtain an equivalent year-end amount.',
    },
  ],
} satisfies Week
