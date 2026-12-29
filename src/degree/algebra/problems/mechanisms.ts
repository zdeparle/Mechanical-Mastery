import type {Application} from '../check'

export default [
  {
    "course": "mechanisms",
    "week": "02",
    "title": "Sensitivity of a rocker pivot to one survey error",
    "prompt": "A planar rocker tip is meant to pass through (−a,0), (a,0) and (0,a) with its fixed pivot at the origin. The first two measurements are exact, but a survey reports the third tip at (0,a + d). Refit the circle through the reported points. What signed vertical pivot shift does that single error imply? Upward is positive.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Nominal radius, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Upward error in the third measurement, positive"
      }
    ],
    "quantity": "Inferred pivot shift",
    "unit": "m",
    "expected": "d*(2*a+d)/(2*(a+d))",
    "derivation": [
      "The two fixed points are symmetric about the vertical axis, so any compatible center lies at (0,y).",
      "Equal squared radii to an unchanged point and the reported point require a² + y² = (a + d − y)².",
      "The y² terms cancel. This leaves 2(a + d)y = 2ad + d². The positive factor on the left guarantees a unique shift."
    ],
    "check": "For a tiny survey error the fitted pivot moves almost as far as the erroneous tip, while the radius to either correct point changes only to second order.",
    "positive": "ad",
    "hint": "Which line must contain the new center? Compare squared distances from a point on that line to two different reported tips.",
    "errors": [
      {
        "expression": "d/2",
        "why": "That would move the midpoint of two opposite endpoints when only one moves. The unchanged points here lie on a horizontal chord whose perpendicular bisector fixes the centerline."
      },
      {
        "expression": "(a+d)/2",
        "why": "This treats the chord midpoint as another point on the circle. The distance from the fitted center to either end of the chord includes a horizontal leg a."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "d": 0.0015
        },
        "result": 0.001486196319018405
      },
      {
        "values": {
          "a": 0.04,
          "d": 0.007
        },
        "result": 0.00647872340425532
      }
    ],
    "edition": "a87f8460c4b8"
  },
  {
    "course": "mechanisms",
    "week": "06",
    "title": "Two planetary carriers on a common input",
    "prompt": "Two identical simple planetary stages share a sun shaft at signed angular speed w. Stage one has a fixed internal ring. Its carrier drives the ring of stage two directly, without reversing. Assume compatible gears and no slip. Viewed from the same end, find the signed angular speed of the second carrier relative to the first, second minus first.",
    "variables": [
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive integer sun tooth count in each stage"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Ring tooth count, greater than s with r − s a positive even integer"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Sun speed in radians per second, counterclockwise positive"
      }
    ],
    "quantity": "Relative carrier angular speed",
    "unit": "1/s",
    "expected": "w*s*r/(s+r)^2",
    "derivation": [
      "For any stage, subtract the carrier speed from both gear speeds before applying the internal train ratio. This gives (s + r) times carrier speed equal to s times sun speed plus r times ring speed.",
      "The first carrier speed is sw/(s + r). In stage two the sun still runs at w, and the ring now runs at the first carrier speed.",
      "Subtract the first relation from the second. Only the ring contribution survives. Both stages have the same positive tooth-count sum."
    ],
    "check": "If the sun reverses, the relative speed reverses. With three times as many ring teeth as sun teeth, the first carrier runs at one quarter of input speed and the second gains another three sixteenths.",
    "positive": "sr",
    "hint": "Write a separate gear relation for each stage. Which input is identical in both and which input is moving only in stage two?",
    "errors": [
      {
        "expression": "w*s*s/(s+r)^2",
        "why": "This compounds two reductions with grounded rings. The first carrier drives the second ring here, while both suns still run at the common input speed."
      },
      {
        "expression": "w*s*(s+2*r)/(s+r)^2",
        "why": "This gives the second carrier’s speed relative to the housing. Subtract the first carrier motion to express the result in the requested rotating frame."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 24,
          "r": 72,
          "w": 48
        },
        "result": 9
      },
      {
        "values": {
          "s": 32,
          "r": 80,
          "w": -67
        },
        "result": -13.673469387755102
      }
    ],
    "edition": "84d7131045d1"
  },
  {
    "course": "mechanisms",
    "week": "09",
    "title": "Deflection hidden by a moving bearing line",
    "prompt": "A gear lies between two simple shaft supports, distance a from the left support and b from the right. A static point load P acts downward there. The bearing seats settle on independent vertical springs L and R. Relative to fixed supports, how much extra downward motion reaches the gear? Use small linear deflections, free bearing rotation and no other loads.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Distance from left bearing to gear, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Distance from gear to right bearing, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Downward gear load, positive"
      },
      {
        "name": "L",
        "unit": "N/m",
        "meaning": "Left seat stiffness, positive"
      },
      {
        "name": "R",
        "unit": "N/m",
        "meaning": "Right seat stiffness, positive"
      }
    ],
    "quantity": "Extra downward displacement",
    "unit": "m",
    "expected": "P*(b^2/L+a^2/R)/(a+b)^2",
    "derivation": [
      "Equilibrium fixes the reactions at Pb/(a + b) on the left and Pa/(a + b) on the right. Each positive downward seat settlement equals that reaction magnitude divided by its spring stiffness.",
      "The shaft is statically determinate. Bending relative to the line between bearings is unchanged, so the extra displacement is the motion of that line.",
      "Interpolate the left and right settlements with weights b/(a + b) and a/(a + b). Each lever ratio therefore appears twice."
    ],
    "check": "Moving the gear close to the left bearing sends nearly the full load through the left seat. The extra gear motion then approaches P/L.",
    "positive": "abPLR",
    "hint": "First find the seat forces from statics. Then treat the line joining the displaced bearings as a straight ruler and read it at the gear.",
    "errors": [
      {
        "expression": "P*(b/L+a/R)/(2*(a+b))",
        "why": "This averages the two support settlements. The gear lies at the midpoint only for equal spans. Interpolate the moving line at the actual load station."
      },
      {
        "expression": "P/(L+R)",
        "why": "This treats the seats as parallel springs constrained to move together. The shaft can rotate between them, so unequal settlements are allowed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.14,
          "b": 0.26,
          "P": 620,
          "L": 8000000,
          "R": 13000000
        },
        "result": 0.000038586057692307684
      },
      {
        "values": {
          "a": 0.35,
          "b": 0.09,
          "P": 380,
          "L": 20000000,
          "R": 9000000
        },
        "result": 0.00002751096189164371
      }
    ],
    "edition": "9cdef70ff640"
  },
  {
    "course": "mechanisms",
    "week": "13",
    "title": "Does the timing of peak load affect bearing usage?",
    "prompt": "Over T seconds a ball bearing’s speed rises linearly from u to v revolutions per second. Compare a linear load ramp from P to Q with the reversed load ramp from Q to P on the same speed schedule. Use linear usage accumulation and basic life of one million times (C/load)³ revolutions. Find the modeled usage difference, rising load minus falling load.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration, positive"
      },
      {
        "name": "u",
        "unit": "1/s",
        "meaning": "Start speed in revolutions per second, positive"
      },
      {
        "name": "v",
        "unit": "1/s",
        "meaning": "Final speed in revolutions per second, greater than u"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Low equivalent bearing load, positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "High equivalent bearing load, greater than P"
      },
      {
        "name": "C",
        "unit": "N",
        "meaning": "Basic dynamic rating, positive"
      }
    ],
    "quantity": "Difference in usage index",
    "unit": "1",
    "expected": "T*(v-u)*(Q-P)*(3*P^2+4*P*Q+3*Q^2)/(20000000*C^3)",
    "derivation": [
      "Use fractional time x. The rising load is P + (Q − P)x, and usage per unit time equals speed times the cubed load divided by one million times C³.",
      "Replace x by 1 − x in the falling-load integral. The load factors now match and the speed difference becomes (v − u)(2x − 1).",
      "Expand the load cube. Integrating its product with 2x − 1 from 0 to 1 gives (Q − P)(3P² + 4PQ + 3Q²)/20. Multiply by the duration and speed factor, then normalize by the life constant."
    ],
    "check": "If either ramp is flat, the order makes no difference. With both rising, larger loads occur during more revolutions, so the computed difference must be positive.",
    "positive": "TuvPQC",
    "hint": "Reverse the time variable in one integral. Can you make both integrands use the same load function and leave only the speed histories to subtract?",
    "errors": [
      {
        "expression": "T*(v-u)*(Q^3-P^3)/(6000000*C^3)",
        "why": "This interpolates between cubed endpoint loads. The load itself is linear in time, so the intermediate usage per revolution follows a cubic curve."
      },
      {
        "expression": "T*(v-u)*(Q^3-P^3)/(2000000*C^3)",
        "why": "This gives the contrast for a schedule spending half the time at each endpoint. A continuous ramp gives less weight to the extreme combinations."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 180,
          "u": 5,
          "v": 21,
          "P": 800,
          "Q": 2600,
          "C": 12000
        },
        "result": 0.000004578
      },
      {
        "values": {
          "T": 720,
          "u": 9,
          "v": 33,
          "P": 1200,
          "Q": 4900,
          "C": 20000
        },
        "result": 0.000039908052
      }
    ],
    "edition": "7a4c3b948178"
  }
] satisfies Application[]
