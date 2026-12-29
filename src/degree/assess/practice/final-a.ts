import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Engineering economics and professional practice · Final A', minutes:160,
  description:'Review economic life, evidence, project timing and public outcomes in fictional engineering decisions. Use only the supplied assumptions. Give USD totals to the nearest dollar or better.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A department owns an alignment bench that could be sold today for 18 000 USD. Keeping it one more year requires 2600 USD of end-year operation and leaves a 13 000 USD sale value. The original cost was 45 000 USD. At an 8% effective annual comparison rate, find the cost at the end of that year of holding the bench instead of selling it today.',
      label:'One-year holding cost (USD)', unit:'', value:9040, abs:0.51,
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
        {text:'All sizes up to 600 because the variable rate is lower.',feedback:'The fixed charge must be recovered through variable savings.'},
        {text:'No size, since breakeven lies beyond capacity.',feedback:'The annual crossing is at 687.5 parts and the forming limit is 600.'},
        {text:'Any size from 688 upward because the fixed charge is then covered.',feedback:'That inequality addresses cost but exceeds the forming capacity.'},
        {text:'Exactly 600 because the fixed cost is then spread over the largest feasible volume.',feedback:'Even at 600 the total cost is 7900 USD against 7200 USD purchased.'},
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
      label:'Net benefit (USD)', unit:'', value:18000, abs:0.51,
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
        {text:'The lower quoted price per dispatched kit.',feedback:'A dispatched kit may never become a usable installed kit.'},
        {text:'Only the installation effort for A.',feedback:'B also needs a route to accepted installation, including any extra starts or replacements.'},
        {text:'A ranking using identical numbers of warehouse shipments.',feedback:'Matching shipments still leaves quality and installation services unequal.'},
        {text:'Cost and schedule for 500 accepted kits installed at school.',feedback:'A common delivered service captures inspection, losses, shipment and installation under the same boundary.'},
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
      prompt:'All tasks use finish-to-start links with no lag and unlimited resources. A takes 3 days and B takes 4 days, both starting as early as day zero. C takes 6 days after A. D takes 2 days after both A and B. E takes 3 days after both C and D. For the earliest possible project finish, find total float of task B.',
      label:'Total float', unit:'day', value:3, abs:0,
      slips:[
        {value:1,feedback:'The difference between initial task durations does not establish the latest allowable finish of B. Trace its path through D.'},
        {value:5,feedback:'D must finish before E. Reserve D’s own two days before finding B’s latest finish.'},
      ],
      hint:'Pass forward to the earliest project completion, then work backward through D to B.',
      solution:[
        {text:'C and D finish at days 9 and 6. E starts at 9 and finishes at 12.',math:String.raw`EF_C=3+6,\qquad EF_D=\max(3,4)+2`},
        {text:'Work backward from E. Its earliest start is day 9, so either predecessor can finish as late as day 9. D needs two days and cannot begin until B is finished. That puts the latest finish of B at day 7.',math:String.raw`LF_D=9,\qquad LS_D=9-2=7,\qquad LF_B=7`},
        {text:'D can start as late as day 7. B must then finish by day 7.',math:String.raw`TF_B=(7-4)-0=3\ \mathrm{days}`},
      ],
      check:'Starting B at day 3 makes the two branches finish together at day 9 without delaying E.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A synthetic tooling charge of 18 000 USD will be paid 30 months from now. The classroom accumulation force is 6% per year continuously compounded. Find present cost today using a 12-month year.',
      label:'Present cost (USD)', unit:'', value:18000*Math.exp(-.06*2.5), abs:0.51,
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
      prompt:'A supplier selection memo omits a failed repeatability check because the device passed after adjustment. The author also owns a financial interest in the supplier. The project charter requires an unconflicted reviewer and disclosure of material test changes. Which action best protects the decision record?',
      correct:0,
      options:[
        {text:'Disclose the interest and send both trials and the change to independent review.',feedback:'The unaltered sequence, changed configuration and disclosed conflict allow an independent decision.'},
        {text:'Disclose the interest but send the reviewer just the adjusted run as final evidence.',feedback:'The failed record and adjustment remain material to reproducibility and the change history.'},
        {text:'Approve on the technical evidence now and disclose the interest after selection.',feedback:'The charter requires an unconflicted review before selection. A later disclosure cannot supply that review.'},
        {text:'Give both trials equal weight in a pooled result without identifying the adjustment.',feedback:'Pooling unlike configurations masks the conditions under which the outcome changed.'},
      ],
      hint:'Separate preservation of evidence, disclosure of interest and authority to approve.',
      solution:[
        {text:'The two trials concern distinct configurations. Label each condition, preserve the observations and document the adjustment.'},
        {text:'Disclose the interest before the decision and obtain the independent review required by the charter, including any agreed repeat tests.'},
      ],
      check:'A passing adjusted trial may inform the revised design. It cannot erase the earlier configuration or establish its own repeatability.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A supplier charges a community exhibit operator 900 USD at signing and another 900 USD at the end of year 1 for equipment access. The supplier returns a 250 USD deposit credit to the operator at the end of year 2. At 6% effective annually, find the net present cost to the exhibit operator.',
      label:'Net present cost (USD)', unit:'', value:900+900/1.06-250/1.06**2, abs:0.51,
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
        {text:'Approve because the pilot exceeded 300 starts.',feedback:'The service criterion counts accepted units after inspection.'},
        {text:'Reject any future revision because the old process failed.',feedback:'A new configuration could perform differently. A failed earlier run does not establish permanent infeasibility.'},
        {text:'Wait for a shift test of accepted output after the change.',feedback:'The existing trial fails on accepted output and does not exercise the revised design.'},
        {text:'Average 330 starts and 290 accepted units to estimate 310 delivered.',feedback:'Starts and accepted outcomes are linked counts with different meanings. Their average is not a service quantity.'},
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
      label:'Annual cost (USD per year)', unit:'', value:(18000-11000/1.1**2+2000/1.1+3300/1.1**2)*.1/(1-1.1**-2), abs:0.51,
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
        {text:'Age 4 because it has the lowest cost for equivalent service.',feedback:'The lowest annual cost is 5200 USD at age 4, below the earlier local minimum.'},
        {text:'Age 2 because the first increase occurs after that age.',feedback:'The later annual cost at age 4 is lower. The sequence has no proven single minimum.'},
        {text:'Age 5 because the longest life spreads the investment furthest.',feedback:'Rising operating costs and declining sale value can outweigh longer capital recovery.'},
        {text:'Age 3 because it is the midpoint of the available lives.',feedback:'The age index itself does not measure equivalent service cost.'},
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
      label:'Change in worth (USD)', unit:'', value:5000*(1-1.08**-3)/.08-12000, abs:0.51,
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
      label:'Value of perfect information (USD)', unit:'', value:1200, abs:0.51,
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
      label:'Year-end cash (USD)', unit:'', value:22800, abs:0.51,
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
      prompt:'Two water-filter designs provide different lifetimes. Design A has lower assigned manufacturing emissions per device. Design B treats twice as many liters at the same certified quality and requires more energy per liter. Which comparison is consistent with the stated service?',
      correct:1,
      options:[
        {text:'Rank only factory emissions per device.',feedback:'The units provide different water volumes and require energy throughout operation.'},
        {text:'Compare life-cycle impacts by category for equal volumes at the required quality.',feedback:'The functional unit matches the service while the inventory includes unequal lives and use-phase energy.'},
        {text:'Rank by total liters treated per device over its service life.',feedback:'Use-phase energy can reverse the manufacturing advantage, depending on the supplied factors.'},
        {text:'Combine kilograms of emissions and liters of water by directly adding their numbers.',feedback:'Those are different quantities. A joint score would require an explicit weighting rule.'},
      ],
      hint:'Choose a functional unit that remains unchanged when the device lifetime changes.',
      solution:[
        {text:'Specify a fixed delivered volume at the required quality and a common study boundary. Determine the devices and energy each route needs.'},
        {text:'Apply the same factors and end-of-life rules. Report climate, water and any other tracked impacts separately unless a defensible weighting scheme is supplied.'},
      ],
      check:'Lower emissions per device alone do not determine emissions per unit of useful treatment.',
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
        {text:'Convert the complement to percent.',math:String.raw`100p_U=100(1-0.05^{1/40})=7.216\%`},
      ],
      check:'The bound is conditional on independent, fully observed, representative trials. An interrupted cycle is not a completed success.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A verified energy-saving rig costs an additional 30 000 USD today. Its only monetary effect is an equal net saving at each of the next five year-ends. At 8% effective annually and zero terminal difference, what annual saving gives zero incremental present worth? Report the threshold to the nearest dollar.',
      label:'Saving threshold (USD per year)', unit:'', value:30000*.08/(1-1.08**-5), abs:0.51,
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
