import figures from '../figures/practice/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Replacement timing and economic service life',

  question:
    'A shop can replace an aging coil assembly today, keep it for one season or keep it for two. How should its current resale value enter the decision when the historical purchase cost is already sunk?',
  goals: [
    'Calculate the marginal cost of another year of ownership using market values and operation.',
    'Estimate an economic service life by comparing all feasible retirement ages.',
    'Evaluate replacement timing from the current owner’s perspective without double-counting sale proceeds.',
  ],
  needs: [
    'Annualize a present cost and analyze repeated service cycles.',
    'Recognize the opportunity cost of using an asset that could be sold.',
  ],
  sections: [
    {
      title: 'Price the next year of continued use',
      steps: [
        {
          text: 'Call equipment already owned the defender and a replacement candidate the challenger. For an existing asset the original price records a past decision. Today’s net sale value is an opportunity forgone if the asset stays. Use the value available at the actual decision date.',
        },
        {
          text: 'Let Vₖ be the resale value at the end of year k, Oₖ the operating and service outlay at that year-end and i the effective annual rate. At the end of year k the sacrificed beginning value would have grown to Vₖ₋₁(1 + i). Subtract the sale still available then.',
          math: String.raw`MC_k=O_k+V_{k-1}(1+i)-V_k`,
        },
        {
          text: 'The end-year marginal cost consists of operating outlay, market-value loss and interest on the starting value. If a repair is paid at the beginning of the year, move that outlay forward one year before including it with these end-year amounts.',
        },
        {
          text: 'Use an internally consistent perspective. Charge today’s market value once as the opportunity cost of retaining the defender, or show its immediate sale as a credit in the replacement route. Charging one and crediting the other simultaneously would exaggerate the difference.',
        },
      ],
    },
    {
      title: 'Find the least costly repeatable cycle',
      steps: [
        {
          text: 'For a new unit with installed price C, compute the present cost of each feasible retirement age n using exactly the operating outlays incurred to age n and its own terminal recovery. Annualize over those n years.',
          math: String.raw`PC_n=C+\sum_{k=1}^{n}\frac{O_k}{(1+i)^k}-\frac{V_n}{(1+i)^n},\qquad AC_n=PC_n(A/P,i,n)`,
        },
        {
          text: 'The economic service life is the feasible duration with minimum equivalent annual cost under the assumed repeatability. The equipment may remain mechanically usable beyond that age. Mandatory retirement conditions or changes in required capacity restrict feasible ages before comparison.',
        },
        {
          text: 'Discount and sum the individual marginal costs with V₀ = C. Intermediate market values cancel, leaving exactly PCₙ. Divide the discounted sum by the sum of the same discount factors. This produces the annual cost as a weighted mean of marginal costs, with weight (1 + i)⁻ᵏ on year k before normalization. A next marginal cost below the previous annual cost pulls the average down.',
        },
        {
          text: 'Predict whether the lowest single marginal cost identifies the best retirement age. Here i is zero and each entry is the cost of one additional year.',
          program: {
            source: `costs = [6000, 3000, 3500, 5200]
averages = [sum(costs[:n])/n for n in range(1, 5)]
print([round(x, 2) for x in averages])`,
            output: '[6000.0, 4500.0, 4166.67, 4425.0]',
            explain:
              'Year two is the cheapest individual year. Year three still costs less than the two-year average, so retaining the unit through year three lowers annual cost further.',
          },
        },
      ],
    },
    {
      title: 'Compare delay with immediate replacement',
      steps: [
        {
          text: 'Suppose the required service continues indefinitely and the best replacement cycle remains available at the same real economics. Denote its annual cost by A*. Immediate replacement can then be represented by the same uniform end-of-year cost each year.',
        },
        {
          text: 'If the existing machine runs for h more years and the replacement stream starts afterward, the streams from year h + 1 onward are equivalent. Their difference comes from the first h years. Count the existing asset’s current sale opportunity in its marginal costs.',
          math: String.raw`\Delta PC_h=\sum_{k=1}^h\frac{MC_k-A^*}{(1+i)^k}`,
        },
        {
          text: 'A negative difference favors the delay over immediate replacement. Compare every feasible h, including zero. A single comparison with next year can fail when future marginal costs are irregular. A fixed service end, a changing challenger or an unavailable replacement date needs a direct common-horizon schedule.',
        },
      ],
    },
    {title:'Reconcile the cost of keeping a machine',steps:[
      {text:'A test stand could sell for 500 credits now, 430 after one year or 310 after two. Operating it costs 60 at the first year-end and 85 at the second. Use a 10% effective annual rate and treat these amounts as known for the exercise.'},
      {text:'The opportunity cost of each additional year uses the resale value available at that year’s start. The first year costs 180 at its end. The second costs 248 at its end.',
        math:'\\begin{aligned}500(1.10)+60-430&=180\\\\430(1.10)+85-310&=248\\end{aligned}'},
      {text:'Move the first-year amount forward once and add the second. The two-year total is 446 credits at the end of year two. The intermediate resale value cancels. Check by carrying today’s 500 forward twice, adding the operating expenses at the same date, then subtracting the final resale value.'}
    ]},
  ],
  worked: [
    {
      title: 'Identify the current holding cost',
      prompt:
        'A lathe can be sold for USD 9000 now or USD 7000 in one year. Keeping it costs USD 2000 at year-end. At 10% effective annually find its end-year marginal cost. Original purchase price was USD 31000.',
      steps: [
        {
          text: 'The present sale opportunity grows to USD 9900. Retaining the lathe leaves USD 7000 of sale value next year.',
        },
        { text: 'Add operating cost to the USD 2900 difference. The marginal cost is USD 4900 at year-end.' },
      ],
      check:
        'The equivalent decomposition is USD 2000 operating cost, USD 2000 loss of value and USD 900 interest. The original purchase price enters none of these terms.',
    },
    {
      title: 'Find a finite minimum',
      prompt:
        'A repeatable new unit costs USD 9000. Year-end operation costs for years one through three are USD 2000, 2800 and 4900. Resale values then are USD 7000, 5800 and 4200. At 10% find the best of the three retirement ages.',
      steps: [
        {
          text: 'The marginal costs are 2000 + 1.10·9000 − 7000 = 4900, then 2800 + 1.10·7000 − 5800 = 4700, then 4900 + 1.10·5800 − 4200 = 7080 USD.',
        },
        {
          text: 'Discount and annualize the first one, two and three terms respectively. Annual costs are about 4900.00, 4804.76 and 5492.15 USD. Two years is least costly.',
        },
      ],
      check: 'The third marginal cost exceeds the two-year average, so adding that year raises annual cost.',
    },
    {
      title: 'Look beyond a single adverse year',
      prompt:
        'A three-year service contract can be covered by a replacement rental at USD 4000 per year-end, available from any year with no terminal charges. The owned machine’s next two marginal costs are USD 4800 and 2500. At zero discounting the shop can begin renting now or after either of those two years. Find the best of those dates.',
      steps: [
        {
          text: 'Charging the existing machine’s sale opportunity in its marginal costs gives comparable three-year totals of USD 12000 for immediate rental, USD 12800 after one owned year and USD 11300 after two. A one-year delay costs an additional 4800 − 4000 = USD 800.',
        },
        {
          text: 'Two years give a difference of 800 + 2500 − 4000 = −USD 700. Two-year delay wins among the stated dates.',
        },
      ],
      check:
        'Looking only at year one would miss a later cost reduction large enough to offset the initial penalty.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'One-year marginal cost',
      unit: 'USD',
      value: 3200,
      abs: 0.005,
      slips: [
        {
          value: 2600,
          feedback: 'Include interest on the net sale value available at the beginning of the year.',
        },
      ],
      prompt:
        'An asset can sell for USD 6000 now or USD 5000 after one year. Operating it costs USD 1600 at that year-end. Find the marginal cost at year-end using 10% effective annually.',
      hint: 'Accumulate today’s market value before subtracting the future sale.',
      solution: [{ text: 'The cost is 1600 + 6000·1.10 − 5000 = USD 3200.' }],
      check: 'The USD 1000 market loss and USD 600 interest add to the USD 1600 operation amount.',
    },
    {
      kind: 'choice',
      prompt:
        'A defender can be sold today for USD 4000. An analyst has already credited USD 4000 to the immediate replacement ledger. How should the retention ledger treat this same current sale opportunity in a direct cash-flow comparison?',
      hint: 'Trace how the signed difference changes if the amount appears on both sides.',
      options: [
        {
          text: 'Add the original purchase price to retention.',
          feedback: 'That is a sunk amount at the current decision date.',
        },
        {
          text: 'Charge a second USD 4000 to retention.',
          feedback: 'This would count the same sale opportunity twice.',
        },
        {
          text: 'Enter no second charge for the sale.',
          feedback:
            'The replacement credit already captures the difference between selling now and keeping the unit.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Use actual future retention costs and its own terminal resale. A separate opportunity-cost formulation would remove the immediate replacement credit before charging the equivalent amount to retention.',
        },
      ],
      check: 'The two consistent formulations differ by a common constant and preserve the ranking.',
    },
    {
      kind: 'number',
      label: 'Two-year annual cost',
      unit: 'USD/yr',
      value: 4500,
      abs: 0.005,
      slips: [
        {
          value: 4280,
          feedback:
            'That is the second year’s marginal cost using the intermediate sale value. Annualize both years together.',
        },
      ],
      prompt:
        'A machine costs USD 10000 now. Operating costs are USD 1500 and 1900 at the two year-ends. Resale is USD 7800 after one year or USD 6200 after two. If kept for two years, find its equivalent annual cost at 10%.',
      hint: 'The year-one resale does not occur on the two-year route.',
      solution: [
        {
          text: 'The present cost is 10000 + 1500/1.10 + (1900 − 6200)/1.10². Divide by 1/1.10 + 1/1.10² to get USD 4500 per year.',
        },
      ],
      check:
        'Year-one marginal cost is USD 4700 and year-two marginal cost is USD 4280. Their discounted weighted average is USD 4500.',
    },
    {
      kind: 'choice',
      prompt:
        'The lowest-cost repeated cycle retires a machine after five years, but the customer requires service for only three years and there is no follow-on work. What comparison is appropriate?',
      hint: 'Identify what value remains at the end of the actual obligation.',
      options: [
        {
          text: 'Charge the full five-year operating schedule to the contract.',
          feedback: 'That includes two years of unrequired service.',
        },
        {
          text: 'Use three-year costs with actual terminal values.',
          feedback: 'The same three-year service boundary makes the comparison meaningful.',
        },
        {
          text: 'Assume all equipment is discarded at zero value.',
          feedback: 'That assumption needs evidence and may obscure a major difference.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Place required purchases, operation and recoveries on the three-year horizon. Test uncertain resale values separately.',
        },
      ],
      check: 'Repeating a five-year cycle addresses a different service requirement.',
    },
    {
      kind: 'number',
      label: 'Incremental present cost',
      unit: 'USD',
      value: -500,
      abs: 0.005,
      slips: [
        { value: -550, feedback: 'The saving occurs at year-end. Discount it once to the decision date.' },
      ],
      prompt:
        'A one-year delay in replacement incurs a defender marginal cost of USD 3850 at year-end. The repeatable challenger costs USD 4400 per year-end and remains available unchanged. At 10% annual discounting find present cost of delay minus immediate replacement.',
      hint: 'After the first year the equivalent annual streams coincide.',
      solution: [
        {
          text: 'The signed year-end difference is 3850 − 4400 = −550 USD. Discounting by 1.10 gives −USD 500 today.',
        },
      ],
      check: 'The negative sign indicates that the one-year delay has lower present cost.',
    },
  ],
  assignment: {
    title: 'Choose the retirement date for a coil assembly',
    brief:
      'Assume continuing identical service and repeatable replacements at 8% real annual discounting. A new coil assembly costs USD 12000. At ages one through four its annual operating outlays are USD (900, 1300, 1800, 3000) and net market values are USD (8800, 6500, 5000, 3500). It cannot remain in service beyond year four. The existing assembly could sell now for USD 3200, after one more year for USD 2000 or after two for USD 1300. Its next two operating costs are USD 2800 and 3800. It must retire by then. All operating amounts occur at year-end.',
    deliverables: [
      'Compute annual costs at each feasible age for the new unit. Show that the year-by-year marginal costs reconstruct its present cost.',
      'Compare replacing the existing unit today with both delay options using the best recurring cycle.',
      'Find the first-year defender operating cost that makes a one-year delay tie immediate replacement. Document assumptions that would require a different model.',
    ],
    review: [
      {
        text: 'New-unit marginal costs are USD 5060, 4304, 3820 and 4900. Cumulative discounted amounts are about USD 4685.19, 8375.17, 11407.61 and 15009.26. Annual costs are about USD 5060.00, 4696.54, 4426.54 and 4531.61. Use the three-year cycle.',
      },
      {
        text: 'The defender’s next marginal costs are USD 4256 and 4660. The one-year delay costs about USD 157.90 less in present terms than immediate replacement. A second owned year adds (4660 − A*)/1.08² ≈ USD 200.16 to the present cost of waiting one year, using the unrounded annual cost of the new assembly for A*. The two-year delay therefore costs about USD 42.26 more than immediate replacement. Retire after one year under these assumptions.',
      },
      {
        text: 'Set the first-year marginal cost equal to the challenger’s annual cost. The operating threshold is about 4426.54 − 1.08·3200 + 2000 = USD 2970.54. A change in required duty, future purchase price or retirement constraints requires an updated comparison.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State EME 460 · Replacement decisions',
      url: 'https://courses.ems.psu.edu/eme460/node/766',
      lookFor:
        'Compare the economic position of a current owner with the alternatives available to a new purchaser.',
    },
    {
      title: 'OpenStax · Choosing between projects',
      url: 'https://openstax.org/books/principles-finance/pages/16-5-choosing-between-projects',
      lookFor: 'Examine the conditions for extending equipment cycles to a common service horizon.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Review sections 4.5.2 and 4.5.3 on replacement outlays and residual values.',
    },
  ],
} satisfies Week
