import type {Application} from '../check'

export default [
  {
    "course": "capstone2",
    "week": "01",
    "title": "How much does an old file header distort the scan?",
    "prompt": "The released scanner records one line after n encoder counts. Its certified wheel advances p meters per turn and the counter reports C counts per turn. A replacement wheel advances q meters per turn and a new readout reports D counts per turn. The build switches to m counts per line, but the file header still states the original line pitch. For a fixed number of line intervals, find the signed fractional length error in the file relative to actual travel. Assume no slip or missing counts.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer old trigger interval in counts"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Positive integer installed trigger interval in counts"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Positive original advance per turn"
      },
      {
        "name": "q",
        "unit": "m",
        "meaning": "Positive installed advance per turn"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Positive integer released counts per turn"
      },
      {
        "name": "D",
        "unit": "1",
        "meaning": "Positive integer installed counts per turn"
      }
    ],
    "quantity": "Reported length minus actual, divided by actual",
    "unit": "1",
    "expected": "n*p*D/(m*q*C)-1",
    "derivation": [
      "Reconstruct two physical pitches using the appropriate count scale for each wheel.",
      "The same number of line intervals multiplies both pitches. It cancels from the fractional error.",
      "Insert the two configurations. A positive result means that a dimension read from the file is larger than the distance traversed."
    ],
    "stepMath": [
      "h_{\\rm file}=np/C,\\qquad h_{\\rm build}=mq/D",
      "e=(h_{\\rm file}-h_{\\rm build})/h_{\\rm build}",
      "e=\\frac{npD}{mqC}-1"
    ],
    "check": "If counts per turn and counts per line both double on an unchanged wheel, the actual pitch stays fixed. A stale setting can therefore be invisible in one length check.",
    "positive": "nmpqCD",
    "hint": "The header determines how a viewer interprets two neighboring lines. The installed wheel, readout and divider determine where those lines were acquired.",
    "errors": [
      {
        "expression": "m*q*C/(n*p*D)-1",
        "why": "This measures the build against the header. The requested reference quantity is the actual travel."
      },
      {
        "expression": "n*p/(m*q)-1",
        "why": "The change in counts per turn also changes the physical size of a count. Use each wheel with its own readout."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 5,
          "m": 6,
          "p": 0.2,
          "q": 0.24,
          "C": 1000,
          "D": 1500
        },
        "result": 0.041666666666666664
      },
      {
        "values": {
          "n": 4,
          "m": 6,
          "p": 0.1,
          "q": 0.12,
          "C": 2000,
          "D": 1800
        },
        "result": -0.5
      }
    ],
    "edition": "2e0ea119bb9b"
  },
  {
    "course": "capstone2",
    "week": "02",
    "title": "Can a spacer be accepted before the probe zero is settled?",
    "prompt": "An inspector reads outside width A and inside slot width B with separate probes. A shared zero offset adds z to the true outside width and subtracts z from the true slot width. Its magnitude is at most u. Each reading also has an independent additive error of magnitude at most e. The two wall thicknesses together must total at least L. Derive the smallest possible signed margin above L. The extreme errors are jointly attainable and all candidate parts have positive walls.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Positive indicated outside width"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Positive indicated slot width below A"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Positive bound on the common offset"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Positive individual reading error bound"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive minimum total wall thickness"
      }
    ],
    "quantity": "Worst total wall thickness minus the requirement",
    "unit": "m",
    "expected": "A-B-2*u-2*e-L",
    "derivation": [
      "Write the two true dimensions in terms of the readings. The differently oriented probes use opposite signs for the common zero.",
      "Subtract the true slot from the true outside width. The same z occurs twice with the same sign in this expression.",
      "Minimize jointly using the largest positive zero and outside error with the most negative slot error. Subtract the required total once."
    ],
    "stepMath": [
      "a=A-z-\\epsilon_A,\\qquad b=B+z-\\epsilon_B",
      "a-b=A-B-2z-\\epsilon_A+\\epsilon_B",
      "m_{\\min}=A-B-2u-2e-L"
    ],
    "check": "A negative margin means this bound cannot establish conformance. It does not establish that the particular spacer is undersize.",
    "positive": "ABueL",
    "hint": "Recover each true width from its own measurement equation. A common offset with opposite signs can reinforce in a difference.",
    "errors": [
      {
        "expression": "A-B-2*e-L",
        "why": "A common zero would cancel for two probes with the same sign. Here the probes have opposite sensitivities."
      },
      {
        "expression": "A-B-2*u-L",
        "why": "The separate errors are still present. They can widen the indicated difference and hide thinner walls."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.015,
          "B": 0.011,
          "u": 0.00003,
          "e": 0.00001,
          "L": 0.00395
        },
        "result": -0.000030000000000000512
      },
      {
        "values": {
          "A": 0.025,
          "B": 0.019,
          "u": 0.00004,
          "e": 0.00003,
          "L": 0.0058
        },
        "result": 0.00006000000000000189
      }
    ],
    "edition": "0924fdde536a"
  },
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
    "week": "04",
    "title": "What would a straight calibration miss halfway to the end?",
    "prompt": "A calibration slide at positions zero, h and 2h gives scanner readings A, B and C. Assume the response is exactly quadratic on this interval and the measurements are exact. A two-point procedure retains only the endpoint line. Derive the quadratic prediction minus the endpoint-line prediction at position x = h/2. Treat the readings as lengths, without inverting the calibration.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Indication at zero"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Indication at the middle position"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Indication at the final position"
      }
    ],
    "quantity": "Quadratic minus linear indication at the quarter point",
    "unit": "m",
    "expected": "3*(2*B-A-C)/8",
    "derivation": [
      "The endpoint line hits both outer measurements. At the center its error relative to the quadratic is fixed by the unused observation.",
      "A quadratic difference with zeros at zero and twice h is proportional to the product of the two distances to the ends. Normalize that product at h.",
      "At x equal to half h the product is three quarters of its central value. The physical spacing cancels at this fixed fraction of the span."
    ],
    "stepMath": [
      "D(h)=B-(A+C)/2",
      "D(x)=D(h)\\,\\frac{x(2h-x)}{h^2}",
      "D(h/2)=\\tfrac34 D(h)=\\tfrac38(2B-A-C)"
    ],
    "check": "Adding a uniform offset or any linear drift to all three readings must leave this difference unchanged. An additional target can test the quadratic assumption.",
    "positive": "",
    "hint": "Subtract the line from the quadratic first. That difference is a quadratic with zeros at the two ends. Use the middle reading to set its scale.",
    "errors": [
      {
        "expression": "B-(A+C)/2",
        "why": "That is the discrepancy at the center, where the bow is largest in magnitude. The requested target is halfway from the left end to that center."
      },
      {
        "expression": "(3*A+6*B-C)/8",
        "why": "This predicts the full quadratic reading. Subtract what the endpoint line would have predicted at the same position."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.001,
          "B": 0.101,
          "C": 0.2
        },
        "result": 0.00037500000000000033
      },
      {
        "values": {
          "A": 0,
          "B": 0.05,
          "C": 0.104
        },
        "result": -0.0014999999999999944
      }
    ],
    "edition": "b951b6368d50"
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
    "week": "06",
    "title": "Can the event log prove that the new line came first?",
    "prompt": "After a simulated interruption, the first valid line is logged at time a by the acquisition clock and the export request at time b by the host clock. At calibration the host was ahead by o, meaning host time minus acquisition time. By the event the offset could have changed by up to d either way. Acquisition and host timestamp errors are bounded by u and v respectively. Find the smallest possible signed interval from the line to the request on the acquisition time scale. Assume the error bounds are jointly attainable and all clocks use seconds.",
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Indicated acquisition time of the valid line"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Indicated host time of the request"
      },
      {
        "name": "o",
        "unit": "s",
        "meaning": "Signed calibrated host lead"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Positive bound on additional relative clock drift"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Positive acquisition timestamp bound"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Positive host timestamp bound"
      }
    ],
    "quantity": "Minimum request time minus line time",
    "unit": "s",
    "expected": "b-a-o-d-u-v",
    "derivation": [
      "Convert the request into acquisition-clock units. Its earliest time uses the lowest possible host timestamp and the largest host lead.",
      "The latest valid line uses the high end of its acquisition-time interval. This reading already lives on the comparison clock.",
      "Subtract the latest possible line from the earliest possible request. A strictly positive interval proves the required order. A zero lower limit still permits a tie."
    ],
    "stepMath": [
      "t_{\\rm req,min}=b-v-(o+d)",
      "t_{\\rm line,max}=a+u",
      "\\Delta_{\\min}=b-a-o-d-u-v"
    ],
    "check": "Moving the origin of both clocks by the same amount cannot change the interval. A negative lower bound alone does not prove that the events actually reversed.",
    "positive": "duv",
    "hint": "A host that is further ahead makes the physical request earlier for the same recorded time. Pair that with the latest possible valid line.",
    "errors": [
      {
        "expression": "b-a+o-d-u-v",
        "why": "A host that runs ahead reports a larger timestamp at the same instant. Subtract that lead when converting back."
      },
      {
        "expression": "b-a-o-d+u-v",
        "why": "An earlier physical line makes the order easier to prove. For a guarantee place the line as late as allowed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1,
          "b": 1.08,
          "o": 0.03,
          "d": 0.01,
          "u": 0.006,
          "v": 0.005
        },
        "result": 0.02900000000000007
      },
      {
        "values": {
          "a": 3,
          "b": 3.04,
          "o": 0.02,
          "d": 0.01,
          "u": 0.01,
          "v": 0.008
        },
        "result": -0.007999999999999965
      }
    ],
    "edition": "dee0cc4a17b1"
  },
  {
    "course": "capstone2",
    "week": "07",
    "title": "Can both qualification blocks finish within the booking?",
    "prompt": "A verification plan reserves a single instrument for time T. Before any trial it needs setup time s. A reference check takes c before the first block, between the two blocks and after the second block. Each block requires N valid runs. The booking also reserves R extra runs in total for records that may be unusable. Every run needs a fixed reset a plus the same recording duration. Nothing overlaps. Find the greatest recording duration per run that still covers the full reserve. Assume a positive result.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive total booking duration"
      },
      {
        "name": "s",
        "unit": "s",
        "meaning": "Positive one-time setup duration"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Positive duration of one reference check"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Positive integer valid runs per block"
      },
      {
        "name": "R",
        "unit": "1",
        "meaning": "Nonnegative whole reserve for both blocks together"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive reset duration before each run"
      }
    ],
    "quantity": "Maximum recording duration per run",
    "unit": "s",
    "expected": "(T-s-3*c)/(2*N+R)-a",
    "derivation": [
      "The booking includes three distinct reference events. Count both planned blocks and the shared reserve before sizing any run.",
      "Each attempted run uses a reset and a recording, including every reserved replacement.",
      "Share the remaining time across the attempted runs, then remove one reset from each share. This checks booking capacity without declaring the data adequate."
    ],
    "stepMath": [
      "n=2N+R,\\qquad T_{\\rm fixed}=s+3c",
      "s+3c+n(a+t)\\le T",
      "t_{\\max}=\\frac{T-s-3c}{2N+R}-a"
    ],
    "check": "With no reserve the available recording time is shared by twice N runs. An extra second of reset reduces every permitted recording by exactly one second.",
    "positive": "TscNa",
    "hint": "List the boundaries of two adjacent blocks. The single reference at their common boundary serves both. Which operations are repeated for a lost record?",
    "errors": [
      {
        "expression": "(T-s-4*c)/(2*N+R)-a",
        "why": "A shared reference between blocks occupies one time slot. The plan does not request a second reference at that boundary."
      },
      {
        "expression": "(T-s-3*c)/(2*N+2*R)-a",
        "why": "The reserve applies to the campaign as a whole. Duplicating it changes the booking."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 400,
          "s": 20,
          "c": 8,
          "N": 6,
          "R": 2,
          "a": 4
        },
        "result": 21.428571428571427
      },
      {
        "values": {
          "T": 900,
          "s": 30,
          "c": 20,
          "N": 10,
          "R": 5,
          "a": 6
        },
        "result": 26.4
      }
    ],
    "edition": "2947f0eb32e1"
  },
  {
    "course": "capstone2",
    "week": "08",
    "title": "How much bow remains after removing the mounting line?",
    "prompt": "During one scan, three targets give signed position errors A, B and C. The center target lies a fraction f of the way from the left target to the right. A fixture shift adds an arbitrary offset and linear tilt to every error. Each reading has an independent absolute error bound u. Find the greatest possible signed central departure above the straight line through the true end errors. All three reading errors may reach their bounds together.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Signed left reading"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Signed intermediate reading"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Signed right reading"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Position fraction strictly between zero and one"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Positive absolute bound on each measurement"
      }
    ],
    "quantity": "Upper bound on signed departure",
    "unit": "m",
    "expected": "B-(1-f)*A-f*C+2*u",
    "derivation": [
      "Subtract the line through the two measured ends at the actual fraction f. Any shared offset and linear tilt cancel in this contrast.",
      "For the largest signed departure place the center high and both endpoints low. The two endpoint weights sum to one.",
      "Collect the terms. The bound is for a signed departure. An absolute bow requirement would need the lower extreme too."
    ],
    "stepMath": [
      "D_{\\rm obs}=B-[(1-f)A+fC]",
      "D_{\\max}=(B+u)-(1-f)(A-u)-f(C-u)",
      "D_{\\max}=D_{\\rm obs}+2u"
    ],
    "check": "As the middle target approaches the left end, the contrast becomes the difference between two nearby readings. Their independent errors can still point in opposite directions.",
    "positive": "fu",
    "hint": "Use an interpolated end reading at the intermediate target. How much can that interpolated line move when both end readings shift by the same bound?",
    "errors": [
      {
        "expression": "B-(A+C)/2+2*u",
        "why": "Equal endpoint weights assume that the target is exactly halfway along the span. Use its measured position fraction."
      },
      {
        "expression": "B-(1-f)*A-f*C+3*u",
        "why": "The endpoint contributions are weighted before combining. Two endpoints moving down by u lower their connecting line by u."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.00005,
          "B": 0.0001,
          "C": -0.00001,
          "f": 0.25,
          "u": 0.00001
        },
        "result": 0.000085
      },
      {
        "values": {
          "A": -0.0001,
          "B": 0.00001,
          "C": 0.0004,
          "f": 0.6,
          "u": 0.00002
        },
        "result": -0.00015000000000000001
      }
    ],
    "edition": "69dab670b3a8"
  },
  {
    "course": "capstone2",
    "week": "09",
    "title": "How much farther does the carriage move during the second half?",
    "prompt": "While a scanner shutter is open for time T, carriage velocity follows the quadratic law below. Motion stays forward throughout. The log gives a, the initial acceleration, and j, the constant jerk. Find the signed difference between distance traveled in the second half of the exposure and distance traveled in the first half. The initial speed is unavailable.",
    "givenMath": [
      "v(t)=v_0+at+\\tfrac12 jt^2"
    ],
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive exposure duration"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Signed initial acceleration"
      },
      {
        "name": "j",
        "unit": "m/s^3",
        "meaning": "Signed constant jerk"
      }
    ],
    "quantity": "Second-half distance minus first-half distance",
    "unit": "m",
    "expected": "a*T^2/4+j*T^3/8",
    "derivation": [
      "Use a time shift to express both integrals over the same interval. The stated direction lets distance be evaluated by integrating velocity.",
      "Expand the shifted square before subtracting. The constant starting speed disappears.",
      "Integrate all three terms. The two jerk contributions are equal after integration."
    ],
    "stepMath": [
      "D=\\int_0^{T/2}[v(t+T/2)-v(t)]\\,dt",
      "v(t+T/2)-v(t)=aT/2+jtT/2+jT^2/8",
      "D=aT^2/4+jT^3/8"
    ],
    "check": "If acceleration is zero at mid-exposure, the velocity profile is symmetric about that instant. Both halves must then cover equal distance.",
    "positive": "T",
    "hint": "Pair each instant in the first half with one half interval later. The same starting velocity contributes to both.",
    "errors": [
      {
        "expression": "a*T^2/4+j*T^3/16",
        "why": "One jerk contribution comes from the squared time shift and another from its cross term with t. Both survive integration."
      },
      {
        "expression": "a*T^2/2+j*T^3/6",
        "why": "This is the full-interval travel beyond the constant-speed contribution. The half-to-half contrast removes twice the first half."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 0.12,
          "a": 0.4,
          "j": 1.2
        },
        "result": 0.0016992
      },
      {
        "values": {
          "T": 0.04,
          "a": -0.2,
          "j": 3
        },
        "result": -0.000056000000000000006
      }
    ],
    "edition": "e6817ffd4cd1"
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
    "week": "11",
    "title": "How much delay remains after reversing the scan?",
    "prompt": "For a scanner with signed speed v a proposed residual model is a fixed bias plus a direction term that flips sign with travel and a timing shift multiplied by v. Readings A and B are the signed residuals at speeds +u and −u. Readings C and D use +w and −w, with w larger than u. Keep the sign of every residual in one fixed coordinate system. Assuming the model holds, recover the signed timing shift independently of the bias and the direction term.",
    "givenMath": [
      "e(v)=b+h\\,\\operatorname{sgn}(v)+v\\tau"
    ],
    "variables": [
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Positive low speed magnitude"
      },
      {
        "name": "w",
        "unit": "m/s",
        "meaning": "Higher speed magnitude above u"
      },
      {
        "name": "A",
        "unit": "m",
        "meaning": "Residual at positive low speed"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Residual at negative low speed"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Residual at positive high speed"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Residual at negative high speed"
      }
    ],
    "quantity": "Signed timing shift",
    "unit": "s",
    "expected": "(C-D-A+B)/(2*(w-u))",
    "derivation": [
      "At each magnitude take the positive-direction reading minus the negative-direction reading, then divide by two. The fixed bias cancels.",
      "Subtract these two odd components. The direction term h is independent of speed magnitude in this proposed model.",
      "Divide by the speed change. A third speed can now test whether the inferred timing shift predicts an independent direction pair."
    ],
    "stepMath": [
      "(A-B)/2=h+u\\tau,\\qquad(C-D)/2=h+w\\tau",
      "(C-D-A+B)/2=(w-u)\\tau",
      "\\tau=\\frac{C-D-A+B}{2(w-u)}"
    ],
    "check": "The two pair means should agree if the fixed bias is truly constant. A changing mean would challenge the model even if the formula returns a number.",
    "positive": "uw",
    "hint": "Use a half difference for each direction pair. Which unwanted term stays the same between the two half differences?",
    "errors": [
      {
        "expression": "(C-D)/(2*w)",
        "why": "One direction pair removes the fixed bias but still includes the speed-independent direction effect."
      },
      {
        "expression": "(C-D-A+B)/(w-u)",
        "why": "Each direction difference contains two copies of the timing contribution because the signed speed reverses."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 0.1,
          "w": 0.3,
          "A": 0.0005,
          "B": -0.0001,
          "C": 0.0009,
          "D": -0.0005
        },
        "result": 0.002
      },
      {
        "values": {
          "u": 0.2,
          "w": 0.5,
          "A": 0.0002,
          "B": 0.0004,
          "C": -0.0001,
          "D": 0.0007
        },
        "result": -0.0010000000000000002
      }
    ],
    "edition": "254c7da4c9bd"
  },
  {
    "course": "capstone2",
    "week": "12",
    "title": "Which workflow produced more usable drawings?",
    "prompt": "Each of n clerks tries both workflows on matched drawings, one per workflow. In the new workflow the wrong-revision count is a and the unreadable-file count is b. These groups are disjoint and all other files are correct. The earlier workflow has c correct files. Exactly d clerks succeed in both. Compare only clerks who succeeded under just one workflow. Find the share of this group that succeeded only with the new workflow. Assume the counts are consistent and the group is nonempty.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive number of paired trials"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Whole count of wrong revisions in the new workflow"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Whole count of unreadable new files"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Whole count of earlier successes"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Whole count of successes under both workflows"
      }
    ],
    "quantity": "Share of discordant pairs favoring the new workflow",
    "unit": "1",
    "expected": "(n-a-b-d)/(n-a-b+c-2*d)",
    "derivation": [
      "The new workflow has two disjoint failure groups. Subtract both from the paired total to get its true successes.",
      "Remove the joint successes from each marginal count separately. These two remaining groups are the clerks whose outcomes differ.",
      "Normalize the first group by the sum of both. Report the paired counts alongside the share so readers can see how much evidence is available."
    ],
    "stepMath": [
      "s_{\\rm new}=n-a-b",
      "n_{\\rm new\\ only}=n-a-b-d,\\qquad n_{\\rm old\\ only}=c-d",
      "f=\\frac{n-a-b-d}{n-a-b+c-2d}"
    ],
    "check": "If no one succeeds only in the earlier workflow, every changed outcome favors the new one. Adding a clerk successful under both must leave this share unchanged.",
    "positive": "n",
    "hint": "Draw a two-by-two table for correct versus unusable. A successful file opening with the wrong revision belongs on the unusable side.",
    "errors": [
      {
        "expression": "(n-a-b-d)/n",
        "why": "The numerator identifies new-only successes, but the denominator includes clerks with unchanged outcomes. Restrict it to discordant pairs."
      },
      {
        "expression": "(n-a-b-d)/(n-a-b+c-d)",
        "why": "Subtracting the overlap once counts everyone successful under either workflow. Joint successes must leave both margins."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 30,
          "a": 4,
          "b": 3,
          "c": 21,
          "d": 16
        },
        "result": 0.5833333333333334
      },
      {
        "values": {
          "n": 50,
          "a": 8,
          "b": 4,
          "c": 41,
          "d": 32
        },
        "result": 0.4
      }
    ],
    "edition": "41ebcee50953"
  },
  {
    "course": "capstone2",
    "week": "13",
    "title": "How long can the local archive stand alone?",
    "prompt": "During a network outage the scanner keeps every new file locally. A redundant copy uses fraction r of the main file size in additional storage. The station receives f accepted files per second, each with mean main size B bytes. A diagnostic stream also consumes g bytes per second. Of M installed bytes, H are already occupied and a fraction p of total installed capacity must stay empty. In a continuous mean-rate model find the time until the reserve is reached. Assume the initial free space exceeds the reserve and there is no deletion.",
    "variables": [
      {
        "name": "M",
        "unit": "1",
        "meaning": "Positive total installed bytes"
      },
      {
        "name": "H",
        "unit": "1",
        "meaning": "Nonnegative initial occupied bytes below usable capacity"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Reserve fraction between zero and one"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive extra copy size per main file size"
      },
      {
        "name": "f",
        "unit": "1/s",
        "meaning": "Positive accepted files per second"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Positive mean main byte count per accepted file"
      },
      {
        "name": "g",
        "unit": "1/s",
        "meaning": "Positive diagnostic bytes per second"
      }
    ],
    "quantity": "Modeled time to the reserve",
    "unit": "s",
    "expected": "(M*(1-p)-H)/(f*B*(1+r)+g)",
    "derivation": [
      "Remove occupied bytes and the protected reserve before estimating any active write time. The reserve is tied to installed capacity.",
      "The extra copy grows with the incoming files. The diagnostic channel has its own byte rate.",
      "The capacity remaining for writes falls linearly at this modeled rate. An outage plan should separately test bursts and the largest actual files."
    ],
    "stepMath": [
      "S=M-H-pM",
      "R=fB(1+r)+g",
      "T=\\frac{M(1-p)-H}{fB(1+r)+g}"
    ],
    "check": "If scanning pauses while diagnostics continue, the model still consumes space. If occupied space approaches the usable capacity, remaining time approaches zero.",
    "positive": "MrfBg",
    "hint": "Reserve space is a fraction of the installed capacity. Which stream grows even when no new drawing is being scanned?",
    "errors": [
      {
        "expression": "((M-H)*(1-p))/(f*B*(1+r)+g)",
        "why": "The reserve is specified against installed bytes. Taking a fraction of the remaining free space understates the reserve."
      },
      {
        "expression": "(M*(1-p)-H)/((f*B+g)*(1+r))",
        "why": "Only the accepted files receive extra copies. The diagnostic stream is written once."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 5000000000,
          "H": 1000000000,
          "p": 0.1,
          "r": 0.4,
          "f": 0.5,
          "B": 10000000,
          "g": 64000
        },
        "result": 495.46998867497166
      },
      {
        "values": {
          "M": 2000000000,
          "H": 600000000,
          "p": 0.2,
          "r": 0.25,
          "f": 2,
          "B": 2000000,
          "g": 100000
        },
        "result": 196.07843137254903
      }
    ],
    "edition": "c0a93859ca90"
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
