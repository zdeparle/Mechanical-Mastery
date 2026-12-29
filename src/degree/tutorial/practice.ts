import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 2, after: 1,
    start: {
      prompt: "Another proposal includes allocated building rent for every hour of the new order. The building lease is unchanged. What belongs in the sacrifice calculation?",
      options: [
        {text: "Rent on the displaced hours.", feedback: "Even on those hours, the lease payment is identical with or without the order."},
        {text: "Rent on the idle hours.", feedback: "Using idle time does not create a new lease payment."},
        {text: "Displaced contribution.", feedback: "Compare the sales lost with the costs that disappear when the old job is displaced."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A reschedule creates five more idle hours without changing any other cost. How does the opportunity charge move?",
      options: [
        {text: "Down by USD 275.", feedback: "Five displaced hours return to the old order. Each recovers USD 55 of contribution."},
        {text: "Down by USD 475.", feedback: "That counts the reclaimed sales but ignores the supplies needed to earn them."},
        {text: "Down by USD 200.", feedback: "The hourly supplies alone omit the regained sales."},
      ],
      correct: 0,
    },
  },
  {
    week: "02", example: 3, after: 1,
    start: {
      prompt: "If the loss occurred before the gain and there were no other cash flows, how would the final reserve compare?",
      options: [
        {text: "It would be larger.", feedback: "The second gain would apply to a smaller base after the loss."},
        {text: "It would be identical.", feedback: "Each change multiplies the current balance. Reversing the order leaves the product unchanged."},
        {text: "It would be smaller.", feedback: "A smaller base also means a smaller absolute loss in the first period than the original second-period loss."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Which interval must contain the equivalent constant rate per period, assuming a positive periodic factor?",
      options: [
        {text: "Between 0% and +4%.", feedback: "Positive compounding would leave more than the opening balance."},
        {text: "Exactly −4%.", feedback: "Two consecutive factors of 0.96 would bring the final value below USD 9600."},
        {text: "Between −4% and 0%.", feedback: "One period at −4% makes the entire loss. Two equal loss periods each need a milder decline."},
      ],
      correct: 2,
    },
  },
  {
    week: "03", example: 1, after: 1,
    start: {
      prompt: "If both contracts were priced at a zero discount rate, what present cost difference would remain?",
      options: [
        {text: "Zero.", feedback: "Both schedules contain the same four payments. At zero rate a payment’s date carries no premium."},
        {text: "USD 500.", feedback: "The date-zero payment replaces the date-four payment. No fifth payment is added."},
        {text: "USD 40.", feedback: "A one-year premium on USD 500 at 8% has no role once the rate is set to zero."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "With the original 8% rate, which single change to the ordinary series gives the correct advance schedule without moving the three common dates?",
      options: [
        {text: "Add USD 500 at time zero.", feedback: "That retains the fourth-year payment and would create a fifth fee."},
        {text: "Move the year-four fee to today.", feedback: "Dates one, two and three already match. The difference in present costs is USD 500 less the discounted last payment."},
        {text: "Cancel the year-one fee and add USD 500 now.", feedback: "The year-one fee is common to both schedules. Moving only that fee leaves the year-four payment in place."},
      ],
      correct: 1,
    },
  },
  {
    week: "04", example: 3, after: 1,
    start: {
      prompt: "For the five-year contract, when should the value of the second machine’s unused service enter the comparison?",
      options: [
        {text: "At year three as a purchase discount.", feedback: "The supplier is paid the full price then. A later resale has a different present value."},
        {text: "At year five as a credit.", feedback: "The service obligation ends then, leaving an asset that can be sold at its actual age."},
        {text: "At year six as a full-life credit.", feedback: "That would keep a machine beyond the specified service horizon and use the wrong age."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "What bias would result from substituting the age-three resale at contract end while keeping all transaction dates fixed?",
      options: [
        {text: "Present cost would fall by USD 1200.", feedback: "The smaller resale raises cost. Its impact also needs discounting."},
        {text: "Present cost would rise by USD 1200.", feedback: "That is the error in year-five money. The year-zero impact is smaller at a positive rate."},
        {text: "Present cost would rise by about USD 745.", feedback: "The missing USD 1200 credit is discounted over five years."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 2, after: 1,
    start: {
      prompt: "What feature of this project makes it unsafe to assume that higher discount rates always reduce present worth?",
      options: [
        {text: "The initial cost is negative.", feedback: "An initial outlay is common in projects whose present worth then decreases with the rate."},
        {text: "The middle receipt exceeds the initial cost.", feedback: "A large positive receipt alone still falls in present value as the rate rises."},
        {text: "The last flow is an outlay.", feedback: "Heavier discounting reduces the cleanup burden as well as the receipt. Those effects compete."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "At a trial factor of 1.20, the quadratic is negative. What sign does this imply for present worth?",
      options: [
        {text: "Positive.", feedback: "The factor squared is positive, but division by −100 in forming the quadratic reversed the sign."},
        {text: "Negative.", feedback: "This would apply if the normalization used a positive divisor. Here the divisor changes the sign."},
        {text: "Zero.", feedback: "Only a root makes the discounted flows balance. A strictly negative polynomial value rules that out."},
      ],
      correct: 0,
    },
  },
  {
    week: "06", example: 3, after: 1,
    start: {
      prompt: "If the supplier increase exactly matched general inflation, what would happen to the next year’s cost in base purchasing power?",
      options: [
        {text: "It would rise 5%.", feedback: "Deflating would restore the old unit price. The extra physical consumption would remain."},
        {text: "It would stay fixed.", feedback: "A constant real unit price does not offset the additional inserts."},
        {text: "It would rise 7%.", feedback: "General inflation has already been removed in a base-purchasing-power comparison."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "At the stated 4% supplier increase, which question would dividing USD 2184 by 1.04 answer?",
      options: [
        {text: "What is the cost at next year’s prices?", feedback: "The nominal USD 2184 already uses those prices."},
        {text: "What is the cost in general base purchasing power?", feedback: "The broad deflator is 1.02. Using 1.04 would strip out the supplier’s relative price growth as well."},
        {text: "What would the new quantity cost at old prices?", feedback: "Removing the item-specific escalation retains consumption of 1050 units and restores the USD 2 price."},
      ],
      correct: 2,
    },
  },
  {
    week: "07", example: 2, after: 1,
    start: {
      prompt: "Using only this exercise’s tax rule, how much immediate tax would a sale exactly at book value generate?",
      options: [
        {text: "USD 2000.", feedback: "The entire USD 8000 would have to be taxable for this to follow. The rule taxes gain."},
        {text: "Zero.", feedback: "Net proceeds equal book value, so the gain subject to tax vanishes."},
        {text: "A USD 2000 credit.", feedback: "A tax credit here requires a sale below book value and a usable loss."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Suppose the USD 6000 sale is made but the loss cannot reduce tax now. How much cash arises at the sale date?",
      options: [
        {text: "USD 6000.", feedback: "There is no immediate tax on a loss and no usable offset at this date. Any later benefit requires its own timing assumption."},
        {text: "USD 6500.", feedback: "That amount includes a current tax offset, which this revised condition removes."},
        {text: "USD 4000.", feedback: "The book loss measures a difference in value. It is not a second cash payment."},
      ],
      correct: 0,
    },
  },
  {
    week: "08", example: 3, after: 1,
    start: {
      prompt: "A planner proposes adding the owned machine’s purchase invoice to every option that keeps it. The invoice was fully paid last year. Which comparison is defensible?",
      options: [
        {text: "Add it only if the machine runs two more years.", feedback: "The payment has already occurred regardless of how long the machine remains."},
        {text: "Spread the invoice over the remaining contract.", feedback: "Allocating a past payment changes the accounting appearance without changing future choices."},
        {text: "Use future costs and count forgone resale once.", feedback: "The ownership decision can affect present sale proceeds and future costs. The past invoice cannot change."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Keeping year one at USD 4800, which second-year marginal cost makes a two-year delay tie immediate rental?",
      options: [
        {text: "USD 4000.", feedback: "That offsets the second rental year alone and leaves the USD 800 first-year penalty."},
        {text: "USD 3200.", feedback: "To recover the USD 800 first-year penalty, the second year must cost USD 800 less than rental."},
        {text: "USD 4800.", feedback: "Matching year one would repeat its penalty rather than recover it."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 3, after: 1,
    start: {
      prompt: "If high demand became rarer but the two forecast rates stayed fixed, what would happen to the fraction of rush predictions followed by high demand?",
      options: [
        {text: "It would fall.", feedback: "Fewer high-demand cases feed the rush group, while more low-demand cases can generate false alarms."},
        {text: "It would remain at 0.9.", feedback: "That rate is conditional on high demand. The question conditions on a forecast instead."},
        {text: "It would rise.", feedback: "The share of low-demand cases in the rush group would rise, reducing the high-demand share."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "In a hypothetical population of 2000 cases with exactly the stated proportions, how many rush predictions come from low demand?",
      options: [
        {text: "400.", feedback: "The 0.2 rate applies only to the low-demand cases, which form three quarters of the population."},
        {text: "450.", feedback: "That is the high-demand contribution to the rush group."},
        {text: "300.", feedback: "The low-and-rush joint fraction is 0.15 of all 2000 cases."},
      ],
      correct: 2,
    },
  },
  {
    week: "10", example: 2, after: 1,
    start: {
      prompt: "A second analysis calls six minutes per visit a reduction in queue time. What records would establish that the two reports describe the same benefit?",
      options: [
        {text: "Matching annual dollar totals.", feedback: "Two independent consequences can have equal monetary values."},
        {text: "Same visits and waiting intervals.", feedback: "The physical minutes gained are then identical, even if the two valuation methods differ."},
        {text: "Matching dates of report publication.", feedback: "Publication dates do not identify affected users or the intervals saved."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "For purchasers who value the saved time, which distinct USD 4 saving per visit could enter their own ledger if verified and otherwise uncounted?",
      options: [
        {text: "An outside provider’s booking fee disappears.", feedback: "This is a distinct cash consequence in the stated perspective. The time valuation covers only waiting."},
        {text: "The same six minutes are spent productively.", feedback: "That reuses the only time block whose full value is already counted."},
        {text: "A different analyst assigns more value to each saved minute.", feedback: "An alternative valuation can support a sensitivity test. Adding both would value the minutes twice."},
      ],
      correct: 0,
    },
  },
  {
    week: "11", example: 3, after: 1,
    start: {
      prompt: "Suppose the reusable nest’s recurring burden rose to match single use while its fixed burden stayed positive. Could more completed uses then produce a strict advantage?",
      options: [
        {text: "Yes, once recurring burden equals the fixed burden.", feedback: "Cumulative recurring burden grows at exactly the same rate for both options. The fixed difference never disappears."},
        {text: "Yes, at a sufficiently large whole count.", feedback: "The average fixed contribution becomes small but remains positive at every finite count."},
        {text: "No, a positive gap remains at every finite count.", feedback: "Equal recurring terms cancel. The reusable nest still carries its initial burden."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "With the original rates a nest is dispatched 13 times, but only 12 count as completed uses. Under a model that charges only completed uses and one fixed burden, what follows?",
      options: [
        {text: "It earns a strict improvement.", feedback: "Counting dispatches would change the denominator without delivering the additional service."},
        {text: "It ties single use.", feedback: "There are only 12 completed services. The recurring savings exactly cover the fixed burden."},
        {text: "It has a greater burden than single use.", feedback: "An extra charge for failed dispatches could change the result. This model excludes that charge."},
      ],
      correct: 1,
    },
  },
  {
    week: "12", example: 2, after: 1,
    start: {
      prompt: "If both parts had separate inspection stations and all other constraints held, what is the earliest review start?",
      options: [
        {text: "Day 6.", feedback: "Part one could finish at day 6 and part two at day 5. Both must be ready."},
        {text: "Day 5.", feedback: "This is when the shorter task ends. The other part is still under inspection."},
        {text: "Day 7.", feedback: "That finish reflects a station conflict removed by this change."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Return to the one-station order just shown. If part two becomes ready on day 5 instead of day 4, how does the joint finish change?",
      options: [
        {text: "It slips one day.", feedback: "Part two already waits until day 6. The later release removes waiting time, not processing time."},
        {text: "It advances one day.", feedback: "Reduced waiting for part two does not release the station any sooner."},
        {text: "It stays at day 9.", feedback: "The station remains occupied until day 6. The revised release is still early enough to preserve the slot."},
      ],
      correct: 2,
    },
  },
  {
    week: "13", example: 2, after: 1,
    start: {
      prompt: "A second report counts twelve successive readings from one specimen as twelve specimen successes. Can those readings support the same bound without further assumptions?",
      options: [
        {text: "Yes, if the endpoint is unchanged.", feedback: "A common endpoint does not establish independent specimen sampling."},
        {text: "No, all share one specimen.", feedback: "The model concerns variation among independently sampled specimens. Repeated observations of one specimen can be dependent."},
        {text: "Yes, if all twelve readings pass.", feedback: "Knowing the outcomes does not establish how many independent population draws they represent."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If twelve more independent, comparable specimens also pass, how does the one-sided 95% lower bound change?",
      options: [
        {text: "It moves closer to one.", feedback: "The same small tail probability with twice as many successes requires a higher per-specimen probability."},
        {text: "It stays unchanged at the original bound.", feedback: "The sample fraction stays at one, but a longer run is less likely at any fixed probability strictly below one."},
        {text: "It moves closer to zero.", feedback: "A smaller per-specimen probability would make the already unlikely all-success event even rarer."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 3, after: 1,
    start: {
      prompt: "Suppose the study fee is paid today even if it finds a defect. What incremental value applies on an unsuccessful outcome, relative to keeping the current choice without studying?",
      options: [
        {text: "USD 0.", feedback: "The chosen equipment would be unchanged. The study fee has still been paid."},
        {text: "−USD 2600.", feedback: "The candidate’s possible gain is never earned on this branch. It is not a cash loss."},
        {text: "−USD 600.", feedback: "The current choice remains available, so only the nonrefundable fee changes value on this branch."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A delay reduces the incremental benefit by USD 300 only when the study succeeds. What does that do to the USD 100 expected advantage?",
      options: [
        {text: "It leaves USD 100.", feedback: "The fee stays fixed but success now creates less value."},
        {text: "It becomes a USD 5 expected loss.", feedback: "The conditional reduction costs 0.35 times USD 300 in expectation, slightly more than the existing advantage."},
        {text: "It becomes a USD 200 expected loss.", feedback: "That would charge the delay cost even on an unsuccessful outcome."},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
