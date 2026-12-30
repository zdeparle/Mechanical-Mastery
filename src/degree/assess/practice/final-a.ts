import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Engineering economics and professional practice · Final A', minutes:160,
  description:'Review economic life, evidence, project timing and public outcomes in fictional engineering decisions. Use only the supplied assumptions. Give USD totals to the nearest dollar or better.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A department owns an alignment bench that could be sold today for 18 000 USD. Keeping it one more year requires 2600 USD of end-year operation and leaves a 13 000 USD sale value. The original cost was 45 000 USD. At an 8% effective annual comparison rate, find the cost at the end of that year of holding the bench instead of selling it today.',
      label:'One-year holding cost', unit:'USD', value:9040, abs:0.51,
      slips:[
        {value:7600,feedback:'This includes the market-value decline and operation but omits the return forgone on today’s sale proceeds.'},
        {value:4040,feedback:'This counts operation and the return forgone but misses the drop in market value.'},
      ],
      hint:'Place the sale forgone today, the actual later sale and operations at the same end date.',
      solution:[
        {text:'The forgone immediate sale would be worth more at year-end.',math:String.raw`F_{\rm sale\ now}=18000(1.08)=19440`},
        {text:'Add operating expenses and credit the deferred sale.',math:String.raw`C_{\rm hold}=19440+2600-13000=9040\ \mathrm{USD}`},
      ],
      check:'The 45 000 USD acquisition cost does not change with today’s choice. Market value measures what is given up now.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A custom forming process costs 5500 USD per year plus 4 USD per accepted part and has a hard annual capacity of 600 parts. A purchased alternative costs 12 USD per accepted part with no fixed charge. The decision must select one route for the entire order. For which positive whole-part order sizes is forming strictly cheaper and feasible?',
      correct:1,
      options:[
        {text:'Orders from 1 through 600 parts',feedback:'The fixed charge must be recovered through variable savings.'},
        {text:'No positive whole-part orders',feedback:'The annual crossing is at 687.5 parts and the forming limit is 600.'},
        {text:'Orders of 688 parts or more',feedback:'That inequality addresses cost but exceeds the forming capacity.'},
        {text:'Orders of precisely 600 parts',feedback:'Even at 600 the total cost is 7900 USD against 7200 USD purchased.'},
      ],
      hint:'Solve the strict cost inequality, then intersect it with the capacity set.',
      solution:[
        {text:'Eliminate the common per-part term.',math:String.raw`5500+4n<12n\ \Longrightarrow\ n>687.5`},
        {text:'For integer quantity the lower bound is 688 while feasibility requires at most 600. The sets have no overlap.'},
      ],
      check:'A split-order arrangement would be a different decision and would require an explicit mixed-route model.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A fictional public exhibit redesign has a one-year accounting boundary with all flows at year-end. Visitors receive 32 000 USD of measured time benefit before fees. They pay 7000 USD of fees to the city operator. Operator labor and supplies consume 11 000 USD of real resources, and nearby residents incur 3000 USD of disturbance. All parties are within the societal boundary. Find annual net social benefit.',
      label:'Net benefit', unit:'USD', value:18000, abs:0.51,
      slips:[
        {value:25000,feedback:'The city’s receipts are also payments by visitors. Including only the receipt makes a transfer look like an added benefit.'},
        {value:21000,feedback:'Disturbance is a real effect on included residents and belongs in the social ledger.'},
      ],
      hint:'Write a separate ledger for visitors, operator and nearby residents, then add them.',
      solution:[
        {text:'Visitors gain 32 000 minus 7000 and the operator incurs a net expense of 4000.',math:String.raw`B=(32000-7000)+(7000-11000)-3000`},
        {text:'The fee cancels within the declared boundary.',math:String.raw`B=18000\ \mathrm{USD}`},
      ],
      check:'A positive total does not erase the 3000 USD burden on neighbors. Retain the distributional record alongside the total.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'For a simulated carbon inventory, an electric process uses 14 kW·h per start and 80% of starts are accepted. A separate finishing process uses 3 kW·h per accepted unit only. Grid intensity is assigned as 0.30 kg CO₂e per kW·h. Producing the material adds 1.2 kg CO₂e per start with no recycling credit. Find total kg CO₂e per accepted unit to two decimals.',
      label:'Climate impact per accepted unit', unit:'kg CO₂e', value:7.65, abs:0.005,
      slips:[
        {value:6.3,feedback:'This counts only one start for each accepted piece. Include the energy and material used on rejects.'},
        {value:7.875,feedback:'This charges finishing to rejected starts as well. The supplied boundary assigns it only to accepted output.'},
      ],
      hint:'Express each inventory item on the functional unit of one passing piece.',
      solution:[
        {text:'Every passing piece requires 1.25 starts on average.',math:String.raw`G_{\rm starts}=(14(0.30)+1.2)/0.80=6.75`},
        {text:'Finishing contributes once after acceptance.',math:String.raw`G=6.75+3(0.30)=7.65\ \mathrm{kg\ CO_2e}`},
      ],
      check:'For 80 accepted pieces from 100 starts, 540 kg CO₂e arises before acceptance and another 72 kg arises during finishing.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A teaching project compares two delivery proposals. A includes 500 inspected kits installed at the school. B quotes 500 untested kits at the warehouse. Additional inspection, losses and shipment would fall on the school. What should the decision analyst establish before comparing the two totals?',
      correct:3,
      options:[
        {text:'The quoted cost per kit dispatched by each supplier',feedback:'A dispatched kit may never become a usable installed kit.'},
        {text:'The installation time and labor cost under proposal A',feedback:'B also needs a route to accepted installation, including any extra starts or replacements.'},
        {text:'The cost of equal shipment counts at the warehouse',feedback:'Matching shipments still leaves quality and installation services unequal.'},
        {text:'The cost and date for 500 accepted installations at school',feedback:'A common delivered service captures inspection, losses, shipment and installation under the same boundary.'},
      ],
      hint:'Define the quantity a recipient can actually use and the date it must be available.',
      solution:[
        {text:'Write the functional service as 500 accepted and installed kits by the required date.'},
        {text:'For B, estimate the starting quantity needed after rejection, include transport and testing and verify their capacity. Compare only options that deliver the service.'},
      ],
      check:'A low quoted price may survive the adjustment or disappear. The original quotes alone cannot settle the decision.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'With unlimited resources and zero-lag finish-to-start links, A lasts 8 days and B lasts 3 days. Both can start on day zero. C lasts 3 days after both A and B. D lasts 6 days after B alone. E lasts 4 days after both C and D. Find the total float of B if the project must keep its earliest possible finish.',
      label:'Total float', unit:'day', value:2, abs:0,
      slips:[
        {value:5, feedback:'C starts at day eight. Its allowance alone ignores that D also needs B.'},
        {value:8, feedback:'This is the latest time B could finish if it fed C alone. D also needs B, and B itself takes three days.'},
        {value:0, feedback:'B must precede D, but the D branch finishes before the later merge. Measure its spare time.'},
      ],
      hint:'Find the earliest start of E. Work backward through C and D separately and use the earlier deadline for B.',
      solution:[
        {text:'C finishes at day eleven and D at day nine. E can therefore run from day eleven to day fifteen.', math:'ES_E=\\max(\\max(8,3)+3,\\ 3+6)=11'},
        {text:'The latest starts of C and D are days eight and five. B must finish by day five.', math:'TF_B=\\min(11-3,11-6)-3-0=2\\ \\mathrm{days}'},
      ],
      check:'Delay B by two days and both C and D finish on day eleven. A third day of delay moves D and the project finish one day later.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A synthetic tooling charge of 18 000 USD will be paid 30 months from now. The classroom accumulation force is 6% per year continuously compounded. Find present cost today using a 12-month year.',
      label:'Present cost', unit:'USD', value:18000*Math.exp(-.06*2.5), abs:0.51,
      slips:[
        {value:18000/(1.06**2.5),feedback:'The stated 6% is a continuous accumulation force rather than an effective annual rate.'},
        {value:18000/(1+.06*2.5),feedback:'Simple linear accumulation omits compounding. Use the exponential law.'},
      ],
      hint:'Align the time unit of the rate with the delay before applying the continuous factor.',
      solution:[
        {text:'Convert 30 months to 2.5 years.',math:String.raw`18000=P\exp(0.06\cdot2.5)`},
        {text:'Solve for today’s cost.',math:String.raw`P=18000e^{-0.15}=15492.74\ \mathrm{USD}`},
      ],
      check:'Accumulating this amount continuously for 2.5 years restores the stated payment.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A memo claims four passes on revision A. Its author discloses a stake in the supplier and steps aside for independent review. The plan follows each of four units to 50,000 cycles on A. Two reach the target intact. A third fails at 41,000, receives a revision B part, then passes a new full run. The fourth trace ends intact at 49,000 when its logger stops. What correction fits the original endpoint and keeps the material changes visible?',
      correct:0,
      options:[
        {text:'Report two passes, one failure and one incomplete on A. List the B retest separately.',feedback:'The failure occurred under A. The B result belongs to a changed configuration, and the truncated trace leaves the endpoint unknown.'},
        {text:'Report three passes and one incomplete on A. Disclose the replacement beside the pass count.',feedback:'A visible footnote cannot turn a B retest into a successful original-configuration outcome. Keep the A failure in its own cohort.'},
        {text:'Report two passes and two failures on A. Keep the B retest in a separate record.',feedback:'A failed logger leaves an observation incomplete. The trace supplies no evidence that the fourth part itself failed.'},
        {text:'Report two passes and two incomplete trials on A. List both later events in the notes.',feedback:'The third unit failed before the endpoint. Replacing the part after that event cannot make the first failure an incomplete observation.'},
      ],
      hint:'Return to the four original units. For each, ask whether the required endpoint on A was observed, a failure intervened or observation stopped early.',
      solution:[
        {text:'Keep the two full A successes. The failure at 41,000 cycles is a completed adverse outcome on A. The logger stopped 1,000 cycles short on a different unit, leaving its A outcome unknown.'},
        {text:'Correct the memo to two successes, one failure and one incomplete on A. Record the change, replacement and successful B run separately so a reader can see why it falls outside the original claim.'},
      ],
      check:'All four A starts remain accounted for. Even if the fourth unit later proves to have passed, the original A failure prevents four successes.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A supplier charges a community exhibit operator 900 USD at signing and another 900 USD at the end of year 1 for equipment access. The supplier returns a 250 USD deposit credit to the operator at the end of year 2. At 6% effective annually, find the net present cost to the exhibit operator.',
      label:'Net present cost', unit:'USD', value:900+900/1.06-250/1.06**2, abs:0.51,
      slips:[
        {value:1550,feedback:'This adds dated amounts without moving them to one date.'},
        {value:900+900/1.06+250/1.06**2,feedback:'The final refund is a cost reduction. Keep its sign distinct from the two fees.'},
      ],
      hint:'Mark signing as year zero and express the deposit return as a credit.',
      solution:[
        {text:'Use positive numbers for costs to the operator. The two payments raise present cost. The returned deposit is a receipt, so subtract its discounted value. Each item is discounted for the number of years it is outstanding.',math:String.raw`(C_0,C_1,C_2)=(+900,+900,-250)\ \mathrm{USD}`},
        {text:'The signing fee needs no discount. The second fee and refund occur at different dates.',math:String.raw`P_C=900+900/1.06-250/(1.06)^2`},
        {text:'The payment at year 1 adds 849.06 USD and the later credit removes 222.50 USD, giving 1526.56 USD.'},
      ],
      check:'Accumulating the present cost through two years yields the same end-date cost as accumulating each fee separately and applying the refund there.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A proposed project must demonstrate a minimum of 300 accepted units per shift on the final process. Its financial model is favorable. A pilot achieved 330 starts, of which 290 were accepted, before a design change with no later trial. What recommendation is supported by the written rule?',
      correct:2,
      options:[
        {text:'Approve using the 330 starts recorded during the pilot shift.',feedback:'The service criterion counts accepted units after inspection.'},
        {text:'Reject the revision using the 290 accepted units in the pilot.',feedback:'A new configuration could perform differently. A failed earlier run does not establish permanent infeasibility.'},
        {text:'Require a new shift record of accepted units on the revised process.',feedback:'The existing trial fails on accepted output and does not exercise the revised design.'},
        {text:'Approve using 310 units, the mean of starts and acceptances.',feedback:'Starts and accepted outcomes are linked counts with different meanings. Their average is not a service quantity.'},
      ],
      hint:'Separate the mandatory evidence gate from the ranking of options that satisfy it.',
      solution:[
        {text:'Only 290 pieces met acceptance, ten below the required threshold. The subsequent process change lacks representative evidence.'},
        {text:'Preserve the pilot record, assign a qualified reviewer for the next test and rerun the economic comparison with measured yield and resource use.'},
      ],
      check:'The recommendation can be reopened when the specified delivery evidence and corresponding cost ledger are available.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A modular test stand costs 18 000 USD now, requires two end-year service payments of 2000 and 3300 USD respectively, and sells for 11 000 USD immediately after the second payment. At 10% effective annually, find equivalent uniform end-year cost over its two years.',
      label:'Annual cost', unit:'USD/yr', value:(18000-11000/1.1**2+2000/1.1+3300/1.1**2)*.1/(1-1.1**-2), abs:0.51,
      slips:[
        {value:6150,feedback:'This divides undiscounted net spending by two. Include the timing and required return on the initial outlay.'},
        {value:18000+2000/1.1-7700/1.1**2,feedback:'This is present cost at acquisition. Convert it to the equal pair of year-end payments.'},
      ],
      hint:'Move every payment to the end of year 2 and match that value with two equal annual payments.',
      solution:[
        {text:'The net cost at the horizon includes a sale credit.',math:String.raw`F=18000(1.10)^2+2000(1.10)+3300-11000=16280`},
        {text:'The first equivalent payment accumulates for one year and the second arrives at the horizon.',math:String.raw`A(1.10+1)=16280,\qquad A=7752.38\ \mathrm{USD/yr}`},
      ],
      check:'A present-cost calculation gives the same annual amount when both payments are discounted to time zero.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A director wants to choose an economic replacement age by stopping at the first increase in equivalent annual cost. Five feasible ages are listed and all estimates are on the same repeatable service basis. The annual costs in age order are 6100, 5600, 5800, 5200 and 5500 USD. What is the defensible choice?',
      correct:0,
      options:[
        {text:'Age 4',feedback:'The lowest annual cost is 5200 USD at age 4, below the earlier local minimum.'},
        {text:'Age 2',feedback:'The later annual cost at age 4 is lower. The sequence has no proven single minimum.'},
        {text:'Age 5',feedback:'Rising operating costs and declining sale value can outweigh longer capital recovery.'},
        {text:'Age 3',feedback:'The age index itself does not measure equivalent service cost.'},
      ],
      hint:'Check whether any assumption guarantees the costs can only increase after the first rise.',
      solution:[
        {text:'The sequence first falls to 5600 USD at age 2 and then rises. It falls again to 5200 USD at age 4.'},
        {text:'Compare all five feasible choices on the stated criterion. The age-4 minimum is 300 USD lower than the next best, age 5.'},
      ],
      check:'A finite one-time contract ending mid-cycle could give a different ranking from this repeatable-life model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two mutually exclusive training rigs meet identical requirements. The larger costs an extra 12 000 USD at time zero and saves 5000 USD at the end of each of years 1 through 3. There is no terminal difference. Find the signed change in present worth from selecting the larger rig at 8% effective annually.',
      label:'Change in worth', unit:'USD', value:5000*(1-1.08**-3)/.08-12000, abs:0.51,
      slips:[
        {value:-3000,feedback:'Check the direction of the savings and discount each annual receipt. The initial difference is negative.'},
        {value:3000,feedback:'This is the undiscounted excess of savings over cost. Convert the savings to present worth.'},
      ],
      hint:'Express the more expensive design minus the baseline as four signed entries.',
      solution:[
        {text:'Value all three year-end savings.',math:String.raw`P_S=5000[1-(1.08)^{-3}]/0.08=12885.48\ \mathrm{USD}`},
        {text:'Account for the additional purchase cost.',math:String.raw`\Delta PW=12885.48-12000=885.48\ \mathrm{USD}`},
      ],
      check:'The incremental worth is positive at this rate. A larger initial difference could reverse the ranking.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A school must select a workshop layout before class enrollment is known. Estimated annual costs in USD are given for a small and a large cohort. The small-cohort probability is 0.60 and the large-cohort probability is 0.40. With expected cost as criterion, what is the maximum expected saving from learning enrollment perfectly before choosing?',
      math:String.raw`\begin{array}{c|rr}&\text{small}&\text{large}\\\hline A&3000&9000\\B&5000&5500\end{array}`,
      label:'Value of perfect information', unit:'USD', value:1200, abs:0.51,
      slips:[
        {value:200,feedback:'This is the difference between the two fixed choices. Perfect information allows a different layout in each state.'},
        {value:1400,feedback:'That is the expected large-state improvement over always choosing A. The best fixed decision is B.'},
      ],
      hint:'Compare the best single layout with the state-by-state least-cost choices.',
      solution:[
        {text:'Before learning the cohort, expected costs are 5400 for A and 5200 for B.',math:String.raw`C_{\rm informed}=0.60(3000)+0.40(5500)=4000`},
        {text:'Compare to the better fixed plan.',math:String.raw`EVPI=5200-4000=1200\ \mathrm{USD}`},
      ],
      check:'The change relative to always using B occurs only in the small-cohort state, giving 0.60 × 2000 = 1200 USD.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A student forecasts year-5 tooling expenses at actual year-5 prices, including both general inflation and a supplier-specific escalation above inflation. The model discounts those payments using a real rate. Which correction preserves the relative rise in tooling prices?',
      correct:3,
      options:[
        {text:'Remove the supplier-specific escalation and keep the general inflation component.',feedback:'A tooling-specific change affects real resource prices. General inflation is the component needing consistency with the real rate.'},
        {text:'Apply general inflation again to convert the forecast to constant purchasing power.',feedback:'Removing index growth requires division by the price level, not an additional increase.'},
        {text:'Discount the unchanged future-price forecast using a zero rate.',feedback:'This leaves both timing preference and the money-price adjustment unresolved.'},
        {text:'Deflate by the general price index before discounting at the real rate.',feedback:'The supplier’s relative escalation survives the general index correction.'},
      ],
      hint:'Separate the units of purchasing power from the item-specific price change.',
      solution:[
        {text:'Let the forecast amount be C and price-index growth from now to year 5 be G.',math:String.raw`P=(C/G)/(1+r)^5`},
        {text:'Only general index growth is removed from the future money amount. Any relative price shift remains in C/G.'},
      ],
      check:'An equivalent calculation discounts C with a consistent money-rate accumulation factor of G times the real accumulation factor.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Two mutually exclusive public routes have present benefits and present resource costs on the same boundary. Route A has 940 000 USD benefits and 700 000 USD costs. Route B has 1 100 000 USD benefits and 800 000 USD costs. Both pass all nonmonetary requirements. Compute the incremental benefit-to-cost ratio for moving from A to B. Use additional gross benefit divided by additional resource cost.',
      label:'Incremental ratio', unit:'', value:1.6, abs:0.001,
      slips:[
        {value:1.375,feedback:'This is B’s standalone ratio. Compare the differences in the two ledgers.'},
        {value:0.6,feedback:'This divides the change in net benefit by extra cost. Use the stipulated gross-benefit difference.'},
      ],
      hint:'Make a third ledger by subtracting the less costly project from the more costly one.',
      solution:[
        {text:'The upgrade adds 160 000 USD of benefits and 100 000 USD of resource costs.',math:String.raw`\Delta B=1100000-940000,\qquad\Delta C=800000-700000`},
        {text:'Form the ratio of increments.',math:String.raw`\Delta B/\Delta C=160000/100000=1.60`},
      ],
      check:'The net-benefit difference is +60 000 USD, consistent with a ratio above one and a positive extra cost.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A fictional classroom project produces 21 000 USD of annual operating margin before depreciation. A separate year-end equipment sale brings 6000 USD. The year’s deduction is 9000 USD and book value immediately after that deduction is 4000 USD. Apply a 30% immediate tax to margin less depreciation and separately to sale proceeds less book value. Find total after-tax cash received at year-end.',
      label:'Year-end cash', unit:'USD', value:22800, abs:0.51,
      slips:[
        {value:23400,feedback:'This subtracts tax on operations alone. The sale also creates a taxable 2000 USD gain under the stated model.'},
        {value:13800,feedback:'That amount removes depreciation from cash after its tax effect has already been recognized.'},
      ],
      hint:'Keep operating and disposal taxes separate until both cash effects have been determined.',
      solution:[
        {text:'The hypothetical tax consists of two amounts.',math:String.raw`T_{\rm op}=0.30(21000-9000)=3600,\qquad T_s=0.30(6000-4000)=600`},
        {text:'Combine cash margin and gross sale proceeds, then remove both taxes.',math:String.raw`CF=21000+6000-3600-600=22800\ \mathrm{USD}`},
      ],
      check:'The operating cash contribution is 17 400 USD and disposal contributes 5400 USD net.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A teaching filter must deliver exactly 980 L of usable water at specified quality. Each new cartridge processes up to 340 L including a mandatory 20 L initial flush that is discarded. Use whole cartridges and stop on reaching the target. Charge 2.0 kg CO₂e per cartridge installed plus 0.010 kg CO₂e per liter processed, including flushes. Give no credit for unused capacity. Which pair gives total input water and modeled climate burden?',
      correct:1,
      options:[
        {text:'1,040 L and 16.4 kg CO₂e.',feedback:'Three cartridges would supply at most 960 usable liters after their flushes. A fourth must be installed.'},
        {text:'1,060 L and 18.6 kg CO₂e.',feedback:'Four flushes consume 80 L in addition to the delivered water. Cartridge and processing contributions are 8.0 and 10.6 kg CO₂e.'},
        {text:'1,360 L and 21.6 kg CO₂e.',feedback:'That operates all four cartridges to exhaustion. Only the water actually processed on the last cartridge incurs the variable burden.'},
        {text:'1,060 L and 17.8 kg CO₂e.',feedback:'The water total includes flushes, but this climate calculation omits the processing burden on the discarded 80 L.'},
      ],
      hint:'Find usable output per cartridge before rounding the count. Separate full installation charges from the charge per liter actually processed.',
      solution:[
        {text:'The flush reduces usable life to 320 L per cartridge. The fourth cartridge supplies the last 20 usable liters.',math:String.raw`n=\left\lceil\frac{980}{340-20}\right\rceil=4`},
        {text:'The fourth cartridge processes only 40 L including its own flush. Charge all four installations and the actual throughput.',math:String.raw`V=980+4(20)=1060\ \mathrm L,\quad I=4(2.0)+0.010(1060)=18.6\ \mathrm{kg\,CO_2e}`},
      ],
      check:'Three full cartridges process 1,020 L. Adding 40 L through the last one recovers 1,060 L. Subtracting 80 L of flushes leaves exactly the required service.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A teaching test plan calls 40 independent specimens successful if each completes one full cycle without a defined failure. All 40 complete successfully. Under a common failure probability p, use the exact one-sided 95% upper bound defined by the supplied equation. Report the probability as a percentage.',
      math:String.raw`(1-p_U)^{40}=0.05`,
      label:'Upper failure bound', unit:'%', value:100*(1-.05**(1/40)), abs:0.005,
      slips:[
        {value:0,feedback:'The observed fraction is zero, but a nonzero common probability can produce zero observed failures.'},
        {value:100*(1-.95**(1/40)),feedback:'At the upper bound, zero failures is the rare tail event of probability 0.05. Use the specified tail.'},
      ],
      hint:'Use the probability of observing all successes at the proposed upper limit.',
      solution:[
        {text:'Take the positive fortieth root of the success probability.',math:String.raw`1-p_U=0.05^{1/40}`},
        {text:'Convert the complement to percent.',math:'p_U=1-0.05^{1/40}\\approx7.216\\%'},
      ],
      check:'The bound is conditional on independent, fully observed, representative trials. An interrupted cycle is not a completed success.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A verified energy-saving rig costs an additional 30 000 USD today. Its only monetary effect is an equal net saving at each of the next five year-ends. At 8% effective annually and zero terminal difference, what annual saving gives zero incremental present worth? Report the annual threshold in USD/yr, rounded to the nearest whole dollar per year.',
      label:'Saving threshold', unit:'USD/yr', value:30000*.08/(1-1.08**-5), abs:0.51,
      slips:[
        {value:6000,feedback:'This treats all five savings as time-zero receipts. Discount their individual dates.'},
        {value:2400,feedback:'This covers interest on the initial amount alone. The outlay also needs recovery over five years.'},
      ],
      hint:'Write the present worth of five equal end-year savings and set it equal to the incremental investment.',
      solution:[
        {text:'For net saving A, the break-even equation is',math:String.raw`30000=A[1-(1.08)^{-5}]/0.08`},
        {text:'Invert the factor.',math:String.raw`A=30000(0.08)/[1-(1.08)^{-5}]=7513.69\ \mathrm{USD/yr}`},
        {text:'The continuous threshold is between two whole-dollar savings. Test both neighbors using the same present-worth factor. One is insufficient and the other just exceeds the extra investment.',math:String.raw`\Delta PW(7513)\approx-2.77\ \mathrm{USD},\qquad\Delta PW(7514)\approx1.22\ \mathrm{USD}`},
      ],
      check:'If only whole-dollar savings can be specified, 7514 USD is the smallest nonnegative-worth commitment under the supplied assumptions.',
    }},
  ],
} satisfies Assessment
