import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "giancoli",
    "section": "1–6",
    "page": 11,
    "end": 11,
    "viewer": 32,
    "focus": "Read a unit conversion as a product of ratios equal to one. Track the exponents in the input and output units.",
    "ask": "A dispenser script converts 250 mm³/s to mL/min by multiplying by 60 and dividing by 10. What numerical output should a test require if 1 mL = 1 cm³?",
    "explain": "A cubic centimeter contains 10³ cubic millimeters, so the rate is 0.25 mL/s. The test should require 15 mL/min. Dividing by 10 converts just one of the three length factors."
  },
  {
    "week": "02",
    "book": "kreyszig",
    "section": "19.5",
    "page": 828,
    "end": 828,
    "viewer": 854,
    "focus": "Find where each value is sampled relative to the interval it represents. Counting endpoint samples and counting midpoint samples give different time spans.",
    "ask": "A logger stores five midpoint readings at times 1, 3, 5, 7 and 9 s for contiguous bins of width 2 s. Each reading represents a constant 6 W in its bin. Should a script report 48 J for the full record?",
    "explain": "The first bin starts at 0 s and the last ends at 10 s. Five bins contribute 5 × 6 × 2 = 60 J. The 48 J result uses the gap between the outer sample times and drops half a bin at each end."
  },
  {
    "week": "03",
    "book": "kreyszig",
    "section": "19.1",
    "page": 795,
    "end": 795,
    "viewer": 821,
    "focus": "Use an absolute error bound to decide which side of a specification a computed value can occupy.",
    "ask": "A bore must be at least 12.000 mm in diameter. The inspection program estimates 12.003 mm with a guaranteed absolute error at most 0.004 mm. Is acceptance justified, or must the bore be checked again?",
    "explain": "The possible interval runs from 11.999 to 12.007 mm. It includes compliant and undersized bores, so a second check is needed. A bound of 0.003 mm would suffice at this estimate because equality meets the requirement."
  },
  {
    "week": "04",
    "book": "kreyszig",
    "section": "19.2",
    "page": 799,
    "end": 799,
    "viewer": 825,
    "focus": "Two updates can have the same fixed point and different iteration histories. Inspect the error after a single step.",
    "ask": "A servo simulation seeks a command x in volts satisfying x = 6 − 2x, starting at 1 V. Choose between direct replacement and averaging the old value with the proposed replacement. Which update converges?",
    "explain": "The target is 2 V. Direct replacement multiplies the signed error by −2, sending 1 to 4 and then −2 V. Averaging gives 3 − x/2, so the error changes sign and halves on each step."
  },
  {
    "week": "05",
    "book": "stewart",
    "section": "1.1",
    "page": 13,
    "end": 13,
    "viewer": 48,
    "focus": "A formula has a mathematical domain. A physical function may also restrict which inputs describe its apparatus.",
    "ask": "A function returns the width of the liquid chord in a horizontal circular pipe at depth h above its bottom, using 2√(2Rh − h²) for inner radius R. Should the function reject h = 2R together with h greater than 2R, for a known positive R?",
    "explain": "Only depths above 2R are invalid at the upper end. At h = 2R the horizontal chord shrinks to a point and the width is zero. The physical contract permits 0 ≤ h ≤ 2R and rejects negative depths too."
  },
  {
    "week": "06",
    "book": "kreyszig",
    "section": "19.3",
    "page": 809,
    "end": 809,
    "viewer": 835,
    "focus": "Follow the weights of the two neighboring table entries. Measure distance along the input axis even when the table is stored in reverse order.",
    "ask": "A thermistor table in increasing temperature order gives 8 kΩ at 20 °C and 5 kΩ at 35 °C. Under a straight-line model between entries, what temperature belongs to 6 kΩ?",
    "explain": "The resistance has fallen by 2 of the 3 kΩ separating the entries. Moving two thirds of the way from 20 to 35 °C gives 30 °C. A negative slope is expected because this table’s resistance falls with temperature."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "19.3",
    "page": 808,
    "end": 808,
    "viewer": 834,
    "focus": "Mark the first and last valid inputs before filling a gap. A missing end row changes the kind of estimate available.",
    "ask": "A thermal log should cover t = 0 through 4 s. Only the rows at 1, 2 and 4 s survived, with readings 40, 46 and 54 °C. Which missing whole-second rows can a policy permitting only linear interpolation fill?",
    "explain": "The 3 s row has valid neighbors on both sides and takes their mean, 50 °C. The 0 s row lies outside the surviving range. Extending the first line backward would be extrapolation, so that row stays missing."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "19.1",
    "page": 793,
    "end": 794,
    "viewer": 819,
    "focus": "Locate where subtracting two nearby rounded values erases meaningful digits. Think about what information is still available before subtraction.",
    "ask": "An encoder stores integer micrometers. A program converts positions 2,000,001 and 2,000,004 µm to meters and rounds each to five decimal places before differencing. Can it detect more than 2 µm of motion from those rounded values?",
    "explain": "Both positions become 2.00000 m, so their difference vanishes. Subtracting the raw counts first gives 3 µm and triggers the test. Later increasing the displayed precision cannot recover the lost counts."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "20.4",
    "page": 864,
    "end": 864,
    "viewer": 890,
    "focus": "Look at how a small shift in one equation moves the intersection. A tiny residual says how well the reported data are matched.",
    "ask": "Two channels read sums of loads A and B in newtons. Their equations are A + B = 100 and A + 1.01B = 100.50. If the second reading rises by just 0.10 N, is reporting each inferred load to the nearest newton robust to that shift?",
    "explain": "Subtraction isolates 0.01B, so the inferred B moves from 50 to 60 N. A falls from 50 to 40 N. Both solutions fit their own readings exactly, yet a tenth of a newton moved each result by 10 N."
  },
  {
    "week": "10",
    "book": "stewart",
    "section": "2.5",
    "page": 122,
    "end": 123,
    "viewer": 157,
    "focus": "Find the continuity condition in the argument that places a root between opposite signs.",
    "ask": "A relay gives 4 V below a pressure of 50 kPa and 9 V at or above it. A search for exactly 6 V brackets pressures 40 and 60 kPa. Will repeated bisection produce the requested voltage?",
    "explain": "Subtracting 6 V gives residuals of −2 and +3 V on opposite sides. The interval can shrink around 50 kPa while the residual never vanishes. The jump violates continuity and the relay cannot output 6 V."
  },
  {
    "week": "11",
    "book": "kreyszig",
    "section": "19.5",
    "page": 828,
    "end": 829,
    "viewer": 854,
    "focus": "Construct a trapezoid from its two endpoint values and its own time width. Check whether a common width is justified.",
    "ask": "A fuel meter records flow rates 2, 6 and 2 g/s at 0, 1 and 5 s. A technician says using equally spaced times 0, 2.5 and 5 s gives exactly the same integrated mass under linear interpolation. Does that prove the routine handles irregular times?",
    "explain": "Both intervals happen to have the same mean rate of 4 g/s, so both calculations return 20 g. Change the last reading to 4 g/s and the true widths give 4 × 1 + 5 × 4 = 24 g. The equal-width routine then gives 22.5 g, exposing the bug."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "21.1",
    "page": 901,
    "end": 901,
    "viewer": 927,
    "focus": "In an Euler update, follow where the rate is evaluated and how long the resulting slope is held.",
    "ask": "A fill model starts at 2 L and adds liquid at a rate of (6 − V) L/s, where V is the current numerical volume in liters. Two explicit Euler steps of 0.5 s predict the volume at 1 s. Does it reach a 5.2 L alarm in that calculation?",
    "explain": "The first rate is 4 L/s, giving 4 L after half a second. The second rate is 2 L/s, giving 5 L at 1 s. This calculation stays below the alarm, though one full second at the initial rate would predict 6 L."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "20.5",
    "page": 873,
    "end": 873,
    "viewer": 899,
    "focus": "Identify the direction of each residual and what squaring does to a single large discrepancy.",
    "ask": "Two candidate straight lines predict force at imposed displacements 2, 0 and 1 mm in that order. Their measured-minus-predicted errors in newtons are (−2, 0, 2) and (0, 0, 3). Which candidate would unweighted least squares prefer?",
    "explain": "The first line has squared errors totaling 8 N² and the second 9 N². Least squares prefers the first, even though the second hits two readings exactly. Summing absolute errors instead would favor the second."
  },
  {
    "week": "14",
    "book": "giancoli",
    "section": "6–10",
    "page": 159,
    "end": 159,
    "viewer": 180,
    "focus": "Power is a rate. Decide which elapsed time belongs in a run summary before combining separate operating segments.",
    "ask": "One drive log reports shaft power of 90 W for 2 s, then 30 W for 8 s, with no gaps. A second logger splits only the 8 s segment into eight equal rows. What run-average power should both exports give?",
    "explain": "The shaft delivers 90 × 2 + 30 × 8 = 420 J over 10 s, hence 42 W. Splitting the low-power segment changes neither energy nor duration. A mean taken over rows would change from 60 W to about 36.7 W."
  }
] satisfies ReadingCheck[]
