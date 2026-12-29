import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "stewart",
    "section": "7.1",
    "page": 489,
    "end": 489,
    "viewer": 524,
    "focus": "Read the endpoint product in definite integration by parts as a physical quantity, with units. Ask what must be subtracted before calling it work.",
    "ask": "A test cell receives charge Q = 3u² C as voltage rises from zero to V = 4u V, with u running from 0 to 1. A meter labels the final product VQ as the electrical work ∫V dQ. By how much is its reading high?",
    "explain": "The endpoint product is 12 J. Integration by parts subtracts ∫Q dV = ∫₀¹ 12u² du J = 4 J, so only 8 J went in. The meter assigns the final voltage even to charge delivered earlier."
  },
  {
    "week": "02",
    "book": "stewart",
    "section": "7.2",
    "page": 494,
    "end": 494,
    "viewer": 529,
    "focus": "When two even powers share an angle, reduce the product before taking its average. The two factors can peak at different positions.",
    "ask": "A rotating optical shutter passes a fraction sin²θ of the light. A second shutter on the same constant-speed shaft passes cos²θ of what reaches it. Is the cycle average of the final fraction one quarter?",
    "explain": "The shutters are synchronized, so multiplying their separate averages loses the timing. The product is sin²(2θ)/4, whose full-turn mean is 1/8. At either shutter’s maximum the other is closed."
  },
  {
    "week": "03",
    "book": "stewart",
    "section": "7.3",
    "page": 500,
    "end": 500,
    "viewer": 535,
    "focus": "Locate the absolute value when a radical becomes a trigonometric function. Follow its sign through a turning point.",
    "ask": "A contact advances and retreats with x = 6 sin θ mm for 0 ≤ θ ≤ π. Its clearance is the nonnegative square root of (6 mm)² − x². What clearance should a logger report at θ = 2π/3 if its software currently returns −3 mm?",
    "explain": "The root gives 6∣cos θ∣ mm, hence 3 mm. A single positive-cosine branch works only up to π/2 on this sweep. The returning contact reaches the same x and clearance as at π/3."
  },
  {
    "week": "04",
    "book": "stewart",
    "section": "7.4",
    "page": 508,
    "end": 508,
    "viewer": 543,
    "focus": "Trace how the constants at two distinct linear factors decide the signs of the logarithms. Check that each log argument can be made dimensionless.",
    "ask": "A slide resists with force 12/((u + 1)(u + 3)) N for normalized travel u = x/(1 m). Does a 2 J work allowance cover the stroke from x = 0 to 1 m, ignoring other loads?",
    "explain": "Splitting the force gives 6/(u + 1) − 6/(u + 3) in newtons. The work is 6 ln(3/2) J, about 2.43 J, above the allowance. The force falls from 4 N to 1.5 N, bracketing the mean."
  },
  {
    "week": "05",
    "book": "stewart",
    "section": "7.8",
    "page": 543,
    "end": 543,
    "viewer": 578,
    "focus": "Track which limit turns a finite observation into a claim about all future time. A rate approaching zero says little about its total.",
    "ask": "Two valve models predict leakage of 2/(1 + u) and 2/(1 + u)² mL/s, where u is elapsed time divided by one second. Starting empty at u = 0, which model’s catch tray can stay below 3 mL indefinitely if nothing evaporates?",
    "explain": "The first tray reaches 2 ln(1 + u) mL, which eventually exceeds any bound. The second holds 2u/(1 + u) mL, always below 2 mL. The identical starting rates hide different tails."
  },
  {
    "week": "06",
    "book": "stewart",
    "section": "6.3",
    "page": 461,
    "end": 461,
    "viewer": 496,
    "focus": "In the shell integral, identify the factor that changes when a strip of unchanged cross section moves away from the axis.",
    "ask": "A turned part gains an annular ridge 1 mm high over radii 12 to 14 mm. To keep the same volume, how deep must a 2 mm wide annular recess be over radii 4 to 6 mm?",
    "explain": "A constant-height shell band has volume equal to its cross section times the circumference at its mean radius. Equating 2π(13)(2)(1) and 2π(5)(2)d in cubic millimeters gives d = 2.6 mm. Equal depths would remove too little."
  },
  {
    "week": "07",
    "book": "stewart",
    "section": "8.3",
    "page": 577,
    "end": 577,
    "viewer": 612,
    "focus": "Distinguish pressure at a point from the net load across a wall. Trace both faces of each horizontal strip.",
    "ask": "A vertical divider 0.5 m wide separates still water 1.2 m deep from still water 0.8 m deep on the same floor. Both sides are vented. With water weight density 9.8 kN/m³, is the load equal to that from water only 0.4 m deep on one side?",
    "explain": "No. Below the lower surface a constant 0.4 m pressure head acts over another 0.8 m of wall. Subtracting the two triangular pressure integrals gives 9.8(0.5)(1.2² − 0.8²)/2 = 1.96 kN toward the shallow side, five times the proposed load."
  },
  {
    "week": "08",
    "book": "stewart",
    "section": "10.2",
    "page": 673,
    "end": 673,
    "viewer": 708,
    "focus": "Distinguish a vertical path tangent from a stopped carriage. Check both velocity components before interpreting a slope.",
    "ask": "Near a turn, a stylus follows x = 4 − u² and y = 3u + u² in millimeters, where u is signed time in seconds relative to the turn. A switch triggers only at a complete stop. Should it trigger at u = 0?",
    "explain": "At the turn dx/dt vanishes but dy/dt is 3 mm/s. The tangent is vertical and the stylus is still moving upward, so the switch stays open. Only the horizontal drive reverses here."
  },
  {
    "week": "09",
    "book": "stewart",
    "section": "10.4",
    "page": 695,
    "end": 695,
    "viewer": 730,
    "focus": "A polar area accumulates sectors. Notice where the radius gets squared relative to the averaging step.",
    "ask": "A cutter makes a closed aperture with radius r = (10 + 2 cos 3θ) mm over one full turn. Does replacing the profile by its mean radius reproduce open area within 1% of the actual value?",
    "explain": "The mean of r² is 100 + 4/2 = 102 mm² because the linear cosine term averages out. The sector integral gives 102π mm² versus 100π mm² from the mean radius. The shortfall is 2/102, about 1.96%, outside tolerance."
  },
  {
    "week": "10",
    "book": "stewart",
    "section": "11.1",
    "page": 733,
    "end": 733,
    "viewer": 768,
    "focus": "Separate a bounded sequence from a converging one. Look for a feature of the update that keeps it on one side of the target.",
    "ask": "A zeroing routine sets the next gap equal to half the current gap plus 1 mm, starting at 1 mm. Does it ever achieve the exact 2 mm target in a finite number of updates?",
    "explain": "The distance below target halves on every update, so after n updates it is 2⁻ⁿ mm. Every finite gap remains below 2 mm, although the sequence increases toward that bound. A stop test based on exact equality would keep running in exact arithmetic."
  },
  {
    "week": "11",
    "book": "stewart",
    "section": "11.3",
    "page": 756,
    "end": 756,
    "viewer": 791,
    "focus": "The integral test bounds the remaining sum from both sides. Consider what the lower bound alone can rule out.",
    "ask": "A wear model adds 6/n² µm on cycle n, starting at n = 1. After cycle 5, a planner sets aside 0.9 µm for all future wear. Can you reject that allowance without estimating the total wear already accumulated?",
    "explain": "The omitted sum starts at n = 6. Its terms exceed the areas under 6/x² from each integer to the next, so the integral from 6 to infinity gives a strict lower bound of 6/6 = 1 µm. The allowance already falls short of this lower bound."
  },
  {
    "week": "12",
    "book": "stewart",
    "section": "11.5",
    "page": 768,
    "end": 769,
    "viewer": 803,
    "focus": "In an alternating estimate, the side of the partial sum on which the limit lies can be as useful as the error magnitude.",
    "ask": "A force calculation currently totals 9.97 N. Its remaining corrections alternate, starting with −0.08 N, with magnitudes strictly decreasing to zero. Can you certify an upper limit of 10 N from these facts alone?",
    "explain": "The next partial sum is 9.89 N. Successive negative-positive pairs lower the current sum, and pairing from the next partial sum gives the opposite bound. The limit lies between 9.89 and 9.97 N, so it meets the ceiling."
  },
  {
    "week": "13",
    "book": "stewart",
    "section": "11.8",
    "page": 783,
    "end": 784,
    "viewer": 818,
    "focus": "Test a series at the edge of its interval by looking at its actual coefficients. A new quantity built from the same series can behave differently there.",
    "ask": "A normalized displacement law sums uⁿ/n² for n ≥ 1. A controller also sums the termwise slope n uⁿ⁻¹/n². Can both sums be used at the full-scale input u = 1?",
    "explain": "At full scale the displacement series sums 1/n² and converges. The slope series sums 1/n, which diverges. A finite calibration value therefore gives no finite slope estimate by this rule at the endpoint."
  },
  {
    "week": "14",
    "book": "stewart",
    "section": "11.11",
    "page": 812,
    "end": 813,
    "viewer": 847,
    "focus": "Read the Taylor remainder as an interval around a model prediction. Identify the derivative that must be bounded over the entire step.",
    "ask": "A quadratic fit is the degree-two Taylor polynomial for a force at x = 0. It predicts 49.98 N at x = 0.10 m. If the third derivative has magnitude at most 150 N/m³ throughout, does this guarantee a 50 N ceiling there?",
    "explain": "The maximum error is 150(0.10)³/6 = 0.025 N, larger than the 0.020 N margin. Adding the cubic term (150 N/m³)x³/6 preserves the given Taylor coefficients and reaches 50.005 N. The ceiling can actually be exceeded."
  }
] satisfies ReadingCheck[]
