import figures from '../figures/practice/05'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Incremental return and conflicting rankings',

  question:
    'A compact design earns the higher percentage return. A larger alternative creates more value at the project rate. Which comparison establishes whether the additional investment is worthwhile?',
  goals: [
    'Find a rate at which net present worth is zero and verify the cash-flow sign pattern.',
    'Form a dated incremental ledger for mutually exclusive alternatives and justify a project ranking.',
    'Detect multiple return roots and explain the limitations of a payback screen.',
  ],
  needs: [
    'Discount signed cash flows and convert a level series to present worth.',
    'Solve a quadratic or narrow a continuous root using a sign-changing interval.',
  ],
  onPaper: {
    after:"Price the extra commitment",
    title:"Two retrofits claim the same saving",
    ask:"Which set maximizes present worth under a USD 2100 spending limit today? For each optional fan retrofit take its cost now and saving one year later, both in USD. Baffle (1200, 1716), seal (900, 1265), drive (1500, 2145). If both baffle and seal are used, USD 264 of the year-end savings was counted twice. Projects are indivisible. All provide the required flow. Use 10% effective annually and no other cash flows.",
    steps:[
      {text:"Discount each saving and subtract its cost. Compare with making no change, worth zero. The budget rules out pairing the drive with either other project.",
        math:"\\begin{aligned}W_b&=1716/1.10-1200=360\\\\W_s&=1265/1.10-900=250\\\\W_d&=2145/1.10-1500=450\\end{aligned}"},
      {text:"The remaining pair fits exactly. Remove one copy of the shared saving at its actual date. The drive alone wins by USD 80.",
        math:"W_{bs}=360+250-\\frac{264}{1.10}=370\\ \\mathrm{USD}"},
      {text:"Find the overlap that would change the decision. Before correction the pair leads the drive by USD 160 today, equivalent to USD 176 at year-end. An overlap below that favors the pair."},
    ],
    verify:"At year-end the pair saves 1716 + 1265 − 264 = USD 2717. Its extra USD 600 up front requires USD 660 then. The additional saving over the drive is only USD 572, leaving USD 88 short, or USD 80 today.",
  },
  sections: [
    {
      title: 'Understand the root before searching for it',
      steps: [
        {
          text: 'For a conventional investment the initial cash flow is negative and later cash flows are nonnegative with at least one positive receipt. The internal rate of return is a rate r above −1 at which the net present worth vanishes.',
          math: String.raw`0=C_0+\sum_{t=1}^n \frac{C_t}{(1+r)^t}`,
        },
        {
          text: 'For that sign pattern the present worth decreases strictly as the rate rises. It tends to a positive unbounded value near −1 and approaches the negative initial amount at large rates. There is exactly one root. A return above the chosen minimum acceptable rate then implies positive worth at that minimum.',
        },
        {
          text: 'Bracket the root with rates whose present values have opposite signs. Evaluate the midpoint and retain a half-interval that still brackets the root. Report a rate precision supported by the final interval and confirm the residual in money units.',
        },
        {
          text: 'Predict the rate returned for this two-year project. The ledger is in USD and the search interval runs from zero to 50% per year.',
          program: {
            source: `lo, hi = 0.0, 0.5
for _ in range(40):
    r = (lo+hi)/2
    worth = -3000 + 1800/(1+r) + 1800/(1+r)**2
    if worth > 0:
        lo = r
    else:
        hi = r
print(round(100*(lo+hi)/2, 3))`,
            output: '13.066',
            explain:
              'The sign update assumes present worth falls as the trial rate rises. Check that property before reusing the loop for different cash-flow patterns.',
          },
        },
      ],
    },
    {
      title: 'Price the extra commitment',
      steps: [
        {
          text: 'Two designs compete for one installation. Define a common service and study period and compare each feasible alternative with the baseline. When retaining the baseline is feasible, an alternative with negative incremental worth should not displace it on economic grounds alone.',
        },
        {
          text: 'For a higher initial outlay B, subtract A from B at each date. The new project is the extra commitment required to obtain B’s additional future cash flows. Present worth is linear, so the difference of the separate present values equals the present value of the difference.',
          math: String.raw`PW_{B-A}(i)=\sum_t\frac{C_{B,t}-C_{A,t}}{(1+i)^t}=PW_B(i)-PW_A(i)`,
        },
        {
          text: 'If the incremental stream has the conventional pattern, its return can be compared with the specified minimum. Otherwise evaluate its net worth at the decision rate directly. Ranking the individual percentage returns alone ignores investment scale and timing.',
        },
        {
          text: 'For independent projects without mutual exclusion, more than one positive-worth project may be feasible. A binding budget introduces an additional constraint. Verify feasible combinations instead of applying the two-design rule indiscriminately.',
        },
      ],
    },
    {
      title: 'Recognize limits of abbreviated metrics',
      steps: [
        {
          text: 'A required cleanup at the end of an otherwise profitable operation can change the sign a second time. The worth curve may turn. Several positive roots or no positive root can occur. A numerical solver returning one value is insufficient evidence of uniqueness.',
        },
        {
          text: 'A simple payback screen reports when undiscounted cumulative cash flow first reaches zero. A discounted screen accumulates values at the project rate. For year-end receipts use the actual crossing year. Interpolation within a year requires a separate timing assumption.',
        },
        {
          text: 'A design can recover its initial outlay quickly and later incur large losses. Compare the full study-period values even when a payback limit is an explicit additional requirement. Record whether the threshold is a funding constraint or a measure of value.',
        },
      ],
    },
    {title:'A return at which the alternatives merely touch',steps:[
      {text:'Two fixtures pass the same qualification. The upgrade costs an extra 400 credits now, saves 960 at the end of year one and adds 576 to the removal cost at the end of year two. Could an annual comparison rate of 20% make it worthwhile?'},
      {text:'Write the advantage of the upgrade at the removal date. With x equal to one plus the annual rate, completing the square reveals the sign.',
        math:'-400x^2+960x-576=-400(x-1.2)^2'},
      {text:'The upgrade ties the base fixture at 20%. It loses four credits at the end of year two at either 10% or 30%. A search that looks only for a change of sign can miss this root. More importantly, there is no rate at which the upgrade wins on these cash flows.'}
    ]},
  ],
  worked: [
    {
      title: 'Compare two one-year investments',
      prompt:
        'Only one optional design can be selected. A requires USD 1000 now and returns USD 1300 in one year. B requires USD 4000 and returns USD 4800 then. Use a 10% project rate, identical risk treatment and sufficient capital. Which design has the larger return, which has the larger present worth and what does the extra outlay earn?',
      steps: [
        {
          text: 'A earns 30% and B earns 20%. Net present worths are about USD 181.82 and USD 363.64 respectively. Both improve on retaining the baseline.',
        },
        {
          text: 'The additional USD 3000 for B returns an extra USD 3500 after one year. Its return is 3500/3000 − 1 ≈ 16.67%, above 10%. Choose B on these assumptions.',
        },
      ],
      check:
        'The incremental worth 3500/1.10 − 3000 ≈ USD 181.82 equals the difference between the two individual worths.',
    },
    {
      title: 'Find both roots of a cleanup project',
      prompt:
        'Signed cash flows at years 0, 1 and 2 are −100, +252 and −156.8 in thousands of USD. Find all rates above −1 that make present worth zero. Evaluate worth at 20%.',
      steps: [
        {
          text: 'Set x = 1 + r and multiply the equation by x². Dividing by −100 gives x² − 2.52x + 1.568 = 0.',
        },
        {
          text: 'The polynomial factors as (x − 1.12)(x − 1.40). Rates of 12% and 40% both solve the equation. At 20% the present worth is about +1.111 thousand USD.',
        },
      ],
      check:
        'At zero rate the net sum is −4.8 thousand USD. Worth turns positive between the roots and becomes negative again above the larger root.',
    },
    {
      title: 'Audit a payback claim',
      prompt:
        'A repair costs USD 6000 today and yields net receipts of USD 3500 at the ends of years one and two. A mandatory year-three closure costs USD 2000. Compare simple payback with total worth at zero interest.',
      steps: [
        {
          text: 'Cumulative amounts are −6000, −2500, +1000 and −1000 USD. The first nonnegative value is at the end of year two.',
        },
        { text: 'The full ledger ends at −USD 1000 at zero rate. The closure cost occurs after payback.' },
      ],
      check: 'A two-year payback does not establish a positive complete-project result.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'One-year return',
      unit: '%',
      value: 12,
      abs: 0.005,
      slips: [
        {
          value: 112,
          feedback:
            'The receipt-to-investment ratio includes the original investment. Subtract one to obtain the return.',
        },
      ],
      prompt:
        'A one-year project requires USD 2500 now and pays USD 2800 at year-end with no further flows. Find its annual internal rate of return in percent.',
      hint: 'Set the discounted receipt equal to today’s outlay.',
      solution: [{ text: 'Solve 2500 = 2800/(1 + r). The rate is 2800/2500 − 1 = 0.12, or 12%.' }],
      check: 'Discounting at 12% recovers exactly USD 2500.',
    },
    {
      kind: 'choice',
      prompt:
        'At years 0, 1 and 2 an optional project has cash flows of −900, +1100 and −300 USD. Why treat a single numerical search for an internal rate of return cautiously?',
      hint: 'Determine whether every term after the initial outlay is nonnegative.',
      options: [
        {
          text: 'Three dates imply two admissible rates.',
          feedback: 'The polynomial can also have no real roots or no admissible positive rates.',
        },
        {
          text: 'The final outflow can turn the worth curve.',
          feedback: 'The worth curve can turn, so inspect its behavior and evaluate it at the decision rate.',
        },
        {
          text: 'The final expense should be dropped before solving.',
          feedback: 'A required expense belongs in the economic comparison.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'With x = 1 + r the equation is 900x² − 1100x + 300 = 0. The discriminant is 1100² − 4(900)(300) = 130000. Thus x = (1100 ± √130000)/1800 gives about 0.411 and 0.811. Both growth factors are positive, but r = x − 1 gives two negative rates.',
        },
      ],
      check:
        'The sum at zero rate is already −USD 100. The maximum and domain matter when interpreting roots.',
    },
    {
      kind: 'number',
      label: 'Incremental present worth',
      unit: 'USD',
      value: 200,
      abs: 0.005,
      slips: [
        {
          value: -200,
          feedback:
            'The requested order is B minus A. A higher receipt for B contributes positively to this difference.',
        },
      ],
      prompt:
        'A costs USD 5000 now and pays USD 6500 in one year. B costs USD 7000 and pays USD 8920 in one year. At 10% annual discounting, find incremental present worth B minus A.',
      hint: 'Subtract outlays and receipts on their respective dates.',
      solution: [
        {
          text: 'The extra cash flows are −2000 now and 2420 in one year. Their present worth is −2000 + 2420/1.10 = USD 200.',
        },
      ],
      check: 'The extra investment earns 21%, above the 10% comparison rate.',
    },
    {
      kind: 'choice',
      prompt:
        'Two mutually exclusive upgrades are optional. Over a common horizon their net present worths relative to retaining the baseline are −USD 80 and −USD 140. All three choices meet the requirements. Which maximizes worth?',
      hint: 'Include the baseline as a feasible alternative with zero incremental worth.',
      options: [
        { text: 'Retain the baseline.', feedback: 'Zero exceeds both negative incremental values.' },
        {
          text: 'Select the −USD 80 option.',
          feedback: 'That would maximize worth only if an upgrade had to be selected.',
        },
        {
          text: 'Combine the two designs.',
          feedback: 'Combining mutually exclusive options violates the setup.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The economic choice set is zero, −80 and −140 USD. Retaining the feasible baseline maximizes net worth.',
        },
      ],
      check: 'If the baseline later fails a required function, redefine the feasible set before comparing.',
    },
    discrete({
      kind: 'number',
      label: 'First nonnegative year',
      unit: '',
      value: 3,
      abs: 0.001,
      slips: [
        {
          value: 2.5,
          feedback:
            'Interpolation assumes receipts arrive during the year. The stated payments arrive only at year-end.',
        },
      ],
      prompt:
        'An investment of USD 5000 is followed by three USD 2000 year-end receipts. With no interim receipts or discounting, at which year-end is cumulative cash flow first nonnegative?',
      hint: 'List each actual payment date and the running balance.',
      solution: [
        {
          text: 'Successive year-end payments bring the balance to −3000, −1000 and +1000 USD. The balance first becomes nonnegative after 3 years.',
        },
      ],
      check: 'There is no payment at midyear to bring the year-two shortfall to zero.',
    },{count:['year','years','year-end']}),
  ],
  assignment: {
    title: 'Defend the larger drive investment',
    brief:
      'Two mutually exclusive upgrades supply the same production service for three years. A costs USD 8000 today and saves USD 3600 at each year-end. B costs USD 15000 today and saves USD 6450 at each year-end. Both have zero terminal value. The baseline is feasible and has zero incremental worth. Assume sufficient funds and equivalent risk. Use 10% initially, then 12% as a sensitivity case.',
    deliverables: [
      'Calculate the individual returns and present worths at 10%. Explain any ranking conflict.',
      'Write the B-minus-A ledger and bracket its annual crossover rate to within 0.01 percentage point. Verify the net values at 12%.',
      'Find the annual extra savings B needs to tie A at 10%. Identify an operating measurement that would test the assumed difference.',
    ],
    review: [
      {
        text: 'The individual returns are about 16.65% for A and 13.90% for B. At 10% their present worths are about USD 952.67 and USD 1040.20. B earns the lower percentage return on a larger initial amount. At 10% its total present worth exceeds A’s. Test the additional outlay on its own before choosing between them.',
      },
      {
        text: 'The incremental project spends USD 7000 for three annual receipts of USD 2850. It adds about USD 87.53 at 10%. For the extra outlay evaluate −7000 + 2850[(1 + i)⁻¹ + (1 + i)⁻² + (1 + i)⁻³]. It gives about +USD 1.09 at 10.70% and −USD 0.13 at 10.71%. The decreasing worth crosses zero once in that interval. At 12%, A gives USD 646.59 and B gives USD 491.81, so A wins there.',
      },
      {
        text: 'At 10% the extra annual savings needed are 7000/(P/A,10%,3) ≈ USD 2814.80. The assumed USD 2850 exceeds this by just USD 35.20. Check the incremental energy per production cycle and annual duty before claiming a robust advantage for B.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · The internal rate of return method',
      url: 'https://openstax.org/books/principles-finance-2e/pages/16-3-internal-rate-of-return-irr-method',
      lookFor:
        'Check the definition of a return root and the examples illustrating the possibility of several solutions.',
    },
    {
      title: 'Penn State EME 460 · Returns on mutually exclusive projects',
      url: 'https://courses.ems.psu.edu/eme460/node/537',
      lookFor:
        'Trace the additional investment and additional receipts when moving between mutually exclusive alternatives.',
    },
    {
      title: 'OpenStax · The net present value method',
      url: 'https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method',
      lookFor:
        'Use a specified comparison rate to evaluate a signed stream directly when a percentage return is ambiguous.',
    },
  ],
} satisfies Week
