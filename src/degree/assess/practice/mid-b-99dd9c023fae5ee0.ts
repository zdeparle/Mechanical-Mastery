import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Engineering economics and professional practice · Midterm B', minutes:100,
  description:'Construct a dated ledger for each classroom case. All USD figures and tax rules are hypothetical. Give money totals to the nearest dollar or better and omit any unlisted flows.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A project needs 900 accepted castings this term. Route A costs 12 USD per start with 75% accepted and capacity of 1100 starts. Route B costs 16 USD per start with 90% accepted and capacity of 1050 starts. Use these yields as deterministic planning ratios. No supplemental supply, rework or overtime is available. Which decision respects the requirement?',
      correct:3,
      options:[
        {text:'Select A because it has the lower cost per start.',feedback:'An inexpensive start is useful only if enough starts can produce the required accepted quantity.'},
        {text:'Treat A and B as equal because both have more than 900 start slots.',feedback:'Accepted quantity is lower than start capacity on both routes.'},
        {text:'Reject both routes because neither has 1200 start slots.',feedback:'The required starts depend on route yield. B needs fewer starts than A.'},
        {text:'Retain B alone because it can deliver 900 accepted pieces within capacity.',feedback:'B needs 1000 starts. A would need 1200, exceeding its available 1100.'},
      ],
      hint:'Divide the service quantity by each yield and compare with the corresponding start capacity.',
      solution:[
        {text:'The starting quantities for the two systems differ.',math:String.raw`n_A=900/0.75=1200,\qquad n_B=900/0.90=1000`},
        {text:'A cannot meet the requirement. B fits its 1050-start limit and costs 16 000 USD for the required service.'},
      ],
      check:'A reaches only 825 accepted castings at capacity. A lower cost per accepted unit cannot remove that shortfall.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A synthetic equipment payment schedule quotes a nominal annual accumulation rate of 12% compounded quarterly. Find the annual effective percentage rate equivalent to four quarterly compounding periods.',
      label:'Effective rate', unit:'%', value:100*(1.03**4-1), abs:0.005,
      slips:[
        {value:12,feedback:'The nominal quote is four times the periodic rate. Compounding also credits earlier quarter gains.'},
        {value:100*(Math.exp(.12)-1),feedback:'This would apply continuous compounding. The specified schedule has four discrete periods.'},
      ],
      hint:'Start with one unit of principal. Apply the periodic multiplier once per quarter.',
      solution:[
        {text:'The quarterly rate is 0.12/4 = 0.03.',math:String.raw`F/P=(1+0.12/4)^4=1.12550881`},
        {text:'Remove the original unit of principal.',math:String.raw`100i_{\rm eff}=12.550881\%`},
      ],
      check:'The result is slightly larger than 12% and below the continuous-compounding value for the same nominal quote.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An inspection service is billed at the ends of years 1, 2 and 3. The year-1 invoice is 4000 USD and each later invoice rises by 4% over the previous one. Using an annual effective discount rate of 8%, find the present cost.',
      label:'Present cost (USD)', unit:'', value:4000*(1-(1.04/1.08)**3)/.04, abs:0.51,
      slips:[
        {value:4000*(1-1.08**-3)/.08,feedback:'A uniform series misses the increases on the later invoices.'},
        {value:4000*1.04*(1-(1.04/1.08)**3)/.04,feedback:'The first payment is already given for year 1. The first escalation occurs in year 2.'},
      ],
      hint:'Place the exponents of escalation and discount on the first invoice before forming the series.',
      solution:[
        {text:'The three bills are 4000, 4160 and 4326.40 USD.',math:String.raw`P=\frac{4000}{1.08}\sum_{j=0}^{2}(1.04/1.08)^j`},
        {text:'Evaluate the finite geometric progression.',math:String.raw`P=4000\frac{1-(1.04/1.08)^3}{0.08-0.04}=10704.67\ \mathrm{USD}`},
      ],
      check:'Each discounted term is smaller than the previous one because the discount factor grows faster than the invoices.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A test facility requires constant service indefinitely. Three-year and four-year alternatives can be replaced with identical performance, prices and resale values under a consistent price basis. A common positive rate applies. Which comparison should give the same ranking as a full replacement ledger over 12 years?',
      correct:0,
      options:[
        {text:'Compare equivalent annual costs over each alternative’s own repeatable life.',feedback:'The annual series repeats over the common horizon. The same positive multiplier converts both annual amounts to 12-year worths.'},
        {text:'Divide each undiscounted life-cycle cost by the corresponding life.',feedback:'This loses the timing of purchase, operation and sale at the positive rate.'},
        {text:'Compare present costs of one three-year and one four-year cycle directly.',feedback:'Those costs cover unequal service periods.'},
        {text:'Use first purchase price divided by physical life and ignore later costs.',feedback:'Operating and resale differences can change the annual equivalent.'},
      ],
      hint:'Imagine replacing each repeatable cycle with an equivalent end-of-year payment series.',
      solution:[
        {text:'The three-year alternative repeats four times and the four-year one repeats three times. Both serve 12 years.',math:String.raw`P_{12,j}=A_j\frac{1-(1+i)^{-12}}{i}`},
        {text:'The common factor is positive, so it preserves the cost ranking. Include actual end-of-cycle disposals and omit any unnecessary purchase at year 12.'},
      ],
      check:'The equivalence can fail for a shorter fixed contract with partial final lives or changed replacement conditions.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A mutually exclusive upgrade costs 10 000 USD more now than a baseline. It saves 4000 USD at the end of year 1 and 7700 USD at the end of year 2, after which the alternatives have equal residual values. Find the positive incremental internal rate of return as an annual percentage.',
      label:'Incremental return', unit:'%', value:10, abs:0.005,
      slips:[
        {value:17,feedback:'The undiscounted total gain divided by the initial difference ignores when each receipt arrives.'},
        {value:8.5,feedback:'Spreading the simple gain evenly across two years misses the earlier cash receipt and compound discounting.'},
      ],
      hint:'Set incremental present worth to zero and use the accumulation factor as the unknown.',
      solution:[
        {text:'Compare the extra outlay against the two extra savings on a single date. The required return makes that difference zero. The identical residual values cancel from the incremental comparison.',math:String.raw`0=-10\,000+\frac{4000}{1+i}+\frac{7700}{(1+i)^2}`},
        {text:'Let x = 1 + i and clear denominators.',math:String.raw`10000x^2-4000x-7700=0`},
        {text:'The positive accumulation factor is 1.10. The other root is −0.70 and lies outside the required domain.',math:String.raw`i=1.10-1=0.10`},
      ],
      check:'At 10%, 4000 grown for one more year plus 7700 is 12 100 USD, equal to the two-year value of the added investment.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Parts cost 80 USD each in year-zero purchasing power and are expected to stay at that real price. Quantities are specified separately. Which pair of forecasts and rates is internally consistent when the general price index rises by 3% annually?',
      correct:2,
      options:[
        {text:'Hold price at 80 in every year and discount using the money rate with inflation included.',feedback:'This mixes a constant-price forecast with a rate for payment-year dollars.'},
        {text:'Escalate price by 3% annually and discount using a real rate.',feedback:'This includes inflation in the payments but leaves it out of the accumulation factor.'},
        {text:'Hold price at 80 in constant dollars and discount with the corresponding real rate.',feedback:'Both the quantities valued and the discount factor then refer to year-zero purchasing power.'},
        {text:'Escalate price by 3% and add three percentage points to the money discount rate again.',feedback:'The money rate already includes general inflation under the stated convention.'},
      ],
      hint:'Ask whether both the price forecast and rate include the same price-index growth.',
      solution:[
        {text:'Let r denote the real rate. A consistent money growth factor is 1.03 times the real factor.',math:String.raw`\frac{80(1.03)^t}{[(1.03)(1+r)]^t}=\frac{80}{(1+r)^t}`},
        {text:'The constant-price treatment on the right gives the same worth as the correctly inflated treatment on the left.'},
      ],
      check:'The result assumes a fixed real price per unit. Actual future quantities must still be applied in their own years.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Under an assigned classroom disposal rule, a machine cost 30 000 USD and receives a 4000 USD deduction at each of the first four year-ends. Immediately after the fourth deduction it sells for 11 000 USD. Tax equals 20% of the difference between sale proceeds and book value, with a negative tax credited immediately. Find the net sale receipt excluding the year’s operating flows.',
      label:'Net sale (USD)', unit:'', value:11600, abs:0.51,
      slips:[
        {value:10400,feedback:'The sale is below book value, so the stated symmetric rule gives a credit. Check the tax sign.'},
        {value:8800,feedback:'The hypothetical tax applies to the difference between proceeds and book value, not to gross proceeds.'},
      ],
      hint:'Close the book schedule before comparing sale value with the remaining book amount.',
      solution:[
        {text:'Four deductions leave 14 000 USD of book value.',math:String.raw`B=30000-4(4000)=14000,\qquad T=0.20(11000-14000)=-600`},
        {text:'Subtract the signed tax from the proceeds.',math:String.raw`S_{\rm net}=11000-(-600)=11600\ \mathrm{USD}`},
      ],
      check:'The 600 USD credit follows solely from the supplied classroom rule and immediate use of the disposal loss.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A one-shift print job must supply 560 passing housings. Each start costs 14 USD and exactly 80% pass. Rejected housings can be sold immediately for 2 USD each. A dedicated setup adds 840 USD. The shift has adequate capacity. Find cost per passing housing including the sale credits. Give the price per passing housing to the nearest cent.',
      label:'Cost per passing housing (USD)', unit:'', value:18.5, abs:0.005,
      slips:[
        {value:19,feedback:'This includes setup and gross start cost but omits the sale of rejects.'},
        {value:17,feedback:'This credits rejects but leaves out the setup contribution per passing housing.'},
      ],
      hint:'Count starts and rejects separately, then normalize the net outlay by the useful output.',
      solution:[
        {text:'The shift requires 700 starts and produces 140 rejects.',math:String.raw`C=700(14)+840-140(2)=10360\ \mathrm{USD}`},
        {text:'Divide by accepted output.',math:String.raw`c=10360/560=18.50\ \mathrm{USD}`},
      ],
      check:'The setup adds 1.50 USD per passing piece and scrap recovery subtracts 0.50 USD per passing piece.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A spreadsheet reports a division by zero for a four-year geometric payment series whose escalation and discount are both exactly 6% per year. First payment is 1060 USD at year 1. What is the correct present cost?',
      correct:1,
      options:[
        {text:'0 USD because equal percentages cancel the payments.',feedback:'Equal growth factors cancel each other, leaving a finite discounted cost for every payment.'},
        {text:'4000 USD because each dated payment has a present value of 1000 USD.',feedback:'The first payment discounts to 1000 USD and each later ratio of growth to discount equals one.'},
        {text:'4240 USD because the first annual invoice can be repeated four times without discount.',feedback:'Escalation starts after the first payment. One factor of 1.06 remains in the denominator.'},
        {text:'An unbounded cost because the geometric-series denominator vanishes.',feedback:'There are only four finite terms. Evaluate them directly at the limiting rate.'},
      ],
      hint:'Write the payment and discount exponents for a single general year.',
      solution:[
        {text:'For each year the terms cancel except for one year of discount.',math:String.raw`P_t=1060(1.06)^{t-1}/(1.06)^t=1000`},
        {text:'The four finite terms sum to 4000 USD. The divided-difference formula needs a special case at equal rates.'},
      ],
      check:'At equal rates, an additional fifth payment would add exactly 1000 USD of present cost.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An instrument must operate for five years. Each unit costs 9000 USD when acquired and has a three-year service life. Replace the first at the end of year 3 with no resale credit. The second can be sold after two years of use at the end of the contract for 3000 USD. At 8% effective annually, find present capital cost.',
      label:'Present cost (USD)', unit:'', value:9000+9000/1.08**3-3000/1.08**5, abs:0.51,
      slips:[
        {value:9000+9000/1.08**3,feedback:'This omits the two-year-old unit’s terminal market value.'},
        {value:9000+6000/1.08**3,feedback:'This takes the final credit at year 3. It arrives two years later.'},
      ],
      hint:'Mark both purchase dates and the age of the surviving unit at the horizon.',
      solution:[
        {text:'Purchases occur at 0 and 3. Disposal credit occurs at 5.',math:String.raw`P=9000+\frac{9000}{1.08^3}-\frac{3000}{1.08^5}`},
        {text:'The discounted replacement cost less terminal credit adds 5102.74 USD to the first purchase, for 14 102.74 USD total.'},
      ],
      check:'The final unit still has one potential service year left. Its stated resale accounts for that residual value.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Current annual consumable use costs 5000 USD. The nominal price per unit is projected to rise 8% per year and physical use to fall 5% per year. General inflation is 2% annually. Estimate the year-3 expenditure in year-zero purchasing power, without discounting for time preference.',
      label:'Real year-3 amount (USD)', unit:'', value:5000*(1.08*.95/1.02)**3, abs:0.51,
      slips:[
        {value:5000*(1.08*.95)**3,feedback:'That amount is in year-3 money. Deflate by the general price index.'},
        {value:5000*(1.08/1.02)**3,feedback:'Unit-price escalation is only one contribution. Physical use falls each year.'},
      ],
      hint:'Form the year-3 payment from price and quantity, then remove general price growth.',
      solution:[
        {text:'Nominal invoice growth combines price and usage multipliers.',math:String.raw`C_3=5000(1.08)^3(0.95)^3`},
        {text:'Every year the nominal invoice is multiplied by 1.08 × 0.95 = 1.026. A basket that cost one dollar initially costs 1.02 dollars a year later. Divide those multipliers before comparing purchasing power across years.',math:String.raw`\frac{C_{j+1,0}}{C_{j,0}}=\frac{1.026}{1.02}=1.005882\ldots`},
        {text:'Express the result in constant purchasing power.',math:String.raw`C_{3,0}=C_3/(1.02)^3=5088.76\ \mathrm{USD}`},
      ],
      check:'The net real multiplier per year is just above one. No additional present-worth factor belongs in a year-3 purchasing-power estimate.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A teaching project ties up 6000 USD in additional inventory today and recovers the same nominal amount when it ends in year 3. Inventory has no tax effect or other carrying charge under the supplied model. At 10% effective annually, what positive present cost arises solely from tying up this cash?',
      label:'Present cost (USD)', unit:'', value:6000-6000/1.1**3, abs:0.51,
      slips:[
        {value:0,feedback:'The nominal receipts cancel, but the receipt is three years later than the outlay.'},
        {value:6000/1.1**3,feedback:'That is the present value of recovered cash. Subtract it from the initial investment.'},
      ],
      hint:'Treat the temporary inventory as two cash flows with equal magnitudes and opposite signs at different dates.',
      solution:[
        {text:'Record the full cost at time zero and discount the year-3 recovery.',math:String.raw`P_C=6000-6000/(1.10)^3`},
        {text:'Recovered cash is worth 4507.89 USD today, leaving a present cost of 1492.11 USD.'},
      ],
      check:'At a zero rate this cost would vanish. The inventory is fully recovered in nominal terms.',
    }},
  ],
} satisfies Assessment
