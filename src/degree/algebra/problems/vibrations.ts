import type {Application} from '../check'

export default [
  {
    "course": "vibrations",
    "week": "01",
    "title": "Both ends of a massive spring move",
    "prompt": "A uniform spring of mass m connects two guided points. For signed generalized displacement q, their axial displacements measured along the same axis are aq and −bq. Assume the spring material’s axial velocity varies linearly along its original length. What effective mass does the spring alone add to the coordinate q?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Total spring mass, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "First end displacement ratio, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Magnitude of second end displacement ratio, positive"
      }
    ],
    "quantity": "Spring contribution to generalized mass",
    "unit": "kg",
    "expected": "m*(a^2-a*b+b^2)/3",
    "derivation": [
      "Let x be distance along the spring divided by its length, between zero and one. Local velocity divided by the generalized speed is a(1 − x) − bx.",
      "A strip of mass m dx contributes its mass times the square of this local ratio. Integrate over the spring.",
      "The two squared shape functions each integrate to one third. Their product integrates to one sixth, multiplied by −2ab because the ends move oppositely."
    ],
    "check": "When a and b both equal one, the middle stands still but the spring still contributes one third of its mass. Setting one ratio to zero gives the familiar fixed-end case.",
    "positive": "mab",
    "hint": "Write the local velocity as a linear blend of the two signed endpoint velocities. At what stage of a kinetic energy calculation should you square it?",
    "errors": [
      {
        "expression": "m*(a^2+a*b+b^2)/3",
        "why": "This uses end velocities with the same sign. Opposite end motion creates an interior point of zero velocity and a negative cross term in the square."
      },
      {
        "expression": "m*(a-b)^2/4",
        "why": "The mean velocity describes motion of the spring’s mass center. Squaring that mean misses motion of the material relative to its center."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.9,
          "a": 1,
          "b": 0.4
        },
        "result": 0.228
      },
      {
        "values": {
          "m": 0.24,
          "a": 0.35,
          "b": 1.25
        },
        "result": 0.0998
      }
    ],
    "edition": "b3c2094ab913"
  },
  {
    "course": "vibrations",
    "week": "06",
    "title": "A correction restricted to one phase line",
    "prompt": "At one simulated speed a probe’s synchronous displacement phasor starts at a + ib. One trial unbalance changes it by p + iq. Assume linear response and a fixed phase reference. Available corrections are real signed multiples of the original trial vector, with the trial itself removed. Which multiple minimizes the squared amplitude at this probe?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Signed real part of the baseline displacement"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed imaginary part of the baseline displacement"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Real part of the measured change, positive by choice of phase origin"
      },
      {
        "name": "q",
        "unit": "m",
        "meaning": "Signed imaginary part of that change"
      }
    ],
    "quantity": "Optimal signed trial multiple",
    "unit": "1",
    "expected": "-(a*p+b*q)/(p^2+q^2)",
    "derivation": [
      "For a real multiplier x, the two measured components become a + px and b + qx. An opposite-phase correction corresponds to x below zero.",
      "Minimize the sum of their squares. Half its derivative is p(a + px) + q(b + qx).",
      "Set this derivative to zero. The curvature is twice the squared size of the trial change, strictly positive because p is positive."
    ],
    "check": "When the baseline and trial change are perpendicular, the best allowed multiple is zero. A correction on this line cannot remove a component normal to it.",
    "positive": "p",
    "hint": "Work with real and imaginary components as two signed coordinates. At the closest point to zero, how does the remaining response sit relative to the trial direction?",
    "errors": [
      {
        "expression": "(a*p+b*q)/(p^2+q^2)",
        "why": "This follows the baseline projection along the trial response. A correction should cancel that projection, leaving only the perpendicular component."
      },
      {
        "expression": "-a/p",
        "why": "This zeros the real reading alone. A real multiplier also changes the imaginary reading, so the total amplitude may still be reduced by a different multiplier."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.000021,
          "b": 0.000015,
          "p": 0.000009,
          "q": -0.000004
        },
        "result": -1.3298969072164948
      },
      {
        "values": {
          "a": -0.000012,
          "b": 0.000008,
          "p": 0.000003,
          "q": 0.000001
        },
        "result": 2.8000000000000003
      }
    ],
    "edition": "bc9437529e97"
  },
  {
    "course": "vibrations",
    "week": "09",
    "title": "How much launch energy can enter the spring?",
    "prompt": "Two carts of masses m and n on a horizontal frictionless line share one initially unstretched, massless linear spring of positive stiffness. Neither is tied to ground. The carts start with velocities u and v along the same axis. With no damping or travel limits, what fraction of the initial kinetic energy can appear as spring energy at maximum deformation?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "First cart mass, positive"
      },
      {
        "name": "n",
        "unit": "kg",
        "meaning": "Second cart mass, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Initial velocity of first cart, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity of second cart"
      }
    ],
    "quantity": "Maximum spring energy fraction",
    "unit": "1",
    "expected": "m*n*(u-v)^2/((m+n)*(m*u^2+n*v^2))",
    "derivation": [
      "At maximum spring deformation the relative speed vanishes. Momentum conservation fixes the shared velocity at (mu + nv)/(m + n).",
      "The rigid translation mode retains kinetic energy (mu + nv)²/[2(m + n)]. At the turning point the remaining energy resides in the spring.",
      "Divide by the positive initial kinetic energy (mu² + nv²)/2 and simplify the difference of the two energies."
    ],
    "check": "Equal launch velocities never deform the spring. With equal and opposite momenta the rigid mode is absent, and the entire initial kinetic energy can enter the spring.",
    "positive": "mnu",
    "hint": "At a turning point of relative motion, the carts may both be moving. Which velocity component cannot be converted to spring energy by internal forces?",
    "errors": [
      {
        "expression": "(u-v)^2/(u^2+v^2)",
        "why": "Relative speed alone is not a kinetic energy fraction. Each velocity carries a mass weight, and the translating mode must retain the momentum."
      },
      {
        "expression": "(m*u+n*v)^2/((m+n)*(m*u^2+n*v^2))",
        "why": "This is the share trapped in uniform translation. The oscillating mode receives the complementary share of the initial energy."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "n": 3,
          "u": 0.7,
          "v": 0.2
        },
        "result": 0.30737704918032777
      },
      {
        "values": {
          "m": 4,
          "n": 2,
          "u": 0.4,
          "v": -0.6
        },
        "result": 0.9803921568627451
      }
    ],
    "edition": "5161206b9911"
  },
  {
    "course": "vibrations",
    "week": "12",
    "title": "An off-center bead on a taut string",
    "prompt": "A taut uniform string with fixed ends carries a small bead modeled as a point mass. Its distances from the two ends are a and b. Approximate the first transverse mode by straight segments from each support to unit deflection at the bead. Ignore sag, damping and bending stiffness. Find the Rayleigh estimate of squared angular frequency for small motion, retaining the distributed mass.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Length left of the bead, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Length right of the bead, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Bead mass, positive"
      },
      {
        "name": "r",
        "unit": "kg/m",
        "meaning": "Uniform string mass per length, positive"
      },
      {
        "name": "T",
        "unit": "N",
        "meaning": "Static string tension, positive"
      }
    ],
    "quantity": "Estimated squared angular frequency",
    "unit": "1/s^2",
    "expected": "T*(1/a+1/b)/(m+r*(a+b)/3)",
    "derivation": [
      "Use transverse bead motion as the coordinate. For a tensioned string, the stiffness contribution is tension times the integral of squared mode slope.",
      "The two slopes are 1/a and −1/b. After integration the stiffness is T(1/a + 1/b). A slope change is admissible here because the string stores no bending energy.",
      "Each squared linear ramp averages one third. Add r(a + b)/3 to the full bead mass at unit amplitude, then divide the stiffness by this positive effective mass."
    ],
    "check": "Moving a bead toward a fixed end at constant total length raises this trial estimate. Close to an end the imposed peak is a poor representation of the actual first mode, so the estimate can become very loose.",
    "positive": "abmrT",
    "hint": "Evaluate two integrals over the separate spans, one using the squared slope and the other the squared height. Which integral also needs a point contribution?",
    "errors": [
      {
        "expression": "T*(1/a+1/b)/m",
        "why": "This keeps the bead’s kinetic energy alone. The moving string contributes through the square of its local deflection ratio."
      },
      {
        "expression": "T*(1/a+1/b)/(m+r*(a+b)/2)",
        "why": "One half is the average height of a linear ramp. The kinetic energy weights the square of that ramp, whose average is smaller."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.28,
          "b": 0.52,
          "m": 0.04,
          "r": 0.016,
          "T": 90
        },
        "result": 11171.057857804844
      },
      {
        "values": {
          "a": 0.75,
          "b": 0.25,
          "m": 0.015,
          "r": 0.012,
          "T": 50
        },
        "result": 14035.087719298244
      }
    ],
    "edition": "e486e9f2d121"
  }
] satisfies Application[]
