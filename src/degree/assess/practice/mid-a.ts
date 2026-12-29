import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Engineering economics and professional practice · Midterm A', minutes:100,
  description:'Use the stated fictional USD ledgers and compare alternatives at a common service level. Give money totals to the nearest dollar or better. Ignore unlisted costs and taxes.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A campus workshop must deliver 900 accepted guide plates. Under the assigned deterministic yield, 90% of starts pass and rejects have no recovery. Each start costs 7 USD. Using the only available machine also displaces a job worth 1200 USD in net contribution. A 600 USD feasibility study was completed and paid for last month. Find the incremental economic cost of making the plates today.',
      label:'Economic cost (USD)', unit:'', value:8200, abs:0.51,
      slips:[
        {value:7000,feedback:'The machine time has a specified alternative use. Count the displaced net contribution.'},
        {value:8800,feedback:'The study is paid and does not change with the decision. Exclude that historical expenditure.'},
      ],
      hint:'Convert the required accepted output to starts before adding decision-dependent opportunity costs.',
      solution:[
        {text:'Allow for rejects.',math:String.raw`n=900/0.90=1000,\qquad C_{\rm starts}=1000(7)=7000`},
        {text:'Compare what changes if the job goes ahead. The prior study has already been paid under either decision. The displaced job still matters because starting the plates prevents the workshop from earning its net contribution.',math:String.raw`C_{\rm incremental}=C_{\rm new\ starts}+\text{net contribution forgone}`},
        {text:'Include the benefit forgone on the constrained machine.',math:String.raw`C_{\rm make}=7000+1200=8200\ \mathrm{USD}`},
      ],
      check:'Without the displaced job, the incremental cost would fall by 1200 USD. The prior study is unchanged either way.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A bid calls for identical payments every six months. The comparison rate is 10% effective per year with compound accumulation. Which periodic rate makes two successive half-year factors reproduce the annual factor?',
      correct:2,
      options:[
        {text:'5.000%, found by halving the stated annual percentage.',feedback:'Two periods at 5% compound to 10.25% effective annually.'},
        {text:'10.000%, since the comparison rate already includes compounding.',feedback:'That rate covers a full year. Applying it twice would yield 21% annually.'},
        {text:'About 4.881%, found from the square root of 1.10.',feedback:'Two half-year growth factors must multiply to 1.10.'},
        {text:'About 4.766%, found by taking half the natural log of 1.10.',feedback:'That quantity is a continuous rate over a half year. Exponentiate it before treating it as an effective rate.'},
      ],
      hint:'Match the product of period factors, keeping the length of each payment interval visible.',
      solution:[
        {text:'Let j denote the six-month effective rate.',math:String.raw`(1+j)^2=1.10`},
        {text:'Choose the positive accumulation factor.',math:String.raw`j=\sqrt{1.10}-1\approx0.048809`},
      ],
      check:'Discounting a payment two half-years at j gives the same present value as one year at 10%.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A replacement filter contract requires four payments of 1800 USD at the ends of years 3, 4, 5 and 6. At 8% effective annually, find the present cost at year zero.',
      label:'Present cost (USD)', unit:'', value:1800*(1-1.08**-4)/.08/1.08**2, abs:0.51,
      slips:[
        {value:1800*(1-1.08**-4)/.08,feedback:'The ordinary series value lies one period before the first payment. Discount that amount from year 2.'},
        {value:1800*(1-1.08**-4)/.08/1.08**3,feedback:'Discounting the ordinary series by three more periods moves the first payment to year 4.'},
      ],
      hint:'Mark the date of the equivalent value of four ordinary end payments on the time line.',
      solution:[
        {text:'Collapse the four payments to the end of year 2.',math:String.raw`P_2=1800[1-(1.08)^{-4}]/0.08`},
        {text:'Discount two additional years.',math:String.raw`P_0=P_2/(1.08)^2=5111.31\ \mathrm{USD}`},
      ],
      check:'Expanding the expression gives exactly four discounted terms with powers 3 through 6.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A four-year measuring station costs 24 000 USD now. At each year-end it requires 1800 USD in service. It can be sold at the end of year 4 for 4000 USD immediately after the last service payment. At 10% effective annually, find the equivalent uniform end-of-year cost over the four years.',
      label:'Annual cost (USD per year)', unit:'', value:(24000-4000/1.1**4)*.1/(1-1.1**-4)+1800, abs:0.51,
      slips:[
        {value:24000*.1/(1-1.1**-4)+1800,feedback:'The terminal sale lowers the present cost. Include its discounted credit before annualizing.'},
        {value:20000*.1/(1-1.1**-4)+1800,feedback:'The resale arrives in year 4. Subtracting its full amount at time zero overstates that credit.'},
      ],
      hint:'Separate the two dated capital transactions from the already uniform service cost.',
      solution:[
        {text:'Move the resale to the purchase date.',math:String.raw`P_{\rm cap}=24000-4000/(1.10)^4`},
        {text:'Four equal end-of-year capital charges must have the same present cost as the net capital commitment. Sum their discounted values before solving for the annual amount. Service is already a uniform annual expense.',math:String.raw`P_{\rm cap}=A_{\rm cap}\sum_{j=1}^{4}1.10^{-j}=A_{\rm cap}\frac{1-1.10^{-4}}{0.10}`},
        {text:'Convert capital to a four-year end-payment series and add service.',math:String.raw`A=P_{\rm cap}\frac{0.10}{1-(1.10)^{-4}}+1800=8509.42\ \mathrm{USD/yr}`},
      ],
      check:'Discounting the four annual amounts reproduces the purchase plus the four service payments less the discounted sale.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A laboratory must choose one of two mutually exclusive instruments for a one-year assignment. A costs 5000 USD now and returns 6500 USD at year-end. B costs 12 000 USD now and returns 15 000 USD at year-end. Both meet the same service specification, funds are available and the required effective return is 10%. Which recommendation maximizes present worth?',
      correct:1,
      options:[
        {text:'Choose A because 30% exceeds B’s 25%.',feedback:'Standalone percentage return ignores the benefit available from investing the additional 7000 USD.'},
        {text:'Choose B because 8500 USD exceeds 7000 USD grown by 10%.',feedback:'The extra outlay earns more than the required rate and increases present worth.'},
        {text:'Choose A because its initial outlay is smaller.',feedback:'Funds are available and the stated objective includes the end receipt as well as the outlay.'},
        {text:'Treat the projects as equivalent because both exceed 10%.',feedback:'Exceeding the hurdle means positive worth compared with doing nothing. Their worths differ.'},
      ],
      hint:'Subtract A’s dated cash flows from B’s before applying the comparison rate.',
      solution:[
        {text:'The change in present worth is positive.',math:String.raw`\Delta PW=-7000+8500/1.10=727.27\ \mathrm{USD}`},
        {text:'B therefore adds value over A at the stated rate, despite its smaller standalone percentage return.'},
      ],
      check:'At year-end the incremental surplus over the required 7700 USD is 800 USD. Discounting it gives the same ranking.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A classroom model uses a 9% effective annual discount rate for money of the payment year and a general price index rising 2.5% per year. Find the consistent annual real discount rate as a percentage.',
      label:'Real rate', unit:'%', value:100*(1.09/1.025-1), abs:0.005,
      slips:[
        {value:6.5,feedback:'Simple subtraction neglects the product of inflation and real growth. Use growth factors.'},
        {value:11.725,feedback:'Multiplying the factors adds another layer of inflation. Strip the price growth from the money rate.'},
      ],
      hint:'A real accumulation factor times the general price factor gives the money accumulation factor.',
      solution:[
        {text:'Separate general price growth.',math:String.raw`1.09=(1+r)(1.025)`},
        {text:'Solve for the rate in constant purchasing power.',math:String.raw`100r=100(1.09/1.025-1)=6.3415\%`},
      ],
      check:'The positive result is smaller than the nominal money rate, consistent with a rising price index.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Under an assigned classroom model, a machine earns 42 000 USD in end-year receipts and has 18 000 USD in deductible cash expenses. Depreciation for that year is 8000 USD. A 25% tax applies immediately to operating receipts less both expenses and depreciation. Find after-tax operating cash flow before investment or disposal.',
      label:'Operating cash flow (USD)', unit:'', value:20000, abs:0.51,
      slips:[
        {value:12000,feedback:'This is income after the deduction and tax. Depreciation is a noncash deduction and must be added back to obtain cash.'},
        {value:18000,feedback:'This taxes the full cash margin and misses the depreciation deduction.'},
      ],
      hint:'Build the taxable ledger separately from the cash ledger.',
      solution:[
        {text:'The hypothetical taxable income is 16 000 USD.',math:String.raw`T=0.25(42000-18000-8000)=4000`},
        {text:'The 8000 USD deduction affects the classroom tax calculation without requiring a second cash payment. If starting with income after deductions and tax, add the deduction back to obtain operating cash.',math:String.raw`CF=(42\,000-18\,000-8000)(1-0.25)+8000`},
        {text:'Deduct actual cash expenses and tax from receipts.',math:String.raw`CF=42000-18000-4000=20000\ \mathrm{USD}`},
      ],
      check:'The same result is 75% of the 24 000 USD cash margin plus a 2000 USD depreciation tax effect.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A prototype team can machine a part internally or buy it. A shop allocation charges 400 USD per job for building rent that remains unchanged under either choice. The internal job also needs an otherwise idle cutter and an additional 40 USD of consumables. What belongs in the internal incremental ledger from these facts?',
      correct:0,
      options:[
        {text:'The 40 USD of extra consumables alone.',feedback:'Consumables vary with the choice. Rent is common and the cutter has no stated alternative use.'},
        {text:'The full 440 USD because the allocation appears on the internal invoice.',feedback:'An internal allocation can assign fixed expenses without changing the organization’s cash outflow.'},
        {text:'Only the 400 USD rent because the cutter is idle.',feedback:'Idle machine capacity does not supply the extra consumables at zero cost.'},
        {text:'The consumables plus the replacement price of the cutter.',feedback:'The available cutter is already held. No purchase or alternative use is specified.'},
      ],
      hint:'Ask which organization-level resources actually change if the job is bought instead.',
      solution:[
        {text:'The rent is unchanged. The available cutter displaces no work under the given condition.'},
        {text:'Using the cutter consumes 40 USD of additional material, the only stated difference among these entries.'},
      ],
      check:'If the cutter had another profitable use, the displaced contribution would require a separate opportunity-cost entry.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'For the same delivery and warranty, supplier A requires 10 000 USD now. Supplier B requires 4000 USD now plus 7260 USD at the end of year 2. What positive effective annual rate makes their present costs equal?',
      label:'Crossover rate', unit:'%', value:10, abs:0.005,
      slips:[
        {value:21,feedback:'The 21% growth covers two years. Convert to the equivalent annual factor.'},
        {value:10.5,feedback:'This divides the two-year gain evenly without compounding. Each year uses the same multiplicative factor.'},
      ],
      hint:'Cancel the common time-zero amount and compare the deferred payment to the remaining present amount.',
      solution:[
        {text:'The extra 6000 USD paid now replaces 7260 USD in two years.',math:String.raw`6000(1+i)^2=7260`},
        {text:'Select the positive accumulation factor.',math:String.raw`i=\sqrt{7260/6000}-1=0.10`},
        {text:'The root is an effective annual rate. A factor of 1.10 compounds twice to 1.21, matching the ratio of delayed payment to the extra amount paid today.',math:String.raw`i=0.10=10\%\quad\text{per year}`},
      ],
      check:'Discounting 7260 at 10% for two years gives exactly 6000 USD. Adding 4000 restores the first bid.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A rail inspection program costs 1200 USD at the end of year 1. Each of the next three end-year payments is exactly 200 USD higher than the preceding one. At 10% effective annually, find the present cost of all four payments.',
      label:'Present cost (USD)', unit:'', value:1200/1.1+1400/1.1**2+1600/1.1**3+1800/1.1**4, abs:0.51,
      slips:[
        {value:6000,feedback:'This is the undiscounted sum. Each payment arrives at a different end date.'},
        {value:1500*(1-1.1**-4)/.1,feedback:'The arithmetic mean preserves the undiscounted total while moving part of the cost earlier.'},
      ],
      hint:'List the dollar payments explicitly. A fixed increment is an arithmetic progression.',
      solution:[
        {text:'Place the four payments at years 1 through 4.',math:String.raw`C_t=1200+200(t-1),\qquad t=1,2,3,4`},
        {text:'Discount each payment from its own year.',math:String.raw`P=\sum_{t=1}^4 C_t/(1.10)^t=4679.46\ \mathrm{USD}`},
      ],
      check:'Because the larger payments occur later, the present cost falls below the value of a uniform 1500 USD series.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two devices have physical lives of three and five years. The service contract ends in exactly four years with no further use of either device. Replacement prices and market values at every age are given. Which comparison preserves that requirement?',
      correct:3,
      options:[
        {text:'Annualize one complete life of each device and assume perpetual repetition.',feedback:'A finite contract ends partway through both relevant final ownership cycles.'},
        {text:'Compare initial purchases alone on the assumption of later resale.',feedback:'The three-year device needs replacement before the contract ends. Sale amounts also differ.'},
        {text:'Buy each once and include a full-life sale at the end of year 4.',feedback:'One device cannot serve the last year on its first purchase and the other has remaining life.'},
        {text:'Replace as needed and credit resale at actual age in year 4.',feedback:'This ledger delivers equal service and respects the explicit end date.'},
      ],
      hint:'Draw the ownership intervals on the same four-year line.',
      solution:[
        {text:'The three-year device is replaced at year 3 and its successor is one year old at year 4. The five-year device is four years old then.'},
        {text:'Discount the actual transactions and any operations to a common date. Include the first unit’s disposal at year 3 and the two alternative terminal market values at year 4.'},
      ],
      check:'An annual equivalent over the same four-year horizon gives the same ranking as present cost.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Relative to an eligible baseline, a design change costs an additional 5000 USD today and generates an additional 2100 USD at the end of each of the next three years. Both alternatives then end with no residual difference. Find signed incremental present worth at 10% effective annually.',
      label:'Incremental present worth (USD)', unit:'', value:2100*(1-1.1**-3)/.1-5000, abs:0.51,
      slips:[
        {value:1300,feedback:'This uses undiscounted receipts. Apply each dated benefit at the required rate.'},
        {value:2100*(1-1.1**-3)/.1,feedback:'This is the worth of the receipts alone. The extra initial outlay remains.'},
      ],
      hint:'Assign a negative sign to the extra outlay and positive signs to the additional receipts.',
      solution:[
        {text:'Convert the three year-end increments to a common value.',math:String.raw`P_R=2100[1-(1.10)^{-3}]/0.10=5222.39\ \mathrm{USD}`},
        {text:'Deduct the time-zero difference.',math:String.raw`\Delta PW=5222.39-5000=+222.39\ \mathrm{USD}`},
      ],
      check:'The change adds value at this stated rate. The decision would reverse if the extra outlay rose above 5222.39 USD with receipts fixed.',
    }},
  ],
} satisfies Assessment
