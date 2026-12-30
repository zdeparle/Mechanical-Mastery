import figures from '../figures/practice/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Public benefits, costs and who bears them',

  question:
    'A grant makes one design look inexpensive to the purchasing agency. Does it also reduce the resources used by the community, and which upgrade makes the greatest net contribution?',
  goals: [
    'Build separate agency and societal ledgers from a declared boundary and baseline.',
    'Compare mutually exclusive public projects using incremental net benefits and a stated benefit-cost convention.',
    'Identify pure transfers, double counting and impacts that require a separate distributional account.',
  ],
  needs: [
    'Calculate present values over a common horizon.',
    'Use a signed incremental comparison and identify the parties affected by a change.',
  ],
  sections: [
    {
      title: 'Define whose costs and benefits count',
      steps: [
        {
          text: 'A budget shows what an agency must fund. A societal comparison asks which resources and outcomes change for everyone inside the declared boundary. A project can be attractive under one measure and unaffordable under the other. Present both conclusions with their assumptions.',
        },
        {
          text: 'List the groups included. For a pure transfer within that boundary, one party’s payment is another party’s receipt of the same amount on the same date. The direct transfer cancels in the aggregate. Distribution still changes. Real administrative effort, changed behavior or effects on parties outside the boundary may remain.',
        },
        {
          text: 'A grant from an included funding body reduces the recipient’s need for local funds. It does not make the construction labor and materials disappear. Count those resources once. If the funding source falls outside a narrower boundary, identify how the chosen scope changes the result.',
        },
        {
          text: 'Define a feasible baseline that describes what users would otherwise experience. A service requirement may eliminate the do-nothing option. Evaluate all designs against the same access, performance and timing obligations.',
        },
      ],
    },
    {
      title: 'Compare incremental net benefits',
      steps: [
        {
          text: 'Use positive values B for present benefits and C for present resource costs. For this convention put incremental harms and operation costs in C and resource savings in B. With C positive, a ratio above one agrees with positive net benefit for the same stand-alone project.',
          math: String.raw`NB=B-C,\qquad BCR=B/C`,
        },
        {
          text: 'Ratios can change when a benefit is moved to a negative cost even though net benefit remains unchanged. State the convention and preserve the same categories. Avoid dividing by a zero or negative incremental cost.',
        },
        {
          text: 'For mutually exclusive alternatives with greater resource cost in B than in A, compare additional benefits with additional costs. A ratio of increments above one favors B under the stated monetary criterion. Direct net-benefit differences work for all signs.',
          math: String.raw`\Delta NB=(B_B-B_A)-(C_B-C_A)`,
        },
        {
          text: 'Predict which project has the largest ratio and which has the greatest net benefit. Each pair gives present benefit and cost in thousands of USD.',
          program: {
            source: `projects = [(90, 50), (180, 120)]
ratio = [round(b/c, 2) for b, c in projects]
net = [b-c for b, c in projects]
print(ratio, net)`,
            output: '[1.8, 1.5] [40, 60]',
            explain:
              'The second design adds 90 of benefit for 70 of extra resource cost. With both designs feasible it supplies the larger net benefit despite a smaller ratio.',
          },
        },
      ],
    },
    {
      title: 'Document the impacts left outside the sum',
      steps: [
        {
          text: 'Separate a physical outcome from its monetary representation. Reduced travel time for affected users may already be represented in an estimate of service value. Adding a second valuation of exactly the same saved minutes would count the same outcome twice.',
        },
        {
          text: 'For each claimed effect, record the affected population, baseline quantity, changed quantity, unit value, timing and uncertainty. Identify who gains access, who faces greater delay and whether the assumed average hides a subgroup with a different outcome.',
        },
        {
          text: 'Use physical indicators or qualitative evidence for effects that cannot be credibly priced. Report how large an omitted net harm would have to be to reverse the monetary ranking. Preserve binding requirements separately even if estimated benefits are large.',
        },
        {
          text: 'The preferred design can depend on funding, feasibility and impacts as well as net benefit. If these considerations point in different directions, specify the conflict and who must resolve it. A numerical total cannot supply an unstated policy judgment.',
        },
      ],
    },
    {title:'Follow a fee to the person who receives it',steps:[
      {text:'A town extends a tool library’s opening hours. Current users gain time valued at 180 credits per month. New evening users gain 90. The service takes 210 credits of extra labor and supplies. Only current users pay a new fee totaling 220. Hold use fixed and include users and the town in one boundary.'},
      {text:'Current users are down 40. Evening users gain 90. The operator retains 10 after running the extension. Add the three changes and reconcile them with the resources account.',
        math:'(180-220)+90+(220-210)=180+90-210=60'},
      {text:'If current users would leave at this price, both the fee receipts and the time savings need new estimates. Even with fixed use, the aggregate gain of 60 conceals a loss for the group paying for the extension. Report both results.'}
    ]},
  ],
  worked: [
    {
      title: 'Reconcile a grant and an administrative cost',
      prompt:
        'A municipal project uses USD 200000 of resources. A regional body pays the city a USD 75000 grant and incurs USD 3000 in additional administration. Both entities belong to the societal boundary. Ignore other effects and use one date. What does each agency fund, and what resource cost remains after internal payments cancel?',
      steps: [
        {
          text: 'The city funds 200000 − 75000 = USD 125000. The regional body spends 75000 + 3000 = USD 78000.',
        },
        {
          text: 'The two budgets sum to USD 203000. Societal resources are USD 200000 of project work and USD 3000 of administration.',
        },
      ],
      check:
        'Counting the grant again on top of the physical work and administration would overstate total resource use.',
    },
    {
      title: 'Price one user benefit once',
      prompt:
        'On 8000 visits per year, users each save six minutes of waiting. A stipulated value of USD 12 per hour covers that entire time saving. What annual benefit enters the ledger if another report labels the same minutes a productivity gain?',
      steps: [
        {
          text: 'The total is 8000·6/60 = 800 hours per year. Applying the stipulated unit value gives USD 9600 per year.',
        },
        {
          text: 'Use that estimate once. The second label adds no independent physical effect. A distinct consequence would need separate evidence.',
        },
      ],
      check: 'The value is USD 1.20 per affected visit, consistent with one tenth of an hour.',
    },
    {
      title: 'Price an unmeasured difference',
      prompt:
        'The monetized present net benefit of design A is USD 22000 and B is USD 28000. Only B adds an unpriced construction inconvenience. Find the reversal threshold if all other effects are equal.',
      steps: [
        {
          text: 'The monetized advantage of B is USD 6000. Let H represent the present equivalent of the extra harm. The remaining advantage is 6000 − H.',
        },
        {
          text: 'A value of USD 6000 ties the alternatives. A larger value favors A, if monetary comparison is appropriate and both are feasible.',
        },
      ],
      check:
        'The threshold tests sensitivity. It is not an estimate of the inconvenience actually experienced.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Societal cost',
      unit: 'USD',
      value: 94000,
      abs: 0.005,
      slips: [
        {
          value: 64000,
          feedback: 'The grant changes the paying party. Both parties are inside the specified boundary.',
        },
      ],
      prompt:
        'A project consumes USD 90000 of construction resources and USD 4000 of additional administrative work. A USD 30000 grant moves funds between two included agencies. With no further effects, find total societal resource cost.',
      hint: 'Retain actual resource use and cancel the internal transfer.',
      solution: [
        { text: 'Resource cost is 90000 + 4000 = USD 94000. The equal grant payment and receipt cancel.' },
      ],
      check: 'Changing only the grant amount leaves the stated labor and material requirements unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'A and B are feasible, mutually exclusive projects. In the same present monetary units A has benefit 140 and cost 70, while B has benefit 240 and cost 150. Which has the larger net benefit?',
      hint: 'Subtract resource cost from benefit before comparing.',
      options: [
        {
          text: 'A, since its benefit-cost ratio is 2.',
          feedback: 'A has net benefit 70. The ratio alone ignores the scale of B.',
        },
        {
          text: 'They tie, since both ratios exceed 1.',
          feedback: 'A positive net benefit for each need not imply equal benefits.',
        },
        {
          text: 'B, since the extra 100 costs 80.',
          feedback: 'B improves net benefit by 20.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The net benefits are 70 and 90. Incremental benefit divided by incremental cost is 100/80 = 1.25, consistent with the difference.',
        },
      ],
      check: 'A binding budget below 150 could make B infeasible and change the choice.',
    },
    {
      kind: 'number',
      label: 'Annual time saving',
      unit: 'USD/yr',
      value: 18000,
      abs: 0.005,
      slips: [
        { value: 1080000, feedback: 'The time reduction is in minutes but its unit value is per hour.' },
      ],
      prompt:
        'A service reduces waiting by four minutes on each of 15000 visits per year. Use a stipulated value of USD 18 per hour and assume no overlap with another benefit. Find annual monetized savings.',
      hint: 'Convert total minutes to hours first.',
      solution: [
        {
          text: 'The time saved each year is 15000 × 4/60 = 1000 hours. At USD 18 per hour the benefit is USD 18000 per year.',
        },
      ],
      check: 'Each visit saves USD 1.20 of time under this assumption.',
    },
    {
      kind: 'choice',
      prompt:
        'A project has positive aggregate net benefit. One neighborhood would experience a new access delay omitted from the monetized estimate. What evidence belongs in the recommendation?',
      hint: 'An aggregate total cannot identify the people bearing a localized effect.',
      options: [
        {
          text: 'Who faces delays, their timing and size, and ways to reduce them.',
          feedback: 'These details make the distribution and possible change in ranking reviewable.',
        },
        {
          text: 'An unpriced access delay recorded as a zero cost.',
          feedback: 'An unpriced effect can still be material.',
        },
        {
          text: 'A larger transfer between agencies labeled as an additional physical benefit.',
          feedback: 'Reallocating funding does not quantify the delay.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Report the physical impact and the people affected. Where appropriate test an explicit valuation range or threshold and compare feasible mitigation measures.',
        },
      ],
      check: 'Inspect any binding access requirement separately from the aggregate calculation.',
    },
    {
      kind: 'number',
      label: 'Incremental benefit-cost ratio',
      unit: '',
      value: 1.25,
      abs: 0.0005,
      slips: [
        {
          value: 210 / 148,
          feedback:
            'That is the larger option’s stand-alone ratio. Use the differences between the two options.',
        },
      ],
      prompt:
        'A has benefit 150 and cost 100. B has benefit 210 and cost 148, all at the same date. Find incremental benefit divided by incremental cost for B over A.',
      hint: 'Subtract the two benefits and the two costs separately.',
      solution: [{ text: 'The incremental benefit is 60 and incremental cost is 48, giving 60/48 = 1.25.' }],
      check: 'Net benefit rises from 50 to 62, a positive change consistent with the ratio.',
    },
  ],
  assignment: {
    title: 'Review a library service expansion',
    brief:
      'Two mutually exclusive improvements satisfy the same required access standard. Retaining the baseline is feasible. Over four years in constant thousands of USD, A costs 100 now plus 15 each year-end and provides annual benefits of 50. B costs 160 now plus 18 annually and provides 71 annually. Benefits are year-end, independently valued and nonoverlapping. Either project receives the same immediate grant of 40 from an included regional agency. Assume no transfer costs, no terminal value and a 4% real comparison rate.',
    deliverables: [
      'Prepare agency funding and societal cost ledgers. Compute stand-alone benefit-cost ratios and net benefits relative to the baseline.',
      'Evaluate B over A incrementally and find the annual additional benefit needed to justify B.',
      'Report the monetary ranking and its difference from the ratio ranking. Identify a distributional question and one source of evidence needed to address it.',
    ],
    review: [
      {
        text: 'The four-year factor is about 3.62990. Net funding obligations for the library have present costs about 114.448 and 185.338. Societal costs include the full resource outlay, about 154.448 and 225.338, all in thousands of USD.',
      },
      {
        text: 'Benefits are about 181.495 and 257.723. The stand-alone ratios are about 1.175 and 1.144. Net benefits are 27.046 and 32.384. A has the larger stand-alone ratio. For the expansion from A to B, the common grant cancels. Extra cost is 60 + 3(3.62990) ≈ 70.890 and extra benefit is 21(3.62990) ≈ 76.228 in thousands of USD. Their ratio is about 1.075 and the net gain about 5.338.',
      },
      {
        text: 'B needs annual extra benefit of 60/3.62990 + 3 ≈ 19.529 thousand USD to tie. Its estimated 21 favors B when both are fundable. An omitted present harm unique to B above about USD 5338 would reverse that monetary ranking if it could be valued on the same basis. Review service-hour gains and travel or waiting changes across user groups, supported by attendance and access records, before presenting an overall recommendation.',
      },
    ],
  },
  readings: [
    {
      title: 'OMB Circular A-94 · Transfer payments',
      url: 'https://www.transportation.gov/sites/dot.gov/files/2025-12/A-94%20Guidance.pdf',
      lookFor:
        'Locate the treatment of pure transfers and the distinction between moving funds and using resources.',
    },
    {
      title: 'US Department of Transportation · Benefit-cost analysis',
      url: 'https://www.transportation.gov/grants/dot-navigator/what-is-a-benefit-cost-analysis',
      lookFor:
        'Identify why a defined baseline and the effects experienced by users are central to a public comparison.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Use section 4.7 to distinguish direct financial effects from nonmonetary benefits and costs.',
    },
  ],
} satisfies Week
