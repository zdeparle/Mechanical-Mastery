import figures from '../figures/practice/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Break-even decisions and the value of information',

  question:
    'An automated line is attractive only if orders are strong. Before committing to capacity, how much is a demand study worth when its forecasts can be wrong?',
  goals: [
    'Locate a break-even volume and test whether the crossing is physically reachable.',
    'Evaluate alternative decisions under discrete uncertainty with a consistent cost or payoff convention.',
    'Calculate the value of perfect and sample information from conditional decisions.',
  ],
  needs: [
    'Form a fixed-plus-variable cost expression and screen capacity constraints.',
    'Compute expected values and invert conditional probabilities using Bayes’ rule.',
  ],
  onPaper: {
    after: 'When a useful measurement has no decision value',
    title: 'The price of a demand forecast',
    ask: 'Is a 10-credit forecast worth buying before choosing a production cell? Quiet and busy demand are equally likely. Cell A costs 30 credits in a quiet period and 90 in a busy one. Cell B costs 60 in either state. In quiet periods the forecast says quiet 80% of the time. In busy periods it says busy 80% of the time. Minimize expected cost over one period.',
    steps: [
      {
        text: 'Without the forecast both choices cost 60 in expectation. Each correct state and report pair has joint probability 0.50 × 0.80 = 0.40. Each mismatched pair has probability 0.10.',
      },
      {
        text: 'For a quiet report, A contributes 0.4 × 30 + 0.1 × 90 = 21 credits. Reverse the probabilities for a busy report. Both rows include the report probability.',
        math: '\\begin{array}{c|rr}\\text{Report}& A & B\\\\\\hline\\text{Quiet}&21&30\\\\\\text{Busy}&39&30\\end{array}',
      },
      {
        text: 'Choose A after a quiet report and B after a busy one. Expected operating cost falls to 21 + 30 = 51 credits. The fee brings it to 61, so decline the offer.',
      },
    ],
    verify:
      'A perfect forecast would cost 45 credits in operation before fees. The fallible signal saves 9 credits, within the perfect-information ceiling of 15. A fee below 9 would change the decision.',
  },
  sections: [
    {
      title: 'Find the switch in a deterministic comparison',
      steps: [
        {
          text: 'Let q be accepted output over a specified period. Alternatives A and B have relevant fixed amounts F and variable amounts v per accepted unit. Both must meet the same service requirement. Use one date or present equivalents on a common horizon.',
        },
        {
          text: 'If B has greater fixed cost but lower variable cost, set the two totals equal. The numerator is the extra commitment. The denominator is the saving per accepted unit.',
          math: String.raw`C_j(q)=F_j+v_jq,\qquad q_*=\frac{F_B-F_A}{v_A-v_B}`,
        },
        {
          text: 'An algebraic crossing outside the common feasible range cannot identify a change of preference within it. Check lot sizes, capacity, setup steps and overtime premiums. For equal variable costs, one route may dominate or the lines may coincide.',
        },
        {
          text: 'With discrete output and a strictly cheaper requirement, test the nearest feasible quantities on both sides. At an exact integer tie the higher-fixed-cost alternative first becomes strictly cheaper at the next permitted quantity.',
        },
      ],
    },
    {
      title: 'Separate what is known before the choice',
      steps: [
        {
          text: 'When demand is uncertain, list possible states s with probabilities pₛ. First decide which actions are feasible before observing demand. Use a common measure such as present cost of meeting demand, including any shortfall terms specified in the case.',
        },
        {
          text: 'For a risk-neutral decision with sufficient resources, choose the smallest expected cost. With perfect prior information one could choose separately in each state. The order of minimizing and averaging changes the result.',
          math: String.raw`C_0=\min_j\sum_s p_sC_{js},\qquad C_{\rm PI}=\sum_s p_s\min_j C_{js}`,
        },
        {
          text: 'The expected value of perfect information is C₀ − C_PI. Under these assumptions it bounds the amount worth spending on any signal about these same states before the choice. Hard constraints on losses or service must be respected in each required state.',
        },
        {
          text: 'Predict how much prior information saves in this cost table. The two demand states have equal probability and all choices are feasible.',
          program: {
            source: `a = [18, 46]
b = [28, 30]
before = min(sum(a), sum(b))/2
informed = sum(min(x, y) for x, y in zip(a, b))/2
print(before, informed, before-informed)`,
            output: '29.0 24.0 5.0',
            explain:
              'Without a signal, B is chosen in advance. With perfect information the low-demand state permits A and the high-demand state retains B.',
          },
        },
      ],
    },
    {
      title: 'Price a fallible forecast',
      steps: [
        {
          text: 'A study supplies signal z before the action. A likelihood P(z given s) describes how often it produces that signal when a state is true. Multiply by the prior state probability to form the joint probability. Sum across states for the signal probability.',
        },
        {
          text: 'For each signal with positive probability update the state probabilities, compare the conditional costs and record the chosen action. A forecast of high demand does not guarantee high demand.',
          math: String.raw`P(s\mid z)=\frac{P(z\mid s)p_s}{\sum_u P(z\mid u)p_u}`,
        },
        {
          text: 'Average the conditional minimum costs over signals to get C_SI before the study fee. Then compare C₀ − C_SI with the fee and other effects such as delay. If the same action remains optimal after every signal, averaging its conditional costs recovers its original expected cost. The signal then has zero gross decision value, even if the probabilities changed appreciably.',
        },
        {
          text: 'A risk-neutral expected value is a long-run or preference-based criterion. Report downside outcomes, probabilities and sensitivity separately. If safety or service failure is prohibited, a favorable average does not waive that constraint.',
        },
      ],
    },
    {title:'When a useful measurement has no decision value',steps:[
      {text:'A shop can meet a one-day demand with a small or large line. The small line costs 40 credits in low demand and 90 in high demand. The large line costs 75 in either case. A study gives two equally likely signals. The high-demand probabilities after the signals are 0.2 and 0.6.'},
      {text:'Before the study the high-demand probability is 0.4. The small line has expected cost 60. For the large line to be cheaper, the conditional probability p must exceed 0.7.',
        math:'40(1-p)+90p>75\\quad\\Longleftrightarrow\\quad p>0.7'},
      {text:'Both signals keep the small line. Its conditional costs are 50 and 70, averaging 60 again. The study has zero gross value for this decision. Perfect information would cost the shop only 54 in expected operating expense by switching in high demand. That six-credit saving bounds the value of any study of this demand.'}
    ]},
  ],
  worked: [
    {
      title: 'Test a break-even point against capacity',
      prompt:
        'A manual process costs USD 2000 plus USD 7 per unit. Automation costs USD 14000 plus USD 3 per unit. Demand cannot exceed 2600 accepted units during the campaign. Both processes can supply that range. Which has lower cost?',
      steps: [
        {
          text: 'Automation commits USD 12000 extra and saves USD 4 per unit. The tie occurs at 3000 units.',
        },
        {
          text: 'The tie exceeds the demand range. At 2600 units the manual process costs USD 20200 and automation USD 21800. The manual advantage grows at smaller volumes.',
        },
      ],
      check: 'The incremental cost 12000 − 4q remains positive throughout the feasible range.',
    },
    {
      title: 'Bound the price of demand information',
      prompt:
        'A small line has costs of 12 and 38 thousand USD in low and high demand. A flexible line costs 20 and 25 thousand USD respectively. High demand has probability 0.4. Assume risk-neutral choice. Find the expected value of perfect information.',
      steps: [
        {
          text: 'Expected costs are 0.6·12 + 0.4·38 = 22.4 and 0.6·20 + 0.4·25 = 22 thousand USD. Choose the flexible line in advance.',
        },
        {
          text: 'With state knowledge choose small for low demand and flexible for high demand. Expected cost becomes 0.6·12 + 0.4·25 = 17.2 thousand USD. The information value is 4.8 thousand USD.',
        },
      ],
      check:
        'Only the low-demand state changes the decision. Its possible saving of 8 times probability 0.6 gives 4.8.',
    },
    {
      title: 'Invert a supplier’s test statistic',
      prompt:
        'A supplier predicts a rush order with probability 0.9 if demand is high and 0.2 if demand is low. The prior probability of high demand is 0.25. What is the probability of high demand after a rush prediction?',
      steps: [
        {
          text: 'The joint high-and-rush probability is 0.25·0.9 = 0.225. The low-and-rush probability is 0.75·0.2 = 0.15.',
        },
        {
          text: 'Rush predictions occur with probability 0.375. Among them the high fraction is 0.225/0.375 = 0.60.',
        },
      ],
      check:
        'The posterior rises above the prior but remains below the 0.9 likelihood. The latter conditions on a different event.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Break-even units',
      unit: 'units',
      value: 1500,
      abs: 0.001,
      slips: [
        {
          value: 3000,
          feedback:
            'Use the difference between fixed commitments. The smaller line already requires USD 6000.',
        },
      ],
      prompt:
        'A short campaign can use A at USD 6000 plus USD 9 per unit or B at USD 12000 plus USD 5 per unit. Both have capacity for 4000. At what output do the costs tie?',
      hint: 'Find how many USD 4 savings repay the extra fixed amount.',
      solution: [
        {
          text: 'The fixed difference is USD 6000 and the saving is USD 4 per unit. Their quotient is 1500 units.',
        },
      ],
      check: 'Both routes cost USD 19500 at that volume.',
    },
    {
      kind: 'choice',
      prompt:
        'A reliable forecast changes the estimated probabilities but leaves the same unique lowest-cost feasible action after every possible signal. Under risk-neutral expected cost with no other use for the forecast, what is its gross decision value?',
      hint: 'Compare the actions taken with and without access to the signal.',
      options: [
        {
          text: 'It equals the full expected cost of the chosen action.',
          feedback: 'The forecast does not remove that cost.',
        },
        { text: 'It is zero because the decision stays the same.', feedback: 'The same action and state costs remain in every branch.' },
        {
          text: 'It is positive because probabilities change.',
          feedback: 'A probability update need not change a decision.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Averaging the conditional expected costs of the same action returns its prior expected cost. The gross saving is zero.',
        },
      ],
      check:
        'Any positive study fee would make purchasing this signal unattractive for the stated decision alone.',
    },
    {
      kind: 'number',
      label: 'Expected cost',
      unit: 'USD',
      value: 5800,
      abs: 0.005,
      slips: [
        {
          value: 7000,
          feedback:
            'A simple average assumes equal state probabilities. The higher cost occurs only 30% of the time.',
        },
      ],
      prompt:
        'A design costs USD 4000 in ordinary demand and USD 10000 in high demand. High demand has probability 0.30 and these are the only outcomes. Find expected cost.',
      hint: 'Start at the ordinary cost and add the probability-weighted excess.',
      solution: [{ text: 'Expected cost is 4000 + 0.30·6000 = USD 5800.' }],
      check: 'The result lies between the two costs and is nearer the more probable ordinary cost.',
    },
    {
      kind: 'choice',
      prompt:
        'The expected value of perfect information about a demand state is USD 600. A fallible survey of that same state costs USD 750 and offers no other benefit. What follows under the stated risk-neutral model?',
      hint: 'A perfectly informed analyst could always reproduce any weaker signal-based strategy.',
      options: [
        {
          text: 'Reject the survey at that fee.',
          feedback: 'The fee exceeds the maximum possible expected saving from learning this state.',
        },
        {
          text: 'Accept if the test is correct more than half the time.',
          feedback: 'Accuracy alone gives no reason to exceed the perfect-information bound.',
        },
        {
          text: 'Pay the fee whenever the cheaper action changes across states.',
          feedback: 'The perfect-information amount already accounts for all such changes.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The gross value of sample information cannot exceed USD 600. Even the upper bound leaves a shortfall of USD 150 after the fee.',
        },
      ],
      check:
        'A new decision or additional benefit would change the scope and require a new value calculation.',
    },
    {
      kind: 'number',
      label: 'Posterior probability',
      unit: '%',
      value: 50,
      abs: 0.005,
      slips: [
        {
          value: 80,
          feedback:
            'This is the probability of a positive prediction given high demand. Reverse the conditioning using both states.',
        },
      ],
      prompt:
        'High demand has probability 0.20. A forecast is positive with probability 0.80 given high demand and 0.20 given low demand. Find the percentage probability of high demand after a positive forecast.',
      hint: 'Find the joint probability of each state and a positive forecast.',
      solution: [
        {
          text: 'The two joint probabilities are 0.20·0.80 = 0.16 and 0.80·0.20 = 0.16. Their sum is 0.32. The posterior is 0.16/0.32 = 50%.',
        },
      ],
      check: 'The two states contribute equally to positive forecasts in this case.',
    },
  ],
  assignment: {
    title: 'Buy the study or commit to capacity now',
    brief:
      'A campaign has demand q of 2 or 8 thousand units with high-demand probability 0.40. Both lines can meet either demand. Costs in thousands of USD are A = 12 + 6q and B = 28 + 2q. A study available before choosing the line reports positive with probability 0.80 in high demand and 0.30 in low demand. Its fee is USD 1800. Use risk-neutral expected cost, no delays and no other value for the study.',
    deliverables: [
      'Find the volume crossing, optimal prior action and expected cost with perfect information.',
      'Compute signal probabilities, posterior high-demand probabilities and the preferred line for each signal. Provide a joint-probability cross-check without rounding.',
      'Compare gross sample information value with the perfect-information bound and fee. Report the recommendation, expected saving and a costly state in which the study misleads.',
    ],
    review: [
      {
        text: 'The cost lines cross at 4 thousand units. In low and high states A costs 24 and 60, B costs 32 and 44. Prior expected costs are 38.4 and 36.8 thousand USD. Choose B without a study. Perfect information gives 32, worth 4.8 thousand USD.',
      },
      {
        text: 'The positive probability is 0.32 + 0.18 = 0.50. Conditional high probabilities are 0.64 after positive and 0.16 after negative. After a positive signal, conditional costs are 24(0.36) + 60(0.64) = 47.04 for A and 32(0.36) + 44(0.64) = 39.68 for B in thousands of USD. After a negative signal, A costs 29.76 and B costs 33.92 on the same basis. Choose B after a positive and A after a negative. Joint weighting gives 0.32·44 + 0.18·32 + 0.08·60 + 0.42·24 = 34.72 thousand USD.',
      },
      {
        text: 'The conditional check gives 0.50(39.68) + 0.50(29.76) = 34.72 thousand USD. The study saves 36.80 − 34.72 = 2.08 thousand USD gross, below the USD 4800 perfect-information bound. After its fee the expected saving is USD 280. Purchase under the supplied criterion. A high state with a negative signal has probability 0.08 and puts the line on a USD 16000 cost disadvantage before the fee.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Break-even volume',
      url: 'https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars',
      lookFor: 'Examine how fixed and variable contributions determine the point where two totals meet.',
    },
    {
      title: 'George Mason University · Decisions and the value of information',
      url: 'https://mason.gmu.edu/~klaskey/GraphicalModels/GraphicalModels_Unit10_DM.pdf',
      lookFor:
        'Trace the distinction between acting before and after learning a state and the bound set by perfect information.',
    },
    {
      title: 'Carnegie Mellon · Decision trees and sample information',
      url: 'https://mat.tepper.cmu.edu/classes/QUANT/notes/node75.html',
      lookFor:
        'Follow a decision tree with a fallible study and compare sample information value with the cost of obtaining it.',
    },
  ],
} satisfies Week
