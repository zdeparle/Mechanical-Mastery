import figures from '../figures/practice/11'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Life-cycle boundaries and environmental tradeoffs',

  question:
    'A returnable crate uses more material than a single-use sleeve. How many successful deliveries must it complete before its measured service has a smaller modeled climate impact?',
  goals: [
    'Define a functional unit and consistent system boundary for two competing designs.',
    'Reduce a physical inventory to separate climate and water indicators with documented allocation.',
    'Find a reuse threshold and test sensitivity to losses, transport and allocation assumptions.',
  ],
  needs: [
    'Convert energy, mass and activity factors to consistent units.',
    'Solve an inequality and distinguish an annual total from an amount per delivered unit.',
  ],
  onPaper: {
    after:"Reduce inventory before comparing indicators",
    title:"Which recovered heat displaces a purchase?",
    ask:"Does heat recovery lower the modeled climate burden of one shift? Two chillers provide identical cooling. A uses 30 kWh of electricity and dumps its heat. B uses 36 kWh and offers 40 kWh of usable heat. A wash line needs 60 kWh of heat, but only 12 kWh can coincide with recovery. There is no storage. Use fictional factors of 0.40 kg CO₂e per kWh of electricity and 0.15 per kWh of purchased heat delivered. All other burdens match.",
    steps:[
      {text:"Count cooling and washing together. With A all heat is purchased. With B only recovered heat that meets a simultaneous demand replaces a purchase.",
        math:"\\begin{aligned}I_A&=30(0.40)+60(0.15)=21\\\\I_B&=36(0.40)+48(0.15)=21.6\\end{aligned}"},
      {text:"B adds 0.6 kg CO₂e per shift at this overlap. Crediting all 40 kWh would count 28 kWh with no recipient."},
      {text:"Let q be coincident useful heat in kWh. Equate the additional electrical burden to the avoided heating burden. B improves this indicator only above the tie.",
        math:"6(0.40)=0.15q\\quad\\Longrightarrow\\quad q=16\\ \\mathrm{kWh}"},
    ],
    verify:"If 20 kWh coincided, B would need 40 kWh of purchased heat. Its total would fall to 20.4 kg CO₂e, now 0.6 below A. A shift total alone cannot establish this timing.",
  },
  sections: [
    {
      title: 'Specify the service and the boundary',
      steps: [
        {
          text: 'A functional unit quantifies the service a comparison is meant to provide. For shipping equipment it might be one intact component delivered over a specified route with named protection and handling requirements. A comparison of one reusable package against one disposable package omits the difference in service life.',
        },
        {
          text: 'The reference flow is the amount of product needed to provide that service. A filter delivering twice as much treated water at the required quality may need fewer replacements. Include the electricity, consumables and waste associated with the same treated volume.',
        },
        {
          text: 'Declare included stages such as extraction, processing, manufacture, freight, use, maintenance and end of life. A factory-only analysis can answer a factory question. A claim about complete service life needs evidence about stages beyond the factory gate.',
        },
        {
          text: 'Record geography, time period, supplier, measurement method and uncertainty for major inputs. Shared processes can be excluded from a difference only when their activity and consequences are genuinely the same under both options.',
        },
      ],
    },
    {
      title: 'Reduce inventory before comparing indicators',
      steps: [
        {
          text: 'List an activity quantity qⱼ with its unit for each stage and the corresponding factor fⱼ for the indicator considered. A factor in kg CO₂-equivalent per kWh converts electrical energy into a modeled climate indicator. Keep the source, scope and time horizon of each factor consistent.',
        },
        {
          text: 'Sum comparable contributions and divide by delivered service D. The same inventory can be reduced separately for water use, material use or another indicator with its own factors and units.',
          math: String.raw`I_{\rm per\ service}=\frac{\sum_j q_j f_j}{D}`,
        },
        {
          text: 'A shared process requires a defensible allocation. First consider measuring contributions separately or changing the boundary. When allocating, explain why mass, processing time, economic value or another basis represents the question. Test whether a plausible alternative changes the decision.',
        },
        {
          text: 'Predict the climate amount allocated to product A under two assumptions. The shared process contributes 90 kg CO₂-equivalent. Product A is heavier but spends less time in the process.',
          program: {
            source: `total = 90
mass = [60, 30]
minutes = [10, 20]
assigned = [total*v[0]/sum(v) for v in (mass, minutes)]
print(assigned)`,
            output: '[60.0, 30.0]',
            explain:
              'The mass rule assigns twice as much to A as the time rule. The physical process and the decision purpose should support the chosen basis.',
          },
        },
      ],
    },
    {
      title: 'Test whether a longer life offsets an initial burden',
      steps: [
        {
          text: 'Let a reusable unit have a fixed manufacture-plus-retirement indicator F and recurring contribution v per successful use. Let the alternative require s per use. With exactly n uses, every unit retired after n uses and no other losses, the reusable average is F/n + v.',
        },
        {
          text: 'For F positive and s greater than v, strict improvement requires n to exceed the break-even ratio. When v alone already meets or exceeds s, increasing lifetime cannot produce a lower average under this model.',
          math: String.raw`\frac{F}{n}+v<s\quad\Longleftrightarrow\quad n>\frac{F}{s-v}\quad(s>v)`,
        },
        {
          text: 'For a finite campaign use actual whole units produced and retirement or remaining-service assumptions. Track units entering inventory, returning, being repaired and leaving service. Replacing rated life with observed completed uses can reverse a comparison.',
        },
        {
          text: 'Report indicator tradeoffs explicitly. Fewer modeled emissions alongside higher water use requires a decision about location, scarcity, timing and priorities. Do not add unlike indicators without a transparent valuation or weighting method.',
        },
      ],
    },
    {title:'A carrier that may never come back',steps:[
      {text:'A reusable carrier has a manufacturing burden of 18 kg CO₂e. Each completed trip adds 0.6 kg CO₂e for handling. After each of the first three trips there is an independent 0.8 probability of return for another trip. Retire every carrier after its fourth trip. There are no other burdens in this example.'},
      {text:'Fleet accounting uses one entry for each trip actually served. Count the probability of reaching each trip and add the four contributions.',
        math:'E[N]=1+0.8+0.8^2+0.8^3=2.952'},
      {text:'In a large independent fleet the total burden divided by total trips approaches 18/2.952 + 0.6, or about 6.70 kg CO₂e per trip. A single-use option at 6 kg CO₂e per trip wins here. Assuming four uses for every carrier predicts 5.10 and reverses the conclusion. Averaging individual carrier ratios would overweight short lives for this question.'}
    ]},
  ],
  worked: [
    {
      title: 'Normalize to accepted output',
      prompt:
        'A process consumes 300 kWh per batch of 200 blanks. Exactly 180 meet specification. Use a stipulated electricity factor of 0.36 kg CO₂-equivalent per kWh and exclude other stages. Find the electricity contribution per accepted part.',
      steps: [
        { text: 'The electricity contribution to this batch is 300·0.36 = 108 kg CO₂-equivalent.' },
        {
          text: 'The functional output is 180 conforming parts. The result is 108/180 = 0.60 kg CO₂-equivalent per accepted part.',
        },
      ],
      check:
        'Dividing by starts would give 0.54 per blank and fail to assign the electricity consumed on rejects to the required output.',
    },
    {
      title: 'Allocate a return vehicle',
      prompt:
        'An otherwise empty return trip of 48 km is required only for 80 identical reusable bins. The vehicle factor is 0.75 kg CO₂-equivalent per vehicle-km and includes the full modeled return operation. What amount belongs to each bin?',
      steps: [
        {
          text: 'The trip contributes 48·0.75 = 36 kg CO₂-equivalent. All bins share the same route and service.',
        },
        { text: 'Divide by 80 to get 0.45 kg CO₂-equivalent per returned bin.' },
      ],
      check:
        'A vehicle-kilometer factor already describes the vehicle. Multiplying it by bin mass would introduce an extra unsupported dimension.',
    },
    {
      title: 'Find the first strict improvement',
      prompt:
        'A reusable shipping nest has fixed indicator 9 kg CO₂-equivalent and incurs 0.25 per completed use. The single-use alternative incurs 1.00 per use in the same units. Find the first whole use count for a strict improvement in average burden.',
      steps: [
        {
          text: 'The recurring saving is 1.00 − 0.25 = 0.75 per use. Equality occurs at 9/0.75 = 12 completed uses.',
        },
        {
          text: 'At 13 uses the average is 9/13 + 0.25 ≈ 0.942 kg CO₂-equivalent. Thirteen is the first strict improvement.',
        },
      ],
      check: 'At exactly twelve uses both options total 12 kg CO₂-equivalent.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Electricity per accepted part',
      unit: 'kWh',
      value: 2.5,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback:
            'Two kWh is the result per start. Use the accepted quantity for the specified functional output.',
        },
      ],
      prompt:
        'A production run takes 500 kWh for 250 starts. Exactly 80% pass final inspection. With all energy allocated to usable output, find kWh per accepted part.',
      hint: 'Calculate accepted pieces before dividing total energy.',
      solution: [
        {
          text: 'The run yields 250 × 0.8 = 200 accepted parts. Each accepted part accounts for 500/200 = 2.5 kWh.',
        },
      ],
      check: 'Multiplying by 200 accepted parts returns all 500 kWh.',
    },
    {
      kind: 'choice',
      prompt:
        'Compare filters with different replacement intervals. Fix inlet conditions and the required outlet quality. Which functional unit best compares delivered service?',
      hint: 'Specify the quantity and quality of output required from both alternatives.',
      options: [
        {
          text: 'One kilogram of filter housing.',
          feedback: 'Housing mass is an input and says little about the water processed.',
        },
        {
          text: '1,000 L of compliant water.',
          feedback: 'Both quantity and treatment performance are specified.',
        },
        {
          text: 'One unused filter cartridge.',
          feedback: 'Different service lives can yield different quantities of treated water per cartridge.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Determine the number of cartridges and energy used by each route to supply the stated treated volume. Include any flushing and rejected water within the chosen boundary.',
        },
      ],
      check: 'Two designs with the same treated output can require different physical reference flows.',
    },
    {
      kind: 'number',
      label: 'Allocated climate indicator',
      unit: 'kg CO₂e',
      value: 12,
      abs: 0.005,
      slips: [
        {
          value: 18,
          feedback: 'That is an equal split between two products. Use the stated processing-time allocation.',
        },
      ],
      prompt:
        'A shared furnace cycle has a modeled 36 kg CO₂-equivalent contribution. Allocate it between A and B by machine time only. A uses 20 minutes and B uses 40 minutes. Find the amount assigned to A.',
      hint: 'Multiply the cycle total by A’s fraction of all allocated time.',
      solution: [{ text: 'A uses 20/(20 + 40) = 1/3 of the machine time. Its assigned contribution is 36/3 = 12 kg CO₂e.' }],
      check: 'B receives 24 kg CO₂-equivalent and the two allocations sum to 36.',
    },
    {
      kind: 'choice',
      prompt:
        'A reusable carrier has a positive fixed production burden. Its cleaning and return burden alone already exceeds the single-use alternative’s full burden per trip. Both provide the same service. What can increasing reuse count alone achieve?',
      hint: 'Take the limit of the fixed contribution per trip as service count increases.',
      options: [
        {
          text: 'It eventually falls below the single-use burden.',
          feedback: 'The recurring floor remains above the alternative.',
        },
        {
          text: 'It reduces the recurring cleaning burden automatically to zero.',
          feedback: 'Cleaning still occurs once per use under the stated assumptions.',
        },
        {
          text: 'It tends to the recurring burden per use from above.',
          feedback: 'Only the fixed contribution is spread across more trips.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'For any finite positive count n, F/n + v exceeds v. If v exceeds the single-use value, the total per trip does too.',
        },
      ],
      check: 'A lower return distance or changed cleaning process could alter v and shift the comparison.',
    },
    discrete({
      kind: 'number',
      label: 'First qualifying use count',
      unit: '',
      value: 11,
      abs: 0.001,
      slips: [
        { value: 10, feedback: 'Ten uses give equality. The question requires strictly lower burden.' },
      ],
      prompt:
        'A returnable package has fixed burden 8 kg CO₂-equivalent and recurring burden 0.30 per use. A disposable package has burden 1.10 per use. Find the smallest whole use count giving a strictly lower average for the returnable.',
      hint: 'Compare total burdens at the equality count and one additional use.',
      solution: [
        {
          text: 'The tie occurs when 8 = (1.10 − 0.30)n, or n = 10. The first strictly lower average occurs at 11 uses.',
        },
      ],
      check: 'At 11 uses the returnable totals 11.3 and the disposable totals 12.1 kg CO₂-equivalent.',
    },{count:['use','uses']}),
  ],
  assignment: {
    title: 'Audit the claimed advantage of a returnable crate',
    brief:
      'A campaign requires 1200 intact deliveries. Use synthetic factors for an equal-protection comparison. One disposable package contributes 1.20 kg CO₂-equivalent and 0.30 L of water use over its full life. Each reusable crate contributes 12.6 kg CO₂-equivalent and 5 L of water from manufacture and retirement combined. Each delivery includes a return and wash, even the last. Washing uses 0.12 kWh at 0.50 kg CO₂-equivalent per kWh plus 0.03 kg CO₂-equivalent of other impacts and 2 L of water. Each dedicated return trip covers 30 km with 50 crates at 0.75 kg CO₂-equivalent per vehicle-km. Assume full return loads, equal outbound effects, no other water use, and exact retirement after either 24 or 16 uses.',
    deliverables: [
      'Build an inventory per successful delivery and per campaign for both indicators. Reconcile crate counts and return trips.',
      'Compare the two retirement scenarios and find the strict climate threshold for a fully utilized crate in a repeating system.',
      'Write a qualified recommendation explaining the climate and water tradeoff and the records needed to verify realized reuse and return utilization.',
    ],
    review: [
      {
        text: 'At 50 successful deliveries per return, 1200 deliveries require 24 trips. Each trip contributes 30(0.75) = 22.5 kg CO₂-equivalent. The fleet total is 540 kg CO₂-equivalent. The return contribution is 0.45 kg CO₂-equivalent per delivery and washing adds 0.09, for 0.54 recurring. Disposable totals are 1440 kg CO₂-equivalent and 360 L of water.',
      },
      {
        text: 'At 24 uses, 50 crates contribute 630 kg fixed plus 648 recurring, totaling 1278 kg CO₂-equivalent and 2650 L of water. At 16 uses, 75 crates give 1593 kg CO₂-equivalent and 2775 L. Full return loads remain possible. Divide the crates into three groups of 25 and rotate the pairs AB, BC and CA eight times. Each group completes 16 trips. Per delivery the 24-use case gives 1.065 kg CO₂-equivalent and about 2.208 L of water. The 16-use case gives 1.3275 kg CO₂-equivalent and 2.3125 L. The shorter life reverses the climate ranking relative to 1.20 kg per disposable package.',
      },
      {
        text: 'The repeating threshold is n greater than 12.6/(1.20 − 0.54) ≈ 19.09, so at least 20 full uses. At 24 uses the climate indicator falls by 162 kg CO₂-equivalent over the campaign while water use increases by 2290 L. At 16 uses the disposable is lower on both measures. Request completed-trip histories, actual truck occupancy, retirement reasons and wash records. Report both indicators and the consequences of water scarcity separately.',
      },
    ],
  },
  readings: [
    {
      title: 'US EPA · Life cycle assessment, principles and practice',
      url: 'https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1000L86.TXT',
      lookFor:
        'Locate the functional unit, inventory boundary and allocation discussion. Identify which data are needed before interpreting a comparative result.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor: 'Consult section 4.7.3 for handling impacts that lack an agreed monetary value.',
    },
    {
      title: 'ABET · Engineering criteria, 2026–2027',
      url: 'https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2026-2027/',
      lookFor:
        'Relate the documented distribution and environmental effects to the broad-context design and judgment outcomes in Criterion 3.',
    },
  ],
} satisfies Week
