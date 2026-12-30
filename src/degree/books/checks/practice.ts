import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "shigley",
    "section": "1–7",
    "page": 13,
    "end": 13,
    "viewer": 34,
    "focus": "Find the economic reason for specifying standard stock before placing an order. Once the pins are on the shelf, what does the shop give up by using them?",
    "ask": "A fixture order needs 60 standard pins. A shop holds 40 bought last year for 9 dollars each, all resalable today for 5 dollars each net. New pins cost 8 dollars each. With identical service and no other costs, what incremental cost should be charged to the order if it uses the inventory first?",
    "explain": "The 40 pins consume a resale opportunity worth 200 dollars. Buying the remaining 20 costs 160 dollars, for a total of 360 dollars. Last year’s purchase stays the same whether or not the order proceeds."
  },
  {
    "week": "02",
    "book": "stewart",
    "section": "3.8",
    "page": 243,
    "end": 244,
    "viewer": 278,
    "focus": "Carry each quote through its own compounding convention. A comparison of stated rates alone can obscure a small difference in cost.",
    "ask": "A tooling supplier defers a 15,000 dollar payment for one year at a continuously compounded rate of 5.8%. An alternative contract charges exactly 6% effective for the same deferral. In this simplified comparison with no fees, which payment is smaller and by how much?",
    "explain": "The continuous contract requires 15,000 times exp(0.058), about 15,895.72 dollars. The effective-rate contract requires 15,900 dollars. Continuous compounding wins here by about 4.28 dollars."
  },
  {
    "week": "03",
    "book": "stewart",
    "section": "11.2",
    "page": 742,
    "end": 742,
    "viewer": 777,
    "focus": "Read the finite partial sum before passing to an infinite series. Choose the first discounted payment as the leading term.",
    "ask": "A coating line avoids a fee of 1464.10 dollars at each of the ends of years 2, 3 and 4 only. At 10% effective annual discount, how large a single fee today would exactly use up those savings?",
    "explain": "The first present value is 1464.10/1.10² = 1210 dollars. Each later term is divided by 1.10, giving 1100 and 1000 dollars. The equivalent fee today is 3310 dollars."
  },
  {
    "week": "04",
    "book": "moran",
    "section": "7.7.2",
    "page": 255,
    "end": 255,
    "viewer": 269,
    "focus": "Identify the annualized capital and fuel costs in the exchanger comparison. Then use this week’s cash-flow method to include a resale receipt at the end of a finite contract.",
    "ask": "An exchanger costs 11,000 dollars now. Fuel costs 2100 dollars at each of two year ends. The exchanger sells for 3630 dollars at the second year end. For the same service a rental costs 6800 dollars at each year end, including fuel. At 10% effective annually with no other costs, which is cheaper per year and by how much?",
    "explain": "Discount the sale to get 3630/1.10² = 3000 dollars today, leaving 8000 in net capital cost. Each dollar paid at both year ends is worth 1/1.10 + 1/1.10² today. Dividing 8000 by that sum gives 4609.52 dollars per year for capital. With fuel, ownership costs 6709.52 dollars a year, about 90.48 less than rental."
  },
  {
    "week": "05",
    "book": "stewart",
    "section": "2.5",
    "page": 122,
    "end": 123,
    "viewer": 157,
    "focus": "Use a sign change to establish the existence of a return rate. Check how many separate intervals exhibit that evidence.",
    "ask": "A temporary test cell costs 10,000 dollars now, earns 23,300 dollars net at year 1 and requires 13,500 dollars for removal at year 2. For effective annual rate r, examine present worth at 0%, 15% and 30%. Can its zero be unique on that range?",
    "explain": "The present worth in dollars is −10,000 + 23,300/(1 + r) − 13,500/(1 + r)². The three values are −200, about +52.93 and about −65.09. The function is continuous here, so each of the two intervals contains a zero."
  },
  {
    "week": "06",
    "book": "stewart",
    "section": "3.8",
    "page": 239,
    "end": 240,
    "viewer": 274,
    "focus": "Identify the proportional growth rate of each factor before converting a forecast to constant purchasing power. Here each rate is continuous.",
    "ask": "A furnace’s nominal price per unit of fuel grows at 5.0% per year while annual fuel use falls at 2.2% per year. The general price index grows at 3.0% per year. All rates are constant and continuously compounded. How does real annual fuel spending change over four years?",
    "explain": "Multiplication of price and quantity adds their signed growth rates. Dividing by the price index leaves 0.050 − 0.022 − 0.030 = −0.002 per year. The real spending ratio is exp(−0.008), a drop of about 0.80%."
  },
  {
    "week": "07",
    "book": "callister",
    "section": "20.4",
    "page": 842,
    "end": 842,
    "viewer": 870,
    "focus": "Separate the cost of acquiring production equipment from the expense of keeping it running. The classroom rules below give each a different tax date.",
    "ask": "A fictional shop pays 12,000 dollars for tooling and 1800 for a repair. Its model deducts the tooling evenly over three years starting this year, deducts repairs immediately and credits 25% of deductions against tax without limits. How much first-year cash tax does this save?",
    "explain": "The first deduction covers 4000 dollars of tooling and 1800 dollars of repair. The modeled tax saving is 0.25 × 5800 = 1450 dollars. The remaining 8000 dollars of tooling deductions belong to later years."
  },
  {
    "week": "08",
    "book": "stewart",
    "section": "3.7",
    "page": 233,
    "end": 234,
    "viewer": 268,
    "focus": "Compare a finite increase in total cost with a local slope. An indivisible year of service calls for a difference over the whole year.",
    "ask": "At zero discount an aging cutter costs 9000 + 600n + 120n² dollars in total if sold after n whole years. The total includes its sale proceeds as a credit. After year four, sell now and hire a substitute for 1620 dollars for year five, or run one more year and then sell. Which costs less?",
    "explain": "Keeping the cutter adds 600 + 120(25 − 16) = 1680 dollars. The substitute is cheaper by 60 dollars. The slope at year four is only 1560 dollars per year and would reverse the decision."
  },
  {
    "week": "09",
    "book": "shigley",
    "section": "1–7",
    "page": 14,
    "end": 14,
    "viewer": 35,
    "focus": "Identify the fixed cost and the cost per unit in a process comparison. If another setup is due partway through an order, where does the cost line change?",
    "ask": "A standard route charges 18 dollars per housing. A fixture route charges 12 dollars per housing plus 540 dollars for each batch started. Each batch holds up to 100 housings. The shop uses the fewest possible batches, with no mixing of routes. For which whole orders from 80 through 135 housings is the fixture strictly cheaper?",
    "explain": "The fixture saves 6 dollars per housing before setup. One setup absorbs the savings on 90 housings, leaving a strict advantage on orders of 91 through 100. A second batch raises setup to 1080 dollars, so even 180 housings would only recover that amount. No order from 101 through 135 reaches that point."
  },
  {
    "week": "10",
    "book": "moran",
    "section": "7.7.1",
    "page": 254,
    "end": 254,
    "viewer": 268,
    "focus": "Trace the burden of production costs beyond the operator. Check whether a payment changes total resource use inside a wider boundary.",
    "ask": "Over one year a district plant pays a local agency a 9000 dollar fee. The agency spends 6500 dollars of real resources on cleanup, leaving independently valued residual harm of 4000 dollars. All parties are inside the study boundary and these are the only effects. What is the total social cost?",
    "explain": "The payer’s 9000 dollar outflow is the agency’s equal inflow, so the fee cancels. Cleanup and residual harm add to 10,500 dollars. The agency’s unspent balance affects distribution without eliminating the remaining harm."
  },
  {
    "week": "11",
    "book": "callister",
    "section": "20.5",
    "page": 845,
    "end": 845,
    "viewer": 873,
    "focus": "Follow a material through separation and reprocessing. A credit for displaced virgin stock requires a usable recovered output.",
    "ask": "A batch contains 500 kg of target alloy. Sorting recovers 90% of it and remelting retains 80% of that recovered mass. Each kilogram of usable output displaces 0.75 kg of virgin alloy under the specified allocation rule. How much virgin production may the inventory credit?",
    "explain": "Sorting yields 450 kg, dropping to 360 kg of usable alloy after remelting. The displacement credit is 360 × 0.75 = 270 kg. Applying the credit to the whole collected batch would bypass two material losses."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "23.2",
    "page": 976,
    "end": 976,
    "viewer": 1002,
    "focus": "Identify how a weighted path gets its length in a shortest-route problem. If every route into a milestone must finish, which path should determine the earliest start of the next task?",
    "ask": "Machining takes 5 days and wiring takes 3, both available from day zero. Calibration takes 4 days after wiring. Integration takes 2 days after both calibration and machining. With separate crews and no lags, how much earlier could integration finish if machining alone were shortened by 3 days?",
    "explain": "The paths through machining and through wiring plus calibration take 7 and 9 days including integration. Shortening machining reduces the first to 4 days while the second still takes 9. The project gains zero days."
  },
  {
    "week": "13",
    "book": "shigley",
    "section": "1–5",
    "page": 11,
    "end": 12,
    "viewer": 32,
    "focus": "Look for the link between recording assumptions and communicating results responsibly. A changed test condition can narrow the claim supported by a measurement.",
    "ask": "A report claims all 24 actuators completed 10,000 cycles at full load. The complete log confirms that six switched to half load after 7000 full-load cycles and the rest ran at full load throughout. All reached 10,000 cycles without an observed failure. How many completed the specified trial, and what should the correction say about the other units?",
    "explain": "Only 18 completed the specified full-load sequence. Record the six changed histories separately, including the switch point, and correct the report. Their observed survival for 7000 full-load cycles leaves the remaining full-load outcome unknown."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "1–3",
    "page": 6,
    "end": 7,
    "viewer": 27,
    "focus": "Test a proposed design against a required metric before comparing the financial rankings of feasible choices.",
    "ask": "A proposal with a positive present worth assumes a shop can supply 180 conforming spacers per shift. It can start at most 200 and its acceptance yield is guaranteed only down to 88%. The contract requires delivery even at the guaranteed minimum, with no buffer stock. Is the proposal ready to approve under this rule?",
    "explain": "At the guaranteed minimum the shop delivers 200 × 0.88 = 176, four short. At the current capacity the required guarantee is 180/200 = 90%. Approval needs stronger yield evidence or a revised capacity plan and a fresh cost check."
  }
] satisfies ReadingCheck[]
