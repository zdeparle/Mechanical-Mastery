import type {Application} from '../check'

export default [
  {
    "course": "numerical",
    "week": "02",
    "title": "How accurate is the gap between two nodes?",
    "prompt": "Two nodes move along one axis. Each is tied to ground by a linear spring, of stiffness a at node 1 and b at node 2. A spring k joins them. A static solve leaves signed load residuals, applied minus recovered, independently bounded in magnitude by p and q. Find the tight worst-case absolute error in the relative displacement of node 2 minus node 1.",
    "variables": [
      {
        "name": "a",
        "unit": "N/m",
        "meaning": "Ground stiffness at node 1, positive"
      },
      {
        "name": "b",
        "unit": "N/m",
        "meaning": "Ground stiffness at node 2, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Joining stiffness, positive"
      },
      {
        "name": "p",
        "unit": "N",
        "meaning": "Residual magnitude limit at node 1, positive"
      },
      {
        "name": "q",
        "unit": "N",
        "meaning": "Residual magnitude limit at node 2, positive"
      }
    ],
    "quantity": "Maximum absolute gap error",
    "unit": "m",
    "expected": "(b*p+a*q)/(a*b+k*(a+b))",
    "derivation": [
      "Define each error as exact displacement minus computed displacement. For errors x and y and signed residuals r and s, the correction satisfies (a + k)x − ky = r and −kx + (b + k)y = s.",
      "Subtract b times the first equation from a times the second. This gives [ab + k(a + b)](y − x) = as − br.",
      "The bracket is positive. Opposite extreme signs make the residual contributions add. Taking s = q and r = −p attains the bound."
    ],
    "check": "Very stiff coupling drives the gap error toward zero. With the coupling removed, the maximum is the sum of the two independent ground-spring deflection limits.",
    "positive": "abkpq",
    "hint": "Solve for the difference of the two displacement errors before taking absolute values. Which residual signs pull the nodes apart?",
    "errors": [
      {
        "expression": "(b*p-a*q)/(a*b+k*(a+b))",
        "why": "This picks the same sign for both load errors. For a gap, opposite motion can be worse. In a symmetric case your expression even vanishes while the nodes can move apart."
      },
      {
        "expression": "p/a+q/b",
        "why": "This is the limit for two independent supports. A positive joining stiffness opposes the relative motion and reduces the attainable gap error."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 8500,
          "b": 12000,
          "k": 4000,
          "p": 3,
          "q": 2
        },
        "result": 0.0002880434782608696
      },
      {
        "values": {
          "a": 700,
          "b": 2300,
          "k": 900,
          "p": 1.6,
          "q": 7
        },
        "result": 0.001990719257540603
      }
    ],
    "edition": "56eef8d6ae0f"
  },
  {
    "course": "numerical",
    "week": "06",
    "title": "A centered reading with extra weight",
    "prompt": "A displacement probe is calibrated against signed positions −d, 0 and +d, giving voltages u, v and w in that order. Fit a straight line with a free intercept. The squared voltage residuals receive weights 1, k and 1. What voltage does the fit assign to a test position h within the calibration span?",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Half-span of calibration, positive"
      },
      {
        "name": "u",
        "unit": "V",
        "meaning": "Signed voltage at negative endpoint"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Signed voltage at the center"
      },
      {
        "name": "w",
        "unit": "V",
        "meaning": "Signed voltage at positive endpoint"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Multiplier of the central squared residual, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Signed test position strictly between −d and d"
      }
    ],
    "quantity": "Fitted voltage",
    "unit": "V",
    "expected": "(u+k*v+w)/(2+k)+h*(w-u)/(2*d)",
    "derivation": [
      "At the least-squares solution the weighted residual sum and its position-weighted counterpart both vanish.",
      "The endpoint positions cancel in the first equation, so the intercept is the weighted mean voltage. The center has zero position and drops out of the second equation.",
      "The fitted slope is (w − u)/(2d). Multiply by the signed test position and add the intercept. Both the span and the total weight are positive."
    ],
    "check": "Giving the center nearly all the weight pulls the fitted intercept toward v. The slope stays fixed because the two endpoint weights remain equal.",
    "positive": "dk",
    "hint": "In a fitted line, consider a small shift of the intercept and a small rotation about the origin separately. Which readings can influence each change?",
    "errors": [
      {
        "expression": "(u+k^2*v+w)/(2+k^2)+h*(w-u)/(2*d)",
        "why": "The stated multiplier already applies to a squared residual. Multiplying the unsquared residual by that weight would square the intended influence of the middle reading."
      },
      {
        "expression": "v+h*(w-u)/(2*d)",
        "why": "This forces the line through the middle reading. A finite weight on that residual still lets the intercept move when the endpoint average disagrees."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.03,
          "u": -0.4,
          "v": 0.8,
          "w": 1.4,
          "k": 3,
          "h": 0.012
        },
        "result": 1.04
      },
      {
        "values": {
          "d": 0.05,
          "u": 2.1,
          "v": 0.75,
          "w": -0.1,
          "k": 0.5,
          "h": -0.032
        },
        "result": 1.654
      }
    ],
    "edition": "470121a4ccc6"
  },
  {
    "course": "numerical",
    "week": "09",
    "title": "The impulse cost of one bad sample",
    "prompt": "A logger estimates signed impulse by integrating the unique quadratic force interpolant through readings at times 0, a and a + b. The middle force reading is then corrected upward by d while both endpoints stay fixed. How much does the reported impulse change, corrected minus original?",
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Time from first reading to middle reading, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Time from middle reading to last reading, positive"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Positive change in the middle force"
      }
    ],
    "quantity": "Increase in estimated impulse",
    "unit": "N*s",
    "expected": "d*(a+b)^3/(6*a*b)",
    "derivation": [
      "Let T = a + b. Subtract the two interpolants. The change is quadratic with roots at 0 and T, so write it as a constant times t(T − t).",
      "At t = a the factor is ab. The middle change d therefore sets the constant to d/(ab).",
      "Integrate from zero to T. The two terms give T³/2 and −T³/3 before multiplication by that constant."
    ],
    "check": "If a and b both equal one sampling interval, the weight on the middle value is four thirds of that interval, just as in a single Simpson panel.",
    "positive": "abd",
    "hint": "Subtract the fitted curves before integrating. What two times must be roots of the difference, regardless of the original readings?",
    "errors": [
      {
        "expression": "d*(a+b)/2",
        "why": "That is the area change from two straight segments meeting at the middle reading. The specified reconstruction bends through all three readings."
      },
      {
        "expression": "2*d*(a+b)/3",
        "why": "This applies the equal-spacing middle weight to an irregular record. Moving a reading toward an endpoint changes the curvature needed to keep both endpoints fixed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.1,
          "b": 0.3,
          "d": 4
        },
        "result": 1.4222222222222225
      },
      {
        "values": {
          "a": 0.012,
          "b": 0.007,
          "d": 35
        },
        "result": 0.47631944444444435
      }
    ],
    "edition": "0866ab95c966"
  },
  {
    "course": "numerical",
    "week": "13",
    "title": "Recover a conductance from a solver trace",
    "prompt": "A pair of thermal cells is insulated from its surroundings. A constant positive conductance links the cells. One backward Euler step of duration h reduces the initially positive temperature difference to a fraction r of its old value. Heat capacities are constant. Recover the conductance used in that step.",
    "variables": [
      {
        "name": "a",
        "unit": "J/K",
        "meaning": "Heat capacity of the initially hotter cell, positive"
      },
      {
        "name": "b",
        "unit": "J/K",
        "meaning": "Heat capacity of the initially cooler cell, positive"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Step duration, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "New temperature difference divided by old, strictly between zero and one"
      }
    ],
    "quantity": "Thermal conductance",
    "unit": "W/K",
    "expected": "a*b*(1-r)/(h*r*(a+b))",
    "derivation": [
      "Call the old temperature gap D and the conductance G. Backward Euler uses the final heat rate GrD for the whole step. One cell loses hGrD and the other gains it.",
      "The hotter cell cools by hGrD/a and the cooler cell warms by hGrD/b. Add these changes in magnitude to recover the total gap reduction (1 − r)D.",
      "Cancel D and divide by hr(1/a + 1/b). Every divisor is positive. This identifies a discrete update, independent of any exact continuous decay law."
    ],
    "check": "For r near one the inferred conductance approaches zero. A cell of enormous heat capacity barely changes temperature, leaving the smaller cell to determine the relaxation.",
    "positive": "abhr",
    "hint": "Write the energy transferred once at the new temperature difference. How much of the gap change comes from each cell?",
    "errors": [
      {
        "expression": "a*b*(1-r)/(h*(a+b))",
        "why": "This uses the old temperature gap to compute the transfer. In a backward Euler step the rate is based on the already reduced gap."
      },
      {
        "expression": "a*(1-r)/(h*r)",
        "why": "This freezes the cold cell at its old temperature. Here both cells change, and their motions jointly reduce the gap."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 30,
          "b": 50,
          "h": 2,
          "r": 0.75
        },
        "result": 3.125
      },
      {
        "values": {
          "a": 120,
          "b": 24,
          "h": 0.8,
          "r": 0.2
        },
        "result": 99.99999999999997
      }
    ],
    "edition": "c304e20e2e72"
  }
] satisfies Application[]
