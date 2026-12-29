import type {Application} from '../check'

export default [
  {
    "course": "capstone2",
    "week": "03",
    "title": "Can the writer recover before the next burst?",
    "prompt": "A simulated bending bench streams records at constant rate r. A recurring display update slows the writer to rate b for T seconds at the start of each period P. During the rest of the period it commits at rate h whenever the queue is nonempty. Start with an empty queue. Use a continuous data model with unlimited buffer and b < r < h. Define recovery margin as the available full-rate time minus the time the writer would need to clear this update’s backlog while new records keep arriving. Find the signed margin per period.",
    "variables": [
      {
        "name": "P",
        "unit": "s",
        "meaning": "Positive interval between update starts"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Update duration with 0 < T < P"
      },
      {
        "name": "r",
        "unit": "1/s",
        "meaning": "Positive uniform record arrival rate"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Positive slowed commit rate less than r"
      },
      {
        "name": "h",
        "unit": "1/s",
        "meaning": "Restored commit rate greater than r"
      }
    ],
    "quantity": "Signed recovery margin",
    "unit": "s",
    "expected": "P-T-T*(r-b)/(h-r)",
    "derivation": [
      "During the update the writer still commits b records per second. The backlog at its end is (r − b)T records.",
      "During recovery each second removes h records but adds r more. The queue falls at net rate h − r, which is strictly positive as a drainage rate.",
      "Subtract the required drainage duration from P − T. A negative margin means the assumed empty initial condition cannot recur over sustained identical cycles."
    ],
    "check": "At zero margin the full-period commit capacity bT + h(P − T) exactly equals the generated records rP.",
    "positive": "PTrbh",
    "hint": "Draw the two slopes of queue size while the queue is nonempty. Which rate actually drains the accumulated records?",
    "errors": [
      {
        "expression": "P-T-T*(r-b)/h",
        "why": "This clears the backlog as if arrivals stopped when the display update ended. New measurements continue to use part of the writer capacity."
      },
      {
        "expression": "P-T-T*r/(h-r)",
        "why": "This assumes a complete writer outage during the update. The reduced commit rate still removes some incoming records."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 1.2,
          "T": 0.25,
          "r": 800,
          "b": 300,
          "h": 1100
        },
        "result": 0.5333333333333332
      },
      {
        "values": {
          "P": 0.42,
          "T": 0.18,
          "r": 2400,
          "b": 1200,
          "h": 3000
        },
        "result": -0.12
      }
    ],
    "edition": "b40727d8e823"
  },
  {
    "course": "capstone2",
    "week": "05",
    "title": "Challenge the fitted mode with an extra mass",
    "prompt": "A probe carriage on a teaching bench has known effective mass m. A free-decay fit gives damped angular frequency w and a positive envelope decay rate a, so the envelope varies as exp(−at). The team predicts that an added rigid mass M changes neither the linear stiffness nor the viscous damping coefficient. Assume one translational mode, with both trials underdamped. A reserved loaded trial measures damped angular frequency u. Find the signed residual defined as observed squared frequency minus the squared frequency predicted by the original model with the added mass.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive original effective mass"
      },
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Positive mass moving rigidly with the carriage"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Positive original damped angular frequency in rad/s"
      },
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive original exponential decay rate"
      },
      {
        "name": "u",
        "unit": "1/s",
        "meaning": "Positive loaded damped angular frequency in rad/s"
      }
    ],
    "quantity": "Residual in squared damped frequency",
    "unit": "1/s^2",
    "expected": "u^2-m*(w^2+a^2)/(m+M)+(m*a/(m+M))^2",
    "derivation": [
      "Let k and c denote the unchanged stiffness and damping coefficient. The initial envelope gives c = 2ma. The observed oscillation gives k = m(w² + a²).",
      "With mass m + M, the decay rate becomes ma/(m + M). The predicted damped frequency squared is k/(m + M) minus this new rate squared.",
      "Subtract the prediction from u². A discrepancy challenges the combined assumptions, but one residual cannot identify which parameter or measurement changed."
    ],
    "check": "In the limit of negligible added mass the prediction returns to w². Keeping the original decay rate after changing the mass would spoil the comparison.",
    "positive": "mMwau",
    "hint": "Use both measurements from the original decay to reconstruct the physical stiffness and damping coefficient. Which of those stays fixed when the mass changes?",
    "errors": [
      {
        "expression": "u^2-m*w^2/(m+M)",
        "why": "This scales the measured damped frequency as if it were the undamped natural frequency. The decay coefficient in the motion equation changes with mass."
      },
      {
        "expression": "u^2-m*(w^2+a^2)/(m+M)+a^2",
        "why": "This keeps the decay rate a fixed. The hardware assumption holds the viscous damping coefficient fixed, so its ratio to twice the mass changes."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1.5,
          "M": 0.5,
          "w": 44,
          "a": 6,
          "u": 40
        },
        "result": 141.25
      },
      {
        "values": {
          "m": 0.45,
          "M": 0.25,
          "w": 71,
          "a": 14,
          "u": 53
        },
        "result": -476.64285714285734
      }
    ],
    "edition": "736e5cac6d98"
  },
  {
    "course": "capstone2",
    "week": "10",
    "title": "Does warming change the measured compliance?",
    "prompt": "A simulated bending bench is challenged at two temperatures. At each temperature the load rises by the same positive force P. The indicated displacements at low and high load are x and y in the cool trial, then u and v in the warm trial. Separate standards establish that indication equals a fixed offset plus gain times true displacement within each temperature. Gains are c when cool and h when warm. The two offsets may differ. Treat readings and gains as exact for this reduction. Find the change in secant compliance, warm minus cool.",
    "variables": [
      {
        "name": "x",
        "unit": "m",
        "meaning": "Signed cool reading at low load"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Signed cool reading at high load"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Signed warm reading at low load"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Signed warm reading at high load"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive common load increment"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive cool indication gain"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Positive warm indication gain"
      }
    ],
    "quantity": "Signed change in compliance",
    "unit": "m/N",
    "expected": "(v-u)/(h*P)-(y-x)/(c*P)",
    "derivation": [
      "Subtract within each temperature. This removes the corresponding fixed offset, leaving c times the true cool motion and h times the true warm motion.",
      "Divide each indicated difference by its own gain. The two recovered motions correspond to the same force increment P.",
      "Divide their warm-minus-cool difference by P. An observed compliance change alone cannot identify whether the specimen, fixture or another part of the load path changed."
    ],
    "check": "Equal indicated displacement increments can mask a real change if the calibration gains differ. A fixed additive offset in either trial still cancels.",
    "positive": "Pch",
    "hint": "Remove the unknown offset without comparing readings from different temperatures. Which calibration factor still remains in each difference?",
    "errors": [
      {
        "expression": "(v-u-y+x)/P",
        "why": "This treats the indicated increments as true displacements. Subtraction removes an offset but cannot remove the corresponding gain."
      },
      {
        "expression": "(v-u)/h-(y-x)/c",
        "why": "This is the change of corrected displacements in meters. Compliance compares each displacement with the applied load increment."
      }
    ],
    "samples": [
      {
        "values": {
          "x": -0.0001,
          "y": 0.00065,
          "u": 0.00013,
          "v": 0.00105,
          "P": 32,
          "c": 1.01,
          "h": 0.95
        },
        "result": 0.000007057712350182385
      },
      {
        "values": {
          "x": 0.00025,
          "y": 0.00051,
          "u": -0.00023,
          "v": -0.000021,
          "P": 16,
          "c": 0.89,
          "h": 1.08
        },
        "result": -0.000006163519558884729
      }
    ],
    "edition": "eb30a314153c"
  },
  {
    "course": "capstone2",
    "week": "14",
    "title": "A release margin between two verification marks",
    "prompt": "A frozen teaching-bench revision must keep signed probe error at or below L throughout a span of length H. Recorded errors at its ends are A and B. Each reading differs from the true endpoint error by at most d, and both true errors can equal their upper limits together. An independent model bounds the magnitude of the continuous second spatial derivative of true error by M everywhere. No slope limit applies. Assume 2|B − A| < MH². Find the tight signed margin for this requirement alone, defined as L minus the largest true error compatible with the record and bounds.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive upper error limit"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive distance between verification marks"
      },
      {
        "name": "A",
        "unit": "m",
        "meaning": "Signed recorded error at the left mark"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Signed recorded error at the right mark"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive endpoint error allowance"
      },
      {
        "name": "M",
        "unit": "1/m",
        "meaning": "Positive curvature bound on the scalar error function with MH² > 2|B − A|"
      }
    ],
    "quantity": "Signed worst-case comparison margin",
    "unit": "m",
    "expected": "L-d-(A+B)/2-M*H^2/8-(B-A)^2/(2*M*H^2)",
    "derivation": [
      "Let e(x) be the true error. Since e″ ≥ −M, the function e(x) + Mx²/2 is convex and stays below the straight chord through its endpoints.",
      "Use both upper endpoint values. The tight envelope is A + d + (B − A)x/H + Mx(H − x)/2. It is attainable because its second derivative is exactly −M.",
      "The maximum occurs at x = H/2 + (B − A)/(MH), inside the span by assumption. Evaluate the envelope there and subtract it from L.",
      "A nonnegative result supports this upper bound for this span. A negative result leaves a possible excursion and calls for further evidence before a guarded pass."
    ],
    "check": "For equal endpoint readings the maximum is at midspan and the missed rise is MH²/8. Unequal readings move the maximum toward the higher endpoint.",
    "positive": "LHdM",
    "hint": "Add a quadratic to the unknown error so that its second derivative is nonnegative. A convex function lies below the chord joining its endpoints.",
    "errors": [
      {
        "expression": "L-d-(A+B)/2-M*H^2/8",
        "why": "This evaluates the upper envelope at the midpoint. For unequal endpoint readings its slope there is nonzero, so an interior point nearer the higher reading is worse."
      },
      {
        "expression": "L-(A+B)/2-M*H^2/8-(B-A)^2/(2*M*H^2)",
        "why": "The curvature allowance covers missed excursions between marks. It leaves the endpoint measurement uncertainty to be included separately."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.00008,
          "H": 0.25,
          "A": 0.000022,
          "B": 0.000036,
          "d": 0.000005,
          "M": 0.002
        },
        "result": 0.000029591000000000005
      },
      {
        "values": {
          "L": 0.00006,
          "H": 0.4,
          "A": 0.000038,
          "B": -0.000008,
          "d": 0.000009,
          "M": 0.002
        },
        "result": -0.000007306250000000015
      }
    ],
    "edition": "ac48a4b1d280"
  }
] satisfies Application[]
