import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
