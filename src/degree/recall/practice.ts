import figures12 from '../figures/returns/practice/12'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:5, objective:"Include displaced work in a project estimate and exclude charges that stay unchanged.",
    checks:[
      decide("A one-off fixture needs four hours on a fully booked mill. Taking the job displaces another order that would have contributed USD 160 after all avoidable costs. Fixed lease expense is unchanged. Which facility charge belongs in the incremental comparison apart from the fixture’s own running costs?", [
          ["Four hours of allocated lease expense alone","The lease bill does not change. An accounting allocation cannot recover the displaced contribution."],
          ["USD 160 in displaced contribution","Using the mill consumes an opportunity to earn that contribution on the other order."],
          ["Both the displaced contribution and the lease allocation","The lost contribution is relevant. Adding the unchanged lease again overstates the incremental cost."],
        ], 1, "Compare what the shop gives up in each alternative.", [
          text("Keeping the existing order earns USD 160 after its own avoidable spending. Taking the fixture job removes that contribution."),
          text("The fixed lease is paid either way. Only the forgone contribution changes this part of the comparison."),
        ], "If the mill had no alternative use and the order displaced nothing, this opportunity charge would vanish."),
      numerical("A trial requires 18 technician hours. Six are otherwise idle with pay unchanged. The remaining hours displace work worth USD 32 per hour in lost net contribution. Trial materials cost USD 210. A USD 140 setup study has already been paid and cannot be recovered. With no other changes, what is the incremental economic cost?",
        "Incremental cost", "USD", 594, .01,
        "Count hours with a genuine competing use.", [
          text("Twelve hours displace other work, costing 12 × 32 = USD 384 of contribution. The six idle hours change neither pay nor output."),
          text("Adding the new material cost gives USD 594. The completed study is common to both decisions."),
        ], "Using all 18 hours as constrained time would overstate cost by six times the hourly contribution.",
        [[734, "This includes the completed study. Its nonrecoverable payment has already occurred under either future choice."]]),
    ]
  },
  {
    week:"02", anchor:2, objective:"Convert an effective annual rate to a consistent subperiod factor before moving a cash flow.",
    checks:[
      numerical("A classroom equipment contract specifies a 12.4864% effective annual rate. Each four-month interval uses the same positive growth factor. What equivalent effective percentage applies from delivery to a payment eight months later?",
        "Eight-month rate", "%", 8.16, 0.0005,
        "How many four-month periods reproduce the annual factor, and how many occur before payment?", [
          text("Three equal periods make a year. Their common growth factor is the cube root of 1.124864, which is 1.04."),
          text("The payment falls two periods after delivery. Its growth factor is 1.04² = 1.0816. Subtracting one gives an eight-month rate of 8.16%."),
        ],
        "Another four months gives 1.0816 × 1.04 = 1.124864, exactly the annual growth factor.",
        [[8.324266666666666, "Prorating an effective annual rate treats accumulation as linear. The given contract compounds equal four-month factors."]]),
      decide("A supplier offers the same future service under two payment plans. A constant positive effective annual rate applies to both. A valid comparison at year zero favors plan A on cost. What happens if every payment is instead moved consistently to year four?", [
          ["The ranking reverses because all payments grow.","Growth multiplies the equivalent costs of both plans by the same positive factor."],
          ["A tie is inevitable because service is identical.","Equal physical service allows a cost comparison. It does not force equal cash-flow worth."],
          ["Plan A still costs less at the new date.","Each present equivalent is multiplied by the same positive four-year accumulation factor."],
        ], 2, "Factor the year-four equivalence into today’s worth and a common multiplier.", [
          text("Move each payment from its own date to the chosen common date using the same rate. The entire year-four sum equals the year-zero sum times (1 + i)⁴."),
          text("A positive multiplier preserves a strict inequality between the equivalent costs."),
        ], "If individual alternatives used different rates or different comparison dates, this argument would no longer apply directly."),
    ]
  },
  {
    week:"03", anchor:2, objective:"Locate the date represented by a level-series factor before discounting a deferred set of payments.",
    checks:[
      decide("A service contract has five equal annual charges at the ends of years 4 through 8. A student multiplies one charge by the ordinary five-payment present-worth factor and then discounts that product four more years to year zero. The rate is positive. What correction gives the present cost?", [
          ["Multiply the reported cost by one annual growth factor.", "The five-payment equivalent belongs at year 3. Discounting four additional periods moves it one period too far back."],
          ["Leave the reported cost unchanged.", "The ordinary series factor already discounts the first charge by one period."],
          ["Divide the reported cost by one annual growth factor.", "The reported cost is too small. One more discount moves it farther from the correct value."],
        ], 0, "Check the total discount exponent applied to the first charge.", [
          text("The ordinary factor attaches one through five periods of discount to the charges. Four extra periods give total exponents 5, 6, 7, 8 and 9."),
          text("The actual dates require 4, 5, 6, 7 and 8. Multiplying the result by 1 + i removes one discount from every term."),
        ],
        "At a positive rate a payment at year 4 has greater present cost than the same payment at year 5."),
      numerical("An inspection program costs USD 1331 at year 2 and another USD 1331 at year 3. At 10% effective annually, what positive present cost is equivalent at year zero? Assume no other payments.",
        "Present cost", "USD", 2100, .01,
        "Write the discount exponent under each payment separately.", [
          text("The first charge discounts to 1331/1.10² = USD 1100. The second discounts to 1331/1.10³ = USD 1000."),
          text("Adding the two gives a present cost of USD 2100."),
        ], "Accumulating that cost to year 3 gives USD 2795.10, the same as the first charge grown one year plus the second charge.",
        [[2310, "This places the ordinary two-payment factor at year zero. The actual series starts one year later and needs one extra discount."]]),
    ]
  },
  {
    week:"04", anchor:5, objective:"Compute annual ownership cost when purchase money is tied up even if salvage is substantial.",
    checks:[
      numerical("A fixture costs USD 6300 now and can be sold for USD 4200 after two years. It provides the same service throughout. With 10% annual interest, no operations charges and no taxes, what equal positive year-end cost in each of the two years has the same present worth?",
        "Equivalent annual cost", "USD/yr", 1630, .01,
        "At year two balance the purchase accumulated to that date against salvage and both annual charges.", [
          text("The purchase grows to USD 7623 at year 2. Subtract the sale receipt of USD 4200, leaving USD 3423 at that date."),
          text("The two equal charges accumulate to 1.10A + A. Dividing 3423 by 2.10 gives USD 1630 per year."),
        ], "At a zero rate the annual cost would fall to the undiscounted value decline of USD 1050. Capital use carries a cost here.",
        [[1050, "Dividing purchase minus salvage by two ignores the time value of both flows."]]),
      decide("Two tools have equal purchase cost, zero operating expense and resale equal to purchase cost at retirement. One lasts two years and one lasts five. Assume identical service, immediate identical replacements, fixed positive interest and no taxes. Which capital-cost comparison follows?", [
          ["The two-year tool costs more per year.","More frequent exchange adds no net cash flow when replacement and resale match at the same instant."],
          ["Their annual capital costs are equal.","Each ties up the same capital, and replacement exchanges leave that amount unchanged."],
          ["The five-year tool costs more per year.","Although resale is later, the intermediate replacements in the other plan also keep the full capital invested."],
        ], 1, "Consider the cash flow in a year when a worn tool is exchanged.", [
          text("At retirement the resale exactly funds its immediate replacement. During service the owner keeps the purchase amount tied up."),
          text("For either service life the annual capital charge is the purchase amount times the interest rate. Neither exchange adds an incremental payment."),
        ], "The annual charge tends to zero as the assumed interest rate tends to zero."),
    ]
  },
  {
    week:"05", anchor:3, objective:"Compare mutually exclusive choices using the return on their difference over the same service horizon.",
    checks:[
      {...numerical("Two demonstration fixtures provide the same service for one year. The larger costs USD 2400 more today. At year-end it saves USD 2160 in labor and brings USD 648 more on resale. No other cash flows differ. At what effective annual discount rate do the fixtures have equal present cost? Report a percentage.",
        "Crossover rate", "%", 17, 0,
        "Take the larger fixture minus the smaller one at each date. Include the difference in disposal proceeds.", [
          text("The extra investment is USD 2400. At year-end both the labor saving and the additional sale receipt favor the larger fixture."),
          text("Their sum is USD 2808. At the crossover, accumulating USD 2400 for one year must give that same amount."),
          text("The growth factor is 2808/2400 = 1.17, so the crossover rate is 17%."),
        ],
        "At a rate below 17%, the extra investment grows to less than the combined year-end benefit. The larger fixture then has the lower equivalent cost.",
        [[-10, "That comparison uses only the labor saving. The larger fixture also leaves additional resale proceeds at the same date."]]),context:"specified limit",
        limitFeedback:{
          below:"The extra labor and resale benefits would outweigh the accumulated investment. Increase the rate until both amounts agree at year-end.",
          above:"The accumulated investment would outweigh the extra labor and resale benefits. Recheck their sum against the grown investment.",
        }},
      decide("Two optional, mutually exclusive upgrades have positive present worths of USD 1800 and USD 2600 respectively at the stipulated rate. The first has the higher standalone percentage return. Both satisfy all constraints and have the same service horizon. Which best maximizes net present worth?", [
          ["Keep the baseline.","The baseline has zero incremental worth and both upgrades exceed it."],
          ["Take the first upgrade.","The higher percentage return does not overcome a lower total present worth under this stated goal."],
          ["Take the second upgrade.","Compared with the first it adds USD 800 of worth. It also beats the unchanged baseline."],
        ], 2, "List the three feasible alternatives in the units of the objective.", [
          text("Use incremental present worth relative to the baseline. The alternatives give 0, 1800 and 2600 in USD."),
          text("The second upgrade yields the greatest net value. Percentage returns use different investment bases and can rank projects differently."),
        ], "Choosing both is excluded by the mutual exclusivity condition."),
    ]
  },
  {
    week:"06", anchor:5, objective:"Keep purchasing-power units consistent when comparing a fixed nominal amount with a real discount rate.",
    checks:[
      decide("A fixed payment of USD 2200 is due next year in that year’s dollars. General prices rise by 10% and the stipulated real discount rate is 5%. Which operation gives its present equivalent in current purchasing power?", [
          ["Divide by 1.10 and then by 1.05.","Deflating gives the base-year purchasing-power amount. Discounting that amount uses the real rate."],
          ["Divide by 1.05 alone.","The payment is still stated in future currency units before the inflation adjustment."],
          ["Multiply by 1.10 and divide by 1.05.","The contract amount is already nominal. Increasing it again introduces an extra price change."],
        ], 0, "Express next year’s fixed dollars in today’s purchasing power first.", [
          text("At the new price level, USD 2200 purchases what USD 2000 purchases today. The underlying real payment is thus USD 2000."),
          text("Discount that real amount one year at 5%. The combined divisor is 1.155."),
        ], "Using the equivalent nominal rate of 15.5% directly on USD 2200 gives the same result."),
      numerical("A classroom estimate discounts nominal cash flows at 12.32% effective annually. The assumed general inflation rate is 8% annually. What real annual rate is consistent with these assumptions? Report a percentage.",
        "Real rate", "%", 4, .001,
        "Relate one nominal growth factor to the product of real and price growth factors.", [
          text("The nominal factor is 1.1232. Remove the price factor by dividing by 1.08."),
          text("The real growth factor is 1.04. This corresponds to 4.00% per year."),
        ], "Multiplying 1.04 by 1.08 returns 1.1232. The product includes a 0.32 percentage-point interaction.",
        [[4.32, "Simple subtraction leaves the cross term in the result. Use the ratio of growth factors for exact conversion."]]),
    ]
  },
  {
    week:"07", anchor:5, objective:"Apply a stated disposal rule to the difference between the sale proceeds and book value.",
    checks:[
      numerical("In a hypothetical classroom tax model, a machine with book value USD 9500 is sold for USD 7300 after selling expenses. A disposal loss produces an immediate usable tax credit equal to 20% of the loss. No other adjustment applies. Find the cash inflow including this credit.",
        "Disposal cash inflow", "USD", 7740, .01,
        "Determine whether proceeds are above or below book value before assigning the tax sign.", [
          text("The sale realizes a loss of USD 2200. The stated rule provides USD 440 of immediate tax relief."),
          text("Add this credit to the net receipt of USD 7300, giving USD 7740."),
        ], "The inflow is between the sale receipt and book value. Only one fifth of the loss is reimbursed.",
        [[6860, "This subtracts a charge on the loss. The case explicitly grants a credit for that loss."]]),
      decide("Two machines have the same sale proceeds. One has a lower book value because of earlier deductions. In a classroom model both sales are above book value and the same positive tax rate applies only to the gain. Which generates the greater after-tax sale receipt?", [
          ["The machine with lower book value","Its larger taxable gain produces a larger disposal charge."],
          ["The machine with higher book value","At fixed proceeds its smaller gain leaves more of the sale cash after tax."],
          ["Both generate the same net amount","Gross proceeds are equal. The taxable differences from the two book values are unequal."],
        ], 1, "Hold the common sale price fixed in the disposal calculation.", [
          text("Under the given rule the cash left is sale price minus the tax rate times sale price less book value."),
          text("Increasing book value reduces taxable gain one for one. The net sale receipt therefore increases by the tax rate times that book-value difference."),
        ], "This addresses the sale date alone. The value of any earlier deductions belongs on the earlier dates."),
    ]
  },
  {
    week:"08", anchor:5, objective:"Price one more year of an existing asset using its forgone sale and the same horizon as its replacement.",
    checks:[
      decide("A machine’s next year of use has a marginal cost of USD 2900 at year-end. An identical-service replacement has repeatable equivalent annual cost USD 3200, remains available unchanged next year, and no later retention is possible. There are no transition costs. Which timing minimizes equivalent cost for continuing service?", [
          ["Replace now to avoid the old machine’s declining value.","That decline already enters the stated marginal ownership cost."],
          ["Both timings cost the same because the replacement is unchanged.","Its unchanged availability lets the comparison isolate the first year, where the costs differ."],
          ["Use the existing machine for one more year.","This year’s equivalent saving is USD 300. The repeatable replacement service can then begin."],
        ], 2, "Compare the cost of covering the first year after accounting for opportunity cost.", [
          text("The repeatable replacement stream is equivalent to USD 3200 at each year-end. Waiting substitutes USD 2900 for its first payment."),
          text("All subsequent equivalent annual charges are the same. The deferred start saves USD 300 at the first year-end."),
        ], "A known change in future availability or transition costs would require including those dated differences."),
      {...numerical("A machine could sell for USD 8000 today. Keeping it for one more year requires USD 1700 of year-end operation. An alternative provides that year of service at an equivalent USD 3500 year-end cost. Use 5% annual interest. What net sale value one year from now makes retention break even?",
        "Required future sale", "USD", 6600, 0,
        "Include the interest on today’s forgone sale before solving for next year’s proceeds.", [
          text("Selling now would place USD 8400 at year-end. The cost of retaining equals that amount plus USD 1700 of operation minus the year-end sale value."),
          text("Setting this cost to USD 3500 gives required proceeds of USD 6600."),
        ],
        "At a higher future sale price the cost of keeping falls below USD 3500, all other assumptions fixed.",
        [[6200, "This ignores the USD 400 of interest on today’s forgone sale. The comparison uses year-end values."]]),context:"specified limit",
        limitFeedback:{
          below:"Retention would still cost more. Carry the forgone sale to year-end and add operating cost before subtracting your resale proceeds.",
          above:"Retention would cost less than replacement. Reduce the proceeds to the point where both options have equal year-end cost.",
        }},
    ]
  },
  {
    week:"09", anchor:4, objective:"Place a ceiling on the value of a forecast by comparing expected decisions with and without perfect information.",
    checks:[
      numerical("A teaching shop must choose exactly one tooling plan before a single job. The stock is equally likely to be soft or hard. Costs in USD for soft and hard stock are (900, 2100) with plan A, (1900, 1100) with B and (1340, 1340) with C. All meet the same requirements. Under minimum expected cost, how much would perfect advance knowledge of stock type save on average, before any fee?",
        "Expected saving", "USD", 340, 0.01,
        "Compare all three fixed choices before allowing the plan to depend on the stock type.", [
          text("Expected costs are USD 1500 for A, USD 1500 for B and USD 1340 for C. Without a test the shop chooses C."),
          text("With perfect information it would choose A on soft stock and B on hard stock. Expected cost becomes (900 + 1100)/2 = USD 1000."),
          text("The expected saving is USD 1340 − USD 1000 = USD 340."),
        ],
        "Compared with C, the informed plan saves USD 440 or USD 240. Each occurs half the time. A fee equal to the expected saving leaves the shop indifferent.",
        [[500, "This benchmarks against A or B before the test. The shop can already choose C without buying any information."]]),
      decide("A survey predicts which of two fabrication routes will have lower costs. After every possible survey result, the same route remains the unique choice under minimum expected cost. The survey changes no process or price. What is its gross expected decision value?", [
          ["Zero","The decision never changes. The expected cost of that same action averages back to its original value."],
          ["The reduction in uncertainty about costs","Information can refine a forecast without changing any action. A variance reduction is not itself a monetary saving."],
          ["The expected cost under the most favorable survey result","That conditional cost ignores other possible survey results and the original decision."],
        ], 0, "Compare actions taken under each signal with the action available today.", [
          text("The same route is selected for every signal, so a survey produces exactly the same decision rule as choosing that route now."),
          text("Averaging that route’s conditional expected costs over the survey results reproduces the unconditional cost. No expected reduction remains."),
        ], "At a positive fee the net survey value becomes negative under this restricted objective."),
    ]
  },
  {
    week:"10", anchor:1, objective:"Separate an internal transfer from a real resource use at the stated accounting boundary.",
    checks:[
      decide("A factory pays a permit fee to a municipal office. The study includes both the payer and the office. The fee funds no additional activity in the stated case. Which treatment keeps both the aggregate account and the distribution visible?", [
          ["Charge the fee once as a net social cost.","This omits the offsetting receipt inside the stated boundary."],
          ["Remove all records of the fee from both accounts.","The net is zero, but the payment still shifts funds between included parties."],
          ["Record the payment and receipt with opposite signs.","The monetary transfer cancels in the aggregate. The two party accounts retain the distribution."],
        ], 2, "Trace the same money to its recipient before summing the accounts.", [
          text("One included party loses the amount that the other receives. The fee by itself uses no additional labor or material here."),
          text("Keep the two entries in the distribution table and allow them to cancel in the total."),
        ], "Actual administrative work, if introduced, would require a separate resource entry."),
      numerical("A public repair pilot uses USD 76000 in materials and USD 9000 in labor, valued at their stated opportunity costs. An included authority pays another included agency a USD 15000 grant. Administering that transfer uses an additional USD 700 of staff time outside the labor estimate. What is total resource cost for this boundary?",
        "Resource cost", "USD", 85700, .01,
        "Separate the cash moved between agencies from the work required to move it.", [
          text("Materials and labor consume USD 85000 in resources. The grant itself has an equal payment and receipt inside the boundary."),
          text("The additional administration does consume resources. Total cost is USD 85000 + USD 700 = USD 85700."),
        ], "A larger internal grant with unchanged staff effort and unchanged repair work would leave this total unchanged.",
        [[100700, "This counts the grant payment without its offsetting receipt. Only the separate administration consumes additional resources here."]]),
    ]
  },
  {
    week:"11", anchor:5, objective:"Compare repeated service on equal delivered output and account for how often a reusable item actually returns.",
    checks:[
      numerical("A returnable tray has a modeled production burden of 18 kg CO₂e and incurs 0.25 kg CO₂e on each completed use, including return and cleaning. Each equivalent disposable tray has total burden 1.15 kg CO₂e. If the returnable completes 24 uses and no other impacts differ, what total burden is avoided over those uses? Report disposable minus returnable.",
        "Avoided burden", "kg CO₂e", 3.6, .005,
        "Compare complete totals for the same number of delivered uses.", [
          text("Twenty-four disposable trays contribute 24 × 1.15 = 27.6 kg CO₂e. The returnable contributes 18 + 24 × 0.25 = 24.0 kg CO₂e."),
          text("The modeled saving over all 24 uses is 3.6 kg CO₂e."),
        ], "The crossover occurs at 20 uses. Four more uses add 0.90 kg CO₂e of saving each.",
        [[21.6, "This counts only the difference in recurring burdens. The reusable tray’s production burden enters the total once."]]),
      decide("A comparison allocates an enclosure’s production burden across 100 intended refill cycles. Records show that every enclosure is retired after only 25 completed cycles. Other impacts per refill are unchanged. How does the production contribution per delivered refill change?", [
          ["It falls to one quarter.","The same production burden is now shared over fewer completed services."],
          ["It increases by a factor of four.","The denominator falls from 100 to 25 while production per enclosure is unchanged."],
          ["It stays fixed because the design is unchanged.","The design is unchanged per enclosure. Each enclosure now supplies fewer refills."],
        ], 1, "Write the fixed production burden divided by completed service count.", [
          text("For fixed production burden B, the earlier estimate used B/100 per service. The observed retirement count gives B/25."),
          text("The production contribution per delivered refill is therefore four times as large. Fixed recurring burdens per refill stay unchanged."),
        ], "This factor applies to the production contribution, not automatically to the complete life-cycle total."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:5, objective:"Recompute the critical path after a change and distinguish local compression from total project gain.",
    checks:[
      decide("A six-day qualification and a five-day fabrication task could run in parallel by precedence alone. Both require exclusive use of the same test cell for their entire durations. The cell is available immediately, neither task can pause, and both must finish. What earliest elapsed completion is possible?", [
          ["Six days","The precedence-only schedule overlooks exclusive use of the shared cell."],
          ["Ten days","This would still require one day of overlapping cell use."],
          ["Eleven days","The two tasks occupy the sole cell for a total of eleven days. Back-to-back scheduling attains that bound."],
        ], 2, "Count required cell-days before choosing start dates.", [
          text("There are eleven days of work on a resource that supplies one cell-day per elapsed day. Simultaneous use is excluded."),
          text("Either sequence fills the resource continuously for eleven days. That is both a lower bound and a feasible schedule."),
        ], "With a second identical cell and no other constraints, the precedence-only duration could be six days."),
      numerical("Three independent branches start together, last 24, 21 and 17 days, and must all finish before a final five-day test. Sufficient resources are available. Only the longest branch is shortened by six days. How much sooner does the final test finish?",
        "Completion gain", "days", 3, .01,
        "Find the latest branch finish again after the reduction.", [
          text("Originally the final test starts after 24 elapsed days and ends after 29. The revised branch lengths are 18, 21 and 17 days."),
          text("The new controlling branch finishes at day 21. The final test finishes at day 26, saving 3 days overall."),
        ], "The original longest branch had only a three-day lead over the next branch. Further compression of it alone cannot improve this revised finish.",
        [[6, "All six days are saved on the modified branch. A different branch now controls the shared test."]]),
    ]
  },
  {
    week:"13", anchor:1, objective:"Bound a fixed-cohort completion result without silently discarding units with unresolved outcomes.",
    checks:[
      decide("A qualification plan requires survival to 90000 cycles. One valid trace ends at 74000 cycles with the part intact because a data recorder failed. No further evidence is available. How should the part be represented in a report on that endpoint?", [
          ["A confirmed failure at 74000 cycles","A recorder fault ends observation. It does not establish a part failure at that time."],
          ["An unresolved endpoint with survival observed to 74000 cycles","Retain the verified exposure and separate it from the missing endpoint outcome."],
          ["A confirmed success because the last inspection passed","The part was intact at its last inspection. The remaining cycles are unobserved."],
        ], 1, "Distinguish the observed service history from the fate of the specimen after observation ends.", [
          text("The record establishes survival through 74000 cycles. It contains no observation of the remaining 16000."),
          text("The endpoint cannot be assigned to either confirmed category. Report the observation cutoff and its cause along with the incomplete count."),
        ], "Assumptions for statistical treatment of incomplete records require their own justification."),
      {...numerical("A cohort of 50 distinct specimens includes 41 confirmed endpoint successes, 5 confirmed failures and 4 with unknown final outcome. No probability model is assumed. What is the greatest possible percentage of successes in this original cohort?",
        "Upper endpoint", "%", 90, 0,
        "Assign unresolved outcomes only when constructing an explicit extreme.", [
          text("At most 41 + 4 = 45 specimens could have succeeded. The five confirmed failures cannot change categories."),
          text("Use the original 50 as denominator. The upper endpoint is 45/50 = 0.90, or 90%."),
        ],
        "The lower endpoint is 82%. This is a range of possible cohort results, not a population confidence interval.",
        [[89.1304347826087, "This drops unresolved specimens and measures success among completed records. It gives neither endpoint for the original cohort."]]),context:"specified limit",
        limitFeedback:{
          below:"More successes are possible. For the greatest fraction assign every unknown outcome to success and keep the entire cohort in the denominator.",
          above:"Confirmed failures rule out that share. Even the most favorable assignment of all unresolved outcomes must leave those failures in the cohort.",
        }},
    ]
  },
  {
    week:"14", anchor:4, objective:"Expose the uncertain input that would reverse a present-worth decision, separately from arithmetic and mandatory evidence.",
    checks:[
      discrete(numerical("A qualified upgrade costs USD 7700 now. For exactly two years it saves USD 5 per accepted part but adds USD 170 of maintenance at each year-end. Annual accepted output is the same in both years, with savings credited at year-end. At 10% effective annual discounting, what smallest whole annual output gives nonnegative net present worth?",
        "Accepted parts per year", "", 922, .01,
        "Find the annual net cash requirement first, and round only the final part count upward.", [
          text("The annual net saving must reach 7700/(1/1.10 + 1/1.10²) ≈ USD 4436.67. Each year supplies 5n − 170 in USD."),
          text("Solving gives n ≥ 921.333… . The first feasible whole annual count is 922."),
        ], "At 921 parts the annual net is USD 4435. At 922 it is USD 4440. Those values straddle the requirement.",
        [[804, "This spreads the initial cost evenly over two years without discounting. Positive interest raises the required annual saving."]]),{count:['part','parts','parts/year','parts/yr','parts per year','accepted part','accepted parts','accepted parts per year','accepted parts/year','accepted parts/yr']}),
      decide("A project has zero net present worth at 940 accepted units per year and worth rises strictly with annual accepted output. Both analysts forecast 990. A binding service contract caps starts at 970 per year and at most 95% of starts can be accepted. No rework or outside supply is available. Which conclusion follows for the stated project?", [
          ["The supported output cannot reach the break-even quantity.", "Even the physical upper bound gives fewer than 940 accepted units. The forecast exceeds the feasible range."],
          ["The starts cap exceeds break-even, so positive worth is feasible.", "The threshold applies to accepted units. Rejects consume part of the starts cap."],
          ["The forecast supports positive worth because both analysts agree.", "Agreement does not remove the conflict between the forecast and the service contract."],
        ], 0, "Put the capacity bound and the break-even threshold on the same output basis.", [
          text("The maximum accepted quantity cannot exceed 970 × 0.95 = 921.5 units per year. A whole-unit count could reach at most 921."),
          text("Either bound lies below 940. Since worth increases with accepted output, every feasible output gives negative worth under this model."),
        ],
        "Even 940 accepted units would require more than 989 starts at the stated yield ceiling."),
    ]
  },
] satisfies RecallPair[]
