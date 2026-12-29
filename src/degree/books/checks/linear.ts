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
    "focus": "Trace the effect of elimination on the right side as well as on the matrix. That intermediate vector has to match the same row order.",
    "ask": "A stored factorization satisfies PA = LU, where P swaps two rows, L has unit diagonal and lower entry 2, and U has rows (2, 1) and (0, 3). For Ax = (7, 2), what x should a calibration routine return?",
    "explain": "Permute the readings first, giving (2, 7). Solving Ly = (2, 7) gives y = (2, 3), then Ux = y yields x = (0.5, 1). Multiplying back through L and undoing the swap recovers the original readings."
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
    "focus": "Turn the least-squares normal equations into a test on residuals. A zero mean alone addresses only one model column.",
    "ask": "A linear fit with free slope and intercept uses times 0, 1 and 2 s. Its reported measured-minus-fitted residuals are (1, 0, −1) mm. Could this be the unweighted least-squares fit with exact data as given?",
    "explain": "The residuals sum to zero, so the intercept test passes. Their dot product with the time column is −2 mm·s. The slope can still improve the fit, ruling out a least-squares optimum."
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
    "focus": "Match each input singular direction with its corresponding output direction before interpreting a sensor error.",
    "ask": "A displacement probe has singular gains 5 and 0.25 V/mm. Its output error has components 0.05 and 0.01 V in the corresponding left singular directions. Which component contributes more to the length of the error after exact inversion?",
    "explain": "Divide each component by its own gain. The larger voltage error becomes 0.010 mm while the smaller one becomes 0.040 mm. The weak channel dominates because the recovered directions are orthogonal."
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
