import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "strang",
    "section": "2.2",
    "page": 48,
    "end": 49,
    "viewer": 58,
    "focus": "Read the last reduced equation carefully. A vanishing left side can signal either redundancy or a contradiction.",
    "ask": "Two exact flow reports for pumps A and B assert A + 2B = 12 and 3A + 6B = 35, with rates in L/min. Does this pair leave a free choice of pump settings?",
    "explain": "Subtracting three times the first row from the second gives 0 = −1. The exact reports are inconsistent, so no settings work. A second report of 36 instead of 35 would leave a free parameter."
  },
  {
    "week": "02",
    "book": "strang",
    "section": "3.4",
    "page": 165,
    "end": 165,
    "viewer": 175,
    "focus": "Compare a collection of response vectors with the independent directions needed to describe its outputs.",
    "ask": "Three heater adjustments produce changes in three sensor readings proportional to (1, 0, 1), (0, 1, 1) and (1, 1, 2). With signed adjustments, can an operator change only the third reading by 1 K?",
    "explain": "The last response is the sum of the first two. Every achievable change has its third entry equal to the sum of the first two entries. Setting both of those to zero also forces the third to zero."
  },
  {
    "week": "03",
    "book": "strang",
    "section": "2.4",
    "page": 73,
    "end": 73,
    "viewer": 83,
    "focus": "Read a product of two maps from the input outward. Ask which internal coordinate system carries the calibration.",
    "ask": "A two-channel logger doubles the first raw channel, leaves the second unchanged and then swaps channels. A replacement swaps first and still doubles the first entry afterward. Would a simultaneous input of (3, 3) V reveal the change?",
    "explain": "The original transforms (3, 3) to (6, 3) and then (3, 6) V. The replacement gives (6, 3) V. Even equal raw inputs expose this order change because the gain belongs to a particular channel."
  },
  {
    "week": "04",
    "book": "strang",
    "section": "2.7",
    "page": 114,
    "end": 115,
    "viewer": 124,
    "focus": "Track how row swaps affect the right side in a stored factorization. A poor choice of test input can hide a missing operation.",
    "ask": "A two-channel calibration uses nonsingular A with PA = LU, where P exchanges the rows. A routine solves LUx = b instead of Ax = b. Its residual Ax − b vanishes for b = (4, 4). Would b = (7, 2) expose the bug, and what residual would appear in the original channel order?",
    "explain": "The routine enforces PAx = b. Undoing the swap gives Ax = (2, 7) for the second input, leaving residual (−5, 5). Equal entries are unchanged by the permutation. That is why the first test passed."
  },
  {
    "week": "05",
    "book": "strang",
    "section": "3.2",
    "page": 135,
    "end": 135,
    "viewer": 145,
    "focus": "Read a null vector as an input change that the outputs cannot detect. Then test any proposed additional channel on that change.",
    "ask": "A mixer reports a + b and b + c for three component masses. Would one more scale measuring a + 2b + c make the three masses uniquely recoverable for all positive mixtures?",
    "explain": "A change proportional to (1, −1, 1) leaves both existing readings unchanged. It also leaves the proposed sum unchanged because the latter adds the first two channels. A direct b reading would resolve that remaining ambiguity."
  },
  {
    "week": "06",
    "book": "strang",
    "section": "4.1",
    "page": 195,
    "end": 196,
    "viewer": 205,
    "focus": "Use the left nullspace to test a reported output before recovering any inputs. Each relation must annihilate every column of the response matrix.",
    "ask": "A two-input transducer has output columns (1, 2, 0) and (0, 1, 1) in volts per input unit. Which channel should an engineer recalibrate if the observed vector is (2, 6, 1) V and the only evidence is this one record?",
    "explain": "The vector (−2, 1, −1) is perpendicular to both columns, yet its dot product with the record is 1 V. The record is inconsistent with the model. Correcting the second reading to 5 V or the third to 2 V could each restore consistency, so the record cannot identify the faulty channel."
  },
  {
    "week": "07",
    "book": "strang",
    "section": "5.1",
    "page": 249,
    "end": 249,
    "viewer": 259,
    "focus": "Separate the sign change from swapping outputs from the scale change from multiplying a row.",
    "ask": "A 3D probe map originally has determinant +2 in fixed units. A wiring revision interchanges two output channels and reverses the sign of the third. Does the determinant alone flag the wiring change?",
    "explain": "The interchange multiplies the determinant by −1 and the sign inversion does so again. The revised determinant is still +2. Test individual probe directions to distinguish the two maps."
  },
  {
    "week": "08",
    "book": "strang",
    "section": "4.2",
    "page": 206,
    "end": 206,
    "viewer": 216,
    "focus": "A projection minimizes the length of the remaining error. Find the orthogonality condition a proposed correction should satisfy.",
    "ask": "A mount can add any signed multiple of (2, −1) mm to an offset of (3, 1) mm. A technician proposes adding −1 times that adjustment. Can another setting leave a smaller Euclidean offset?",
    "explain": "The proposed setting leaves (1, 2) mm. Its dot product with the adjustment direction is 2 − 2 = 0. Any further adjustment adds a perpendicular component and increases the length, so this one is optimal."
  },
  {
    "week": "09",
    "book": "strang",
    "section": "4.3",
    "page": 219,
    "end": 219,
    "viewer": 229,
    "focus": "Read each normal equation as a balance over individual observations. Look for balances that break if a record is repeated.",
    "ask": "An ordinary least-squares line with free slope and intercept fits a length log. At t = 2 s the measured length exceeds the fitted value by 0.6 mm. A file merge repeats just this row and gives every resulting row equal weight. Can the old line still minimize the new sum of squared errors?",
    "explain": "At the old optimum the residuals sum to zero because the intercept is free. Evaluated on the merged log, the old line leaves a residual sum of +0.6 mm. Increasing its intercept a little would reduce the squared error. The extra copy gives this observation twice its former weight relative to each other reading."
  },
  {
    "week": "10",
    "book": "strang",
    "section": "6.1",
    "page": 289,
    "end": 289,
    "viewer": 299,
    "focus": "A single eigenvector can reverse direction while keeping the same line. Inspect the multiplier as well as the shape.",
    "ask": "In one correction cycle, two position errors (x, y) become (y/2, x/2). For initial errors (4, −4) mm, will the first channel keep its sign as the error shrinks?",
    "explain": "The first update gives (−2, 2) mm, which is −1/2 times the initial vector. The error is an eigenvector with negative eigenvalue. The first channel reverses each cycle, returning to +1 mm after the second."
  },
  {
    "week": "11",
    "book": "strang",
    "section": "6.2",
    "page": 304,
    "end": 305,
    "viewer": 314,
    "focus": "Check which eigenvectors are present in an initial state before estimating its long-term behavior from the eigenvalues.",
    "ask": "A model has two independent modes. A bias mode keeps its amplitude each cycle and a vibration mode multiplies its amplitude by 0.8. A clean test excites only vibration. Does decay in that test establish that every initial state decays to zero?",
    "explain": "After n cycles the tested component is scaled by 0.8ⁿ. A unit initial bias would still have amplitude 1 after any number of cycles. The clean test never excited that persistent mode."
  },
  {
    "week": "12",
    "book": "strang",
    "section": "6.5",
    "page": 350,
    "end": 350,
    "viewer": 360,
    "focus": "Use the energy form to check whether every nonzero displacement meets restoring resistance.",
    "ask": "An ideal mount stores (x − 2y)² J for displacement coordinates x and y expressed numerically in millimeters. Can this energy model justify a claim that every nonzero displacement costs positive energy?",
    "explain": "The displacement (2, 1) mm gives zero energy. The square guarantees nonnegative energy, so the form is positive semidefinite. A separate restraint would be needed to remove the free direction."
  },
  {
    "week": "13",
    "book": "strang",
    "section": "7.2",
    "page": 373,
    "end": 373,
    "viewer": 383,
    "focus": "Trace the measurement error through the inverse map. Compare the effect of noise orientation with that of its size.",
    "ask": "A two-axis probe has singular gains 5 and 0.25 V/mm. A mounting choice changes the output error in the corresponding left singular directions from (0.05, 0.01) V to (0.01, 0.05) V. Under exact inversion, which mounting keeps the displacement error within 0.050 mm in Euclidean length?",
    "explain": "Divide by the gains and combine perpendicular components. The original mounting gives errors (0.010, 0.040) mm, with length about 0.041 mm. After the change the weak direction alone contributes 0.200 mm. Only the original mounting meets the limit even though the two voltage errors have equal length."
  },
  {
    "week": "14",
    "book": "strang",
    "section": "10.2",
    "page": 467,
    "end": 469,
    "viewer": 477,
    "focus": "Follow the three operations in an assembled spring stiffness. Start with extensions, find spring forces and then recover the loads at the nodes.",
    "ask": "Two sliders move right by 2 and 5 mm. A 4 N/mm spring joins the first slider to a fixed wall on its left, and a 3 N/mm spring connects the sliders. Both start unstretched. What signed holding force acts on the first slider, positive right?",
    "explain": "The wall spring stretches 2 mm and pulls left with 8 N. The connecting spring stretches 5 − 2 = 3 mm and pulls the first slider right with 9 N. The external holding force is −1 N, even though both displacements are positive."
  }
] satisfies ReadingCheck[]
