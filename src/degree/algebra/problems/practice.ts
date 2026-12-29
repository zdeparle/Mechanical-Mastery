import type {Application} from '../check'

export default [
  {
    "course": "practice",
    "week": "01",
    "title": "How large a setup charge leaves the batch competitive?",
    "prompt": "In a classroom production study, compare two ways to deliver the same accepted batch. The supplier’s charge for the finished batch is one cost unit. In-house processing costs c units plus an avoidable setup of f. It also displaces work that would have contributed d units. Overtime restores fraction x of the displaced contribution at a cost of gx units. What is the largest setup f for which in-house production costs no more? Count only incremental consequences and assume this threshold is positive.",
    "variables": [
      {
        "name": "c",
        "unit": "1",
        "meaning": "In-house processing cost per quoted supplier charge, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Contribution lost without overtime per quoted charge, positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Full restoration overtime cost per quoted charge, positive"
      },
      {
        "name": "x",
        "unit": "1",
        "meaning": "Fixed fraction of work restored from zero through one"
      }
    ],
    "quantity": "Break-even setup divided by supplier charge",
    "unit": "1",
    "expected": "1-c-g*x-d*(1-x)",
    "derivation": [
      "Of the displaced contribution, dx is restored. The lost remainder is a cost of choosing in-house production. Overtime itself still consumes resources.",
      "Compare at the same delivered batch. Common overhead has no effect on the choice and the supplier alternative already defines the unit of cost.",
      "Every added setup unit increases cost one for one. Equality gives the largest allowable setup."
    ],
    "stepMath": [
      "C_{\\rm internal}=c+f+d(1-x)+gx",
      "c+f+d(1-x)+gx\\le1",
      "f_{\\max}=1-c-d+x(d-g)"
    ],
    "check": "If restoring work costs exactly the contribution restored, the setup threshold should be independent of how much work is recovered.",
    "positive": "cdg",
    "hint": "Separate the contribution still lost after overtime from the overtime bill itself. How much of each belongs in the in-house alternative?",
    "errors": [
      {
        "expression": "1-c-d-g*x",
        "why": "This charges for all the displaced work as well as overtime. Credit the contribution restored by overtime."
      },
      {
        "expression": "1-c-d*(1-x)",
        "why": "The lost contribution has been reduced, but buying that recovery also consumes part of the budget."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 0.5,
          "d": 0.3,
          "g": 0.1,
          "x": 0.6
        },
        "result": 0.32
      },
      {
        "values": {
          "c": 0.25,
          "d": 0.35,
          "g": 0.4,
          "x": 0.8
        },
        "result": 0.35999999999999993
      }
    ],
    "edition": "5088373dbd6f"
  },
  {
    "course": "practice",
    "week": "02",
    "title": "What discount makes the two schedules equivalent?",
    "prompt": "A fictional equipment order has a single price due at the end of quarter three. An alternate schedule collects a fraction f of a revised price now and the rest at the end of quarter two. The revised price is the original price times one minus a discount d. The same positive effective quarterly rate i applies throughout. Find d that gives the two schedules equal present cost. Both alternatives provide the same equipment on the same date.",
    "variables": [
      {
        "name": "f",
        "unit": "1",
        "meaning": "Deposit fraction of the revised price strictly between zero and one"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive effective interest per quarter as a fraction"
      }
    ],
    "quantity": "Indifference discount d",
    "unit": "1",
    "expected": "1-1/(f*(1+i)^3+(1-f)*(1+i))",
    "derivation": [
      "Normalize the original due amount to one. The two pieces of the new price have different times to accumulate before the end of quarter three.",
      "Equal present values are equivalent to equal accumulated values at this common date. Solve first for the fraction of the original price retained.",
      "Subtract the retained fraction from one. The required discount increases as more of the new price moves to the deposit."
    ],
    "stepMath": [
      "F=(1-d)[f(1+i)^3+(1-f)(1+i)]",
      "1-d=\\frac{1}{f(1+i)^3+(1-f)(1+i)}",
      "d=1-\\frac1{(1+i)[1+f(2i+i^2)]}"
    ],
    "check": "Letting the deposit approach zero leaves only a one-quarter advance. The required discount then approaches i divided by one plus i.",
    "positive": "fi",
    "hint": "Carry the deposit and the later payment forward to the original due date. Which payment earns three quarters of growth?",
    "errors": [
      {
        "expression": "1-1/(f*(1+i)^2+1-f)",
        "why": "This compares both parts at quarter two but leaves the original price at quarter three. Move all payments to a common date."
      },
      {
        "expression": "1-f/(1+i)^3-(1-f)/(1+i)",
        "why": "This discounts fractions of the original price separately. Here the fractions split one revised price, so solve for its common multiplier."
      }
    ],
    "samples": [
      {
        "values": {
          "f": 0.2,
          "i": 0.03
        },
        "result": 0.04080915804721789
      },
      {
        "values": {
          "f": 0.7,
          "i": 0.06
        },
        "result": 0.13172677317021836
      }
    ],
    "edition": "5b6bf1864791"
  },
  {
    "course": "practice",
    "week": "03",
    "title": "Cash held until commissioning",
    "prompt": "In a classroom comparison a contractor invoices one positive base amount at the end of year 1 and p times that amount at the end of year 2. Under a retention clause the client withholds fraction f of each invoice and releases both withheld amounts together at the end of year 3 without interest. The alternative pays both invoices when due. Assume identical work and no other differences. Using effective annual discount rate i, find the reduction in the client’s present cost divided by the sum of the two undiscounted invoices.",
    "variables": [
      {
        "name": "p",
        "unit": "1",
        "meaning": "Second invoice divided by first, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Retained fraction strictly between zero and one"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive annual effective discount rate as a fraction"
      }
    ],
    "quantity": "Present saving per unit invoiced",
    "unit": "1",
    "expected": "f*i*(2+i+p)/((1+p)*(1+i)^3)",
    "derivation": [
      "Take the first invoice as one unit. The first two year-ends save f and fp respectively. Commissioning then costs the client f(1 + p) relative to immediate payment.",
      "Discount those differences to time zero. With common denominator (1 + i)³ the numerator becomes f[(1 + i)² + p(1 + i) − (1 + p)].",
      "The bracket factors as i(2 + i + p). Divide by the full nominal invoice sum 1 + p to get the requested fraction."
    ],
    "check": "With zero discounting the deferral has no present saving. Holding a larger fraction scales the saving in direct proportion.",
    "positive": "pfi",
    "hint": "Make a three-date ledger of how the clause changes the client’s payments. Keep the commissioning entry separate.",
    "errors": [
      {
        "expression": "f*i*(2+i+p)/(1+i)^3",
        "why": "This measures the present saving in units of the first invoice. The request uses the sum of both nominal invoices."
      },
      {
        "expression": "(f/(1+i)+f*p/(1+i)^2)/(1+p)",
        "why": "This treats the retained cash as a permanent price cut. Both withheld amounts are released at commissioning."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 1.4,
          "f": 0.12,
          "i": 0.07
        },
        "result": 0.009913937714839397
      },
      {
        "values": {
          "p": 0.65,
          "f": 0.2,
          "i": 0.035
        },
        "result": 0.01027394736547302
      }
    ],
    "edition": "2150f7fcbb1f"
  },
  {
    "course": "practice",
    "week": "04",
    "title": "Which annual fee matches a two-year fixture cycle?",
    "prompt": "A fixture can be replaced on identical terms every two years. Normalize its purchase price to one. Pay a service fee a at each year end, an extra rebuild cost b only at the end of year one, and receive salvage s at the end of year two. Determine the uniform year-end rental fee, as a fraction of purchase price, equivalent to owning the fixture. Rental includes service and replacement. Both sequences provide equal continuous service at annual effective rate i.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive annual service charge relative to purchase price"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive midcycle rebuild charge relative to purchase price"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Salvage fraction strictly between zero and one"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive annual effective discount rate"
      }
    ],
    "quantity": "Equivalent annual rental fraction",
    "unit": "1",
    "expected": "a+((1+i)^2+b*(1+i)-s)/(2+i)",
    "derivation": [
      "Use costs as positive. Carry purchase and year-one expenses to the end of year two. Salvage is a receipt on that same date.",
      "A uniform rent R paid at both year ends has two different accumulation factors. Identical replacement cycles make a one-cycle comparison sufficient.",
      "Divide by the sum of the two rent factors. The service fee passes through unchanged because it occurs on both rent dates."
    ],
    "stepMath": [
      "C=(1+i)^2+(a+b)(1+i)+a-s",
      "R(1+i)+R=C",
      "R=a+\\frac{(1+i)^2+b(1+i)-s}{2+i}"
    ],
    "check": "As the rate approaches zero, subtract salvage from purchase price, add the one rebuild and spread that sum over two years. Then include annual service.",
    "positive": "absi",
    "hint": "Compare one identical cycle at its end. The first year’s service and rebuild accumulate once. What happens to the second year’s salvage?",
    "errors": [
      {
        "expression": "a+((1+i)^2+b-s)/(2+i)",
        "why": "The rebuild occurs a year before the comparison date. Accumulate that cost through the remaining year."
      },
      {
        "expression": "a+((1+i)^2+b*(1+i)+s)/(2+i)",
        "why": "Salvage is received at retirement. It offsets the accumulated costs of ownership."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.1,
          "b": 0.2,
          "s": 0.15,
          "i": 0.06
        },
        "result": 0.6755339805825243
      },
      {
        "values": {
          "a": 0.06,
          "b": 0.1,
          "s": 0.4,
          "i": 0.09
        },
        "result": 0.4892344497607656
      }
    ],
    "edition": "9e01e1c9269f"
  },
  {
    "course": "practice",
    "week": "05",
    "title": "How much of the second shift justifies the upgrade?",
    "prompt": "In a two-year classroom comparison, the larger machine costs one additional investment unit today. It returns a net saving a at the end of year one. The second year returns b plus a further cx if fraction x of a second shift is used. Only the larger machine has an extra retirement cost d at year two. All cash amounts are divided by the additional initial investment. For a positive annual hurdle rate i, find the minimum x that gives a nonnegative incremental present worth. Assume an interior threshold.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive first-year saving ratio"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive base second-year saving ratio"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive extra saving ratio at full utilization"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Positive extra retirement cost ratio"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive annual effective hurdle rate"
      }
    ],
    "quantity": "Required second-shift utilization",
    "unit": "1",
    "expected": "((1+i)^2-a*(1+i)-b+d)/c",
    "derivation": [
      "Take positive flows as receipts. The extra retirement charge belongs to the same date as the utilization saving.",
      "Set the incremental present worth to zero. Carry the first saving forward once and the original premium twice.",
      "The extra saving per utilization fraction is positive. The crossing is therefore a minimum, provided it lies between zero and one."
    ],
    "stepMath": [
      "\\Delta PW=-1+\\frac{a}{1+i}+\\frac{b+cx-d}{(1+i)^2}",
      "cx=(1+i)^2-a(1+i)-b+d",
      "x_{\\min}=\\frac{(1+i)^2-a(1+i)-b+d}{c}"
    ],
    "check": "Increasing the retirement charge by one tenth of the full shift saving must increase required utilization by one tenth, since both occur at the same time.",
    "positive": "abcdi",
    "hint": "Compare only cash flows that change with the upgrade. Express the unrecovered initial outlay at the second year end.",
    "errors": [
      {
        "expression": "((1+i)^2-a*(1+i)-b-d)/c",
        "why": "A retirement cost consumes the second-year receipt. More of the extra shift must be used to cover it."
      },
      {
        "expression": "((1+i)^2-a-b+d)/c",
        "why": "The year-one saving is available for a full year before the final comparison. Accumulate it to the second year."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.4,
          "b": 0.3,
          "c": 0.7,
          "d": 0.05,
          "i": 0.1
        },
        "result": 0.7428571428571428
      },
      {
        "values": {
          "a": 0.5,
          "b": 0.42,
          "c": 0.6,
          "d": 0.12,
          "i": 0.06
        },
        "result": 0.48933333333333356
      }
    ],
    "edition": "3e106f4dd554"
  },
  {
    "course": "practice",
    "week": "06",
    "title": "Recover a supplier price change from a mixed bill",
    "prompt": "A simulated service bill contains a fixed support charge and a charge per inspection. Their present annual totals are in the positive ratio a to b. Next year the fixed charge follows the general price index, which rises by fraction i. Inspection volume will be v times the present volume. The reported total bill, expressed in today’s purchasing power, will be z times this year’s total. Assume no other charges and z(a + b) > a. Find the signed fractional change in the nominal price per inspection.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive current weight of the support charge"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive current weight of inspection charges"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive one-year general price increase as a fraction"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Positive ratio of next to current inspection count"
      },
      {
        "name": "z",
        "unit": "1",
        "meaning": "Positive real bill ratio with z(a + b) > a"
      }
    ],
    "quantity": "Signed nominal change per inspection",
    "unit": "1",
    "expected": "(z*(a+b)-a)*(1+i)/(b*v)-1",
    "derivation": [
      "Measure money in a common unit that makes the initial charges a and b. In today’s purchasing power the new total is z(a + b), while the indexed support charge still costs a.",
      "Multiply the remaining real amount z(a + b) − a by 1 + i to get the nominal inspection expenditure next year.",
      "At unchanged unit price the new quantity would cost bv. Divide the nominal inspection expenditure by that comparison and subtract one."
    ],
    "check": "When z and v both equal one, the nominal inspection price must rise with the general index. A negative answer represents a nominal price cut.",
    "positive": "abivz",
    "hint": "Remove the fixed charge on one consistent purchasing-power basis before dividing by the new inspection volume.",
    "errors": [
      {
        "expression": "(z*(a+b)-a)/(b*v)-1",
        "why": "This recovers the change in the real unit price. The question asks for the price printed on the later invoice in that year’s money."
      },
      {
        "expression": "z*(1+i)/v-1",
        "why": "This lets the whole bill vary with the number of inspections. The fixed support charge changes with the index alone."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 2,
          "b": 5,
          "i": 0.035,
          "v": 0.8,
          "z": 0.96
        },
        "result": 0.22129999999999983
      },
      {
        "values": {
          "a": 7,
          "b": 3,
          "i": 0.06,
          "v": 1.2,
          "z": 0.94
        },
        "result": -0.29333333333333367
      }
    ],
    "edition": "a9640d9f3be7"
  },
  {
    "course": "practice",
    "week": "07",
    "title": "What is an earlier deduction worth after disposal?",
    "prompt": "In a fictional class model, a tax fraction t applies to every operating deduction and disposal gain, and every deduction can be used immediately. A faster schedule adds an extra deduction d at the end of year one, expressed as a fraction of purchase price. It makes the book value at disposal at the end of year three lower by the same d. Both schedules have identical later deductions and the same selling price above both book values. Find the increase in present cash value from choosing the faster schedule, divided by purchase price. Use positive annual effective rate i.",
    "variables": [
      {
        "name": "t",
        "unit": "1",
        "meaning": "Flat tax fraction strictly between zero and one"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Extra deduction divided by purchase price, strictly between zero and one"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive annual discount rate"
      }
    ],
    "quantity": "Present advantage per unit purchase price",
    "unit": "1",
    "expected": "t*d/(1+i)-t*d/(1+i)^3",
    "derivation": [
      "During year one the larger deduction lowers taxable income by d per unit purchase price. The cash saving is the deduction times the rate.",
      "The same sale produces a larger taxable gain because the adjusted book value is lower. The additional tax is an outflow at disposal.",
      "Discount the equal and opposite amounts from their own dates. Under the stated model only the timing creates value."
    ],
    "stepMath": [
      "\\Delta C_1=td",
      "\\Delta C_3=-td",
      "\\Delta PW=td[(1+i)^{-1}-(1+i)^{-3}]"
    ],
    "check": "At a zero discount rate the two cash changes cancel. Only the tax effect of the deduction enters the cash flows.",
    "positive": "tdi",
    "hint": "Track the change in tax cash at each affected date. A lower book value raises the disposal gain at a fixed price.",
    "errors": [
      {
        "expression": "t*d/(1+i)",
        "why": "This counts the early tax reduction but overlooks the larger taxable gain under the assumed disposal rule."
      },
      {
        "expression": "t*d/(1+i)+t*d/(1+i)^3",
        "why": "The lower book value raises the taxable gain. The extra disposal tax consumes cash."
      }
    ],
    "samples": [
      {
        "values": {
          "t": 0.25,
          "d": 0.12,
          "i": 0.08
        },
        "result": 0.003962810547172686
      },
      {
        "values": {
          "t": 0.3,
          "d": 0.25,
          "i": 0.04
        },
        "result": 0.005440657715065999
      }
    ],
    "edition": "9c46617072f8"
  },
  {
    "course": "practice",
    "week": "08",
    "title": "What would one more year of service have to save?",
    "prompt": "A lab can sell an old machine now for one budget unit and rent a replacement for the next year. Alternatively it can pay a repair cost c now, use the old machine for one more year and sell it for s at year end. If it keeps the old machine, a failure with probability p adds year-end cost d. Both choices deliver the required output and end in the same state after sale. What year-end operating saving relative to rental, before repair and failure costs, would make expected present costs equal at effective rate i?",
    "variables": [
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive immediate repair cost per current sale value"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive year-end sale value per current sale value"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Failure probability between zero and one"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Positive extra failure expense per current sale value"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive effective annual rate"
      }
    ],
    "quantity": "Required year-end saving per current sale value",
    "unit": "1",
    "expected": "(1+c)*(1+i)-s+p*d",
    "derivation": [
      "Keeping the machine gives up the current sale and requires the repair. Both amounts are committed at the start of the year.",
      "At year end, retaining the old unit brings the sale proceeds and the operating saving X, offset by the expected failure expense.",
      "Balance these cash changes at year end. This comparison uses expected cost under the stated service guarantee."
    ],
    "stepMath": [
      "\\Delta C_0=-1-c",
      "\\mathbb E[\\Delta C_1]=s+X-pd",
      "X=(1+c)(1+i)-s+pd"
    ],
    "check": "If the sale price holds steady and no repairs or failures occur, the one-year saving must still cover the return forgone on the current sale.",
    "positive": "csdi",
    "hint": "A delayed sale gives up cash available today. Count the repair and the current sale opportunity at the same date before comparing them with the final proceeds.",
    "errors": [
      {
        "expression": "c*(1+i)-s+p*d",
        "why": "The old machine has a market value today. Using it consumes the opportunity to collect that cash now."
      },
      {
        "expression": "(1+c)*(1+i)-s+d",
        "why": "The additional charge occurs only on failure. Use its probability-weighted amount in an expected-cost calculation."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 0.2,
          "s": 0.7,
          "p": 0.1,
          "d": 0.5,
          "i": 0.04
        },
        "result": 0.5980000000000001
      },
      {
        "values": {
          "c": 0.1,
          "s": 0.8,
          "p": 0.2,
          "d": 0.1,
          "i": 0.07
        },
        "result": 0.397
      }
    ],
    "edition": "6da7353ceef1"
  },
  {
    "course": "practice",
    "week": "09",
    "title": "A confirmation test ordered only after a positive",
    "prompt": "In a simulated printing process a misaligned job loses one unit of value. A correction before printing prevents that loss and costs fraction c of a unit on any job. The prior misalignment probability is p < c. A screening policy tests every job and repeats the test only after a positive. Correct only after two positives. Conditional on the actual state, test outputs are independent, with positive probability s for a misaligned job and f for an aligned one. What signed fee per test, in loss units, makes the policy break even against printing without testing or correction? Use expected cost and no delay charge.",
    "variables": [
      {
        "name": "p",
        "unit": "1",
        "meaning": "Prior misalignment probability with 0 < p < c"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Correction cost fraction with p < c < 1"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "True positive probability with 0 < s < 1"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "False positive probability with 0 < f < s"
      }
    ],
    "quantity": "Break-even fee per test in loss units",
    "unit": "1",
    "expected": "(p*s^2*(1-c)-(1-p)*f^2*c)/(1+p*s+(1-p)*f)",
    "derivation": [
      "Among misaligned jobs, probability s² leads to correction and saves 1 − c. Among aligned jobs, probability f² leads to a needless cost c. Weight these outcomes by p and 1 − p.",
      "Pay for the first test on every job. A second test is purchased with probability ps + (1 − p)f.",
      "Divide expected saving before fees by expected tests per job. A negative result means this specified policy would require a subsidy even with zero delay."
    ],
    "check": "As false positives vanish, aligned jobs contribute no needless correction cost. They still pay for the first screen.",
    "positive": "pcsf",
    "hint": "Follow aligned and misaligned jobs separately. Count tests along each branch as well as the cost of any correction.",
    "errors": [
      {
        "expression": "p*s^2*(1-c)-(1-p)*f^2*c",
        "why": "This gives the break-even fee per job. A positive screen creates a second billable test."
      },
      {
        "expression": "(p*s*(1-c)-(1-p)*f*c)/(1+p*s+(1-p)*f)",
        "why": "This spends money on a confirmation but changes the job after the first positive. The policy needs two positives conditional on the same true state."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.18,
          "c": 0.4,
          "s": 0.9,
          "f": 0.08
        },
        "result": 0.06955099380905833
      },
      {
        "values": {
          "p": 0.04,
          "c": 0.65,
          "s": 0.76,
          "f": 0.28
        },
        "result": -0.03143103448275863
      }
    ],
    "edition": "9b43712a5ec1"
  },
  {
    "course": "practice",
    "week": "10",
    "title": "Whose time belongs in the public comparison?",
    "prompt": "A revised inspection process handles N users each day. Fraction f now saves a seconds per person and the rest lose b seconds per person. The change also saves S staff-seconds a day, but requires R total daily seconds of contractor time. All four groups are inside the study boundary and every person-second counts equally. A fee collected from users goes entirely to the public operator, also inside the boundary. Find the minimum fraction f for a nonnegative net time saving. Assume the crossing is interior and treat the fraction as continuous.",
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Positive daily user count"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive time saved by each faster user"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Positive time lost by each slower user"
      },
      {
        "name": "S",
        "unit": "s",
        "meaning": "Positive total daily staff time saved"
      },
      {
        "name": "R",
        "unit": "s",
        "meaning": "Positive total new contractor time per day"
      }
    ],
    "quantity": "Threshold share of faster users",
    "unit": "1",
    "expected": "(N*b+R-S)/(N*(a+b))",
    "derivation": [
      "Sum minutes or seconds on a common daily basis. The payment moves money inside the boundary and adds no separate time term.",
      "At zero faster users every user incurs the delay. Each unit increase in the fraction changes the total by N times the sum of both per-person times.",
      "Set the net saving to zero and divide by its positive slope. A real count would have to meet the threshold with a whole number of users."
    ],
    "stepMath": [
      "G=Nfa-N(1-f)b+S-R",
      "G=N(a+b)f-Nb+S-R",
      "f_{\\min}=\\frac{Nb+R-S}{N(a+b)}"
    ],
    "check": "With equal time changes for the two groups and equal staff and contractor totals, half the users must benefit. The total can still conceal a substantial burden on a smaller group.",
    "positive": "NabSR",
    "hint": "Move one user from the slower group into the faster group. Both an avoided loss and a new saving enter the change.",
    "errors": [
      {
        "expression": "(N*b+R-S)/(N*a)",
        "why": "Adding a faster user also removes that person from the delayed group. Include both changes in the slope."
      },
      {
        "expression": "(N*b+S-R)/(N*(a+b))",
        "why": "A saving of staff time helps the proposal. Added contractor time works in the opposite direction."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 100,
          "a": 6,
          "b": 4,
          "S": 50,
          "R": 70
        },
        "result": 0.42
      },
      {
        "values": {
          "N": 50,
          "a": 10,
          "b": 8,
          "S": 200,
          "R": 100
        },
        "result": 0.3333333333333333
      }
    ],
    "edition": "cf8aeb2314f9"
  },
  {
    "course": "practice",
    "week": "11",
    "title": "How clean must the electricity mix be?",
    "prompt": "Two proposed processes deliver one accepted part. Process A emits mass A of a modeled pollutant over that service. Process B emits mass B before electricity is counted, then needs energy E. Its supply is a mixture of two sources with emissions intensities p and q, where p is larger. Find the largest energy fraction that may come from the higher-intensity source if B’s complete burden must not exceed A’s. Assume proportional mixing and an interior crossing. All upstream burdens use the same boundary.",
    "variables": [
      {
        "name": "A",
        "unit": "kg",
        "meaning": "Positive total pollutant mass per accepted part for the first process"
      },
      {
        "name": "B",
        "unit": "kg",
        "meaning": "Positive nonelectric pollutant mass for the second process"
      },
      {
        "name": "E",
        "unit": "J",
        "meaning": "Positive electricity delivered per accepted part to the second process"
      },
      {
        "name": "p",
        "unit": "kg/J",
        "meaning": "Higher positive intensity at the delivery point"
      },
      {
        "name": "q",
        "unit": "kg/J",
        "meaning": "Lower positive intensity at the delivery point"
      }
    ],
    "quantity": "Maximum higher-intensity energy share",
    "unit": "1",
    "expected": "(A-B-E*q)/(E*(p-q))",
    "derivation": [
      "Use f for the energy share at intensity p. Allocate the complementary share to q. Count the fixed burden once per accepted part.",
      "The extra pollutant budget after supplying all energy at intensity q must cover the increase from mixing.",
      "Since p is larger than q the burden increases with f. Equality gives the highest permissible share for this comparison."
    ],
    "stepMath": [
      "m_B=B+E[fp+(1-f)q]",
      "Ef(p-q)\\le A-B-Eq",
      "f_{\\max}=\\frac{A-B-Eq}{E(p-q)}"
    ],
    "check": "If the entire budget left after the fixed burden equals the lower-intensity electricity burden, the permissible higher-intensity share tends to zero.",
    "positive": "ABEpq",
    "hint": "Start with all the electricity supplied at the lower intensity. Each joule reassigned to the other source replaces one lower-intensity joule.",
    "errors": [
      {
        "expression": "(A-B)/(E*p)",
        "why": "The remaining electricity has a nonzero footprint too. Combine both source intensities using complementary fractions."
      },
      {
        "expression": "(A-E*q)/(E*(p-q))",
        "why": "The nonelectric burden comes with each accepted part. Subtract it before allocating the remaining budget."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 1.4,
          "B": 0.6,
          "E": 10000000,
          "p": 1.1e-7,
          "q": 4e-8
        },
        "result": 0.5714285714285713
      },
      {
        "values": {
          "A": 0.6,
          "B": 0.3,
          "E": 2000000,
          "p": 2e-7,
          "q": 3e-8
        },
        "result": 0.7058823529411765
      }
    ],
    "edition": "dcdbcf831de3"
  },
  {
    "course": "practice",
    "week": "12",
    "title": "Allocate preparation time before two parallel trials",
    "prompt": "Two independent trials start together and a review waits for both. They would take a and b seconds, with a > b. Before the start, a technician has T seconds reserved for preparation. Assigning one second to the first trial shortens its run by r seconds. Assigning one second to the second trial shortens its run by s seconds. Time is continuously divisible and these linear reductions hold throughout. Assume a > rT, b > sT and a − b < rT. Preparation ends at the fixed start time regardless of allocation. How much of T should go to the first trial for the earliest review?",
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Longer original trial duration, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Shorter original trial duration with 0 < b < a"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive preparation budget"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive first saving rate with a − b < rT < a"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive second saving rate with sT < b"
      }
    ],
    "quantity": "Time allocated to the first trial",
    "unit": "s",
    "expected": "(a-b+s*T)/(r+s)",
    "derivation": [
      "Use all the available preparation. If x seconds go to trial one, the durations are a − rx and b − s(T − x).",
      "The review waits for the larger duration. That duration falls while the first trial controls and rises once the second controls. The assumptions put the crossover inside the available preparation interval.",
      "Equating the durations yields (r + s)x = a − b + sT. This unique crossover minimizes the later completion time."
    ],
    "check": "If the original durations approach equality and the reduction rates match, split preparation equally. A longer first trial shifts extra preparation toward it.",
    "positive": "abTrs",
    "hint": "Write each finish time as a function of how many preparation seconds the first trial receives. The later finish determines the review.",
    "errors": [
      {
        "expression": "(a-b)/r",
        "why": "This closes the initial gap by shortening only the first trial. Spending the remaining time on trial two changes the crossover."
      },
      {
        "expression": "(a-b+r*T)/(r+s)",
        "why": "This assigns the first reduction rate to the preparation remaining for trial two. Check the two predicted finish times with the actual rates."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1200,
          "b": 1000,
          "T": 600,
          "r": 0.7,
          "s": 0.35
        },
        "result": 390.47619047619054
      },
      {
        "values": {
          "a": 560,
          "b": 440,
          "T": 150,
          "r": 1.15,
          "s": 0.7
        },
        "result": 121.62162162162163
      }
    ],
    "edition": "e7899ac4d6a7"
  },
  {
    "course": "practice",
    "week": "13",
    "title": "How far apart can two honest completion rates lie?",
    "prompt": "A review starts with N entries in a test register. There are P verified passes, F verified failures and some unresolved units. The team later confirms exactly R of the unresolved units were duplicates of already counted units and must come out of the denominator. All remaining units are distinct. Find the width of the interval of possible pass fractions among the corrected cohort. No assumption about unresolved outcomes is allowed.",
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Positive number of original entries"
      },
      {
        "name": "P",
        "unit": "1",
        "meaning": "Positive confirmed passes"
      },
      {
        "name": "F",
        "unit": "1",
        "meaning": "Positive confirmed failures"
      },
      {
        "name": "R",
        "unit": "1",
        "meaning": "Nonnegative duplicates confined to unresolved entries, fewer than N minus P minus F"
      }
    ],
    "quantity": "Difference between upper and lower possible pass fractions",
    "unit": "1",
    "expected": "(N-P-F-R)/(N-R)",
    "derivation": [
      "Remove the duplicates once. They were all unresolved so neither verified count changes. The number of still unknown outcomes follows by subtraction.",
      "At one extreme none of the unknowns pass. At the other all of them do. Use the same corrected population for both cases.",
      "Subtract the two fractions. Their separation is the unresolved share of the corrected cohort."
    ],
    "stepMath": [
      "n=N-R,\\qquad u=n-P-F",
      "p_{\\min}=P/n,\\qquad p_{\\max}=(P+u)/n",
      "p_{\\max}-p_{\\min}=\\frac{N-R-P-F}{N-R}"
    ],
    "check": "The width goes to zero when every remaining outcome has been verified. These bounds describe this cohort only. They do not predict performance of future units.",
    "positive": "NPF",
    "hint": "Correct the population before either fraction is formed. Which entries can actually change the number of passes?",
    "errors": [
      {
        "expression": "(N-R-P-F)/N",
        "why": "The unresolved count is corrected, but the denominator still includes duplicate records."
      },
      {
        "expression": "(N-P-F)/(N-R)",
        "why": "The original unresolved count includes the duplicate entries. They cannot turn into additional passes."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 120,
          "P": 68,
          "F": 22,
          "R": 10
        },
        "result": 0.18181818181818182
      },
      {
        "values": {
          "N": 54,
          "P": 30,
          "F": 7,
          "R": 6
        },
        "result": 0.22916666666666666
      }
    ],
    "edition": "47f3f0aba373"
  },
  {
    "course": "practice",
    "week": "14",
    "title": "How much can the service contract cost?",
    "prompt": "A proposed motor retrofit has already passed its physical acceptance checks. Normalize its incremental purchase cost to one. The first year saves s at the year end. Each later year retains fraction r of the previous year’s savings, so years two and three return sr and sr². A service bill d is due only at the end of year two. An independent review requires the present worth to be at least zero. For the specified positive discount rate i, derive the highest service bill consistent with the review. Assume this ceiling is positive and all other differences vanish.",
    "variables": [
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive first-year saving per purchase premium"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Annual retained fraction above zero and below one"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Positive effective annual discount rate"
      }
    ],
    "quantity": "Maximum service bill per purchase premium",
    "unit": "1",
    "expected": "s*(1+i)+s*r+s*r^2/(1+i)-(1+i)^2",
    "derivation": [
      "Write the cash differences for a year-zero investment and three year-end savings. The service expense reduces only the middle receipt.",
      "Multiply by the accumulation factor for two years. Each amount now refers to the date of the bill.",
      "Isolate the expense. Meeting this ceiling is one economic condition. It cannot replace the separate acceptance evidence."
    ],
    "stepMath": [
      "0\\le -1+\\frac{s}{1+i}+\\frac{sr-d}{(1+i)^2}+\\frac{sr^2}{(1+i)^3}",
      "0\\le-(1+i)^2+s(1+i)+sr-d+sr^2/(1+i)",
      "d_{\\max}=s(1+i)+sr+\\frac{sr^2}{1+i}-(1+i)^2"
    ],
    "check": "If the annual retention approaches one, the three physical savings become equal. A bill quoted for year three would require another year of accumulation.",
    "positive": "sri",
    "hint": "Choose the service date as the date of comparison. Carry the first saving forward, keep the second at face value and discount the last once.",
    "errors": [
      {
        "expression": "s*(1+i)+s*r+s*r/(1+i)-(1+i)^2",
        "why": "The third year retains a fraction of the second year, which was itself below the first. Apply the retention twice."
      },
      {
        "expression": "s+s*r+s*r^2-(1+i)^2",
        "why": "The premium has been carried to year two, but the savings still mix three dates. Compare them at the bill date."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 0.6,
          "r": 0.85,
          "i": 0.08
        },
        "result": 0.3929888888888886
      },
      {
        "values": {
          "s": 0.52,
          "r": 0.9,
          "i": 0.04
        },
        "result": 0.33220000000000005
      }
    ],
    "edition": "49bce2c8a422"
  }
] satisfies Application[]
