import type {Application} from '../check'

export default [
  {
    "course": "fracture",
    "week": "04",
    "title": "A compliance curve with a flexible test frame",
    "prompt": "For a virtual linear-elastic coupon with one advancing crack front, specimen compliance at crack coordinate a is c[1 + (a/L)²] over 0 ≤ a ≤ L. A test frame in series adds constant compliance d. Hold the positive total opening x of specimen plus frame fixed. A crack advance da adds projected area b da. Ignore all dissipation. At which value of a² is the modeled energy release rate largest on the stated interval?",
    "variables": [
      {
        "name": "c",
        "unit": "m/N",
        "meaning": "Positive specimen compliance at zero advance"
      },
      {
        "name": "d",
        "unit": "m/N",
        "meaning": "Frame compliance with 0 < d < c"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive scale and upper coordinate of the fitted range"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive total held opening"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive crack-front width"
      }
    ],
    "quantity": "Squared crack coordinate at maximum release rate",
    "unit": "m^2",
    "expected": "L^2*(c+d)/(3*c)",
    "derivation": [
      "The total compliance is C = c + d + ca²/L². At constant opening the stored elastic energy of both parts is x²/(2C). No external work is added as a changes.",
      "Differentiate this energy with a minus sign and divide by b. The release rate is x²ca/(bL²C²). The positive prefactor leaves a/C² to maximize.",
      "The derivative has the sign of c + d − 3ca²/L². It changes from positive to negative inside the fitted interval because d < c. Solve for the square of the maximizing coordinate."
    ],
    "check": "As the frame compliance approaches zero, the maximum moves to a² = L²/3. The opening changes the height of the curve but leaves the maximizing coordinate fixed.",
    "positive": "cdLxb",
    "hint": "Write the total stored energy of the series combination at fixed opening. Which derivative converts its change into energy released per new projected area?",
    "errors": [
      {
        "expression": "L^2/3",
        "why": "This holds the specimen opening fixed by itself. A compliant frame shares the prescribed opening, so changing specimen compliance also redistributes displacement."
      },
      {
        "expression": "L^2*(c+d)/c",
        "why": "This misses the derivative of the squared compliance in the denominator. It would place the maximum outside the supplied calibration interval."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 3.4e-7,
          "d": 1.1e-7,
          "L": 0.014,
          "x": 0.0005,
          "b": 0.012
        },
        "result": 0.00008647058823529412
      },
      {
        "values": {
          "c": 7.9e-8,
          "d": 6.8e-8,
          "L": 0.025,
          "x": 0.00013,
          "b": 0.01
        },
        "result": 0.0003876582278481013
      }
    ],
    "edition": "826544334ea7"
  },
  {
    "course": "fracture",
    "week": "07",
    "title": "A change of range partway through a growth record",
    "prompt": "A synthetic coupon fit gives crack growth per cycle proportional to the fourth power of the opening intensity range. For this exercise that range is proportional to applied stress range times the square root of crack depth, with fixed geometry factor. The initial growth rate at depth a is v. Keep the original stress range until depth b, then multiply the range by r until depth c. Treat cycles as continuous. Assume the fit covers both intervals, with an open crack and no load-history effects. Find the modeled cycle count from a to c.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive initial depth"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Switch depth strictly greater than a"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Final reporting depth strictly greater than b"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Positive growth per cycle at depth a, with cycles counted as dimensionless"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive stress-range multiplier"
      }
    ],
    "quantity": "Modeled propagation cycles",
    "unit": "1",
    "expected": "a^2*((1/a-1/b)+(1/b-1/c)/r^4)/v",
    "derivation": [
      "At a current depth z in the first interval the growth rate is v(z/a)². The square root in the intensity range is raised to the fourth power.",
      "After the switch multiply that rate by r⁴. To count cycles integrate the reciprocal growth rate over each depth interval.",
      "The primitive of z⁻² is −1/z. The first interval contributes a²(1/a − 1/b)/v. Divide the analogous second contribution by r⁴ before adding."
    ],
    "check": "When r equals one the switch depth disappears from the total. These cycles describe the stated growth model between reporting depths, with no initiation period.",
    "positive": "abcvr",
    "hint": "Normalize the growth law to the one measured rate. For each interval, what quantity must you integrate with respect to depth to obtain cycles?",
    "errors": [
      {
        "expression": "a^2*((1/a-1/b)+(1/b-1/c)/r^2)/v",
        "why": "Depth and stress range enter the intensity differently. The stress range enters linearly, so it keeps the full fourth power in the growth law."
      },
      {
        "expression": "a^2*((1/a-1/b)+r^4*(1/b-1/c))/v",
        "why": "The growth rate is multiplied by r⁴. The required number of cycles for a fixed depth interval changes inversely with that rate."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.0005,
          "b": 0.001,
          "c": 0.0018,
          "v": 2.8e-9,
          "r": 1.14
        },
        "result": 112780.96338770595
      },
      {
        "values": {
          "a": 0.0012,
          "b": 0.0015,
          "c": 0.0026,
          "v": 1.9e-8,
          "r": 0.82
        },
        "result": 59912.02441547304
      }
    ],
    "edition": "a9550974c33b"
  },
  {
    "course": "fracture",
    "week": "10",
    "title": "Expected service accumulated up to the test horizon",
    "prompt": "All specimens enter a synthetic study at time zero. At time u exactly a specimens fail. At time v exactly b others are independently right censored. At time w exactly c more fail. The remaining d are observed without failure through time H, with 0 < u < v < w < H. There are no other events. The restricted mean service time is the integral of the estimated survival probability from zero through H. Using the Kaplan–Meier curve, find that restricted mean.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive integer number failing at u"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive integer number censored at v"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive integer number failing at w"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Positive integer number observed through H"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Positive first failure time"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Censoring time strictly between u and w"
      },
      {
        "name": "w",
        "unit": "s",
        "meaning": "Second failure time with v < w < H"
      },
      {
        "name": "H",
        "unit": "s",
        "meaning": "Positive study horizon after w"
      }
    ],
    "quantity": "Restricted mean service time",
    "unit": "s",
    "expected": "u+(b+c+d)*(w-u)/(a+b+c+d)+(b+c+d)*d*(H-w)/((a+b+c+d)*(c+d))",
    "derivation": [
      "Survival is one up to u. At u it falls to (b + c + d)/(a + b + c + d). Censoring at v removes those records from the next risk set without creating a survival step.",
      "Immediately before w the risk set is c + d. The second failure group multiplies the existing survival estimate by d/(c + d).",
      "Add the areas of the three rectangles with widths u, w − u and H − w. The precise time v cancels as long as its ordering is unchanged."
    ],
    "check": "The result lies between u and H. Moving censoring from before the second failure group to after it changes the risk set and requires a new calculation.",
    "positive": "abcduvwH",
    "hint": "Draw the survival steps and label the risk set immediately before each failure. At which event does the risk set change without a vertical step?",
    "errors": [
      {
        "expression": "(a*u+b*v+c*w+d*H)/(a+b+c+d)",
        "why": "This treats each censoring time as though it were a failure time. Censoring ends observation without recording a failure."
      },
      {
        "expression": "(a*u+c*w+d*H)/(a+c+d)",
        "why": "This deletes censored specimens from the initial cohort. They were present and at risk at the first failure time."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 2,
          "c": 4,
          "d": 6,
          "u": 3600,
          "v": 6000,
          "w": 10800,
          "H": 16200
        },
        "result": 11952
      },
      {
        "values": {
          "a": 1,
          "b": 5,
          "c": 2,
          "d": 4,
          "u": 520,
          "v": 1800,
          "w": 3200,
          "H": 5200
        },
        "result": 4198.888888888889
      }
    ],
    "edition": "ffe3e8bba3bd"
  },
  {
    "course": "fracture",
    "week": "12",
    "title": "The reliability gained by a cross-connection",
    "prompt": "A classroom data recorder has two parallel routes. Route one requires input A followed by output C. Route two requires input B followed by output D. A proposed cross-connection between the two intermediate nodes, when available, permits either working input to reach either working output. If the connection fails, both original routes remain unaffected. One complete route suffices. Treat the four units and the new connection as mutually independent over one mission, with no repair. Find the increase in mission success probability contributed by the connection.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Success probability of input A with 0 < a < 1"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Success probability of input B with 0 < b < 1"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Success probability of output C with 0 < c < 1"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Success probability of output D with 0 < d < 1"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Success probability of the cross-connection with 0 < r < 1"
      }
    ],
    "quantity": "Increase in mission success probability",
    "unit": "1",
    "expected": "r*(a*d*(1-b)*(1-c)+b*c*(1-a)*(1-d))",
    "derivation": [
      "Count only states in which neither original route works but a working input and a working output are on opposite sides.",
      "One such state has A and D working while B and C fail. The other has B and C working while A and D fail. These two cases are disjoint.",
      "Multiply probabilities within each case by independence, add the two cases and multiply by the probability that the connection works."
    ],
    "check": "The connection adds nothing when r tends to zero. If both inputs always work, every working output already has a path and the gain also vanishes.",
    "positive": "abcdr",
    "hint": "List exactly the component states in which the added connection changes the mission outcome.",
    "errors": [
      {
        "expression": "r*(a*d+b*c)",
        "why": "This counts possible cross-paths even when a direct path already succeeds. It also counts an all-working state twice."
      },
      {
        "expression": "r*(1-a*c)*(1-b*d)",
        "why": "This assumes every pair of direct-route failures can be rescued. For instance, no connection helps when both inputs have failed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.94,
          "b": 0.83,
          "c": 0.91,
          "d": 0.86,
          "r": 0.97
        },
        "result": 0.018151648800000003
      },
      {
        "values": {
          "a": 0.72,
          "b": 0.89,
          "c": 0.81,
          "d": 0.97,
          "r": 0.93
        },
        "result": 0.0192064716
      }
    ],
    "edition": "cdd1c72d3278"
  }
] satisfies Application[]
