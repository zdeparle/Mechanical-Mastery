import type {Application} from '../check'

export default [
  {
    "course": "linear",
    "week": "03",
    "title": "Keeping a scan on its requested line",
    "prompt": "An image scanner accepts signed planar steps (x, y). The first linear stage reports (p, q) = (x + ay, y + bx). A second stage sends (p, q) to (p + cq, dq). For a prescribed positive x, what y command makes the final vertical step t times the final horizontal step? Assume neither stage clips the signal.",
    "variables": [
      {
        "name": "x",
        "unit": "m",
        "meaning": "First command component, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "First stage coupling from y to p, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "First stage coupling from x to q, positive with ab less than one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Second stage coupling from q to horizontal, positive"
      },
      {
        "name": "t",
        "unit": "1",
        "meaning": "Requested vertical to horizontal ratio, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Vertical gain, greater than t times the sum of a and c"
      }
    ],
    "quantity": "Signed second command",
    "unit": "m",
    "expected": "x*(t-b*(d-c*t))/(d-t*(a+c))",
    "derivation": [
      "Impose the direction on the final output. The relation dq = t(p + cq) reduces to (d − ct)q = tp.",
      "Substitute both first-stage readings. Gathering the terms in y gives [d − t(a + c)]y = [t − b(d − ct)]x.",
      "The stated gain margin makes the coefficient of y positive. Neither map collapses a nonzero command to zero because 1 − ab and d are positive."
    ],
    "check": "If the desired slope is db/(1 + cb), an x-only command already works. Substitution makes the required y vanish.",
    "positive": "xabctd",
    "hint": "Express the desired line in the intermediate coordinates first. Where does the second stage obtain its horizontal correction?",
    "errors": [
      {
        "expression": "x*(t-d*b)/(d-t*(a+c))",
        "why": "The second stage adds cq to the horizontal output. Even with y zero, q contains bx, so that correction includes cbx."
      },
      {
        "expression": "x*(t-b*(d-c*t))/(d+t*(a+c))",
        "why": "Both couplings from y increase the horizontal step. When imposing the requested relation, subtract that weighted contribution from the vertical gain."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 0.005,
          "a": 0.12,
          "b": 0.18,
          "c": 0.24,
          "t": 0.7,
          "d": 1.2
        },
        "result": 0.0027122362869198315
      },
      {
        "values": {
          "x": 0.014,
          "a": 0.3,
          "b": 0.5,
          "c": 0.1,
          "t": 0.2,
          "d": 1.3
        },
        "result": -0.005049180327868853
      }
    ],
    "edition": "3cc74b29436a"
  },
  {
    "course": "linear",
    "week": "05",
    "title": "A load index recoverable from two channels",
    "prompt": "Three signed force components x, y and z are unknown. A monitor retains only the two exact readings x + ay and by + cz. A display should recover the index x + y + wz for every possible force vector. Which value of w makes this possible? A signed display weight is allowed.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "First channel gain on y, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Second channel gain on y, positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Second channel gain on z, positive"
      }
    ],
    "quantity": "Required display weight",
    "unit": "1",
    "expected": "c*(1-a)/b",
    "derivation": [
      "Hold both readings fixed and increase y by a signed amount h. Then x must change by −ah and z by −bh/c.",
      "These changes span the full nullspace because the two channel equations independently fix x and z once y is chosen. The display change is h(1 − a − wb/c).",
      "Set that change to zero for every h. Since b and c are positive this gives a unique weight, even though the underlying forces remain ambiguous."
    ],
    "check": "The first reading plus (1 − a)/b times the second gives the requested index directly. At a = 1 the first channel alone suffices.",
    "positive": "abc",
    "hint": "Find a nonzero input change invisible to both readings. The index must be unchanged under that same change.",
    "errors": [
      {
        "expression": "(1-a)/b",
        "why": "This is the multiplier on the second reading. Its z contribution also includes the channel gain c."
      },
      {
        "expression": "b*(1-a)/c",
        "why": "If y rises by one unit, z must fall by b/c units. The weight must divide the missing y contribution by that change magnitude."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.7,
          "b": 0.8,
          "c": 1.4
        },
        "result": 0.525
      },
      {
        "values": {
          "a": 1.3,
          "b": 2,
          "c": 0.6
        },
        "result": -0.09000000000000002
      }
    ],
    "edition": "42d7545d9443"
  },
  {
    "course": "linear",
    "week": "07",
    "title": "Restoring the volume scale of a three-axis scan",
    "prompt": "A linear scanner in common length units maps (x, y, z) to (ax + by, cx + dy + ez, fy + gz). A reference solid must retain its volume and orientation. All gains except g have already been calibrated. Find the required g.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Direct gain on x, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Coupling from y to the first output, positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Coupling from x to the second output, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Direct gain on y, positive with ad greater than bc"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Coupling from z to the second output, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Coupling from y to the third output, positive"
      }
    ],
    "quantity": "Required gain on z",
    "unit": "1",
    "expected": "(1+a*e*f)/(a*d-b*c)",
    "derivation": [
      "Preserving signed volume requires determinant +1. The first row contributes a times the minor dg − ef, followed by the negative contribution −bcg.",
      "Collect the terms containing the adjustable gain. The signed volume ratio is (ad − bc)g − aef.",
      "The factor multiplying g is the positive area scale of the upper left block. Divide by it after transferring the coupling term to the other side."
    ],
    "check": "If either coupling to the third coordinate vanishes, the required gain becomes the reciprocal of the planar area scale. Shape distortion can remain even with unit volume ratio.",
    "positive": "abcdef",
    "hint": "Apply the map to three unit edges. Which signed volume must their images enclose, and how do the two couplings involving z enter?",
    "errors": [
      {
        "expression": "1/(a*d-b*c)",
        "why": "This treats the matrix as block triangular. With both e and f present the off-diagonal path through the third coordinate also changes volume."
      },
      {
        "expression": "(1+a*e*f)/(a*d+b*c)",
        "why": "The off-diagonal product in the planar area term reverses orientation. It subtracts from ad in the determinant."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1.08,
          "b": 0.2,
          "c": 0.3,
          "d": 0.92,
          "e": 0.15,
          "f": 0.19
        },
        "result": 1.1040916880891172
      },
      {
        "values": {
          "a": 0.85,
          "b": 0.4,
          "c": 0.18,
          "d": 1.04,
          "e": 0.32,
          "f": 0.12
        },
        "result": 1.2717241379310344
      }
    ],
    "edition": "3fb735d72ed9"
  },
  {
    "course": "linear",
    "week": "12",
    "title": "A stiffness guarantee in every direction",
    "prompt": "A planar elastic model has stored energy (a x² + 2cxy + b y²)/2 for displacements x and y in meters. The design requires at least k(x² + y²)/2 for every pair of real displacements. For fixed a and c, what is the smallest acceptable b?",
    "variables": [
      {
        "name": "a",
        "unit": "N/m",
        "meaning": "Direct stiffness in x, positive"
      },
      {
        "name": "c",
        "unit": "N/m",
        "meaning": "Signed cross stiffness, any real value"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Required stiffness floor, positive and strictly less than a"
      }
    ],
    "quantity": "Minimum direct stiffness in y",
    "unit": "N/m",
    "expected": "k+c^2/(a-k)",
    "derivation": [
      "Subtract the required energy and double the remainder. At fixed y the gap is (a − k)x² + 2cxy + (b − k)y².",
      "The coefficient of x² is positive. Completing the square puts the minimum at x = −cy/(a − k).",
      "The least gap is [b − k − c²/(a − k)]y². Requiring a nonnegative coefficient includes the limiting design where a whole direction attains equality."
    ],
    "check": "Changing the sign of c reverses the tilt of the limiting direction without changing the stiffness requirement. With no coupling the smallest b is k.",
    "positive": "ak",
    "hint": "Subtract the target quadratic form first. For a fixed nonzero y, which x makes the remaining margin smallest?",
    "errors": [
      {
        "expression": "k+c^2/a",
        "why": "The target also charges energy for x motion. Its contribution reduces the x coefficient available to absorb the cross term."
      },
      {
        "expression": "k+4*c^2/(a-k)",
        "why": "The factor two is already present when a square is expanded. Using twice the coupling in the completed square counts that factor again."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 600,
          "c": 75,
          "k": 260
        },
        "result": 276.5441176470588
      },
      {
        "values": {
          "a": 810,
          "c": -155,
          "k": 460
        },
        "result": 528.6428571428571
      }
    ],
    "edition": "c4697546350a"
  }
] satisfies Application[]
