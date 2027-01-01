import figures from '../figures/practice/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Independent design and investment review',

  question:
    'The upgrade with the largest modeled saving has an incomplete service test. Should the shop select an available design, fund a verification study or keep its current process?',
  goals: [
    'Separate mandatory technical evidence from preferences and monetary rankings.',
    'Audit a service-based investment model against independent physical and financial calculations.',
    'Write a conditional recommendation that names uncertainty, affected parties, decision authority and evidence for reopening the choice.',
  ],
  needs: [
    'Calculate incremental present worth under a consistent price basis and horizon.',
    'Distinguish conditional decisions, experimental evidence and professional obligations.',
  ],
  sections: [
    {
      title: 'Decide which options qualify for each action',
      steps: [
        {
          text: 'Name the action under review. Funding a limited verification study, purchasing equipment and authorizing release for service are different decisions. A successful economic screen can justify investigating an option while essential performance evidence is still missing.',
        },
        {
          text: 'Write a short requirement record for each candidate. Include the service quantity, acceptance threshold, conditions, verification method, evidence revision and accountable reviewer. Classify each requirement as supported, violated or unresolved for the proposed action.',
        },
        {
          text: 'A missing record supplies no evidence of a pass. A failed result requires a documented technical disposition. For the cases here every mandatory requirement must have supporting evidence before selection for service. Keep a qualified baseline when available.',
        },
        {
          text: 'Predict which option is eligible for the highest-worth service decision under the stated rule. Signed amounts are present values in USD.',
          program: {
            source: `cases = [('existing', 0, True), ('A', 450, True), ('B', 880, False)]
eligible = [(worth, name) for name, worth, ready in cases if ready]
print(max(eligible))`,
            output: "(450, 'A')",
            explain:
              'A has the highest worth among the eligible options. B may still merit a separate investigation. The program assumes that engineering reviewers have already evaluated the evidence.',
          },
        },
      ],
    },
    {
      title: 'Tie every financial term to a physical cause',
      steps: [
        {
          text: 'For an efficiency improvement identify the avoided amount per accepted service, the actual incremental unit price, any additional variable cost and annual fixed charges. Check whether the nominal reduction in energy, fluid or downtime is truly avoidable under the contract.',
        },
        {
          text: 'Let q be constant annual accepted output, m the incremental saving per accepted unit after extra variable costs and F the annual fixed operating increment. With installed cost C, terminal recovery S, life n and consistent rate i, the present worth of the change follows directly.',
          math: String.raw`PW=-C+(qm-F)(P/A,i,n)+\frac{S}{(1+i)^n}`,
        },
        {
          text: 'A second reviewer should build the annual cash ledger from quantities and prices independently. Compare a direct discount sum with the factor result, check units and reverse-calculate the demand required for a tie. A shared incorrect source assumption can survive both arithmetic checks.',
        },
        {
          text: 'Report absolute physical changes as well as monetized amounts. Saved water, additional electricity use, waste streams and maintenance exposure may affect different groups. A positive project value does not resolve those tradeoffs.',
        },
      ],
    },
    {
      title: 'Write the recommendation as a decision under conditions',
      steps: [
        {
          text: 'Distinguish a known failure from an unresolved test. If a study can establish eligibility before committing, compare a complete strategy with the best currently available option. Include the study fee regardless of the outcome and the fallback action if verification fails.',
        },
        {
          text: 'Suppose a completed study qualifies a better alternative with probability p and otherwise leaves the present choice available. Assume no delay or other effect, a known incremental value ΔV when successful and a study fee H today. Only a positive extra value would be taken.',
          math: String.raw`\Delta V_{\rm study}=p\max(0,\Delta V)-H`,
        },
        {
          text: 'These assumptions are restrictive. A test can also expose broader failures, change expected performance or delay both options. If those outcomes matter, model their separate branches. Report the basis for p and show a threshold when its estimate is uncertain.',
        },
        {
          text: 'Lead the review memo with a specific action and limits on that action. Follow with service evidence, cost differences, stress cases, unresolved harms and affected groups. End with the owner of the next check, its acceptance rule and the event that triggers reconsideration.',
        },
      ],
    },
    {title:'The discount that disappears at acceptance',steps:[
      {text:'A team needs 120 accepted test pieces this month. A qualified shop charges 22 credits per accepted piece. A second shop charges 16 per attempt, plus 320 for a required qualification run. It offers at most 150 attempts after qualification. For the comparison assume qualification succeeds and both offers meet the deadline.'},
      {text:'Equate the total costs. Each rejected attempt consumes one slot and 16 credits. At 145 attempts the two offers tie.',
        math:'320+16n=22(120)'},
      {text:'If 120 acceptances take 146 to 150 attempts, the second shop can deliver but costs more. At 151 it cannot deliver this month under the quoted terms. At 144 it saves only 16 credits. Ask for evidence about yield, the capacity commitment and qualification before counting a saving.'}
    ]},
  ],
  worked: [
    {
      title: 'Convert a physical saving to a defensible receipt',
      prompt:
        'A process uses 2.5 kWh less electricity per accepted batch over 1600 batches per year. The avoidable tariff is USD 0.16 per kWh. Fixed demand charges do not change. Extra annual maintenance is USD 240. Find the annual incremental cash saving.',
      steps: [
        {
          text: 'Annual energy savings are 2.5·1600 = 4000 kWh. At the avoidable tariff the bill falls by USD 640.',
        },
        {
          text: 'Subtract maintenance of USD 240. Annual net saving is USD 400. Fixed demand charges have no incremental effect under the stated contract.',
        },
      ],
      check:
        'An average tariff including fixed charges could overstate the bill reduction. Verify the contract and duty before using a unit price.',
    },
    {
      title: 'Test the available margin',
      prompt:
        'A qualified upgrade costs USD 12000 today and provides USD 5000 at each of three year-ends. It has no resale. At 10% annual discounting, what immediate contingency cost could it absorb before losing all advantage over the baseline?',
      steps: [
        { text: 'The present worth is −12000 + 5000(1/1.10 + 1/1.10² + 1/1.10³), approximately USD 434.26.' },
        {
          text: 'An added cost paid now reduces present worth one for one. The break-even contingency is therefore about USD 434.26.',
        },
      ],
      check:
        'A contingency paid in the final year could have a larger nominal amount for the same present effect. Label the date.',
    },
    {
      title: 'Value a verification option',
      prompt:
        'A study costs USD 600 today. Its stipulated probability of confirming all missing requirements is 0.35. If confirmed, a candidate adds USD 2000 of present value over the current feasible choice. If unsuccessful the current choice is unchanged. Ignore delay and assume risk neutrality. Find the expected gain after the fee and the success probability at which the study would break even.',
      steps: [
        {
          text: 'The expected improvement before the fee is 0.35·2000 = USD 700. After the fee it is USD 100.',
        },
        {
          text: 'The probability threshold is 600/2000 = 0.30. For the stated probability the study is attractive. The candidate remains ineligible until evidence is available.',
        },
      ],
      check:
        'An additional unavoidable delay cost above USD 100 in present terms would reverse the study decision.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Annual saving',
      unit: 'USD/yr',
      value: 1700,
      abs: 0.005,
      slips: [
        {
          value: 2400,
          feedback: 'This is the avoided purchase bill. Include the extra annual service cost.',
        },
      ],
      prompt:
        'A new drive saves 12,000 kWh per year at the same production rate and yield. The plant pays USD 0.20 for each additional kWh. Maintenance costs rise by USD 700 a year. If all other costs stay fixed, how much does the plant save each year?',
      hint: 'Multiply physical consumption avoided by the marginal tariff before subtracting maintenance.',
      solution: [
        { text: 'The avoided electricity charge is USD 2400 per year. Subtracting USD 700 for maintenance leaves USD 1700 per year.' },
      ],
      check:
        'The annual improvement remains positive because the avoided bill exceeds the additional maintenance.',
    },
    {
      kind: 'choice',
      prompt:
        'A supplier’s higher-worth design lacks evidence for a mandatory maximum residue limit. The project rule requires independent verification before purchase. What recommendation fits that rule?',
      hint: 'Distinguish funding an investigation from authorizing purchase.',
      options: [
        {
          text: 'Accept the proposed savings as evidence of qualification.',
          feedback: 'A monetary benefit supplies no residue measurement.',
        },
        {
          text: 'Hold qualification open pending independent verification.',
          feedback: 'Keep a feasible fallback while evaluating a separate verification step. A saving supplies no evidence about residue.',
        },
        {
          text: 'Declare a confirmed technical failure without a test.',
          feedback: 'Missing evidence and a measured failure have different meanings.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Record the required limit and test method, identify the responsible reviewer and keep purchase conditional on verified evidence.',
        },
      ],
      check:
        'If a test later fails, a new design or documented disposition is needed before reconsideration.',
    },
    {
      kind: 'number',
      label: 'Net present worth',
      unit: 'USD',
      value: -4000 + 1800 / 1.1 + 1800 / 1.1 ** 2 + 2100 / 1.1 ** 3,
      abs: 0.0055,
      slips: [
        {
          value: -4000 + (1800 * (1 - 1.1 ** -3)) / 0.1,
          feedback: 'Include the extra disposal recovery at year three alongside the final operating saving.',
        },
      ],
      prompt:
        'A qualified modification costs USD 4000 now and saves USD 1800 at the end of each of three years. It also returns USD 300 net at year 3. At 10% effective annually, find signed net present worth to cents.',
      hint: 'Write the combined operating and disposal cash flow at year three.',
      solution: [
        { text: 'The ledger is −4000, 1800, 1800 and 2100 USD. Discounting at 10% gives about +USD 701.73.' },
      ],
      check: 'The terminal credit adds about USD 225.39 today to the operating-only result.',
    },
    {
      kind: 'choice',
      prompt:
        'Two independent reductions agree within a cent but use the same optimistic sales forecast. What further check directly addresses this remaining weakness?',
      hint: 'Agreement in arithmetic does not independently confirm a shared input.',
      options: [
        {
          text: 'Test a volume below the current booked quantity.',
          feedback: 'Independent demand evidence and a stress case test the shared assumption.',
        },
        {
          text: 'Increase the displayed precision of both present values.',
          feedback: 'More digits cannot verify the demand input.',
        },
        {
          text: 'Average the two already matching valuations.',
          feedback: 'Averaging leaves the common assumption in both terms.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Identify the volume at which the economics change and seek evidence about the likelihood of operating above or below it. Preserve the original baseline forecast for comparison.',
        },
      ],
      check:
        'A demand screen should count accepted output and any other capacity constraints on fulfilling orders.',
    },
    {
      kind: 'number',
      label: 'Break-even verification probability',
      unit: '%',
      value: 30,
      abs: 0.005,
      slips: [
        {
          value: 70,
          feedback: 'That is the complementary probability of an unsuccessful study at the threshold.',
        },
      ],
      prompt:
        'A study costs USD 900 and adds USD 3000 in present value over the existing choice only when successful. The fallback is unchanged, there is no delay and decisions are risk-neutral. Find the success probability in percent giving a tie.',
      hint: 'Set expected incremental value before the fee equal to the certain fee.',
      solution: [{ text: 'Solve p·3000 = 900. The break-even probability is 0.30, or 30%.' }],
      check: 'A 40% chance would give USD 1200 gross and USD 300 net.',
    },
  ],
  assignment: {
    title: 'Chair the review of a recirculating wash module',
    brief:
      'The existing process remains qualified and has zero incremental worth. Use four years, 8% real annual discounting and constant base prices. Demand is 1000 accepted batches annually, with a stress case of 700. At an avoidable USD 0.04/L, A saves 120 L per batch and B saves 160 L. A adds 2 kWh and USD 0.40 consumables per batch, B adds 3 kWh and USD 0.80. Power costs USD 0.20/kWh. A and B respectively cost USD 7000 and 10500 installed today, require extra fixed operation of USD 1500 and 1200 each year-end, and return USD 500 and 800 net at year 4. A is qualified. B lacks a mandatory residue check. An independent study costing USD 500 now has an assumed 75% chance of confirming eligibility before selection. No delay or other impact occurs and the same fallback remains available. Use expected present worth.',
    deliverables: [
      'Reconstruct annual water and electricity changes, per-batch margins and signed cash flows. Independently verify present worth at both demand levels and find each break-even annual volume against the baseline.',
      'Name the best eligible action before the study. Calculate the expected improvement from testing B at each volume, including the fallback on failure.',
      'Write the decision memo for the review chair. Distinguish approval of testing from approval for service. Name the evidence owner, utility and residue assumptions, environmental tradeoffs and the trigger for reopening the choice.',
    ],
    review: [
      {
        text: 'At 1000 batches, A and B save 120000 and 160000 L annually while using 2000 and 3000 additional kWh. At 700 batches water savings fall to 84000 and 112000 L while electricity rises by 1400 and 2100 kWh relative to baseline. A saves 120(0.04) − 2(0.20) − 0.40 = USD 4 per batch. B saves 160(0.04) − 3(0.20) − 0.80 = USD 5. At 1000 batches annual savings after fixed costs are USD 2500 and 3800. At 700 they are USD 1300 and 2300.',
      },
      {
        text: 'For example, at 1000 batches B has signed entries of −10500, 3800, 3800, 3800 and 4600 USD. The final receipt includes its USD 800 recovery. For either design the four-year annuity factor is about 3.31213. At 1000 batches annual demand the present worths are about USD 1647.83 and 2674.11. At 700 they are −USD 2326.72 and −USD 2294.08. Break-even annual volumes are about 875.62 for A and 838.53 for B, so the first strictly positive whole counts are 876 and 839.',
      },
      {
        text: 'At 1000 the best currently eligible option is A. Testing B adds 0.75·(2674.11 − 1647.83) − 500 ≈ USD 269.71 using unrounded values. The break-even study probability is 500/(2674.11 − 1647.83) ≈ 48.72%, below the assumed 75%. Fund the study under the stated rule, select B only after confirmation and otherwise retain A as the choice. At 700 the baseline wins even if B qualifies. Testing then costs USD 500 without an economic gain.',
      },
      {
        text: 'An independent process reviewer should document the residue criterion, model revision, test evidence and signoff. Verify annual throughput, water and energy tariffs, measured consumption and the study probability. Report the added electricity and consumables. Reopen the choice if demand shifts, the check fails or service assumptions change.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor:
        'Use chapters 2, 4 and 5 to audit scope, competing alternatives, costs, residual values and consistency of the final model.',
    },
    {
      title: 'NASA · Technical planning',
      url: 'https://www.nasa.gov/reference/6-1-technical-planning/',
      lookFor:
        'Identify the planned technical evidence and responsibility needed for a decision at a review.',
    },
    {
      title: 'Carnegie Mellon · Decision trees and sample information',
      url: 'https://mat.tepper.cmu.edu/classes/QUANT/notes/node75.html',
      lookFor:
        'Check the difference between the value of an information-gathering action and the payoff from selecting a design.',
    },
    {
      title: 'ASME Policy 15.7 · Ethics',
      url: 'https://www.asme.org/getmedia/3e165b2b-f7e7-4106-a772-5f0586d2268e/p-15-7-ethics.pdf',
      lookFor:
        'Relate the technical recommendation to competence, public welfare and the reviewer’s responsibility for accurate statements.',
    },
  ],
} satisfies Week
