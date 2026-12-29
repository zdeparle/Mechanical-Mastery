import figures from '../figures/practice/01'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Service requirements and incremental costs',

  question:
    'A worn fixture can be repaired for less than the supplier’s quoted price. Once scrap and the work displaced from the machine are counted, which route actually costs less?',
  goals: [
    'Specify the service, constraints, perspective and baseline for an economic comparison.',
    'Separate avoidable, sunk and opportunity costs using a consistent decision date.',
    'Build a quantity and capacity ledger that reconciles cost per start with cost per accepted part.',
  ],
  needs: [
    'Convert production rates, machine hours and yield fractions to a common output.',
    'Distinguish selling price from contribution after avoidable costs.',
  ],
  onPaper: {
    after:"Follow material through the process",
    title:"Three spacers short of an order",
    ask:"What is the least cost of delivering 75 accepted spacers? A shop can run up to four whole lots. Each lot costs USD 180 for 30 starts and yields exactly 24 accepted parts. One setup costs USD 100 if any lot runs. A supplier can fill any remainder at USD 11 per accepted spacer. All combinations meet the date. Rejects and excess stock have no value. Ignore time value and other costs.",
    steps:[
      {text:"Count accepted pieces by whole lots. A fourth lot would cover the last three pieces. The excess accepted parts earn nothing. The supplier quantity cannot become negative.",
        math:"q(n)=\\max(0,75-24n)"},
      {text:"Buying all 75 outside costs 75 × 11 = USD 825. For one through four internal lots the cost in USD is 100 + 180n + 11q(n). Pay for setup only once.",
        math:"\\begin{array}{c|rrrr}n&1&2&3&4\\\\q&51&27&3&0\\\\C&841&757&673&820\\end{array}"},
      {text:"Run three lots and buy three spacers for a total of USD 673. Making only one lot would cost more than buying all 75. The next two lots spread the setup over more output."},
    ],
    verify:"The shop starts 90 and rejects 18. The other 72 replace USD 792 in purchases at an internal cost of USD 640. Saving USD 152 against USD 825 recovers the same total.",
  },
  sections: [
    {
      title: 'Define what both alternatives must deliver',
      steps: [
        {
          text: 'Begin with a service description someone else can check. For a production fixture this includes accepted quantity, dimensional requirements, delivery window, capacity and any verification the customer requires. A cheaper route that cannot provide the stated service does not belong in the feasible comparison.',
        },
        {
          text: 'Choose the decision maker and the baseline. An owner may compare keeping a process with outsourcing its output. A supplier, a customer and a community may experience different costs. State whose costs the numerical comparison covers and record material effects outside that boundary.',
        },
        {
          text: 'Use the same date and price basis for all alternatives. This week all effects occur at one decision date or within a short interval for which the stated time value is zero. Later comparisons place each cash flow on a dated schedule.',
        },
        {
          text: 'For a cost comparison take outlays as positive and recoveries as negative. The incremental cost of option B over A is positive if B costs more. Under the same service and constraints, a negative difference favors B.',
          math: String.raw`\Delta C_{B-A}=C_B-C_A`,
        },
      ],
    },
    {
      title: 'Ask which resources actually change',
      steps: [
        {
          text: 'A sunk cost is already committed beyond recovery. Past engineering effort may explain how a design arose without changing today’s choice. A future cancellation charge, by contrast, can differ between alternatives and belongs in the ledger.',
        },
        {
          text: 'A fixed charge can be avoidable. An annual lease terminable without penalty may disappear if a line closes. An allocated share of building rent that remains unchanged across routes contributes nothing to their difference. Review the underlying commitment before accepting an accounting allocation.',
        },
        {
          text: 'Using a scarce machine can displace another job. The relevant opportunity cost is the best contribution actually forgone, after deducting the outlays that the displaced work would have required. A lost sale and its lost contribution should not both be charged.',
        },
        {
          text: 'If h hours are needed, h₀ hours are otherwise idle and every additional hour displaces contribution m, the cost follows a piecewise rule over the available range. Beyond that range the schedule needs a different plan.',
          math: String.raw`C_{\rm opp}=m\max(0,h-h_0)`,
        },
      ],
    },
    {
      title: 'Follow material through the process',
      steps: [
        {
          text: 'Distinguish started parts from accepted output. If a fixed positive fraction y of starts is accepted, yS = D. Thus S = D/y when that many starts can be scheduled exactly. For example, at y = 0.80 each 100 starts supplies 80 accepted pieces. For indivisible lots use the stated rounding and acceptance rules. A random yield with the same mean does not guarantee delivery of D good parts.',
        },
        {
          text: 'For S starts and D accepted parts, a setup F, variable amount v per start, recovery r per rejected piece and an opportunity cost give the following total. Include any further inspection, freight and rework that differs between routes.',
          math: String.raw`C=F+vS-r(S-D)+C_{\rm opp}`,
        },
        {
          text: 'Reconcile the mass and time ledger with the cost ledger. A cost per start multiplied by accepted output silently excludes scrap. A cost per accepted part already adjusted for yield must be used only once.',
        },
        {
          text: 'Predict the cost in USD for each route when all 500 accepted pieces are delivered. Scrapped pieces earn one USD each. Assume exact yields on the displayed lots.',
          program: {
            source: `good = 500
for_cost = [(625, 6, 200), (500, 7, 250)]
total = [fixed + n*v - (n-good) for n, v, fixed in for_cost]
print(total)`,
            output: '[3825, 3750]',
            explain:
              'The route with the lower price per start uses 125 additional starts. Recovery offsets only part of their cost.',
          },
        },
      ],
    },
    {title:'Find the hours that actually displace work',steps:[
      {text:'A calibration order takes 20 bench hours. Six can use idle time. The next ten would displace an order earning 18 credits per hour after its avoidable costs. The last four require an extra shift costing 28 credits per hour. These categories are fixed by the appointment schedule. Consumables cost 90 credits for the calibration order.'},
      {text:'Compare accepting this order with declining it. The bench lease is unchanged. Count the lost contribution only on the ten displaced hours and the extra shift only on its four hours.',
        math:'C=90+10(18)+4(28)=382'},
      {text:'An outside laboratory offers equivalent work at 390 credits. The internal route has an eight-credit advantage in this model. One more displaced hour in place of an idle hour would reverse that ranking. Check the appointment record before relying on the difference.'}
    ]},
  ],
  worked: [
    {
      title: 'Remove a common allocation',
      prompt:
        'A one-time machining order can use an existing cell for USD 1800 of materials, USD 900 of additional labor and USD 400 of removable tooling. A report adds USD 750 of building rent that stays the same either way. A supplier quotes USD 3400 delivered for identical accepted parts. No other work is displaced. Compare costs.',
      steps: [
        {
          text: 'Internal incremental outlays total 1800 + 900 + 400 = USD 3100. The rent can be omitted from both columns because its cash amount does not change.',
        },
        {
          text: 'Supplier minus internal cost is 3400 − 3100 = USD 300. The internal cell is less costly for this order.',
        },
      ],
      check:
        'Including the unchanged USD 750 in both totals gives the same USD 300 difference. Including it on only one side would reverse the conclusion.',
    },
    {
      title: 'Value a displaced job',
      prompt:
        'A new order needs 40 machine hours. Only 15 are idle. Each remaining hour displaces sales of USD 95 and avoids USD 40 of supplies and hourly costs. What contribution is sacrificed?',
      steps: [
        {
          text: 'Only 40 − 15 = 25 hours displace another order. The forgone contribution per hour is 95 − 40 = USD 55.',
        },
        {
          text: 'The opportunity cost is 25·55 = USD 1375. Add this to the incremental outlays for the new order.',
        },
      ],
      check:
        'Charging lost sales alone would overstate the sacrifice by USD 1000, the variable cost avoided over 25 hours.',
    },
    {
      title: 'Price accepted output',
      prompt:
        'A batch starts 120 blanks and delivers 108 accepted parts. Setup costs USD 360, variable cost USD 9 per blank and each rejected blank returns USD 3. Find net batch cost and cost per accepted piece.',
      steps: [
        { text: 'Twelve rejected pieces recover USD 36. The net batch cost is 360 + 120·9 − 36 = USD 1404.' },
        { text: 'Divide by 108 accepted pieces to obtain USD 13 per accepted part.' },
      ],
      check: 'The average cost per accepted piece times 108 recovers USD 1404. Multiplying by the 120 starts would charge for rejects a second time.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Avoidable cost',
      unit: 'USD',
      value: 2450,
      abs: 0.005,
      slips: [
        {
          value: 3250,
          feedback:
            'The completed drawing study cannot be recovered. Include only effects still changed by this decision.',
        },
      ],
      prompt:
        'Producing a batch now requires USD 1700 of material, USD 500 of extra wages and a cancellable USD 250 inspection order. Dropping the batch avoids all three. A completed USD 800 drawing study cannot be refunded. What cost can cancellation avoid?',
      hint: 'Ask which payments differ between continuing and canceling today.',
      solution: [
        {
          text: 'The avoidable total is 1700 + 500 + 250 = USD 2450. Both routes retain the prior study cost.',
        },
      ],
      check: 'Subtracting the cancellation ledger from the continuation ledger cancels USD 800.',
    },
    {
      kind: 'choice',
      prompt:
        'A low quote covers 300 blanks. The requirement is 300 accepted pieces by Friday. The supplier’s defect allowance and delivery terms are unspecified. What should the comparison resolve first?',
      hint: 'Define the output whose cost is being compared.',
      options: [
        {
          text: 'Treat the low quote as covering the full accepted lot.',
          feedback: 'Price supplies no evidence about yield or timing.',
        },
        {
          text: 'Confirm the quoted scope for accepted units due on time.',
          feedback: 'The two prices need a common service before their difference is meaningful.',
        },
        {
          text: 'Allocate the same building rent to both routes.',
          feedback: 'A common charge cannot resolve the missing service terms.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Confirm the delivered acceptance obligation and the treatment of rejects. A route that cannot meet the date needs an explicit alternative plan before ranking.',
        },
      ],
      check:
        'Once service is comparable, price the extra starts, screening and expedite work each route requires.',
    },
    discrete({
      kind: 'number',
      label: 'Required starts',
      unit: '',
      value: 800,
      abs: 0.001,
      slips: [
        {
          value: 648,
          feedback:
            'Multiplying accepted output by yield gives a smaller number. Work backward through the process.',
        },
      ],
      prompt:
        'A deterministic process delivers exactly nine accepted parts from every ten starts. How many starts give 720 accepted parts in complete groups of ten?',
      hint: 'First count the groups of nine accepted pieces.',
      solution: [{ text: 'There are 720/9 = 80 complete groups. Ten starts per group require 800 starts.' }],
      check: 'Eighty pieces are rejected, leaving the required 720.',
    },{count:['start','starts','part','parts']}),
    {
      kind: 'choice',
      prompt:
        'An existing idle tool could be sold today for USD 2100 net or used for one order with no remaining sale value. Its original price was USD 6800. Which amount represents the tool’s opportunity cost in this one-date decision?',
      hint: 'Identify what can still be obtained by choosing the alternative.',
      options: [
        { text: 'USD 2100.', feedback: 'Using the tool forgoes its current net sale proceeds.' },
        { text: 'USD 6800.', feedback: 'The historical purchase cannot be recovered by selling it now.' },
        {
          text: 'USD 0.',
          feedback: 'Ownership permits a sale with current economic value.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Compare the attainable sale today with the zero recovery after use. The foregone USD 2100 is relevant once in the comparison.',
        },
      ],
      check:
        'Representing the same proceeds as a credit to the sale route produces the same incremental difference.',
    },
    {
      kind: 'number',
      label: 'Opportunity cost',
      unit: 'USD',
      value: 960,
      abs: 0.005,
      slips: [
        {
          value: 1440,
          feedback: 'Sixteen hours can be used without displacing work. Charge only the scarce hours.',
        },
      ],
      prompt:
        'A project uses 48 hours, including 16 otherwise idle hours. Remaining hours displace work whose revenue is USD 70 per hour and avoidable cost USD 40 per hour. What contribution is forgone?',
      hint: 'Count displaced hours and multiply by the net contribution per hour.',
      solution: [{ text: 'The displaced 32 hours each lose USD 30 of contribution. The total is USD 960.' }],
      check: 'Lost revenue is USD 2240 and avoided cost USD 1280. Their difference agrees.',
    },
  ],
  assignment: {
    title: 'Repair a fixture or outsource the lot',
    brief:
      'A shop needs 920 accepted parts during one short campaign. Both routes meet the stated quality and due date. Repair costs USD 2000 and gives exactly 92 accepted pieces per 100 starts. A start costs USD 8 and takes 0.10 machine hour. Each reject returns USD 1. There are 70 idle hours. Up to 40 more can displace work worth USD 60 of net contribution per hour. A supplier offers the accepted lot at USD 12 per accepted part plus USD 400 freight, leaving the machine free. A prior USD 700 study and unchanged rent are common. Use zero time value for this campaign.',
    deliverables: [
      'Reconcile starts, rejects and machine hours with the delivery requirement. Check capacity before comparing prices.',
      'Prepare route ledgers, report the signed supplier-minus-repair difference and find the displaced hourly contribution at which the routes tie.',
      'Give a recommendation and identify a record that would test the decisive assumption. Explain how a random yield would change the capacity question.',
    ],
    review: [
      {
        text: 'Repair needs ten groups of 100 starts, giving 80 rejects and 100 hours. The 30 displaced hours fit within the 40-hour allowance. The prior study and unchanged rent drop out of the difference.',
      },
      {
        text: 'Repair outlays net of recovery are 2000 + 8000 − 80 = USD 9920. Add USD 1800 in forgone contribution to get USD 11720. Supply costs 920·12 + 400 = USD 11440. Supplier minus repair is −USD 280.',
      },
      {
        text: 'Outsourcing wins under the stated inputs. Let m be net contribution per displaced hour. Supplier minus repair is 11440 − (9920 + 30m) = 1520 − 30m. The routes tie at m = 1520/30 ≈ USD 50.67 per hour. Below that value the repair wins. Check the order book and avoidable costs for those hours. The 110 available hours permit at most 1100 starts. Under random yield, estimate the probability of at least 920 acceptable pieces by that cap, using evidence on rejects within and across lots. Price a contingency for any shortfall.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax · Relevant information for decisions',
      url: 'https://openstax.org/books/principles-managerial-accounting/pages/10-1-identify-relevant-information-for-decision-making',
      lookFor: 'Separate sunk and opportunity costs from cash flows changed by the choice.',
    },
    {
      title: 'OpenStax · Special orders and limited capacity',
      url: 'https://openstax.org/books/principles-managerial-accounting/pages/10-2-evaluate-and-determine-whether-to-accept-or-reject-a-special-order',
      lookFor:
        'Compare the treatment of a new order under idle capacity and under a binding production limit.',
    },
    {
      title: 'NIST Handbook 135 · Life-cycle costing manual, 2025 edition',
      url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf',
      lookFor:
        'Use sections 2.2 through 2.4 to define the objective, feasible alternatives and comparison period before estimating costs.',
    },
  ],
} satisfies Week
