import figures08 from '../figures/returns/numerical/08'
import figures09 from '../figures/returns/numerical/09'
import figures10 from '../figures/returns/numerical/10'
import figures12 from '../figures/returns/numerical/12'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:5, objective:"Avoid subtracting nearly equal rounded quantities by rewriting the expression before evaluation.",
    checks:[
      numerical("A geometric fit predicts a fractional increase x/2 when the squared length rises by a fraction x. The exact increase is √(1 + x) − 1. At x = 0.000009 the two increases look identical to nine decimal places. Find the signed excess of the prediction over the exact value, multiplied by 10¹². Report three decimal places.",
        "Scaled excess", "", 10.124954437756287, 0.0005,
        "Set s = √(1 + x). Start with s − 1 = x/(s + 1). The same small difference appears again when subtracting from x/2.", [
          text("Bring the two terms over a common denominator. With s = √(1 + x), the numerator still contains a subtraction of close numbers.", String.raw`\frac{x}{2} - \frac{x}{s+1}=\frac{x(s-1)}{2(s+1)}`),
          text("Replace that difference once more. No subtraction remains.", String.raw`10^{12}\frac{x^2}{2(s+1)^2}=\frac{81}{2(s+1)^2}\approx 10.125`),
        ],
        "Since s is slightly larger than one, the unrounded result is positive and just below 81/8 = 10.125. Early rounding would lose the whole discrepancy.",
        [[0, "Rounding both fractional increases first makes them look equal. Keep the supplied fraction x separate from the rounded length ratio."]]),
      decide("A machine computes the area between circles of radii R and R + t, with positive t much smaller than R supplied separately. Which expression gives the exact area before rounding while avoiding subtraction of nearly equal computed quantities?", [
          ["π[(R + t)² − R²]","Nearly equal squared terms can round to the same value."],
          ["πt(2R + t)","The thickness stays explicit and no nearly equal areas are subtracted."],
          ["2πRt","This is a useful thin-ring approximation but omits the exact πt² term."],
        ], 1, "Factor the difference of squares while keeping the known thickness separate.", [
          text("The exact difference of the radii is the supplied t. Their sum is 2R + t."),
          text("Their product times π gives the full area, including the thickness-squared correction. Rounding the sum slightly has a much smaller relative effect."),
        ], "If R + t rounds to R in the original expression, the factored form can still return a positive value."),
    ]
  },
  {
    week:"02", anchor:4, objective:"Distinguish a small residual from an accurate solution using an inverse sensitivity or condition estimate.",
    checks:[
      decide("For a nonsingular system with exact matrix and nonzero load, the residual norm divided by the load norm is 10⁻⁸. The corresponding condition number is 10⁷. Measure relative solution error against the exact solution. Which conclusion follows from the usual norm bound?", [
          ["The relative solution error is exactly 0.1.","The product is an upper bound. The actual direction of perturbation matters."],
          ["The relative solution error cannot exceed 10⁻⁸.","The inverse can amplify some residual directions strongly."],
          ["The relative solution error is bounded by 0.1.","Multiplying residual by the condition number gives this worst-case ceiling."],
        ], 2, "Write the error as the inverse matrix acting on a residual.", [
          text("For relative residual measured against nonzero load, the relative error against the exact solution is at most condition number times relative residual."),
          text("The product is 10⁷ × 10⁻⁸ = 0.1. This permits much larger error than the residual suggests."),
        ], "A residual along a well-resolved direction may produce a much smaller error."),
      numerical("A diagonal stiffness model has entries 500 and 0.020 N/mm. With residual defined as applied force minus force from the computed displacement, the residual vector is (0, −0.006) N. What signed correction must be added to the computed second displacement?",
        "Displacement correction", "mm", -.3, .0005,
        "The correction solves the same stiffness system with the residual on the right.", [
          text("The second equation for the correction is 0.020 times the correction in millimeters equals −0.006 N."),
          text("The required correction is −0.300 mm. The soft direction can move appreciably under a small residual."),
        ], "Adding this correction reduces the predicted force by 0.006 N and brings it into balance.",
        [[.3, "That sign would increase the predicted force even though it already exceeds the applied load."]]),
    ]
  },
  {
    week:"03", anchor:3, objective:"Bound the remaining error of a convergent iteration from consecutive changes and a verified contraction factor.",
    checks:[
      {...numerical("A temperature iteration is a contraction with factor at most 0.6 on a closed invariant interval. The last two predictions both lie in that interval and differ by 0.20 K. Using only this factor and change, what smallest geometric-tail upper bound applies to the latest prediction’s remaining error?",
        "Error ceiling", "ΔK", 0.3, 0,
        "The last observed change is already included in the latest prediction.", [
          text("The next change is at most 0.6 × 0.20 = 0.12 K. Each later change is at most 60% of its predecessor in magnitude."),
          text("Sum the possible future changes as 0.12/(1 − 0.6) = 0.30 K."),
        ],
        "The bound can be attained. If every step closes 40% of the gap to 295 K, then 295.50 K becomes 295.30 K. The latest change is 0.20 K and the remaining gap is 0.30 K.",
        [[0.5, "This includes the last observed 0.20 K again and bounds the earlier iterate."]]),context:"specified limit",
        limitFeedback:{
          below:"Same-sign increments at the largest allowed ratio can leave more error than that. Sum every future increment starting with the next one.",
          above:"A looser bound is possible, but this exceeds the smallest guarantee. The most recent observed change is already in the latest iterate.",
        }},
      decide("A solver update has a verified contraction factor at most 0.9 on a closed invariant interval. The newest displacement differs from the previous one by 0.010 mm. The requested error ceiling is 0.020 mm. Can this information alone certify the newest displacement?", [
          ["No, the remaining error can still reach 0.090 mm.","A sequence of shrinking same-sign changes can attain the geometric bound."],
          ["Yes, the latest step is below 0.020 mm.","A small step can be followed by many smaller changes in the same direction."],
          ["No, a contraction must have factor below 0.5 to converge.","Any contraction factor below one permits convergence on the stated invariant complete range."],
        ], 0, "What if every future increment has the same sign and is 90% of the one before it?", [
          text("The next change can be 0.009 mm. Summing its geometric tail gives 0.009/(1 − 0.9) = 0.090 mm."),
          text("This exceeds the requested ceiling. A smaller verified change or a sharper contraction estimate is needed."),
        ], "The affine iteration xₙ₊₁ = 0.9xₙ + 0.010 mm from zero attains this bound after the first step."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Use a verified nonzero lower bound on slope to turn a residual into a coordinate error bound.",
    checks:[
      decide("A continuous calibration residual changes sign over a bracket. At an interior estimate its magnitude is 0.03 N. No lower bound on slope is available. What can be guaranteed?", [
          ["The coordinate error is at most 0.03 mm.","Force units do not become distance units without sensitivity information."],
          ["A root lies in the bracket, but the small residual alone gives no distance certificate.","Continuity and the sign change give existence. A nearly flat response can leave substantial position error."],
          ["The root is unique because endpoint signs differ.","Several crossings can leave the endpoints with opposite signs."],
        ], 1, "Separate what endpoint signs establish from what a local force value measures.", [
          text("Continuity and opposite endpoint signs guarantee at least one crossing."),
          text("The slope can be arbitrarily small near a crossing. A force mismatch alone does not fix the horizontal distance to it."),
        ], "At 0.001 N/mm a 0.03 N residual could occur 30 mm from a linear model’s root."),
      {...withWords(numerical("A smooth monotone force residual has a root in a known interval. Its slope magnitude is at least 15 N/mm everywhere there. An estimate in the same interval has residual −0.09 N. Using only this residual and slope bound, what is the tightest guaranteed upper bound on the distance to the root in micrometers?",
        "Error ceiling", "μm", 6, 0,
        "A distance of one millimeter would have to change the residual by at least 15 N.", [
          text("The mean value theorem gives an error ceiling of residual magnitude divided by the minimum slope magnitude."),
          text("The bound is 0.09/15 = 0.006 mm, or 6 μm."),
        ],
        "A straight residual line with slope magnitude 15 N/mm would attain this bound exactly.",
        [[0.006, "The distance 0.006 is in millimeters. Multiply by 1000 for micrometers."]])),context:"length limit",
        limitFeedback:{
          below:"A straight residual line at the minimum permitted slope can put the root farther away. Divide the force error by that slope and check the length unit.",
          above:"The slope cannot be shallow enough for this distance at the given residual. Use the minimum slope magnitude to find the tightest ceiling.",
        }},
    ]
  },
  {
    week:"05", anchor:5, objective:"Recognize how a repeated root changes Newton convergence and when the ordinary step fails.",
    checks:[
      numerical("Use an ordinary Newton update on f(x) = (x − 2)³ starting from x = 5. After two completed updates, how far is the new estimate from the root?",
        "Absolute error", "", 4/3, .0005,
        "Cancel common powers in f/f′ before applying the step.", [
          text("Away from the root the Newton correction is (x − 2)/3. Each update leaves two thirds of the previous error."),
          text("The starting error is 3. After two steps the error is 3 × (2/3)² = 4/3 ≈ 1.333."),
        ], "The first estimate is 4 and the second is 10/3. Both remain above the root.",
        [[10/3, "This is the new estimate itself. The question asks for its distance from 2."]]),
      decide("For the dimensionless residual f(x) = (x + 1)², ordinary Newton iteration from x = 3 converges only linearly even with an exact derivative. Why?", [
          ["The root is absent because f never becomes negative.","A repeated root may touch zero without changing sign."],
          ["An exact derivative always gives quadratic convergence, so there is a coding error.","Quadratic local convergence normally requires a simple root, which this residual lacks."],
          ["The update halves the error at this double root.","The quotient f/f′ equals half the signed distance from −1 away from the root."],
        ], 2, "Substitute the residual and its derivative into the actual update.", [
          text("For x ≠ −1 the correction is (x + 1)/2. The remaining signed error is (x + 1)/2 as well."),
          text("A constant error ratio of one half is linear convergence. At the exact root stop before attempting 0/0."),
        ], "Starting at 3 gives 1 then 0, with errors 4, 2 and 1 relative to −1."),
    ]
  },
  {
    week:"06", anchor:1, objective:"Weight independent observations by inverse variance when estimating one common value.",
    checks:[
      decide("Two independent unbiased gauges measure the same length. Gauge B has twice the known noise standard deviation of gauge A. What ratio of weights A to B gives the minimum-variance linear unbiased mean?", [
          ["4 to 1","Doubling standard deviation quadruples variance, so B receives one quarter of A’s weight."],
          ["2 to 1","This uses reciprocal standard deviations rather than reciprocal variances."],
          ["1 to 4","This would give the noisier measurement greater influence."],
        ], 0, "Write the variance of a weighted average with weights w and 1 − w.", [
          text("In units of A’s variance the total is w² + 4(1 − w)². Independence removes the cross term."),
          text("Differentiation gives 10w − 8 = 0. Thus A has weight 0.8 and B has 0.2, a ratio of four to one."),
        ], "Equal noise levels would give equal weights. A shared systematic offset would require separate treatment."),
      numerical("Two independent, unbiased pressure readings are 102 and 110 kPa. Their known standard deviations are 1 and 3 kPa respectively. Find the constant pressure that minimizes the sum of squared residuals divided by their variances.",
        "Pressure", "kPa", 102.8, .005,
        "Convert the two standard deviations to relative precision weights.", [
          text("The relative weights are 1 and 1/9. Scale both by nine for an equivalent weighted mean."),
          text("The fitted value is (9 × 102 + 110)/10 = 102.8 kPa."),
        ], "The result lies much closer to the first reading. The weighted residuals 9 × (−0.8) and +7.2 cancel.",
        [[104, "Using reciprocal standard deviations gives this estimate. The objective divides squared errors by variance."]]),
    ]
  },
  {
    week:"07", anchor:3, objective:"Select spacing using a curvature bound for piecewise linear interpolation.",
    checks:[
      {...numerical("A force lookup table uses linear interpolation. The knot values are exact. On every interval the magnitude of the second derivative of force with respect to displacement is at most 0.80 N/mm². Using the usual sharp second-derivative bound, what largest uniform knot spacing guarantees an interpolation error no greater than 0.025 N?",
        "Spacing", "mm", 0.5, 0,
        "The maximum product of distances to two knots occurs halfway between them.", [
          text("For a bound M on the absolute second derivative, the linear interpolation error over spacing h is at most Mh²/8."),
          text("Require 0.80h²/8 ≤ 0.025. The largest spacing is √0.25 = 0.500 mm."),
        ],
        "Take F = 0.40x² in newtons for x in mm. On [0, 0.50] the interpolated midpoint value is 0.050 N and the actual value is 0.025 N. This quadratic uses the entire error allowance.",
        [[0.25, "This is the numerical value of the squared spacing in mm². Solve for the length itself."]]),context:"length limit",
        limitFeedback:{
          below:"A smaller spacing keeps the bound inside the budget. To find the largest spacing, use the whole error allowance at the midpoint.",
          above:"A quadratic with the stated second derivative reaches the midpoint bound. Squaring this spacing would put that bound above the budget.",
        }},
      decide("A smooth calibration’s piecewise linear interpolation error ceiling is based solely on the same uniform second-derivative bound throughout. Midpoints are added to every interval. What happens to that ceiling from spacing alone?", [
          ["It halves.","That scaling would be first order in spacing."],
          ["It becomes one quarter as large.","Halving interval length quarters the squared-length factor."],
          ["It is unchanged because the curvature bound stays fixed.","The error estimate also depends on how far points lie from the knots."],
        ], 1, "Write the geometric factor of the linear interpolation remainder.", [
          text("On an interval of length h the largest product of distances to the two endpoints is h²/4."),
          text("The second derivative contributes at most half its bound times that product. Replacing h by h/2 quarters the ceiling."),
        ], "For a straight calibration the actual error is already zero. The ceiling need not be attained."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:5, objective:"Eliminate a known leading discretization term while recognizing when noise or a corner invalidates the estimate.",
    checks:[
      decide("Two centered velocity estimates on nested steps are taken exactly at a sharp position-curve corner with distinct left and right slopes. They agree to many digits. What conclusion is warranted?", [
          ["The ordinary derivative exists because the estimates agree.","A symmetric difference can average unequal one-sided slopes at every step."],
          ["The finer estimate is exact because the leading smooth error vanishes.","Smooth expansions require a derivative at the point first."],
          ["The estimates can agree even though no ordinary derivative exists.","Symmetry can conceal the different left and right limits."],
        ], 2, "Test a V-shaped position record at its vertex.", [
          text("For position equal to the absolute value of time, the two symmetric sample positions are identical."),
          text("Every centered estimate at zero is zero. The one-sided velocities are −1 and +1, so no ordinary velocity exists there."),
        ], "Separate one-sided estimates reveal the discontinuity that symmetric refinement missed."),
      numerical("At a smooth station, centered derivative estimates are 14.8 mm/s at step h and 14.2 mm/s at h/2. Assume the leading error is C h² and neglect higher terms. What extrapolated derivative cancels this term?",
        "Velocity", "mm/s", 14, .005,
        "The finer error is one quarter of the coarser error.", [
          text("The difference 0.6 mm/s represents three quarters of the coarse error. Thus the coarse error is 0.8 mm/s and the fine error is 0.2 mm/s."),
          text("Subtract 0.2 from 14.2 to obtain 14.0 mm/s."),
        ], "The estimates move downward under refinement, so the corrected value belongs below the fine estimate under this model.",
        [[13.6, "Subtracting the full grid difference assumes a first-order leading error instead of a quadratic one."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Use the correct quadrature weights only when sample spacing and the fitted shape support them.",
    checks:[
      numerical("A load record over 0.8 s follows a single quadratic exactly. At 0, 0.4 and 0.8 s the signed forces are −3, 9 and 3 N. Find the signed impulse.",
        "Impulse", "N·s", 4.8, .005,
        "Three equally spaced readings determine the quadratic throughout this interval.", [
          text("The integrated quadratic uses weights 1, 4 and 1 with scale equal to the full span divided by six."),
          text("The impulse is 0.8(−3 + 4 × 9 + 3)/6 = 4.8 N·s."),
        ], "The implied mean force is 6 N, between the measured extremes. Straight chords would miss the concave crest.",
        [[3.6, "This is the area from two straight chords. The stated record follows a quadratic."]]),
      decide("Three temperatures are recorded at 0, 1 and 4 s. An analyst proposes weights 1, 4 and 1 times the total span divided by six to integrate over time. What is the main issue?", [
          ["The internal sample is away from the midpoint, so those weights are inappropriate.","The familiar three-point weights assume equal adjacent spacings."],
          ["An odd number of samples prevents use of a quadratic.","Three distinct times do determine a quadratic. Their spacing sets its integrated weights."],
          ["The endpoints must have equal measured values.","The required spacing concerns sample times. The measured values may differ."],
        ], 0, "Try the proposed rule on a linear ramp equal to time.", [
          text("For the test function t the true integral from 0 to 4 is 8. The proposed estimate is 4(0 + 4 × 1 + 4)/6 = 16/3."),
          text("The test fails even for a line. Fit on the actual time coordinates or obtain a true midpoint observation."),
        ], "Replacing the middle timestamp by 2 s on that ramp restores the correct value."),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:3, objective:"Estimate a refined Runge–Kutta step error from full-step and half-step results with a common start.",
    checks:[
      decide("A smooth initial-value problem is advanced over one interval by classical fourth-order Runge–Kutta. One full step and two half steps start from identical exact data. Assume the usual leading local error is nonzero and neglect higher-order terms. How large is the combined error of the two half steps compared with that of the full step?", [
          ["One thirty-second as large","That accounts for one local half-step error. The refined run contains two such steps."],
          ["One sixteenth as large","Two leading local contributions, each scaled by the fifth power of one half, give 1/16."],
          ["One eighth as large","The local error of this fourth-order method starts at fifth power."],
        ], 1, "Count the local error contributions across the full interval.", [
          text("The one-step local error scales as h⁵. Each half-length step contributes approximately one thirty-second of that amount."),
          text("Over the same interval the two contributions add at leading order, giving 2/32 = 1/16."),
        ], "A jump in the applied load inside the step would call the smooth expansion into question."),
      withWords(numerical("Over one smooth time interval the same initial state gives 1.2460 mm from one classical fourth-order Runge–Kutta step and 1.2430 mm from two half steps. Assume the leading error law holds. Estimate the magnitude of the discretization error in the refined result in micrometers.",
        "Estimated refined error", "µm", .2, .005,
        "The coarse error over the interval is about sixteen times the refined error.", [
          text("The two predictions differ by 0.0030 mm, or 3.0 µm. This difference represents about fifteen times the refined error."),
          text("Divide by 15 to get 0.20 µm. This estimates the local error introduced on this interval."),
        ], "A refined error of 0.20 µm implies about 3.20 µm on the coarse run. The two errors differ by the observed 3.00 µm under the assumed leading-term model.",
        [[3, "The two predictions differ by 3 µm. That difference contains the larger coarse-step error as well."]])),
    ]
  },
  {
    week:"11", anchor:3, objective:"Compare a time step’s amplification with the exact decay before interpreting a stable result.",
    checks:[
      numerical("The excess temperature of a block obeys y′ = −6y with time in seconds. Initially the excess is 8 K. Two backward Euler runs start from this same state and end after 0.50 s. One uses a single step and the other two equal steps. Find the signed difference, one-step result minus two-step result, in kelvins.",
        "Difference in excess", "ΔK", 0.72, 0.0005,
        "Evaluate the slope at the end of each step. In the refined run the second step starts from the result of the first.", [
          text("Backward Euler gives y_new = y_old/(1 + 6h), with h in seconds. One 0.50 s step divides 8 K by four, leaving 2 K."),
          text("With h = 0.25 s, divide by 2.5 twice. The excess falls to 3.20 K and then to 1.28 K."),
          text("The signed difference is 2.00 − 1.28 = +0.72 K. Both runs decay without changing sign."),
        ],
        "The exact excess is 8 exp(−3) ≈ 0.398 K. Both stable calculations leave too much heat. Their difference alone is no error guarantee.",
        [[2, "That is the coarse endpoint. Continue both smaller steps to the same elapsed time before subtracting."]]),
      decide("A decaying real mode has exact amplification +0.14 over one interval. A numerical method uses amplification −0.75. Which behavior follows under repeated identical steps?", [
          ["The computed magnitude grows without bound.","A multiplier of magnitude below one shrinks the envelope."],
          ["The method reproduces monotone decay.","Negative amplification changes sign each step despite the shrinking envelope."],
          ["The computed mode alternates and decays too slowly.","The magnitude factor is below one but well above the exact factor."],
        ], 2, "Check the sign and magnitude of the multiplier separately.", [
          text("Each step reverses the numerical sign and retains 75% of the previous magnitude. The exact mode keeps its sign and retains 14%."),
          text("The computation tends toward zero but introduces spurious oscillation and delays decay."),
        ], "After two steps the numerical magnitude is about 56% of the start while the exact value is under 2%."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:2, objective:"Check boundary compatibility separately from uniqueness in a steady conduction problem.",
    checks:[
      decide("A rod’s steady one-dimensional temperature model has zero generation, positive constant conductivity, and both ends insulated. No temperature reference or initial mean is given. What is the solution status?", [
          ["There are infinitely many uniform temperatures.","Every constant temperature gives zero gradient and satisfies both boundary conditions."],
          ["The rod must be at zero temperature.","A zero derivative imposes no absolute temperature level."],
          ["No steady state can exist with insulated ends.","Without generation, the net heat rate is already balanced."],
        ], 0, "Try adding a constant to a temperature profile.", [
          text("The source-free equation makes temperature linear in position. Zero end gradients eliminate the slope."),
          text("The constant term remains arbitrary. A reference or specified mean would select one profile."),
        ], "Adding a prescribed nonzero generation without any exit path would make steady energy balance impossible."),
      numerical("A steady rod has no lateral heat loss. Uniform internal generation totals 18 W. Its left end transfers 25 W outward. What signed heat rate at the right end makes a steady solution possible? Take outward as positive at each end.",
        "Right boundary rate", "W", -7, .005,
        "Integrate the steady balance over the whole rod before solving for temperatures.", [
          text("The two outward rates must sum to the total generation. Write 25 + Q = 18 in watts."),
          text("The right rate is −7 W, meaning 7 W enters from that side."),
        ], "The 18 W generated and 7 W entering supply all 25 W leaving on the left. A temperature datum would still be needed to fix the absolute level.",
        [[7, "A positive 7 W would mean additional heat leaving the right boundary. The specified left loss already exceeds generation."]]),
    ]
  },
  {
    week:"13", anchor:2, objective:"Conserve internal face transfer exactly while updating unequal thermal cells.",
    checks:[
      numerical("Two insulated cells exchange heat only with each other. Their lumped heat capacities are 30 and 50 J/K. A step raises the first by 2.5 K. What signed change must the second cell undergo for exact discrete energy conservation?",
        "Temperature change", "ΔK", -1.5, .005,
        "The two energy increments must cancel.", [
          text("The first cell gains 30 × 2.5 = 75 J. The common face must debit the second cell by the same 75 J."),
          text("Divide by 50 J/K. The second temperature falls by 1.50 K, a signed change of −1.50 K."),
        ], "The ordinary mean temperature can change. The heat-capacity-weighted mean stays fixed.",
        [[-2.5, "Equal and opposite temperature changes would balance only if the cell heat capacities matched."]]),
      decide("A source-free insulated mesh stores energy in cells. Two neighboring cells compute their shared face transfer independently and round differently. What change directly enforces internal cancellation?", [
          ["Average the two resulting temperatures after each step.","A simple temperature average can change energy when capacities differ."],
          ["Compute one face transfer and apply it with opposite signs.","The same joule amount then leaves one cell and enters its neighbor."],
          ["Decrease the time step until the displayed totals agree.","Displayed agreement can hide an imbalance and does not fix the mismatched face accounting."],
        ], 1, "Track one internal face in the sum over all cell balances.", [
          text("A transfer across an internal face appears once as outflow and once as inflow. Use one signed numerical flux times area and step duration."),
          text("Adding and subtracting that same amount enforces algebraic cancellation in the balance, apart from arithmetic roundoff."),
        ], "Cancellation conserves energy but does not guarantee a stable time step or accurate spatial profile."),
    ]
  },
  {
    week:"14", anchor:4, objective:"Test whether objective uncertainty can change which feasible design has the lower cost.",
    checks:[
      decide("Two feasible designs have computed costs of 51.2 and 51.6 in common units. Each has an independent hard error allowance of ±0.3. The goal is lower true cost. What can be concluded?", [
          ["The first must be better because the nominal gap exceeds 0.3.","The difference can change by as much as 0.6 when both errors act adversely."],
          ["Their true costs must coincide.","Overlap permits equality without forcing it."],
          ["The ranking is unresolved at this accuracy.","The first could cost 51.5 and the second 51.3, reversing the nominal order."],
        ], 2, "Compare the largest possible first cost with the smallest possible second cost.", [
          text("The intervals are [50.9, 51.5] and [51.3, 51.9]. Both rankings are consistent with these limits."),
          text("A finer calculation or an error bound on the difference itself could resolve the order."),
        ], "The numerical issue concerns ranking. Feasibility was already stipulated separately."),
      {...numerical("Two feasible layouts have estimated masses 28.4 and 29.1 kg. The first has a hard absolute error bound of 0.20 kg and the second 0.15 kg. Any combination within the two bounds can occur. What is the smallest possible mass advantage of the first layout, defined as second minus first?",
        "Minimum advantage", "kg", 0.35, 0,
        "Compare the lightest second layout with the heaviest first layout.", [
          text("The first can weigh up to 28.60 kg. The second can weigh as little as 28.95 kg."),
          text("The smallest difference is 28.95 − 28.60 = +0.35 kg. The first is lighter for every allowed combination."),
        ],
        "The nominal difference is 0.70 kg. The two limits together consume half of that advantage.",
        [[0.7, "The nominal difference ignores the two model error allowances. Both can reduce the true advantage."]]),context:"specified limit",
        limitFeedback:{
          below:"Even the lightest second design and heaviest first design leave a larger advantage. Pair those two endpoints and subtract again.",
          above:"This advantage need not survive both errors acting together. Raise the first mass and lower the second before comparing them.",
        }},
    ]
  },
] satisfies RecallPair[]
