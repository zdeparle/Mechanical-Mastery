import type {Application} from '../check'

export default [
  {
    "course": "aero",
    "week": "03",
    "title": "Recover the pressure bias at the leading edge",
    "prompt": "In a synthetic thin-section tunnel survey, a tap system reports a lower-minus-upper pressure jump with an additive bias that varies linearly along the chord. An independent pressure reference gives measured-minus-reference discrepancies u in normal coefficient and v in leading-edge moment coefficient. Both reductions use dynamic pressure q, the same chord and no shear. Positive normal force is upward. Upward force aft of the leading edge gives a negative nose-up moment. Find the signed pressure-jump bias at the leading edge in pascals.",
    "variables": [
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Positive reference dynamic pressure"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Signed normal coefficient discrepancy"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Signed leading-edge moment coefficient discrepancy"
      }
    ],
    "quantity": "Leading-edge pressure-jump bias",
    "unit": "Pa",
    "expected": "q*(4*u+6*v)",
    "derivation": [
      "Write the bias divided by q as A + Bξ, where ξ runs from zero at the leading edge to one at the trailing edge. Integrating along the chord gives u = A + B/2.",
      "The leading-edge moment weights each strip by −ξ. Integrating gives v = −A/2 − B/3.",
      "Eliminate the gradient B to find A. The requested dimensional bias is the intercept A multiplied by q."
    ],
    "check": "With a constant bias the measured discrepancies satisfy v = −u/2. The recovered leading-edge bias then reduces to qu.",
    "positive": "q",
    "hint": "Use a straight line for the dimensionless bias. The normal and moment records constrain different integrals of that same line.",
    "errors": [
      {
        "expression": "q*u",
        "why": "This gives the chord-mean pressure bias. A spatial gradient can leave the mean unchanged while changing the intercept."
      },
      {
        "expression": "q*(4*u-6*v)",
        "why": "This uses an upward load aft of the leading edge as nose-up. The signed moment discrepancy already follows the opposite convention."
      }
    ],
    "samples": [
      {
        "values": {
          "q": 210,
          "u": 0.021,
          "v": -0.012
        },
        "result": 2.519999999999999
      },
      {
        "values": {
          "q": 440,
          "u": -0.05,
          "v": 0.027
        },
        "result": -16.720000000000002
      }
    ],
    "edition": "625aeb407f55"
  },
  {
    "course": "aero",
    "week": "07",
    "title": "Infer a section lift slope from two finite wings",
    "prompt": "Two untwisted tunnel wings use the same section in matched attached flow. Their aspect ratios are R and 2R. Use a linear model in which geometric incidence above zero lift equals lift coefficient divided by the common section slope, plus an induced angle proportional to lift coefficient divided by aspect ratio. The proportionality is the same positive constant on both wings. Measured whole-wing lift slope is x for the first wing and x + y for the second. Slopes use radians. Find the section lift slope inferred by this model.",
    "variables": [
      {
        "name": "x",
        "unit": "1",
        "meaning": "Positive first whole-wing slope per radian"
      },
      {
        "name": "y",
        "unit": "1",
        "meaning": "Slope increase per radian with 0 < y < x"
      },
      {
        "name": "R",
        "unit": "1",
        "meaning": "Positive first aspect ratio"
      }
    ],
    "quantity": "Section lift slope per radian",
    "unit": "1",
    "expected": "x*(x+y)/(x-y)",
    "derivation": [
      "Divide the angle relation by the lift coefficient, interpreting the result as the reciprocal slope in the linear range. Write s for section slope and k for the shared induction factor.",
      "The two equations are 1/x = 1/s + k/R and 1/(x + y) = 1/s + k/(2R). Doubling the second and subtracting the first removes k/R.",
      "This gives 1/s = (x − y)/[x(x + y)]. Since x > y the inversion is valid. The doubling of aspect ratio matters, while its absolute value cancels."
    ],
    "check": "The inferred section slope exceeds both measured wing slopes. As the measured increase tends to zero, the inferred slope approaches x.",
    "positive": "xyR",
    "hint": "Ask how much incidence is required per unit lift coefficient on each wing. Which part of that quantity halves when aspect ratio doubles?",
    "errors": [
      {
        "expression": "x+2*y",
        "why": "This extrapolates the lift slopes linearly against inverse aspect ratio. The induced-angle model makes the reciprocal slopes linear in that variable."
      },
      {
        "expression": "(x-y)/(x*(x+y))",
        "why": "Eliminating the shared downwash term gives the reciprocal of the section slope. Invert that result to recover lift change per radian."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 4.1,
          "y": 0.79,
          "R": 4
        },
        "result": 6.057099697885196
      },
      {
        "values": {
          "x": 4.9,
          "y": 0.41,
          "R": 9
        },
        "result": 5.794877505567929
      }
    ],
    "edition": "cff20aeadd52"
  },
  {
    "course": "aero",
    "week": "09",
    "title": "Recover wall shear from an integral measurement",
    "prompt": "A synthetic velocity survey fits a cubic in η = y/d to u/U between a stationary wall and a measured edge at y = d. Here u is signed downstream velocity. At the wall u is zero. At the edge u/U = 1 and the velocity gradient is zero. The measured displacement thickness D is the integral of 1 − u/U from the wall to that edge. Use the cubic model only on this interval. With constant dynamic viscosity m, find the signed wall shear defined as m times du/dy at the wall. A small reversed region is permitted.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive modeled layer thickness"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Displacement thickness with d/4 < D < 7d/12"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Positive edge speed"
      },
      {
        "name": "m",
        "unit": "Pa*s",
        "meaning": "Positive dynamic viscosity"
      }
    ],
    "quantity": "Signed modeled wall shear",
    "unit": "Pa",
    "expected": "6*m*U*(d-2*D)/d^2",
    "derivation": [
      "The three boundary conditions leave one free cubic parameter. Write u/U = 2η − η² + kη(1 − η)². The extra term changes neither the endpoint speeds nor the edge slope.",
      "Integrating the deficit over the layer gives D/d = 1/3 − k/12. Thus k = 4 − 12D/d.",
      "The wall derivative with respect to η is 2 + k. Convert the normalized gradient to du/dy by multiplying by U/d, then apply the viscosity."
    ],
    "check": "At D = d/2 the modeled wall shear vanishes. Larger D gives negative near-wall velocity in this fit. That local result cannot establish a maximum in a wing lift curve.",
    "positive": "dDUm",
    "hint": "Start with a profile that meets the three boundary conditions. Which cubic correction can change its wall slope without disturbing those conditions?",
    "errors": [
      {
        "expression": "6*m*U*(d-2*D)/d",
        "why": "This differentiates with respect to the dimensionless height. The physical velocity gradient needs another inverse length."
      },
      {
        "expression": "6*m*U*(2*D-d)/d^2",
        "why": "A steeper positive wall slope fills the near-wall velocity profile and reduces its displacement deficit. The chosen wall-shear sign must follow that slope."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.006,
          "D": 0.0024,
          "U": 19,
          "m": 0.0000184
        },
        "result": 0.06992000000000002
      },
      {
        "values": {
          "d": 0.012,
          "D": 0.0066,
          "U": 11,
          "m": 0.0000179
        },
        "result": -0.009844999999999998
      }
    ],
    "edition": "2604fd5a4126"
  },
  {
    "course": "aero",
    "week": "13",
    "title": "A tunnel model with movable instrumentation",
    "prompt": "At the original center of mass of a fixed-control tunnel model, the local slope of nose-up moment coefficient against normal-force coefficient is −b. Normal force increases with incidence. An internal instrument package is added a distance d chord lengths aft of that center. The original model mass is m. Assume unchanged external aerodynamics and a fixed neutral point. A shift of the moment reference aft by one chord adds one to the stated slope. What is the largest added mass that retains static margin at least s, in chord fractions?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive original model mass"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive magnitude of the original negative slope"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Package offset in chord lengths with d > b"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Required static margin with 0 < s < b"
      }
    ],
    "quantity": "Largest added instrument mass",
    "unit": "kg",
    "expected": "m*(b-s)/(d-b+s)",
    "derivation": [
      "The initial distance from the center of mass aft to the neutral point is b chords. To leave margin s the center can move aft at most b − s chords.",
      "With added mass M, the shift from the original center is Md/(m + M). This increases strictly with M since m and d are positive.",
      "At the limiting position, Md = (b − s)(m + M). Collect the added-mass terms and divide by d − b + s, which is positive because the package is aft of the neutral point."
    ],
    "check": "As the requested margin approaches b, the allowance falls to zero. This calculation tests the restoring slope only. A trim condition needs separate evidence.",
    "positive": "mbds",
    "hint": "Locate the farthest permitted center of mass first. Then balance the two mass moments about that position.",
    "errors": [
      {
        "expression": "m*(b-s)/d",
        "why": "This forms the center shift using the original mass alone. The package adds to the total mass as well as the first moment."
      },
      {
        "expression": "m*b/(d-b)",
        "why": "This takes the center all the way to the neutral point, exhausting the required positive margin."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 3.8,
          "b": 0.16,
          "d": 0.43,
          "s": 0.08
        },
        "result": 0.8685714285714284
      },
      {
        "values": {
          "m": 1.25,
          "b": 0.12,
          "d": 0.62,
          "s": 0.09
        },
        "result": 0.0635593220338983
      }
    ],
    "edition": "263b38c3eaa9"
  }
] satisfies Application[]
