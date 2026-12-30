import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Engineering economics and professional practice · Final B', minutes:160,
  description:'Distinguish technical eligibility, costs and distribution of benefits. Resolve the stated classroom cases with the supplied rules and no unlisted flows. Give USD totals to the nearest dollar or better.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'An existing pump could be sold immediately for 2600 USD. Either keep it for two years or buy a replacement now. A present-cost comparison is made from the current owner’s perspective. Which pair of time-zero entries uses the opportunity-cost convention without double counting?',
      correct:2,
      options:[
        {text:'Keeping costs 2600 USD. Replacing costs the purchase price less 2600 USD.',feedback:'Both entries recognize the same difference, exaggerating the effect of today’s potential sale.'},
        {text:'Keeping costs the original price. Replacing costs the full purchase price.',feedback:'The original expenditure cannot be changed by this decision. Its historic amount is not the forgone alternative today.'},
        {text:'Keeping costs 2600 USD. Replacing costs the full purchase price.',feedback:'The current market value is recognized once as a forgone sale under keeping.'},
        {text:'Keeping costs zero. Replacing costs the full purchase price.',feedback:'This omits the cash that could be obtained by selling the existing pump now.'},
      ],
      hint:'Check the time-zero cost difference between keeping and buying against the net cash actually needed to replace today.',
      solution:[
        {text:'With new purchase cost C, the opportunity-cost convention gives',math:String.raw`C_{\rm replace}-C_{\rm keep}=C-2600`},
        {text:'An equivalent cash convention enters zero for keeping and C minus 2600 for replacing. Both must produce the same incremental outlay.'},
      ],
      check:'Future operating and end-sale differences still belong at the dates when they occur.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A maker space chooses a small or large workbench lot before demand is known. Payoff in USD for small is 4000 under low demand and 3000 under high. For large it is 1000 under low and 7000 under high. Prior demand probabilities are equal. A survey predicts low or high correctly with probability 0.80 in either state. How much does the survey increase expected payoff before its price is deducted? Optimize the lot choice with and without the forecast.',
      label:'Value of sample information', unit:'USD', value:800, abs:0.51,
      slips:[
        {value:1500,feedback:'That is the gain with perfect demand knowledge. This survey still misclassifies one fifth of either state.'},
        {value:4800,feedback:'This is expected payoff using the signal. Subtract the best expected payoff available without it.'},
      ],
      hint:'Compute the best fixed expected payoff. Then compare decisions conditional on each possible survey result.',
      solution:[
        {text:'The chance of a low forecast is the sum of two paths, a correct call under low demand and an error under high demand. Divide the first path probability by their sum. Equal priors and symmetric accuracy give the same result for a high forecast.',math:String.raw`P(L_s)=0.5(0.8)+0.5(0.2)=0.5,\qquad P(L\mid L_s)=0.4/0.5=0.8`},
        {text:'Without information the small lot yields 3500 and the large 4000. Symmetry gives equal signal probabilities and 80% posterior accuracy.',math:String.raw`E(S\mid L)=0.8(4000)+0.2(3000)=3800,\quad E(B\mid L)=2200`},
        {text:'For a high signal the large lot yields 5800 compared with 3200 for small. Average the better conditional payoffs and remove the best fixed payoff.',math:String.raw`EVSI=0.5(3800+5800)-4000=800\ \mathrm{USD}`},
      ],
      check:'Perfect information would yield 5500 USD before its price. The imperfect signal’s value of 800 USD is below the perfect value of 1500 USD.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A lab can make 300 accepted spacers internally for 5 USD per passing piece plus one setup of 300 USD. It would displace a job with 1900 USD receipts and 1100 USD avoidable cash expenses. Buying inspected spacers costs 9 USD each delivered and permits the other job. All outputs and timing otherwise match. Find signed economic saving from making, defined as buy cost minus internal economic cost.',
      label:'Saving from making', unit:'USD', value:100, abs:0.51,
      slips:[
        {value:900,feedback:'That amount ignores the net contribution of the job displaced by internal production.'},
        {value:-1000,feedback:'This counts the full displaced revenue. The displaced job would also have required 1100 USD of cash expenses.'},
      ],
      hint:'Value the other job by its incremental contribution, then include that forgone contribution on the internal side.',
      solution:[
        {text:'The opportunity cost is 1900 − 1100 = 800 USD.',math:String.raw`C_{\rm make}=300(5)+300+800=2600`},
        {text:'The delivered order costs 2700 USD.',math:String.raw`S=300(9)-2600=+100\ \mathrm{USD}`},
      ],
      check:'A 100 USD increase in setup cost would erase this advantage, holding the opportunity and delivery assumptions fixed.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A community lighting demonstration uses 48 000 USD of construction resources now. A regional agency transfers 18 000 USD to the city to help fund them. Visitors receive measured benefits worth 22 000 USD each year for three years and maintenance consumes 4000 USD each year. Visitors, the city and the agency are all inside the social boundary. All annual flows are at year-end. Find net social present worth at 5% effective annually.',
      label:'Net social worth', unit:'USD', value:18000*(1-1.05**-3)/.05-48000, abs:0.51,
      slips:[
        {value:18000*(1-1.05**-3)/.05-30000,feedback:'The grant lowers the city outlay but is paid by another included party. There is no corresponding construction resource saving.'},
        {value:6000,feedback:'This totals three years at face value. Discount each year-end net benefit.'},
      ],
      hint:'Cancel transfers within the stated boundary and value the resource and service entries at the decision date.',
      solution:[
        {text:'Enter the grant once as an agency payment and once as a city receipt. They cancel when adding the accounts. The grant still matters to the city, but it does not reduce the resources needed for construction.',math:String.raw`C_{0,\rm social}=48\,000+18\,000-18\,000=48\,000\ \mathrm{USD}`},
        {text:'Net recurring social benefit is 18 000 USD per year. The construction burden remains 48 000 USD.',math:String.raw`PW=-48000+18000[1-(1.05)^{-3}]/0.05`},
        {text:'The three-year benefit series is worth about 49 018.46 USD, leaving approximately 1018.46 USD of net social worth.'},
      ],
      check:'The city’s own budget ledger would record the grant separately. The social result does not determine how costs and benefits are distributed.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two acceptable classroom filtration options have measured inventory indicators per identical service unit. A requires 2 kg CO₂e and 70 L of water. B requires 3 kg CO₂e and 40 L. No weighting or priority rule is specified. What conclusion follows?',
      correct:0,
      options:[
        {text:'Leave the ranking open given the opposing indicator results.',feedback:'Ranking these opposing differences needs an explicit preference, limit or decision rule.'},
        {text:'Prefer A by giving priority to the first reported indicator.',feedback:'The order of indicators is not a weighting rule.'},
        {text:'Prefer B by adding the two reported numbers for each filter.',feedback:'Adding liters and kilograms of CO₂e without a common scoring rule has no assigned meaning.'},
        {text:'Report a tie by counting which filter leads in each category.',feedback:'A one-category lead says nothing about the value placed on the other difference.'},
      ],
      hint:'Check each indicator independently with lower consumption preferred for that category.',
      solution:[
        {text:'A saves 1 kg CO₂e per service relative to B. B saves 30 L of water relative to A.'},
        {text:'Retain both measures and ask the decision authority to apply a documented priority, constraint or weighting method.'},
      ],
      check:'Changing the unit of water from liters to cubic meters should not silently reverse an overall ranking.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'At a stated classroom effective annual rate of 10%, compare two payment plans for the same instrument. Plan A costs 7500 USD now. Plan B costs 2000 USD now, 2200 USD at the end of year 1 and a final amount at the end of year 2. Find the year-2 payment that makes the plans equivalent.',
      label:'Final payment', unit:'USD', value:4235, abs:0.51,
      slips:[
        {value:3500,feedback:'This is the portion of present cost available for the last payment. Accumulate it to year 2.'},
        {value:3300,feedback:'This subtracts dated nominal payments without adjusting their timing.'},
      ],
      hint:'Bring the first two payments to today and carry the remaining present value to the final date.',
      solution:[
        {text:'After the first two payments, B has consumed 4000 USD of present cost.',math:String.raw`P_{\rm final}=7500-2000-2200/1.10=3500`},
        {text:'Accumulate for two years.',math:String.raw`F=3500(1.10)^2=4235\ \mathrm{USD}`},
      ],
      check:'At the horizon both plans cost 9075 USD after accumulating the earlier payments.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A project begins with independent tasks A and B of 3 and 5 days. A single specialist must do both without interruption or overlap. C takes 5 days after A and D takes 1 day after B, each with a separate team. A final two-day review starts only after both C and D finish. All links are finish-to-start with no lag. Find the minimum project duration.',
      label:'Minimum duration', unit:'day', value:11, abs:0,
      slips:[
        {value:15,feedback:'That is the duration with B first. Try releasing the longer downstream task earlier.'},
        {value:10,feedback:'That finish assumes A and B start together, which would double-book their shared specialist.'},
      ],
      hint:'Evaluate both specialist orders and start each successor as soon as its predecessor finishes.',
      solution:[
        {text:'With A first, A ends at day 3 and B at day 8. C and D end at days 8 and 9.',math:String.raw`T_{AB}=\max(3+5,3+5+1)+2=11`},
        {text:'With B first the long C branch ends at 13.',math:String.raw`T_{BA}=\max(5+1,5+3+5)+2=15`},
      ],
      check:'The two possible orders give 11 and 15 days. Starting with A releases C early enough to finish in 11 days. Deliberate waiting cannot advance either finish.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A maintenance plan has six equal payments at the beginnings of operating years 3 through 8. Let time zero be the beginning of year 1. At which date is the ordinary end-payment annuity present-worth factor located for those six payments?',
      correct:3,
      options:[
        {text:'Time 0',feedback:'The factor location is set by the actual payment dates. There are no payments at time 1.'},
        {text:'Time 2',feedback:'That is the first payment date. The ordinary factor lies one period earlier.'},
        {text:'Time 3',feedback:'The beginning of year 3 is two years after time zero. The ordinary series equivalent is earlier still.'},
        {text:'Time 1',feedback:'The beginning-of-year dates correspond to times 2 through 7. The ordinary series factor is one period before them.'},
      ],
      hint:'Write the actual time indices of the first and last payments.',
      solution:[
        {text:'The payments occur at 2, 3, 4, 5, 6 and 7.',math:String.raw`P_1=A\sum_{k=1}^{6}(1+i)^{-k}`},
        {text:'Discount the factor value one additional period to obtain time-zero present cost.'},
      ],
      check:'The expanded time-zero expression starts with the power −2 and ends with −7.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'A fictional qualification study will observe independent specimens under a fixed protocol. Under a common failure probability of 2%, the review requires that the probability of zero observed failures be at most 5%. Find the smallest whole number of fully observed specimens meeting that planning criterion.',
      math:String.raw`P(0\ \text{failures}\mid p=0.02)=(1-0.02)^n`,
      label:'Required specimens', unit:'', value:149, abs:0,
      slips:[
        {value:148,feedback:'The continuous solution lies above 148. Round upward and verify the inequality at both adjacent integers.'},
        {value:150,feedback:'This conservative approximation meets the criterion. Check whether one fewer specimen also qualifies.'},
      ],
      hint:'Solve a one-sided inequality and remember that the log of 0.98 is negative.',
      solution:[
        {text:'As the number of independent specimens rises, the chance of seeing no failures decreases. Solve for where that probability first crosses the planning limit. The probability here is conditional on the assigned 2% rate.',math:String.raw`0.98^n\le0.05\quad\Longrightarrow\quad n\ln(0.98)\le\ln(0.05)`},
        {text:'Taking logs reverses the inequality when dividing by the negative factor.',math:String.raw`n\ge\ln(0.05)/\ln(0.98)=148.284`},
        {text:'Select the smallest qualifying integer.',math:String.raw`0.98^{148}\approx0.0503,\qquad0.98^{149}\approx0.0493`},
      ],
      check:'An incomplete test is not an observed success under this model. Changes in sampling or test conditions would affect the interpretation.',
    },{count:['specimen','specimens','trial','trials']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'A municipal workshop must file a recommendation on a new noise enclosure. The best modeled annual cost belongs to a version whose acoustic result is based on a different fan configuration. The charter requires a witnessed final-configuration noise check and names an independent facilities panel as decision authority. What should the report recommend?',
      correct:1,
      options:[
        {text:'Approve the lowest annual cost and update its acoustic result later.',feedback:'An unverified mandatory performance requirement remains open. Cost ranking cannot supply the witnessed check.'},
        {text:'Give the panel a provisional ranking pending a witnessed check of the new fan.',feedback:'This keeps the evidence gap visible and routes authorization through the named decision authority.'},
        {text:'Set the cost analysis aside as unrelated to the new fan’s noise.',feedback:'Useful economic evidence can remain identified as provisional while the technical question is tested.'},
        {text:'Use the earlier acoustic number as a conservative bound for the new fan.',feedback:'There is no evidence that the old fan bounds the revised sound output.'},
      ],
      hint:'Identify the missing mandatory evidence and who has authority to act on it.',
      solution:[
        {text:'The previous acoustic result applies to another configuration. Record that limitation, identify who experiences the noise and retain the underlying measurement.'},
        {text:'Arrange the specified comparison on the current design, reconcile cost effects and send the evidence to the facilities panel before any selection is treated as final.'},
      ],
      check:'The report should state which result would reopen, change or close the provisional recommendation.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A repeatable four-year service alternative has a present life-cycle cost of 21 000 USD after all sale credits, measured at the start of each cycle. At 6% effective annually, find the present cost for exactly twelve years of identical service using successive replacements. No transaction is needed after service ends.',
      label:'Twelve-year cost', unit:'USD', value:21000*(1+1.06**-4+1.06**-8), abs:0.51,
      slips:[
        {value:63000,feedback:'Each cycle has the same cost at its own start. Move the later two equivalents to today.'},
        {value:21000*(1+1.06**-4+1.06**-8+1.06**-12),feedback:'A fourth cycle would begin at the end of the required service. No year-12 replacement is needed.'},
      ],
      hint:'List the times at which the three complete cycles begin.',
      solution:[
        {text:'Each cycle cost already includes its own sale credit.',math:String.raw`P_{12}=21000[1+(1.06)^{-4}+(1.06)^{-8}]`},
        {text:'The purchase cycles begin at times 0, 4 and 8. Their combined present cost is approximately 50 810 USD.'},
      ],
      check:'A check is to annualize 21 000 USD for four years and discount that level amount over twelve years.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'The current market value of a calibration machine is 12 000 USD. At 10% effective annually, possible sale values after years 1, 2 and 3 are 9700, 7100 and 5000 USD. Operating costs at the corresponding year-ends are 1300, 1600 and 2700 USD. Using today’s value as the initial opportunity cost and crediting the sale at retirement, find the minimum equivalent annual cost over all three holding periods.',
      label:'Minimum annual cost', unit:'USD/yr', value:4800, abs:0.51,
      slips:[
        {value:(12000-7100/1.1**2+1300/1.1+1600/1.1**2)*.1/(1-1.1**-2),feedback:'This is the two-year equivalent. Compare it with both other feasible ages.'},
        {value:(12000-5000/1.1**3+1300/1.1+1600/1.1**2+2700/1.1**3)*.1/(1-1.1**-3),feedback:'This is the three-year equivalent. A shorter life can have a lower annual cost.'},
      ],
      hint:'For each life include operations only through that retirement age. Convert the resulting present cost to a uniform annual amount.',
      solution:[
        {text:'Use sale value S and operating cost O on a common horizon n.',math:String.raw`A_n=\frac{12000+\sum_{j=1}^n O_j(1.1)^{-j}-S_n(1.1)^{-n}}{\sum_{j=1}^n(1.1)^{-j}}`},
        {text:'For example, keeping the machine for two years incurs both operating charges but only the second sale credit. Move these amounts to the end of year two and equate them to two end-of-year payments A₂.',math:String.raw`A_2(1.10+1)=12\,000(1.10)^2+1300(1.10)+1600-7100=10\,450`},
        {text:'The one-, two- and three-year equivalents are 4800, 4976.19 and 5137.46 USD per year. The minimum occurs at one year.'},
      ],
      check:'The one-year ledger independently gives 12 000 × 1.10 + 1300 − 9700 = 4800 USD at year-end.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A fictional upgrade has signed incremental cash flows of −100, +230 and −132 thousand USD at years 0, 1 and 2. A reviewer reports a 20% return and proposes approval at a 15% required rate. What does the actual dated comparison show?',
      correct:0,
      options:[
        {text:'Roots at 10% and 20%, with positive worth at 15%.',feedback:'The two sign changes permit two roots. The worth at the specified rate determines the monetary comparison.'},
        {text:'One root at 20%, with positive worth below that rate.',feedback:'At a zero rate the three amounts sum to −2 thousand USD. A lower root also exists.'},
        {text:'One root at 10%, with negative worth at 15%.',feedback:'The quadratic has two admissible roots and worth can be positive between them.'},
        {text:'A final outflow that leaves present worth undefined at 15%.',feedback:'All three dated cash flows can be discounted normally at 15%.'},
      ],
      hint:'Clear denominators using x = 1 + i and factor the resulting quadratic. Then check the required rate itself.',
      solution:[
        {text:'The zero-worth equation has two roots.',math:String.raw`100x^2-230x+132=100(x-1.1)(x-1.2)=0`},
        {text:'Evaluate the original ledger at the chosen rate in thousands of USD.',math:String.raw`PW=-100+230/1.15-132/1.15^2\approx+0.189`},
      ],
      check:'The positive worth at 15% is small. Selecting one of the two reported roots as the sole decision rule would be unreliable.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Two public plans have equal timing. The more costly plan adds 140 000 USD of present resource cost. It also adds 105 000 USD of measured access benefit and reduces a separately measured adverse effect by 12 000 USD in present terms. Another distinct benefit has not yet been valued. What minimum additional present benefit would make the upgrade’s incremental net benefit relative to the cheaper plan nonnegative?',
      label:'Threshold benefit', unit:'USD', value:23000, abs:0.51,
      slips:[
        {value:35000,feedback:'This excludes the measured reduction in an adverse effect. Avoided harm is a benefit on the supplied boundary.'},
        {value:47000,feedback:'The adverse effect falls under the upgrade. Counting its reduction as a harm reverses the sign.'},
      ],
      hint:'Write the change in net benefit and solve for the unknown benefit at equality.',
      solution:[
        {text:'Count an avoided adverse effect as a benefit of switching plans. The avoided effect is already measured separately from improved access. Both reduce the amount the remaining benefit must cover.',math:String.raw`\Delta B_{\rm known}=105\,000+12\,000=117\,000\ \mathrm{USD}`},
        {text:'Apply the sign of each change.',math:String.raw`\Delta NB=105000+12000+B-140000`},
        {text:'Set the increment to zero.',math:String.raw`B_{\min}=140000-105000-12000=23000\ \mathrm{USD}`},
      ],
      check:'The threshold states what the unresolved effect must be worth. It does not establish that the effect reaches this value.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A repair at year 4 is estimated at 12 000 USD in year-zero purchasing power. Its real cost stays fixed. The general price index rises 3% per year and the effective annual money discount rate is 8.15%. Find year-zero present cost.',
      label:'Present cost', unit:'USD', value:12000/(1.05**4), abs:0.51,
      slips:[
        {value:12000/1.0815**4,feedback:'The amount is expressed in constant purchasing power. A money rate alone would apply extra deflation.'},
        {value:12000/1.0515**4,feedback:'Subtracting percentage rates gives only an approximation. Use the ratio of accumulation factors.'},
      ],
      hint:'Match the price basis to the rate by deflating the money growth factor or inflating the repair amount.',
      solution:[
        {text:'The consistent real growth factor is 1.05.',math:String.raw`1+r=1.0815/1.03=1.05`},
        {text:'Discount the real amount four years.',math:String.raw`P=12000/(1.05)^4=9872.43\ \mathrm{USD}`},
      ],
      check:'Inflating 12 000 by 1.03⁴ and discounting by 1.0815⁴ gives the same answer.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A review needs both documentation and validation complete. From elapsed day zero the baseline documentation takes 15 days. Validation lasts 5 days and can start only after both prototype delivery at day 7 and fixture release at day 8. A proposal shortens documentation to 10 days but moves fixture release to day 13. Nothing else changes. With immediate starts when eligible and no further lags or conflicts, how does the earliest review change?',
      correct:3,
      options:[
        {text:'It moves five days earlier, to day 10.',feedback:'This takes the documentation finish alone. Validation has yet to start at day 10 under the proposal.'},
        {text:'It moves two days earlier, to day 13.',feedback:'Day 13 is the old validation finish and the new fixture release. The changed plan still needs all five validation days after that release.'},
        {text:'It moves five days later, to day 20.',feedback:'The fixture release slips five days, but validation had two days of float before the baseline review. Only part of the slip reaches the milestone.'},
        {text:'It moves three days later, to day 18.',feedback:'Documentation controls the baseline review at day 15. Validation controls the revised review at day 18.'},
      ],
      hint:'Compute the start of validation before the review date. Each milestone waits for the later of its two predecessors.',
      solution:[
        {text:'The original fixture becomes available after the prototype. Validation therefore finishes on day 13, with two days left until documentation finishes.',math:String.raw`t_0=\max(15,\max(7,8)+5)=15`},
        {text:'In the proposal, documentation finishes before the fixture is available. Validation now determines the review.',math:String.raw`t_1=\max(10,\max(7,13)+5)=18`},
        {text:'The net change is a delay of three days, even though one work package takes five fewer days.'},
      ],
      check:'The five-day fixture slip first consumes two days of validation float. The remaining three days move the review.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At the end of year 2 a training asset is sold immediately after its second annual depreciation deduction. Its basis was 18 000 USD and straight-line deductions reduce the book amount to 3000 USD over five years. Sale proceeds are 14 000 USD. Under a hypothetical immediate 25% tax on the excess of sale over book, find the net disposal cash flow at year 2.',
      label:'Net disposal proceeds', unit:'USD', value:13500, abs:0.51,
      slips:[
        {value:14000,feedback:'Sale is below original cost but above the remaining book amount. Check the taxable gain under the assigned rule.'},
        {value:10500,feedback:'This taxes gross sale proceeds rather than the excess over book value.'},
      ],
      hint:'Find annual depreciation from the depreciable amount, then close the second year’s book schedule.',
      solution:[
        {text:'The yearly deduction is 3000 USD.',math:String.raw`D=(18000-3000)/5=3000,\quad B_2=18000-2D=12000`},
        {text:'Tax the 2000 USD gain.',math:String.raw`S_{\rm net}=14000-0.25(14000-12000)=13500\ \mathrm{USD}`},
      ],
      check:'Of the proceeds, 12 000 USD recovers book value and 1500 USD of gain remains after the assigned tax.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Before paying for a supplier study, a reviewer calculates a negative expected value of sample information under a payoff-maximizing model. The prior and signal probabilities are coherent, all original decisions remain available and the team can ignore the study. Which audit is most appropriate?',
      correct:2,
      options:[
        {text:'Retain the negative gross value as the effect of signal uncertainty.',feedback:'A decision maker can ignore the signal and recover the original payoff before paying any study price.'},
        {text:'Assign a different decision to each signal and recalculate gross value.',feedback:'Different signals can rationally lead to the same optimal action. Mandatory changes would alter the decision set.'},
        {text:'Optimize the decision under each signal and recalculate gross value.',feedback:'Holding the prior-optimal action under all signals supplies a feasible lower bound on the informed payoff.'},
        {text:'Substitute perfect signals for the study outcomes and recalculate gross value.',feedback:'This changes the value being estimated and usually overstates what the study can supply.'},
      ],
      hint:'Consider what happens if the decision maker observes the signal and still uses the original best decision.',
      solution:[
        {text:'For the prior-optimal action a, conditional optimization is at least as good in expectation.',math:String.raw`E[\max_b E(U_b\mid S)]\ge E[E(U_a\mid S)]=E(U_a)`},
        {text:'Gross information value is therefore nonnegative under the given assumptions. A separately priced study can have negative net value.'},
      ],
      check:'If decisions were forced to change or actions disappeared after the signal, the feasible-set assumption would need revision.',
    }},
    {week:'11',task:discrete({
      kind:'number',
      prompt:'A reusable teaching stencil has an assigned production impact of 36 kg CO₂e and incurs 0.70 kg CO₂e of cleaning and handling for each delivered pattern, including the first. Disposable stencils incur 2.50 kg CO₂e per pattern. Under an equal quality, no-loss model, after how many whole patterns does reuse first have strictly lower cumulative impact?',
      label:'Minimum patterns', unit:'', value:21, abs:0,
      slips:[
        {value:20,feedback:'At twenty patterns the two totals are equal. The question requires a strict improvement.'},
        {value:15,feedback:'The reusable route still incurs cleaning and handling on each pattern. Compare the difference of recurring impacts.'},
      ],
      hint:'Compare both complete cumulative inventories for the same integer number of delivered patterns.',
      solution:[
        {text:'Each reusable pattern avoids 2.50 kg CO₂e of disposable impact and adds 0.70 kg CO₂e of cleaning. The resulting advantage must exceed the one-time 36 kg CO₂e cost of producing the reusable stencil.',math:String.raw`\text{advantage per pattern}=2.50-0.70=1.80\ \mathrm{kg\ CO_2e}`},
        {text:'Write the strict inequality.',math:String.raw`36+0.70n<2.50n\quad\Longrightarrow\quad n>20`},
        {text:'The first qualifying whole count is 21. At this count the reusable total is 50.7 kg CO₂e and the disposable total is 52.5 kg CO₂e.'},
      ],
      check:'At exactly 20 patterns both totals are 50 kg CO₂e. Loss, replacement or a different cleaning demand would move the threshold.',
    },{count:['pattern','patterns','use','uses']})},
    {week:'14',task:{
      kind:'number',
      prompt:'A tested ventilation retrofit saves 3.2 kW during verified active hours. Purchased energy is valued at an assigned 0.15 USD per kW·h and added annual service costs 480 USD. The approved annual equivalent capital cost is 1200 USD. Assume constant prices, no other changes and technically eligible performance. Find the annual active hours at which annual savings just cover all added costs.',
      label:'Active time in one year', unit:'h', value:3500, abs:0, context:'specified limit',
      limitFeedback:{
        below:"These operating hours save too little to cover both annual costs. Value the energy saved in one active hour, then multiply by your hours.",
        above:"The retrofit breaks even sooner. Add both annual costs, then divide by the value saved in one verified hour of operation."
      },
      slips:[
        {value:2500,feedback:'This covers capital alone. Include the added annual service cost.'},
        {value:1500,feedback:'The annual service expense increases the required saving. It cannot be subtracted from the capital charge.'},
      ],
      hint:'Convert the measured power difference into dollars saved per active hour. Then set annual net benefit to zero.',
      solution:[
        {text:'Each active hour avoids 3.2 kW·h at 0.15 USD per kW·h.',math:String.raw`0.48h-480-1200=0`},
        {text:'Solve for verified duty.',math:String.raw`h=\frac{1680\ \mathrm{USD}}{0.48\ \mathrm{USD/h}}=3500\ \mathrm h\ \text{in one year}`},
      ],
      check:'At the crossing, annual energy savings total 11 200 kW·h and their assigned value is 1680 USD. The decision depends on actual duty.',
    }},
  ],
} satisfies Assessment
