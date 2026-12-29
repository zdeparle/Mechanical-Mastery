import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
