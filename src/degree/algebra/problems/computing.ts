import type {Application} from '../check'

export default [
  {
    "course": "computing",
    "week": "01",
    "title": "What distance was omitted by integer division?",
    "prompt": "A feeder advances by pitch p per screw revolution. The counter records n pulses in each of N identical runs and produces c pulses per screw revolution. A program stores only the quotient from dividing n by c and drops the remainder r on every run. The screw does not slip and each pulse represents the same forward travel. Find the total distance missing from the program’s report. Use the supplied remainder directly.",
    "variables": [
      {
        "name": "p",
        "unit": "m",
        "meaning": "Positive feed pitch per revolution"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive whole pulses per revolution"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Positive whole number of runs"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Whole remainder from zero through c minus one"
      }
    ],
    "quantity": "True travel minus reported travel",
    "unit": "m",
    "expected": "N*p*r/c",
    "derivation": [
      "Write each count as complete turns plus the discarded pulses. The quotient stored by the program is the integer q.",
      "Recover the actual travel for one run. The integer part contributes equally to the true and reported values.",
      "The routine truncates each run separately. Sum the identical missing distances before rounding any result for display."
    ],
    "stepMath": [
      "n=cq+r,\\qquad 0\\le r<c",
      "s=p(q+r/c),\\qquad s_{\\rm log}=pq",
      "\\Delta s=Npr/c"
    ],
    "check": "If the remainders across several runs add to one full turn, the separate truncations lose an entire pitch. One division at the end would retain that turn.",
    "positive": "pcN",
    "hint": "Treat the discarded pulses as a fraction of one turn before multiplying by pitch. How often is that remainder dropped?",
    "errors": [
      {
        "expression": "p*r/c",
        "why": "This covers one run. The program discards a separate remainder each time the counter resets."
      },
      {
        "expression": "N*p*r",
        "why": "The remainder counts pulses. Each one advances only a fraction of a pitch."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.005,
          "c": 200,
          "N": 8,
          "r": 25
        },
        "result": 0.005
      },
      {
        "values": {
          "p": 0.012,
          "c": 48,
          "N": 5,
          "r": 7
        },
        "result": 0.008749999999999999
      }
    ],
    "edition": "3417daf9fba9"
  },
  {
    "course": "computing",
    "week": "02",
    "title": "How late is the timestamp on a block average?",
    "prompt": "A logger samples at constant interval h. A processing loop keeps every kth reading starting at index i, and averages n retained readings with equal weights. It labels the average with the time of the last retained reading. On a linear ramp the average exactly equals the signal at one representative time. Find how far the printed label lies after that time. Assume a nonzero ramp slope and no delay in the sensor.",
    "variables": [
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive raw sampling interval"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Positive integer stride"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Number of retained readings, an integer above one"
      }
    ],
    "quantity": "Timestamp lag of the average",
    "unit": "s",
    "expected": "k*h*(n-1)/2",
    "derivation": [
      "Number retained observations from zero through n minus one. The raw index advances by k each time.",
      "Averaging a linear ramp is equivalent to evaluating it at the mean timestamp. Equal spacing makes this the midpoint between the first and last timestamps.",
      "Subtract that time from the final label. The initial index has no effect on the lag."
    ],
    "stepMath": [
      "t_j=t_i+jkh,\\quad 0\\le j\\le n-1",
      "\\bar t=t_i+(n-1)kh/2",
      "t_{n-1}-\\bar t=(n-1)kh/2"
    ],
    "check": "Two retained readings with stride three span three raw intervals. Their average belongs halfway between them, even when the loop started far into the file.",
    "positive": "hkn",
    "hint": "Write the indices of the first and last retained observations. How many stride intervals fit between them?",
    "errors": [
      {
        "expression": "n*k*h/2",
        "why": "There is one fewer gap than retained readings. The last retained timestamp belongs to index n minus one within the block."
      },
      {
        "expression": "h*(n-1)/2",
        "why": "This uses the raw sample spacing. Each move between retained samples crosses k raw intervals."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.01,
          "k": 4,
          "n": 10
        },
        "result": 0.18000000000000002
      },
      {
        "values": {
          "h": 0.2,
          "k": 3,
          "n": 2
        },
        "result": 0.30000000000000004
      }
    ],
    "edition": "875a45b1973d"
  },
  {
    "course": "computing",
    "week": "03",
    "title": "When does the acceptance window disappear?",
    "prompt": "A force gauge displays the true positive load multiplied by an unknown gain, then adds an offset. The gain can differ from one by at most g, with 0 ≤ g < 1. The offset can independently take any value between −b and +b. A program accepts a reading only if every compatible load lies in the inclusive band from L to h. For a continuous display, find the largest g that still allows at least one accepted reading.",
    "variables": [
      {
        "name": "L",
        "unit": "N",
        "meaning": "Lower true load limit, positive"
      },
      {
        "name": "h",
        "unit": "N",
        "meaning": "Upper true load limit, greater than L"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Hard bound on offset magnitude, positive and less than half the band width"
      }
    ],
    "quantity": "Largest admissible gain deviation",
    "unit": "1",
    "expected": "(h-L-2*b)/(h+L)",
    "derivation": [
      "A possible display y ≤ b could come from an arbitrarily small positive load. For y > b the smallest compatible load is (y − b)/(1 + g), so require y ≥ L(1 + g) + b.",
      "The largest compatible load is (y + b)/(1 − g). Keeping this at most h requires y ≤ h(1 − g) − b.",
      "The interval closes to a single reading when the lower and upper limits coincide. Equate them and collect both gain terms on one side."
    ],
    "check": "If the offset allowance grows to half the load band, only zero gain error would leave any accepted reading. The surviving reading then sits at the midpoint.",
    "positive": "Lhb",
    "hint": "Draw the lowest and highest possible displays at each true load limit. Which two extremes face the interior of the acceptance window?",
    "errors": [
      {
        "expression": "(h-L)/(h+L)",
        "why": "This is the maximum gain deviation for a perfectly zeroed gauge. The offset can consume room at both ends of the display window."
      },
      {
        "expression": "(h-L-b)/(h+L)",
        "why": "One offset allowance protects only one side. A high offset can disguise a low load, and a low offset can disguise a high load."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 12,
          "h": 20,
          "b": 0.8
        },
        "result": 0.2
      },
      {
        "values": {
          "L": 72,
          "h": 95,
          "b": 2.5
        },
        "result": 0.10778443113772446
      }
    ],
    "edition": "fe7e4bb49d21"
  },
  {
    "course": "computing",
    "week": "04",
    "title": "Which side of the converged solution did the loop land on?",
    "prompt": "A fixed-point routine for a signed actuator offset has an affine update with slope −q on every iteration, where q lies strictly between zero and one. The last two entries are A followed by B. The constant term is missing from the log. Derive the signed amount to add to B to reach the exact fixed point. Assume exact arithmetic.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Previous signed offset"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Most recent signed offset"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Magnitude of the negative slope, strictly between zero and one"
      }
    ],
    "quantity": "Fixed point minus B",
    "unit": "m",
    "expected": "q*(A-B)/(1+q)",
    "derivation": [
      "Let d stand for the missing constant. The final logged move and a stationary move use exactly the same rule.",
      "Subtract the logged move. The next correction points back toward the previous entry.",
      "Put the unknown corrections together. Their combined coefficient exceeds one because the update reverses the error."
    ],
    "stepMath": [
      "B=d-qA,\\qquad x_*=d-qx_*",
      "x_*-B=q(A-x_*)=q[(A-B)-(x_*-B)]",
      "x_*-B=\\frac{q(A-B)}{1+q}"
    ],
    "check": "For two distinct entries the fixed point lies strictly between them, closer to B. If the two entries agree the required correction is zero.",
    "positive": "q",
    "hint": "Use the same unknown constant for the logged update and the fixed-point equation. The slope is negative, even when the offsets are both positive.",
    "errors": [
      {
        "expression": "q*(A-B)/(1-q)",
        "why": "A denominator of one minus q describes a positive slope. Here the later changes alternate in sign."
      },
      {
        "expression": "q*(A-B)",
        "why": "This is the change on just the next pass. The subsequent reversal reduces the correction to convergence."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.012,
          "B": 0.009,
          "q": 0.5
        },
        "result": 0.0010000000000000002
      },
      {
        "values": {
          "A": -0.02,
          "B": 0.01,
          "q": 0.75
        },
        "result": -0.012857142857142857
      }
    ],
    "edition": "7f0a9ca74d2c"
  },
  {
    "course": "computing",
    "week": "05",
    "title": "What value should the inverse calibration return?",
    "prompt": "A function converts pressure P to raw voltage by multiplying by a and adding b. A second function multiplies that voltage by gain g, then subtracts a trim t in volts. The recorded voltage is Y. A round-trip test should recover the original pressure by composing the inverse functions. Derive that expected pressure, assuming neither function clips or rounds.",
    "variables": [
      {
        "name": "a",
        "unit": "V/Pa",
        "meaning": "Positive pressure sensitivity"
      },
      {
        "name": "b",
        "unit": "V",
        "meaning": "Signed sensor offset"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Positive amplifier gain"
      },
      {
        "name": "t",
        "unit": "V",
        "meaning": "Signed trim subtracted after amplification"
      },
      {
        "name": "Y",
        "unit": "V",
        "meaning": "Final recorded voltage"
      }
    ],
    "quantity": "Pressure returned by the inverse chain",
    "unit": "Pa",
    "expected": "((Y+t)/g-b)/a",
    "derivation": [
      "Name the intermediate voltage u. Only the second function sees the trim.",
      "Add back the trim in output volts. Divide by gain to return to the sensor’s voltage scale.",
      "Undo the sensor offset on that scale, then divide by sensitivity. This expression can serve as an independent round-trip expectation."
    ],
    "stepMath": [
      "u=aP+b,\\qquad Y=gu-t",
      "u=(Y+t)/g",
      "P=\\frac{Y+t-gb}{ag}"
    ],
    "check": "At zero pressure the recorder should show the amplified offset minus the trim. Feeding that reading to the inverse must give zero for any allowed gain.",
    "positive": "ag",
    "hint": "Invert the last operation first. Which offset was amplified with the pressure signal?",
    "errors": [
      {
        "expression": "(Y+t-b)/(a*g)",
        "why": "The raw offset passed through the amplifier too. On the output scale it is multiplied by the gain."
      },
      {
        "expression": "((Y-t)/g-b)/a",
        "why": "The last function subtracts trim. Its inverse must restore it before undoing gain."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.0002,
          "b": 0.15,
          "g": 4,
          "t": 0.1,
          "Y": 2.3
        },
        "result": 2249.9999999999995
      },
      {
        "values": {
          "a": 0.0005,
          "b": -0.1,
          "g": 2,
          "t": -0.15,
          "Y": 0.55
        },
        "result": 600.0000000000001
      }
    ],
    "edition": "d73637dc9d80"
  },
  {
    "course": "computing",
    "week": "06",
    "title": "Two tables for one belt speed",
    "prompt": "A belt model tabulates available drive force and opposing drag at the same two speeds u and v. Drive force falls from a to b and drag rises from c to d. Each table uses a straight segment between its rows. At which speed does the program predict steady motion with no other forces?",
    "variables": [
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "First speed, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Second speed, greater than u"
      },
      {
        "name": "a",
        "unit": "N",
        "meaning": "Drive force at u, positive"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Drive force at v, positive and less than a"
      },
      {
        "name": "c",
        "unit": "N",
        "meaning": "Drag at u, positive and less than a"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Drag at v, greater than both c and b"
      }
    ],
    "quantity": "Predicted balance speed",
    "unit": "m/s",
    "expected": "u+(v-u)*(a-c)/(a-c+d-b)",
    "derivation": [
      "Subtract the drag column from the drive column. The net force goes from a positive surplus a − c to a deficit of magnitude d − b.",
      "The surplus falls linearly. It reaches zero after the fraction (a − c)/(a − c + d − b) of the interval.",
      "Scale that fraction by the speed spacing and restore the starting speed. This gives the unique crossing of these segments."
    ],
    "check": "Equal initial surplus and final deficit put the balance halfway between the speeds. Adding a common constant to both force tables leaves that speed unchanged.",
    "positive": "uvabcd",
    "hint": "How far does the net force have to fall to reach zero, relative to its full change between rows?",
    "errors": [
      {
        "expression": "u+(v-u)*(d-b)/(a-c+d-b)",
        "why": "The final deficit gives the fraction of the interval measured back from v. Advancing from u uses the initial surplus."
      },
      {
        "expression": "(v-u)*(a-c)/(a-c+d-b)",
        "why": "This gives the speed increase above the first tabulated speed. The interpolation starts at u."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 0.5,
          "v": 3,
          "a": 19,
          "b": 7,
          "c": 4,
          "d": 12
        },
        "result": 2.375
      },
      {
        "values": {
          "u": 2,
          "v": 9,
          "a": 18,
          "b": 14,
          "c": 11,
          "d": 25
        },
        "result": 4.722222222222221
      }
    ],
    "edition": "a38a1cff4b44"
  },
  {
    "course": "computing",
    "week": "07",
    "title": "What speeds could the missing row hide?",
    "prompt": "A motor log gives speed A at time zero, a missing speed at time h and speed B at time 2h. On each segment the magnitude of acceleration never exceeds g. Assume B exceeds A by less than 2gh and any piecewise linear speed history within that bound is admissible. Find the width of the allowable interval for the missing speed. No other speed limits apply.",
    "variables": [
      {
        "name": "A",
        "unit": "m/s",
        "meaning": "Earlier speed, positive and above gh"
      },
      {
        "name": "B",
        "unit": "m/s",
        "meaning": "Later speed between A and A plus 2gh"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Positive bound on acceleration magnitude"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive time between consecutive rows"
      }
    ],
    "quantity": "Largest possible missing speed minus smallest",
    "unit": "m/s",
    "expected": "2*g*h-(B-A)",
    "derivation": [
      "The missing observation must be reachable from the first speed. It must also be able to reach the last speed in one more interval.",
      "Use the intersection. B gives the larger lower limit and A the smaller upper limit. The assumed change guarantees that they do not cross.",
      "Subtract the two limits. Joining the readings with straight segments attains either endpoint without violating the acceleration bound on either segment."
    ],
    "stepMath": [
      "A-gh\\le u\\le A+gh,\\qquad B-gh\\le u\\le B+gh",
      "B-gh\\le u\\le A+gh",
      "\\Delta u=2gh-(B-A)"
    ],
    "check": "When the overall speed gain approaches its physical maximum, the uncertainty collapses. A linear interpolation usually gives just one admissible value.",
    "positive": "ABgh",
    "hint": "Start at each known observation separately. Which upper bound and which lower bound are tighter when the second speed is higher?",
    "errors": [
      {
        "expression": "2*g*h",
        "why": "That is the width obtained from either reading alone. A later, higher speed removes part of the lower end."
      },
      {
        "expression": "2*g*h+B-A",
        "why": "This spans the outside edges of both intervals. Both observations must hold for the same missing row."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 3,
          "B": 3.6,
          "g": 2,
          "h": 0.2
        },
        "result": 0.20000000000000018
      },
      {
        "values": {
          "A": 8,
          "B": 9,
          "g": 1.5,
          "h": 0.8
        },
        "result": 1.4000000000000004
      }
    ],
    "edition": "5b7a356ef086"
  },
  {
    "course": "computing",
    "week": "08",
    "title": "Can the program retain a tiny reduction in deflection?",
    "prompt": "A component with stiffness k carries a constant force F. A thin parallel reinforcement adds stiffness d. A program computes the reduction in deflection by subtracting the two nearly equal deflections. Derive an equivalent expression that uses d explicitly and avoids subtracting nearly equal values. Return the positive reduction. Assume positive, finite inputs in a range without overflow or underflow.",
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive applied force"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive original stiffness"
      },
      {
        "name": "d",
        "unit": "N/m",
        "meaning": "Positive added stiffness small relative to k"
      }
    ],
    "quantity": "Original deflection minus reinforced deflection",
    "unit": "m",
    "expected": "F*d/(k*(k+d))",
    "derivation": [
      "The parallel branches share a displacement, so the new stiffness is their sum. The unsimplified difference loses information when the two computed results are nearly the same.",
      "Combine the terms symbolically. The large common product cancels exactly in algebra.",
      "Evaluate the old displacement times the small stiffness fraction. Even if the denominator sum rounds to k, the small numerator is still present."
    ],
    "stepMath": [
      "\\Delta x=\\frac Fk-\\frac F{k+d}",
      "\\Delta x=\\frac{F(k+d)-Fk}{k(k+d)}",
      "\\Delta x=\\frac Fk\\,\\frac{d}{k+d}"
    ],
    "check": "The fractional reduction must be below one. The checker tests algebraic identity, so inspect the evaluation order yourself before putting a mathematically correct expression in code.",
    "positive": "Fkd",
    "hint": "Put the two deflections over one denominator and simplify the numerator on paper, before taking floating-point values.",
    "errors": [
      {
        "expression": "F*d/k^2",
        "why": "This is a first-order approximation. Keep the extra stiffness in the denominator for exact agreement at finite d."
      },
      {
        "expression": "F*d/(k+d)^2",
        "why": "One factor represents the original branch before reinforcement. Only the second factor should include the added stiffness."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 80,
          "k": 50000,
          "d": 0.5
        },
        "result": 1.5999840001599985e-8
      },
      {
        "values": {
          "F": 25,
          "k": 3200,
          "d": 5
        },
        "result": 0.00001218798751950078
      }
    ],
    "edition": "c8b16f6872ac"
  },
  {
    "course": "computing",
    "week": "09",
    "title": "Which corner of the scale carries the eccentric load?",
    "prompt": "A rigid platform has vertical load cells at (0, 0), (a, 0) and (b, c). A downward force P acts at (x, y) strictly inside their triangle. The empty platform has been tared and no other forces or couples act. Find the upward reaction at (a, 0). Use signed moments with all distances in the same coordinates.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive horizontal position of the requested cell"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal offset of the third cell between zero and a"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Positive height of the third cell in the plan view"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive magnitude of the applied force"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive horizontal load coordinate"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Positive second load coordinate"
      }
    ],
    "quantity": "Increase of the second cell reading",
    "unit": "N",
    "expected": "P*(c*x-b*y)/(a*c)",
    "derivation": [
      "Use the moment about the horizontal baseline to find the third reaction. The other two cells sit on that line.",
      "Balance moments about the other coordinate axis. Both off-origin cells contribute to the moment from the applied load.",
      "Substitute the third reaction and divide by the second lever arm. Only vertical force balance remains for the first cell."
    ],
    "stepMath": [
      "cR_3=Py",
      "aR_2+bR_3=Px",
      "R_2=\\frac{P(cx-by)}{ac}"
    ],
    "check": "Moving the load onto the line joining the origin and the third cell should unload the second cell. A negative result for an interior point calls for a coordinate check.",
    "positive": "abcPxy",
    "hint": "One moment equation isolates the cell off the horizontal baseline. Include its horizontal lever arm when solving for the requested reaction.",
    "errors": [
      {
        "expression": "P*x/a",
        "why": "The third cell also resists moment about the vertical line on the plan. Its horizontal coordinate is nonzero."
      },
      {
        "expression": "P*(c*x+b*y)/(a*c)",
        "why": "The third reaction supplies some of the required moment. It reduces the share that remains for the second cell."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 2,
          "b": 0.4,
          "c": 1,
          "P": 120,
          "x": 0.6,
          "y": 0.3
        },
        "result": 28.8
      },
      {
        "values": {
          "a": 1,
          "b": 0.2,
          "c": 0.8,
          "P": 75,
          "x": 0.4,
          "y": 0.5
        },
        "result": 20.625
      }
    ],
    "edition": "e51f7decc067"
  },
  {
    "course": "computing",
    "week": "10",
    "title": "How much of the bracket can the measurements support?",
    "prompt": "A continuous force residual increases with stroke, with slope at most k and strictly positive everywhere. At stroke zero the recorded residual is −A. At stroke L it is B. Either record can err by up to e, with A and B both larger than e. The true zero lies between the two strokes. Derive the width of the narrowest closed interval guaranteed to contain it using these readings and the slope ceiling alone. Assume kL exceeds A + B.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive bracket length"
      },
      {
        "name": "A",
        "unit": "N",
        "meaning": "Positive magnitude of the left reading above e"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Positive right reading above e"
      },
      {
        "name": "e",
        "unit": "N",
        "meaning": "Positive absolute error limit"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive upper limit on slope"
      }
    ],
    "quantity": "Guaranteed bracket width",
    "unit": "m",
    "expected": "L-(A+B-2*e)/k",
    "derivation": [
      "The closest the actual left residual can lie to zero is a force gap A minus e. Even at slope k, the crossing must be at least that gap divided by k from the left.",
      "Apply the same argument backward from the right. The last portion of the rise requires at least the distance shown.",
      "Subtract the endpoints. A graph that takes the steepest slope on one side and a smaller positive slope on the other can approach either limit, so no smaller closed interval is guaranteed."
    ],
    "stepMath": [
      "x_*\\ge(A-e)/k",
      "x_*\\le L-(B-e)/k",
      "W=L-\\frac{A+B-2e}{k}"
    ],
    "check": "Increasing uncertainty must widen the interval. If either reading loses its certified sign, reconsider whether the initial bracket is justified.",
    "positive": "LABek",
    "hint": "Even the fastest admissible rise needs some distance to reach zero. What is the smallest true force gap on each side?",
    "errors": [
      {
        "expression": "L-(A+B)/k",
        "why": "The recorded magnitudes need not be the true gaps. Use the smallest gaps consistent with the readings for a guarantee."
      },
      {
        "expression": "L-(A+B+2*e)/k",
        "why": "These use the largest possible gaps and remove too much of the bracket. A closer true endpoint allows a nearer crossing."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.5,
          "A": 3,
          "B": 4,
          "e": 0.5,
          "k": 20
        },
        "result": 0.2
      },
      {
        "values": {
          "L": 0.2,
          "A": 5,
          "B": 6,
          "e": 1,
          "k": 100
        },
        "result": 0.11
      }
    ],
    "edition": "3da5625d2fcb"
  },
  {
    "course": "computing",
    "week": "11",
    "title": "Noise in a three-sample acceleration",
    "prompt": "A logger takes position samples at times −a, 0 and b. It computes the secant velocity on each adjacent interval. The reported acceleration is the later velocity minus the earlier one, divided by the time between interval midpoints. Clocks are exact. What is the largest absolute change in this estimate that independent position errors of magnitude at most e can cause?",
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Duration of the earlier interval, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Duration of the later interval, positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Hard error bound for each position, positive"
      }
    ],
    "quantity": "Largest change from position error",
    "unit": "m/s^2",
    "expected": "4*e/(a*b)",
    "derivation": [
      "A secant uses a position difference. Its possible velocity error ranges from −2e to +2e divided by the interval duration.",
      "The shared middle sample matters twice. Put it low by e and the outer samples high by e. The first secant errs low and the second high, so the error difference reaches 2e/a + 2e/b.",
      "Their midpoints are (a + b)/2 apart. Divide by that spacing and cancel the common factor a + b. The result bounds measurement error alone."
    ],
    "check": "At equal spacing h the acceleration weights are proportional to 1, −2 and 1. Their magnitudes sum to four. A constant offset in all three readings cancels instead.",
    "positive": "abe",
    "hint": "Try assigning opposite errors to consecutive positions. Can the middle sample make both velocity errors push the acceleration in the same direction?",
    "errors": [
      {
        "expression": "2*e/(a*b)",
        "why": "This is the contribution available from the middle sample alone. The two outer samples together can contribute just as much."
      },
      {
        "expression": "4*e/(a+b)^2",
        "why": "The first and last timestamps span two intervals. For equal steps the denominator of the second difference uses the square of one step."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.02,
          "b": 0.07,
          "e": 0.000002
        },
        "result": 0.0057142857142857125
      },
      {
        "values": {
          "a": 0.8,
          "b": 0.25,
          "e": 0.0001
        },
        "result": 0.002
      }
    ],
    "edition": "61c64b859faf"
  },
  {
    "course": "computing",
    "week": "12",
    "title": "What is the mean speed before the event?",
    "prompt": "A logger records speeds u and v at consecutive times separated by h. The signal is assumed linear between samples and increases through trigger speed w. The record before this interval already covers duration T and distance D. Find the overall mean speed from the start of that record up to the interpolated trigger instant, excluding all later travel.",
    "variables": [
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Positive speed at the start of the interval"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Final speed strictly above w"
      },
      {
        "name": "w",
        "unit": "m/s",
        "meaning": "Trigger speed strictly above u"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive sampling interval"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive duration accumulated before the interval"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Positive travel during that duration"
      }
    ],
    "quantity": "Mean speed through the event",
    "unit": "m/s",
    "expected": "(D*(v-u)+h*(w-u)*(u+w)/2)/(T*(v-u)+h*(w-u))",
    "derivation": [
      "The fraction of the speed rise completed is also the fraction of elapsed time in this interval. Stop the integration clock at that point.",
      "Integrate the partial interval with the starting speed and trigger speed. Add its duration and distance to the two earlier totals.",
      "Multiply top and bottom by the full speed increase. The final sample appears only through the interpolation slope."
    ],
    "stepMath": [
      "\\tau=h\\frac{w-u}{v-u}",
      "\\bar v=\\frac{D+\\tau(u+w)/2}{T+\\tau}",
      "\\bar v=\\frac{D(v-u)+h(w-u)(u+w)/2}{T(v-u)+h(w-u)}"
    ],
    "check": "Moving the trigger down to the starting speed must recover D divided by T. At the final speed the expression includes a full interval.",
    "positive": "uvwhTD",
    "hint": "Locate the trigger as a fraction of one sample interval. Which speed belongs at the right edge of the partial trapezoid?",
    "errors": [
      {
        "expression": "(D*(v-u)+h*(w-u)*(u+v)/2)/(T*(v-u)+h*(w-u))",
        "why": "The time has been cut back to the event. Cut the final speed of the trapezoid back to the event too."
      },
      {
        "expression": "(D+h*(u+v)/2)/(T+h)",
        "why": "This keeps travel beyond the trigger. Locate the crossing before updating the accumulated distance and time."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 1,
          "v": 5,
          "w": 2,
          "h": 0.5,
          "T": 1,
          "D": 0.8
        },
        "result": 0.8777777777777778
      },
      {
        "values": {
          "u": 2,
          "v": 3,
          "w": 2.8,
          "h": 0.3,
          "T": 4,
          "D": 12
        },
        "result": 2.9660377358490564
      }
    ],
    "edition": "b06e1c9230cd"
  },
  {
    "course": "computing",
    "week": "13",
    "title": "How far does a corrected calibration point reach?",
    "prompt": "A program fits force against travel at three exact travels 0, d and 2d using ordinary least squares with equal weights and a free intercept. Only the force at 2d is corrected, by a signed amount e. After refitting, how much does the predicted force at a fixed travel x change? Give new prediction minus old prediction.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Travel increment, positive"
      },
      {
        "name": "e",
        "unit": "N",
        "meaning": "Signed correction added to the last force, any real value"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Query travel from zero to 2d inclusive"
      }
    ],
    "quantity": "Change in predicted force",
    "unit": "N",
    "expected": "e*(3*x-d)/(6*d)",
    "derivation": [
      "The mean travel stays at d and the mean force increases by e/3. Every fitted line passes through its data means.",
      "In the slope formula the final observation adds de to the centered cross product. The sum of squared travel deviations stays at 2d². The slope therefore changes by e/(2d).",
      "Start with the shift at the mean and add the slope change times x − d. The result depends only on the correction and the travel geometry."
    ],
    "check": "At x = 0 a positive correction lowers the fitted force by e/6. At x = d the change is exactly the shift in mean force.",
    "positive": "d",
    "hint": "Separate the motion of the fitted line at mean travel from its rotation about that point.",
    "errors": [
      {
        "expression": "e*x/(2*d)",
        "why": "A line through the two end readings would give this change. The unaltered middle reading also contributes to the refit."
      },
      {
        "expression": "e/3",
        "why": "This captures the change at the mean travel. Away from the mean a change in slope also shifts the prediction."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.003,
          "e": 1.8,
          "x": 0.0015
        },
        "result": 0.1500000000000008
      },
      {
        "values": {
          "d": 0.02,
          "e": -0.7,
          "x": 0.032
        },
        "result": -0.44333333333333247
      }
    ],
    "edition": "0dc2b1059cf2"
  },
  {
    "course": "computing",
    "week": "14",
    "title": "How much does an endpoint power log misstate the input?",
    "prompt": "A drive recorder samples voltage and current together at the beginning and end of a run of duration T. Voltage goes from U to V and current from I to J. Each changes linearly in time during this interval. A program integrates power with a single trapezoid formed from the two endpoint powers. Derive its reported electrical energy minus the actual integral of voltage times current. Use signed power into the drive.",
    "variables": [
      {
        "name": "U",
        "unit": "V",
        "meaning": "Initial voltage"
      },
      {
        "name": "V",
        "unit": "V",
        "meaning": "Final voltage"
      },
      {
        "name": "I",
        "unit": "A",
        "meaning": "Initial current"
      },
      {
        "name": "J",
        "unit": "A",
        "meaning": "Final current"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive interval duration"
      }
    ],
    "quantity": "Reported energy minus actual energy",
    "unit": "J",
    "expected": "T*(V-U)*(J-I)/6",
    "derivation": [
      "Measure position within the record by s = t divided by T. Multiplying the two linear signals introduces a quadratic power component.",
      "For that quadratic term the trapezoid gives one half of its coefficient on the unit interval, while the integral gives one third.",
      "Restore the duration and the signed coefficient. An increasing voltage with decreasing current gives an underestimate."
    ],
    "stepMath": [
      "P(s)=[U+(V-U)s][I+(J-I)s]",
      "\\tfrac12(0^2+1^2)-\\int_0^1s^2\\,ds=\\tfrac16",
      "E_{\\rm log}-E_{\\rm actual}=T(V-U)(J-I)/6"
    ],
    "check": "If either channel stays constant, endpoint powers lie on a straight line throughout the run. The error must vanish even if the other channel changes.",
    "positive": "T",
    "hint": "Write both signals in terms of fractional time. The trapezoid integrates the constant and linear terms exactly. Which product term remains?",
    "errors": [
      {
        "expression": "T*(V-U)*(I-J)/6",
        "why": "Power curves upward when both channels rise. The endpoint chord lies above that curve, so the reported energy should be larger."
      },
      {
        "expression": "T*(V-U)*(J-I)/12",
        "why": "This factor describes the gap between the exact average product and the product of separate averages. The program averages endpoint powers instead."
      }
    ],
    "samples": [
      {
        "values": {
          "U": 12,
          "V": 18,
          "I": 2,
          "J": 4,
          "T": 0.5
        },
        "result": 1
      },
      {
        "values": {
          "U": 48,
          "V": 42,
          "I": 1,
          "J": 6,
          "T": 2
        },
        "result": -10
      }
    ],
    "edition": "f79ef32cb7c3"
  }
] satisfies Application[]
