import type {Application} from '../check'

export default [
  {
    "course": "linear",
    "week": "01",
    "title": "Which coil actually changed current?",
    "prompt": "Three differential monitors combine the signed current changes x, y and z of three coils. The wiring gives the exact equations below. All channels use the same positive reference for a given coil. Find the change in the first coil from the three readings. A negative answer means the current decreased.",
    "givenMath": [
      "x+2y=A,\\quad y+3z=B,\\quad z-2x=C"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "A",
        "meaning": "First monitor change"
      },
      {
        "name": "B",
        "unit": "A",
        "meaning": "Second monitor change"
      },
      {
        "name": "C",
        "unit": "A",
        "meaning": "Third monitor change"
      }
    ],
    "quantity": "Current change x",
    "unit": "A",
    "expected": "(2*B-A-6*C)/11",
    "derivation": [
      "Subtract the first row from twice the second. Preserve the sign of the x term when forming the new row.",
      "Six copies of the last row carry exactly the z coefficient to eliminate. Subtract them on both sides.",
      "The remaining pivot is eleven. Knowing x also fixes y from the first monitor and z from the third."
    ],
    "stepMath": [
      "-x+6z=2B-A",
      "(-x+6z)-6(z-2x)=2B-A-6C",
      "x=\\frac{2B-A-6C}{11}"
    ],
    "check": "A one amp increase in the first coil alone gives readings 1, 0 and −2 amperes. Reconstruct that change before trying three simultaneous changes.",
    "positive": "",
    "hint": "Twice the second row has the same y coefficient as the first. Which multiple of the third row then removes z?",
    "errors": [
      {
        "expression": "(2*B-A+6*C)/11",
        "why": "The last reading carries a positive copy of z. Subtract the whole last row when eliminating positive copies of z."
      },
      {
        "expression": "(2*B-A-6*C)/13",
        "why": "Subtracting the first row leaves a negative x. Combine that with the twelve positive copies produced in the next elimination."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 7,
          "B": 11,
          "C": 1
        },
        "result": 0.8181818181818182
      },
      {
        "values": {
          "A": -1,
          "B": 4,
          "C": 3
        },
        "result": -0.8181818181818182
      }
    ],
    "edition": "cf1b26a2de8c"
  },
  {
    "course": "linear",
    "week": "02",
    "title": "When do three trim directions become redundant?",
    "prompt": "A stage adds three signed commands along the displacement directions below. The two coupling ratios a and b are fixed and positive. The last coupling c can have either sign. At which c can distinct command triples produce exactly the same stage displacement?",
    "givenMath": [
      "\\mathbf u=(1,a,0),\\quad\\mathbf v=(0,1,b),\\quad\\mathbf w=(c,0,1)"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive second component of the first direction"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive third component of the second direction"
      }
    ],
    "quantity": "Critical coupling c",
    "unit": "1",
    "expected": "-1/(a*b)",
    "derivation": [
      "A zero first command would force both remaining commands to vanish by the y and z equations. For a nontrivial cancellation scale the first command to one.",
      "The y condition fixes the second command. Use that sign when canceling its contribution in z.",
      "The last command acts through c in the x direction. Canceling the remaining unit displacement determines the only possible coupling."
    ],
    "stepMath": [
      "\\mathbf u+s\\mathbf v+t\\mathbf w=\\mathbf0",
      "s=-a,\\qquad t=-bs=ab",
      "1+abc=0,\\qquad c=-1/(ab)"
    ],
    "check": "For unit couplings a and b, the first command, minus the second, plus the third must sum to zero when c is negative one.",
    "positive": "ab",
    "hint": "Seek a nonzero command that returns to zero displacement. Start by canceling the second component, then the third.",
    "errors": [
      {
        "expression": "1/(a*b)",
        "why": "The third command has the same sign as the first after two cancellations. Its x component still needs to oppose the first."
      },
      {
        "expression": "-a*b",
        "why": "The product gives the size of the third command when the first is one. Find the gain that turns that command into a displacement of negative one."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 2,
          "b": 3
        },
        "result": -0.16666666666666666
      },
      {
        "values": {
          "a": 0.4,
          "b": 1.5
        },
        "result": -1.6666666666666665
      }
    ],
    "edition": "84f6068d8ee2"
  },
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
    "week": "04",
    "title": "Where does a corrected reference reading appear?",
    "prompt": "A load frame reuses the factorization of the calibration matrix below. Only reading R changes, by a signed increment h. The first two readings stay fixed. Without reconstructing the original load vector, find the resulting change in x. Treat the gains as fixed dimensionless numbers.",
    "givenMath": [
      "\\begin{bmatrix}0&a&b\\\\c&d&0\\\\0&0&e\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}=\\begin{bmatrix}P\\\\Q\\\\R\\end{bmatrix}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive gain on y in row one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Signed gain on z in row one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive gain on x in row two"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Signed gain on y in row two"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Positive gain on z in row three"
      },
      {
        "name": "h",
        "unit": "N",
        "meaning": "Signed change of the last reading"
      }
    ],
    "quantity": "Change in reconstructed force x",
    "unit": "N",
    "expected": "b*d*h/(a*c*e)",
    "derivation": [
      "Subtract the old calibration equations from the new. Exchange the first two rows to put the x pivot first. The right side follows the same permutation.",
      "Solve upward from the last diagonal entry. For the original first reading to remain fixed the y channel must cancel the z change.",
      "Hold the original second reading constant. The second cancellation removes the preceding minus sign."
    ],
    "stepMath": [
      "\\begin{bmatrix}c&d&0\\\\0&a&b\\\\0&0&e\\end{bmatrix}\\Delta\\mathbf f=(0,0,h)^{\\mathsf T}",
      "\\Delta z=h/e,\\qquad\\Delta y=-bh/(ae)",
      "\\Delta x=-d\\,\\Delta y/c=bdh/(ace)"
    ],
    "check": "Opening either coupling path by setting b or d to zero isolates x from the reference correction. A negative coupling on just one path reverses its effect.",
    "positive": "ace",
    "hint": "Apply the original factors to a right side containing only the reading correction. Which row can supply the first pivot?",
    "errors": [
      {
        "expression": "-b*d*h/(a*c*e)",
        "why": "There are two rows with fixed readings. Each cancellation introduces one minus sign."
      },
      {
        "expression": "b*d*h/(a*c)",
        "why": "The correction belongs to the instrument reading. Divide by the final diagonal gain to recover the change in z."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 2,
          "b": 1,
          "c": 4,
          "d": -3,
          "e": 2,
          "h": 8
        },
        "result": -1.5
      },
      {
        "values": {
          "a": 0.5,
          "b": -0.8,
          "c": 1,
          "d": 2,
          "e": 4,
          "h": -1
        },
        "result": 0.8
      }
    ],
    "edition": "8e9ee910ab13"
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
    "week": "06",
    "title": "Can a single zero adjustment reconcile the readings?",
    "prompt": "Two small displacements x and y feed three probes. Their ideal outputs are given below. The first and third readings A and C are exact. The middle probe reports B and is allowed an additive zero adjustment. Find the signed amount to add to B to put the reading triple in the output space.",
    "givenMath": [
      "\\mathbf r=(x+y,\\ 2x-y,\\ x+4y)^{\\mathsf T}"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "First reading"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Measured middle reading"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Third reading"
      }
    ],
    "quantity": "Correction added to B",
    "unit": "m",
    "expected": "3*A-B-C",
    "derivation": [
      "Three copies of the first row minus one copy of the second reproduce the third. This gives a left null vector for the probe matrix.",
      "The first and third rows are independent, so this one relation describes the whole output plane. Place the correction inside the adjusted middle reading.",
      "Solve for the correction itself. A positive result means the instrument reading needs to increase."
    ],
    "stepMath": [
      "3(x+y)-(2x-y)-(x+4y)=0",
      "3A-(B+\\delta)-C=0",
      "\\delta=3A-B-C"
    ],
    "check": "A positive error of one millimeter in B alone should call for a negative one millimeter correction. No other channel is being fitted.",
    "positive": "",
    "hint": "Find a relation among the three output rows that holds for every input. What does the relation say about a valid adjusted middle reading?",
    "errors": [
      {
        "expression": "3*A-C",
        "why": "That is the target reading. The adjustment is the change needed to get there from the present reading."
      },
      {
        "expression": "B+C-3*A",
        "why": "This measures how far the current reading lies above its target. The adjustment must move in the opposite direction."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.004,
          "B": 0.005,
          "C": 0.002
        },
        "result": 0.005
      },
      {
        "values": {
          "A": 0.002,
          "B": 0.01,
          "C": 0.006
        },
        "result": -0.01
      }
    ],
    "edition": "f2f4f1c451aa"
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
    "week": "08",
    "title": "How far does the middle foot move in the best correction?",
    "prompt": "Three vertical jacks are spaced along a rigid beam at horizontal coordinates −1, 0 and 2 meters. They request the signed lifts A, B and C. The beam may translate and rotate slightly, so actual lifts must be affine in horizontal position. Find the signed correction to the middle request when the sum of the three squared corrections is minimized. Give all jacks equal weight and ignore limits.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Lift requested at the left jack"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Lift requested at the middle jack"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Lift requested at the right jack"
      }
    ],
    "quantity": "Actual middle lift minus B",
    "unit": "m",
    "expected": "3*(2*A-3*B+C)/14",
    "derivation": [
      "Every admissible triplet combines a uniform translation and a multiple of the horizontal coordinates. The vector below is orthogonal to both columns.",
      "The shortest correction subtracts the normal projection from the requests. Its denominator is the squared length of the normal.",
      "The middle component of the normal is negative three. Its sign reverses the minus sign of the subtracted projection."
    ],
    "stepMath": [
      "\\mathbf n=(2,-3,1),\\qquad\\mathbf n\\cdot(1,1,1)=\\mathbf n\\cdot(-1,0,2)=0",
      "\\Delta\\mathbf h=-\\mathbf n\\,\\frac{2A-3B+C}{14}",
      "\\Delta h_2=\\frac{3(2A-3B+C)}{14}"
    ],
    "check": "If the center request alone rises, the beam still rises there by five fourteenths of that increment. The correction itself must point down.",
    "positive": "",
    "hint": "The feasible lift triples form a plane. Find a vector perpendicular to both a uniform lift and a pure tilt.",
    "errors": [
      {
        "expression": "(2*A+C)/3-B",
        "why": "That adjustment holds the outside requests fixed. With equal weights the other two jacks can share the correction."
      },
      {
        "expression": "(6*A+5*B+3*C)/14",
        "why": "This gives the fitted lift. Subtract the requested middle lift to report its change."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.2,
          "B": 0.1,
          "C": 0.25
        },
        "result": 0.07500000000000002
      },
      {
        "values": {
          "A": 0.01,
          "B": 0.04,
          "C": -0.02
        },
        "result": -0.025714285714285714
      }
    ],
    "edition": "caf3a3edd0dd"
  },
  {
    "course": "linear",
    "week": "09",
    "title": "What curvature survives an unknown zero and drift?",
    "prompt": "Four samples of a probe position A, B, C and D are taken at times 0, h, 2h and 3h. Fit a constant-acceleration trajectory by ordinary least squares with a free starting position and velocity. Derive the fitted acceleration. The time stamps are exact and all four positions have equal weight.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Position at time zero"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Position after one interval"
      },
      {
        "name": "C",
        "unit": "m",
        "meaning": "Position after two intervals"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Position after three intervals"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive sampling interval"
      }
    ],
    "quantity": "Fitted acceleration",
    "unit": "m/s^2",
    "expected": "(A-B-C+D)/(2*h^2)",
    "derivation": [
      "In the model the acceleration column is half the squared time. The contrast below is perpendicular to both the constant and linear columns.",
      "This contrast is itself in the quadratic column space. For example its four entries are the values of the polynomial shown at indices zero through three. The least-squares residual is therefore perpendicular to it.",
      "Apply the contrast to the fitted model. Only the acceleration term remains, with coefficient twice the squared step."
    ],
    "stepMath": [
      "\\mathbf d=(1,-1,-1,1),\\quad \\mathbf d\\cdot(0,h,2h,3h)=0",
      "d_i=i^2-3i+1,\\qquad \\mathbf d\\cdot(\\mathbf y-\\hat{\\mathbf y})=0",
      "A-B-C+D=\\tfrac12 a h^2(0-1-4+9)=2ah^2"
    ],
    "check": "Adding a constant offset or a position drift proportional to time changes neither the contrast nor the estimated acceleration.",
    "positive": "h",
    "hint": "Find a contrast with equal end weights that kills both the constant and time columns. What does it do to the acceleration column?",
    "errors": [
      {
        "expression": "(A-B-C+D)/(4*h^2)",
        "why": "This is the coefficient of time squared. The physical acceleration is twice that coefficient."
      },
      {
        "expression": "(A-2*B+C)/h^2",
        "why": "This is the first three-point estimate. The fourth measurement also constrains the equal-weight fit."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.2,
          "B": 0.4,
          "C": 0.65,
          "D": 1.1,
          "h": 0.1
        },
        "result": 12.499999999999998
      },
      {
        "values": {
          "A": 2,
          "B": 2.5,
          "C": 1.9,
          "D": 0.25,
          "h": 0.5
        },
        "result": -4.3
      }
    ],
    "edition": "4775ce48a4fe"
  },
  {
    "course": "linear",
    "week": "10",
    "title": "Which gain keeps a tilted error pattern intact?",
    "prompt": "Two alignment errors update once per pass by the matrix below. The first channel retains a fraction p and sees a cross gain q. The second sees a cross gain b and has adjustable self gain g. Find the signed gain g for which a nonzero error proportional to (1, −r) stays on that same line after each pass. Sign reversal and exact cancellation are allowed.",
    "givenMath": [
      "\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}p&q\\\\b&g\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}"
    ],
    "variables": [
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive first retention factor below one"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "First cross gain"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Second cross gain"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive magnitude ratio of the two errors"
      }
    ],
    "quantity": "Second self gain g",
    "unit": "1",
    "expected": "p-q*r+b/r",
    "derivation": [
      "Normalize the first entry of the desired direction to one. The first output then equals the eigenvalue.",
      "The second output must have the same scale factor, including the minus sign in the prescribed direction.",
      "Divide by the nonzero ratio to recover g. This specifies an invariant line without deciding whether other errors shrink."
    ],
    "stepMath": [
      "\\lambda=p-qr",
      "b-gr=-r\\lambda",
      "g=\\lambda+b/r=p-qr+b/r"
    ],
    "check": "Set both cross gains to zero. Equal self gains should preserve every line through the origin.",
    "positive": "pr",
    "hint": "The first row already tells you the multiplier on this particular vector. Use the same multiplier on the second component.",
    "errors": [
      {
        "expression": "p-q*r-b/r",
        "why": "The incoming contribution b must be moved across the equality before dividing by the negative second component."
      },
      {
        "expression": "p-q*r",
        "why": "This is the multiplier of the whole pattern. The second channel must also compensate for coupling from the first."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.8,
          "q": 0.15,
          "b": 0.1,
          "r": 2
        },
        "result": 0.55
      },
      {
        "values": {
          "p": 0.4,
          "q": 0.25,
          "b": -0.1,
          "r": 3
        },
        "result": -0.3833333333333333
      }
    ],
    "edition": "9c0476da4a97"
  },
  {
    "course": "linear",
    "week": "11",
    "title": "What does the first gauge read after three exchanges?",
    "prompt": "At each sampling instant two digital gauges move fractions u and v of the way toward each other’s previous reading. They start at A and B. Both changes use the old pair and occur simultaneously. Find the first reading after exactly three updates. Allow the two readings to cross during an update.",
    "givenMath": [
      "x_{j+1}=(1-u)x_j+uy_j,\\quad y_{j+1}=vx_j+(1-v)y_j"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "K",
        "meaning": "First initial reading, positive"
      },
      {
        "name": "B",
        "unit": "K",
        "meaning": "Second initial reading, positive"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Fraction used by the first gauge, strictly between zero and one"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Fraction used by the second gauge, strictly between zero and one"
      }
    ],
    "quantity": "First reading after three updates",
    "unit": "K",
    "expected": "(v*A+u*B+u*(1-u-v)^3*(A-B))/(u+v)",
    "derivation": [
      "The first reading changes by u times the gap. The other changes by minus v times that same gap. In a weighted sum the two changes cancel.",
      "The difference is a second coordinate. Each pass multiplies it by a factor that can be negative.",
      "Recover the first reading from the two coordinates. The denominator is positive because both gauges adjust."
    ],
    "stepMath": [
      "S=vA+uB,\\quad S_{j+1}=S_j",
      "D_j=x_j-y_j,\\quad D_3=(1-u-v)^3(A-B)",
      "x_3=\\frac{S+uD_3}{u+v}"
    ],
    "check": "When u and v add to one, the first exchange makes the readings equal. Later exchanges leave that common reading alone.",
    "positive": "ABuv",
    "hint": "Which weighted sum does one update leave unchanged? Follow that sum and the difference as separate coordinates.",
    "errors": [
      {
        "expression": "(v*A+u*B+u*(1-u-v)^2*(A-B))/(u+v)",
        "why": "The initial pair is the state before any updates. Three separate applications of the difference factor are needed."
      },
      {
        "expression": "(A+B+(1-u-v)^3*(A-B))/2",
        "why": "An unweighted mean stays fixed only when the two fractions are equal or the gauges already agree. Check what each gauge contributes to the invariant."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 300,
          "B": 340,
          "u": 0.25,
          "v": 0.5
        },
        "result": 313.125
      },
      {
        "values": {
          "A": 380,
          "B": 290,
          "u": 0.8,
          "v": 0.6
        },
        "result": 325.2800000000001
      }
    ],
    "edition": "6d24606602c1"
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
  },
  {
    "course": "linear",
    "week": "13",
    "title": "Which motor carries the redundant trim?",
    "prompt": "A controller has three signed motor commands x, y and z. Two measured motions obey the exact equations shown. Among commands achieving targets A and B, the controller chooses the smallest Euclidean norm. There are no stroke limits or individual weights. Derive the command x, allowing the third motor gain c to be zero.",
    "givenMath": [
      "x+y=A,\\qquad x-y+cz=B"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Requested first motion"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Requested second motion"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Signed gain from the third motor"
      }
    ],
    "quantity": "Minimum-norm first command",
    "unit": "m",
    "expected": "A/2+B/(2+c^2)",
    "derivation": [
      "The row vectors span the orthogonal complement of the null space. Removing any null motion strictly shortens a command that contains it.",
      "Dot with each row in turn. Orthogonality removes the cross contribution. The squared row lengths are positive even when the last motor is disconnected.",
      "Take just the first component of the two scaled directions. Both rows have a first entry of one."
    ],
    "stepMath": [
      "(x,y,z)=s(1,1,0)+t(1,-1,c)",
      "2s=A,\\qquad (2+c^2)t=B",
      "x=\\frac A2+\\frac{B}{2+c^2}"
    ],
    "check": "When the third gain vanishes the first two motors carry both readings. Reversing the polarity of that gain should change the third command alone.",
    "positive": "",
    "hint": "The two rows are perpendicular as vectors of commands. Any component perpendicular to both rows uses stroke without changing the targets.",
    "errors": [
      {
        "expression": "(A+B)/2",
        "why": "That choice forces z to zero even when the third motor can reduce the total squared stroke."
      },
      {
        "expression": "A/2-B/(2+c^2)",
        "why": "This is the second command. The difference row has a positive first component and a negative second component."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.2,
          "B": 0.6,
          "c": -1
        },
        "result": 0.3
      },
      {
        "values": {
          "A": 0.8,
          "B": -0.15,
          "c": 2
        },
        "result": 0.37500000000000006
      }
    ],
    "edition": "0b8f02f8e0de"
  },
  {
    "course": "linear",
    "week": "14",
    "title": "Which ground spring produces this opposing mode?",
    "prompt": "Two masses m and n move horizontally without damping. A coupling spring t connects them. The first mass is grounded through spring k and the second through an unknown spring s. Find the stiffness s that gives a free vibration mode with the second displacement equal to −r times the first. Both coordinates point right. Assume the requested mode is attainable with a positive spring.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive first mass"
      },
      {
        "name": "n",
        "unit": "kg",
        "meaning": "Positive second mass"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive first ground stiffness"
      },
      {
        "name": "t",
        "unit": "N/m",
        "meaning": "Positive coupling stiffness"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive amplitude ratio"
      }
    ],
    "quantity": "Second ground stiffness s",
    "unit": "N/m",
    "expected": "n*(k+t*(1+r))/m-t*(1+1/r)",
    "derivation": [
      "Use a mode vector with first entry one. The coupling sees relative motion of magnitude one plus r per unit first displacement.",
      "For the second row the displacement is negative. Divide both sides by that component to compare stiffness per unit local displacement.",
      "Eliminate the frequency. A nonpositive result would contradict the assumed choice of a passive positive ground spring."
    ],
    "stepMath": [
      "(k+t)+tr=m\\omega^2",
      "-t-(s+t)r=-n\\omega^2r,\\quad s+t+t/r=n\\omega^2",
      "s=\\frac{n}{m}\\big[k+t(1+r)\\big]-t(1+1/r)"
    ],
    "check": "Equal masses in an equal and opposite mode require identical ground springs, whatever the coupling stiffness.",
    "positive": "mnktr",
    "hint": "Use the first row of the generalized eigenvalue equation to infer the common squared frequency. What does each mass feel from the coupling?",
    "errors": [
      {
        "expression": "n*(k+t*(1+r))/m-t",
        "why": "The second mass feels both the coupling stiffness associated with its own motion and the force from the moving first end."
      },
      {
        "expression": "n*(k+t*(1+r))/m-t*(1+r)",
        "why": "Divide the relative extension by the second amplitude when forming a stiffness per unit second displacement."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "n": 3,
          "k": 40,
          "t": 5,
          "r": 2
        },
        "result": 75
      },
      {
        "values": {
          "m": 1.5,
          "n": 1,
          "k": 80,
          "t": 10,
          "r": 0.5
        },
        "result": 33.333333333333336
      }
    ],
    "edition": "8541d77c012f"
  }
] satisfies Application[]
