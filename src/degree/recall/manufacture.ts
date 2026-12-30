import figures01 from '../figures/returns/manufacture/01'
import figures04 from '../figures/returns/manufacture/04'
import figures06 from '../figures/returns/manufacture/06'
import figures13 from '../figures/returns/manufacture/13'
import {withWords} from '../unitWords'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:1, objective:"Check the thinnest available cleanup stock when a rough hole is offset from the finished bore axis.",
    checks:[
      decide("A circular rough bore is off center in an otherwise sound blank. The finished bore must be cut about a fixed datum axis. Which quantity determines the smallest radial stock available for cleanup?", [
          ["The difference of diameters alone","A diameter difference covers both sides and contains no offset information."],
          ["The difference of radii plus the center offset","This describes the opposite side with the greatest stock."],
          ["The difference of radii minus the center offset","The rough edge closest to the final wall consumes the available stock first."],
        ], 2, "Measure the farthest rough-bore point from the required final center.", [
          text("For center separation e and rough radius r, that point lies at r + e from the final axis."),
          text("The least remaining stock is final radius R minus r + e taken together, or R − r − e."),
        ], "A negative result means part of the existing void already lies outside the required finished profile."),
      {...numerical("A turned part needs a final bore of diameter 50.00 mm on a fixed axis. The largest possible rough-hole diameter is 48.80 mm and its axis may be displaced by up to 0.35 mm. Assume perfect parallel cylinders and independent limits. What minimum radial cleanup stock is available?",
        "Minimum stock", "mm", 0.25, 0,
        "Inspect the side where the rough opening extends farthest from the finished center.", [
          text("The finished radius is 25.00 mm. The farthest rough edge can lie at 24.40 + 0.35 = 24.75 mm."),
          text("Subtract the two radii measured from the same final axis. The minimum stock is 0.25 mm."),
        ],
        "The centered calculation alone gives 0.60 mm. The offset uses more than half of that local stock.",
        [[0.6, "This assumes the two axes coincide. The allowable center displacement removes 0.35 mm on the thin side."]]),context:"length limit",
        limitFeedback:{
          below:"Even with the largest rough hole and offset, more material remains on the thin side. Check whether you subtracted a radial offset twice.",
          above:"The rough edge can come closer to the finished wall than this allows. Add the offset to the maximum rough radius before subtracting from the final radius.",
        }},
    ]
  },
  {
    week:"02", anchor:2, objective:"Use volume-to-cooling-area ratio for a freezing-time comparison and check the feeding path separately.",
    checks:[
      numerical("Two regions share the same mold constant and satisfy t = C(V/A)² using exposed cooling area. A casting region has V/A = 12 mm and solidifies in 8 min. What feeder modulus V/A gives a predicted time of 18 min to complete solidification?",
        "Feeder modulus", "mm", 18, .005,
        "Take the square root of the time ratio before scaling the modulus.", [
          text("The required time ratio is 18/8 = 2.25. With exponent two the modulus ratio must be 1.5."),
          text("Multiply the original 12 mm by 1.5 to obtain 18 mm. The calculation addresses timing alone."),
        ], "The ratio (18/12)² reproduces 2.25. A feed neck that freezes sooner would still isolate the region.",
        [[27, "Multiplying the modulus by the time ratio treats the freezing law as linear. Its exponent here is two."]]),
      decide("A simplified solidification study predicts a hot spot freezes in 9 min, its feeder in 14 min, and the only connecting neck in 6 min. Assume the neck blocks feeding once solid. Does the timing evidence establish feeding through hot-spot solidification?", [
          ["No, the liquid path closes three minutes too early.","The feeder can still contain liquid after the neck becomes solid."],
          ["Yes, the feeder remains liquid five minutes longer than the hot spot.","Feeder timing alone cannot keep a solidified connection open."],
          ["Yes, because the smaller neck freezes first.","Early neck freezing isolates the remaining liquid from the region needing feed."],
        ], 0, "Find the first interruption in the entire feeding path.", [
          text("The hot spot needs a liquid connection through minute 9. The only path closes at minute 6."),
          text("Even if the feeder still contains liquid, the solid neck blocks supply to the hot spot during those final three minutes."),
        ], "Keeping the neck open past minute 9 would resolve this timing failure. Feed volume and flow would still require independent checks."),
    ]
  },
  {
    week:"03", anchor:1, objective:"Relate true compressive strain, cross-section growth and press demand under constant volume.",
    checks:[
      decide("A dense cylindrical billet is upset uniformly from height H to H/2. Volume is conserved and barreling is neglected. Using the same mean contact pressure at both instants, how does total force change?", [
          ["It stays fixed because pressure stays fixed.","Force also depends on the current contact area."],
          ["It doubles because the footprint doubles.","The height reduction forces the same volume into twice the area."],
          ["It quadruples because the diameter doubles.","Diameter grows by √2. The footprint doubles, rather than quadrupling."],
        ], 1, "Express current area as volume divided by current height.", [
          text("Halving the height at fixed volume doubles cross-sectional area."),
          text("Multiplying the new area by the same pressure doubles the load. Actual contact pressure can also evolve with strain and friction."),
        ], "Reducing height to one third under these assumptions would triple force."),
      numerical("A dense billet has an initial uniform section of 500 mm². It is compressed homogeneously to a true axial strain of −ln(1.6), with volume preserved. At that instant the mean contact pressure is 180 MPa. Find the press force magnitude.",
        "Press force", "kN", 144, .05,
        "Convert the logarithmic strain into a height ratio first.", [
          text("The final height is 1/1.6 of the original. Equal volume therefore makes contact area 1.6 × 500 = 800 mm²."),
          text("The pressure gives 180 N/mm² × 800 mm² = 144,000 N, or 144 kN."),
        ], "Using the initial area would predict only 90 kN, overlooking the expanded footprint.",
        [[90, "This uses the original contact area. The changing geometry is part of the load estimate."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:2, objective:"Separate straight tangent lengths from neutral-axis bend allowance when laying out a blank.",
    checks:[
      numerical("A sheet bracket has two straight portions totaling 83 mm between edge and tangency points. It turns through 90° around a 4 mm inside radius. Thickness is 2 mm. Place the neutral axis 0.35 thickness from the inner face. Ignoring stretch outside the bend, find the flat length.",
        "Blank length", "mm", 83+4.7*Math.PI/2, .005,
        "The neutral line’s bend radius exceeds the inner radius by only part of the thickness.", [
          text("The neutral radius is 4 + 0.35 × 2 = 4.70 mm. The bend sweeps π/2 radians."),
          text("Its allowance is 4.70π/2 mm. Add the two straight lengths once to get about 90.383 mm."),
        ], "The arc contribution must lie between the 4 mm inner-radius arc and the 6 mm outer-radius arc.",
        [[83+4*Math.PI/2, "This follows the inside surface. The assumed neutral layer sits 0.70 mm farther out."]]),
      decide("A flat pattern was calculated by adding two outside leg dimensions directly to the neutral-axis arc length. The outside dimensions run to the virtual sharp corner beyond both tangent points. What correction is required?", [
          ["Add an allowance for the compressed inside fibers.","The neutral arc already represents the modeled bent length."],
          ["Use the outside radius for the arc and keep both legs.","This still counts the extra straight extensions to the virtual corner."],
          ["Remove the tangent-to-corner extensions from both legs before adding the arc.","Only straight material up to tangency belongs beside the neutral arc."],
        ], 2, "Where does each straight region actually end?", [
          text("Both outside dimensions extend beyond their tangent points. The sharp corner is only a construction reference."),
          text("Deduct the two geometric setbacks, then add the modeled neutral arc once. Equivalent bend-deduction formulas combine these operations."),
        ], "With 5 mm of setback at each leg, skipping the two deductions would add 10 mm of unwanted length."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Separate mechanical cutting power from electrical input and idle losses.",
    checks:[
      decide("An instrument measures spindle electrical input during a steady cut and during an unloaded run at the same speed. The incremental drive efficiency is less than one. What quantity estimates mechanical power delivered to the cut under this incremental model?", [
          ["Loaded minus idle input, multiplied by incremental efficiency","Subtracting the baseline isolates extra electrical demand. The drive delivers a fraction of that increase."],
          ["Total loaded input divided by incremental efficiency","This includes idle demand and treats losses as added mechanical output."],
          ["Loaded minus idle input without any further change","The subtraction yields incremental electrical power before conversion losses."],
        ], 0, "Which power crosses the cutting interface rather than the motor terminals?", [
          text("The added electrical input is loaded power minus the matched idle baseline."),
          text("Multiply that difference by the specified incremental efficiency. The estimate assumes other operating conditions remain matched."),
        ], "At unity incremental efficiency the baseline-corrected electrical and cutting powers would agree."),
      numerical("A steady turning cut has a tangential resisting force of 750 N at 120 m/min. The incremental drive efficiency is 0.80 and measured idle electrical input at that speed is 0.45 kW. Neglect feed and other changing loads. Find total electrical power during the cut.",
        "Total input", "kW", 2.325, .0005,
        "Convert cutting speed to meters per second before calculating mechanical power.", [
          text("The speed is 2 m/s. Cutting power is 750 × 2 = 1500 W. The extra electrical input is 1.50/0.80 = 1.875 kW."),
          text("Add the matched idle demand to obtain 2.325 kW total."),
        ], "Subtracting 0.45 kW and taking 80% returns exactly 1.50 kW at the cut.",
        [[1.875, "This is the input increase above idle. The meter during cutting also includes the idle baseline."]]),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:3, objective:"Distinguish full-diameter hole depth from drill-tip depth and remaining bottom stock.",
    checks:[
      numerical("An ideal 12 mm drill has a 120° included point angle. A blind bore requires 20 mm of full cylindrical depth from the top face. No tip flat or breakthrough allowance is present. How far below that face must the point travel?",
        "Tip depth", "mm", 20+6/Math.sqrt(3), .005,
        "Draw half the point cone. Which angle lies between the axis and the cutting edge?", [
          text("The point half-angle is 60°. The extra axial distance from the full-radius edge to the tip is 6/tan 60° ≈ 3.464 mm."),
          text("For exactly 20 mm of cylindrical depth the tip depth is 20 + 6/tan 60° ≈ 23.4641 mm."),
        ], "A tip depth of 23.464 mm is just short. If a deeper bore is allowed, the first sufficient tip depth on a 0.001 mm grid would be 23.465 mm.",
        [[20, "This reaches the required depth with only the tip. Full diameter occurs above it by the axial point height."]]),
      decide("A blind hole is programmed to a fixed tip depth. The replacement drill has the same diameter but a larger included angle, still below 180°. Ignore any tip flat. What happens to the full-diameter depth and the minimum remaining floor under the point?", [
          ["Both depths decrease.","The deepest point remains fixed by the program. The new cone is shorter."],
          ["Full-diameter depth increases and the minimum floor stays fixed.","A shorter point leaves more cylindrical length above it without moving the deepest point."],
          ["Full-diameter depth decreases and the minimum floor increases.","The larger included angle does not make the tip shallower when its programmed location is unchanged."],
        ], 1, "Hold the tip coordinate fixed and compare cone heights.", [
          text("Cone height is radius divided by the tangent of half the included angle. It falls as the angle grows."),
          text("Less of the programmed depth is consumed by the cone, so full-diameter depth increases. Floor thickness beneath the tip is unchanged."),
        ], "In the flat-end limit the geometric point allowance goes to zero."),
    ]
  },
  {
    week:"07", anchor:1, objective:"Apply a fitted speed–life law to a cutting-time budget without treating calendar time as tool exposure.",
    checks:[
      decide("A wear model uses VTⁿ = constant with n = 0.25 and T measured in cutting minutes. Speed rises by 10% within the fitted range, with every other cutting condition fixed. What fraction of the previous cutting life is predicted?", [
          ["About 91%","That is the reciprocal speed ratio before applying the fitted exponent."],
          ["About 98%","This raises the speed ratio to the negative exponent instead of its negative reciprocal."],
          ["About 68%","The life ratio is 1.10 raised to the power −4."],
        ], 2, "Solve the speed–life equation for the ratio of the two cutting lives.", [
          text("Holding the fitted constant gives (T₂/T₁)ⁿ = V₁/V₂."),
          text("The time ratio is 1/1.10⁴ ≈ 0.683. The result assumes the same wear criterion and applicable speed range."),
        ], "This is a cutting-time prediction. Idle handling time is outside the fitted exposure."),
      numerical("A matched trial gives 32 cutting minutes at 180 m/min. The fitted law VTⁿ = constant has n = 0.20. Within the validated speed range, what speed predicts 64 cutting minutes under the same wear criterion?",
        "Cutting speed", "m/min", 180*2**(-.2), .05,
        "The target doubles cutting life. Apply the exponent to this time ratio.", [
          text("Divide the two instances of the fitted law to eliminate its constant.", String.raw`V_2/V_1=(32/64)^{0.20}`),
          text("The required speed is about 156.70 m/min."),
        ], "Reducing speed modestly can double life for this exponent. A new trial would test whether the fitted law continues to hold.",
        [[90, "Halving the speed assumes life varies in direct inverse proportion. The fitted exponent is 0.20."]]),
    ]
  },
  {
    week:"08", anchor:4, objective:"Estimate the average wall thickness of a stretched sheet from a local material-volume balance.",
    checks:[
      numerical("A marked patch on a 2.4 mm thick thermoforming sheet covers 250 cm² before forming and 600 cm² afterward. Use the thin-sheet approximation, neglecting area variation through the thickness. Assume no mass crosses the marked boundary, density is constant and thickness is measured normal to the formed surface. Find its final area-average thickness.",
        "Mean thickness", "mm", 1, .001,
        "Follow the same material patch and use its actual surface area.", [
          text("With retained volume, initial area times thickness equals final area times average thickness."),
          text("The average is 2.4 × 250/600 = 1.00 mm. The common area units cancel in the ratio."),
        ], "A locally thinned corner might fall below this average even if the patch as a whole meets a mean requirement.",
        [[5.76, "Thickness falls when the same volume spreads over more area. Reverse the area ratio."]]),
      decide("Use the thin-sheet approximation. A marked region of a uniform sheet doubles its developed surface area during forming. Its density and mass stay fixed. What does this establish without a local strain map?", [
          ["The area-average thickness halves.","The same material volume now occupies twice the actual surface area."],
          ["The minimum thickness equals half the original.","A highly stretched corner can be thinner than the area average."],
          ["Every local thickness decreases by exactly half.","Uniform initial thickness does not require uniform local stretch during the draw."],
        ], 0, "Ask which quantity follows from a single integral volume balance.", [
          text("In the thin-sheet model the integral of thickness over the developed area is the patch volume."),
          text("Doubling the area halves the area average. The distribution of local stretch remains unknown."),
        ], "Two equal-area subregions at 30% and 70% of original thickness have the required half-thickness average."),
    ]
  },
  {
    week:"09", anchor:2, objective:"Convert a density change into the correct linear shrinkage under explicit mass and shape assumptions.",
    checks:[
      decide("A compact reaches twice its starting bulk density without losing mass. Shrinkage is isotropic. What fraction of its original edge length remains?", [
          ["One half","The volume halves. Length changes in three directions."],
          ["The cube root of one half","All three edge ratios multiply to one half at constant mass."],
          ["The square root of one half","This ratio would apply to equal in-plane contraction with thickness fixed."],
        ], 1, "Use density to find a volume ratio before applying the geometric assumption.", [
          text("The same mass at twice the bulk density occupies half the original volume."),
          text("Isotropic shrinkage gives three identical length ratios. Each is (1/2) raised to the one-third power, approximately 0.794."),
        ], "The bulk density cannot double if the starting material is already more than half of theoretical density and its solid composition stays unchanged."),
      numerical("A powder compact is 80 mm long at 60.0% of theoretical density. It densifies to 94.0% of the same theoretical density with constant mass and isotropic shrinkage. Estimate the final length.",
        "Length", "mm", 80*Math.cbrt(.60/.94), .01,
        "The ratio of bulk densities controls volume directly.", [
          text("The final volume divided by the initial volume is 0.60/0.94. Equal shrinkage factors in all directions multiply to this value."),
          text("The final length is 80 times the cube root of that ratio, about 68.881 mm."),
        ], "The predicted length factor cubed must return approximately 0.638. Anisotropic shrinkage would require directional data.",
        [[80*.60/.94, "Applying the volume ratio directly to length assumes all shrinkage occurs in only one direction."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Separate energy delivered to a moving joint from electrical energy per unit length.",
    checks:[
      numerical("A joining process draws constant electrical power of 3.6 kW while traveling at 8 mm/s. A measured fraction of 0.70 reaches the work. Find absorbed energy per millimeter of joint under this steady model.",
        "Absorbed energy per length", "J/mm", 315, .05,
        "Divide absorbed power by travel speed, keeping length units consistent.", [
          text("The work receives 0.70 × 3600 = 2520 J/s."),
          text("In each second that energy spreads over 8 mm. The absorbed input is 2520/8 = 315 J/mm."),
        ], "Over 80 mm the run takes 10 s and delivers 25.2 kJ, consistent with the calculated rate per length.",
        [[450, "This is electrical energy supplied per length. The measured transfer fraction reduces what the work receives."]]),
      decide("Two test seams receive identical absorbed energy per millimeter. One uses twice the absorbed power and twice the travel speed of the other. Which inference follows without a thermal model?", [
          ["Their local peak temperatures must be equal.","Peak temperature also depends on how the source and thermal diffusion act in time and space."],
          ["The faster pass must give twice the distortion.","A power ratio alone cannot establish the geometry after cooling and release."],
          ["They have equal energy per length but may have different thermal histories.","Changing travel speed changes the local heating duration despite equal line energy."],
        ], 2, "What information is lost in the ratio of power to speed?", [
          text("Doubling both power and speed preserves their ratio. A fixed footprint passes a given point in half the time."),
          text("The balance establishes equal line energy only. Diffusion, restraint and source distribution still affect the response."),
        ], "A moving temperature measurement or matched thermal records would test whether the histories actually agree."),
    ]
  },
  {
    week:"11", anchor:2, objective:"Separate short-term instrument scatter from the variation introduced by reseating.",
    checks:[
      decide("A part is seated twice on a fixture. The same feature is read three times per seating. A reseating offset stays fixed within each set of three, and each reading adds independent noise with common variance. Which operation isolates reading noise from the offset?", [
          ["Subtract two readings made in the same seating.", "The fixed contribution cancels within that seating. Only the two reading errors remain in the difference."],
          ["Subtract the two seating means.", "Both offsets remain. Averaging reduces reading noise but does not eliminate it."],
          ["Take the range across all six readings.", "The extreme readings may belong to different seatings, so the range can include both effects."],
        ], 0, "Give the two seating offsets separate symbols. Which comparison puts the same offset on both sides?", [
          text("Write each reading as the feature value plus a seating offset plus reading noise. Within one seating the first two terms are common to every reading."),
          text("Subtracting two readings from that set removes both common terms. With independent reading errors of common variance, the difference has twice the variance of one reading."),
        ],
        "If the gauge added no reading noise, every within-seat difference would vanish. The two seating means could still disagree."),
      numerical("A fixture has independent reseating error with standard deviation 7 µm. Each reading adds independent noise with standard deviation 6 µm. Four readings are averaged without disturbing a single seating. What is the standard deviation of that average across independently repeated seat-and-read trials?",
        "Standard deviation", "µm", Math.sqrt(58), .005,
        "What part of the error is shared by all four readings?", [
          text("The entire group inherits the same seating offset. Its variance remains 7² µm². Only the independent noise variance divides by four."),
          text("The resulting standard deviation is √(49 + 36/4) = √58 ≈ 7.616 µm."),
        ], "Even many readings in one setup would leave 7 µm of seating scatter between trials.",
        [[Math.sqrt(85/4), "This treats the seating error as four independent draws. The part was seated only once."]]),
    ]
  },
  {
    week:"12", anchor:2, objective:"Use the nearer specification limit when interpreting capability of a stable off-center process.",
    checks:[
      decide("A stable process with positive variation has a fixed symmetric tolerance interval. Its mean moves from the midpoint toward the upper limit while the within-process standard deviation stays fixed. How do Cp and Cpk change?", [
          ["Both rise because the typical output grows.","A higher output does not widen the tolerance interval or reduce variation."],
          ["Cp stays fixed and Cpk falls.","The total width stays fixed while clearance to the nearer limit shrinks."],
          ["Both stay fixed because scatter is unchanged.","Cpk also measures the location of the mean within the band."],
        ], 1, "Which index depends on the distance to a single nearer limit?", [
          text("Cp divides the full permitted width by six standard deviations. Neither quantity changes."),
          text("Cpk uses the smaller mean-to-limit distance divided by three standard deviations. That distance decreases."),
        ], "At exact centering the indices agree. The gap between them grows as the mean shifts."),
      numerical("A stable process has diameter specification 24.90 to 25.10 mm. Its estimated mean is 24.96 mm and its within-process standard deviation is 0.015 mm. Find the estimated Cpk.",
        "Capability index", "", 4/3, .0005,
        "Compare the two distances from the mean before dividing by three standard deviations.", [
          text("The mean is 0.06 mm above the lower limit and 0.14 mm below the upper. The lower side governs."),
          text("The estimate is 0.060/(3 × 0.015) = 1.333. Sampling and model uncertainty remain."),
        ], "Centering with the same scatter would give 0.100/0.045 ≈ 2.222. The smaller value captures the present shift.",
        [[20/9, "This uses the full width divided by six standard deviations. It reports Cp without accounting for the shifted mean."]]),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:1, objective:"Translate stage capacity and yield to a common good-output rate before locating the bottleneck.",
    checks:[
      {...withWords(numerical("Station A can start 100 blanks per hour and passes 80% to B. Station B can start 70 received pieces per hour and accepts 90%. Assume steady average yields, independent capacity limits, no rework and adequate buffering. What is the maximum sustainable average number of accepted parts per hour?",
        "Accepted output", "parts/h", 63, 0,
        "Determine how many starts at B the first station could supply.", [
          text("A can supply 80 acceptable inputs per hour. B can process only 70 of those each hour, so upstream starts must be paced accordingly."),
          text("B accepts 90% of its 70 starts. Maximum average output is 63 good parts per hour."),
        ],
        "Sustaining 70 starts at B requires 87.5 starts per hour at A, within A’s capacity.",
        [[72, "Multiplying A’s full capacity by both yields assumes B can process 80 inputs per hour. Its capacity is only 70."]])),context:"specified limit",
        limitFeedback:{
          below:"A can keep B supplied at a higher average rate. Check each station’s good-output capacity before choosing the smaller limit.",
          above:"Divide this accepted output by B’s yield. The resulting required starts exceed the second station’s capacity.",
        }},
      decide("Two serial stations run at steady average rates. A supplies at most 60 good inputs per hour to B, which can process 90 per hour and accepts every input. No rework occurs. Which change alone raises the line’s maximum output?", [
          ["Raise B’s capacity to 100 per hour.","B already has idle capacity when A runs at its limit."],
          ["Add a larger buffer without changing either rate.","A buffer can smooth variability but cannot create a higher long-run supply from A."],
          ["Raise A’s good supply to 70 per hour.","The limiting rate increases and B can process the extra ten."],
        ], 2, "Compare each stage in final good units per hour.", [
          text("The original maximum is the smaller of 60 and 90. Only A is binding."),
          text("Improving A to 70 raises the common flow to 70, still within B’s capacity."),
        ], "If A later exceeded 90, B would become the bottleneck unless its capacity also changed."),
    ]
  },
  {
    week:"14", anchor:3, objective:"Plan a zero-defect qualification sample and check whether it represents the claimed production stream.",
    checks:[
      decide("A trial claims a defect-rate bound for all carriers from two cavities. Every tested part came from the first cavity, and none failed. The second cavity uses different tooling. What is the strongest supported interpretation?", [
          ["The result concerns the sampled cavity under its tested conditions.","The second tooling stream has no direct representation in the trial."],
          ["Zero observed defects establishes zero defect probability in both cavities.","Even a representative finite sample with no errors leaves uncertainty about rare defects."],
          ["The second cavity inherits the same bound because the drawing is shared.","A common specification alone does not make the production distributions interchangeable."],
        ], 0, "Which population could have generated the observations under the actual sampling plan?", [
          text("A defect-rate calculation assumes the observations represent the population named in the claim."),
          text("A different cavity can have a different defect mechanism. Include that cavity in a prospective plan or limit the claim to the validated stream."),
        ], "An extreme case illustrates the gap. The second cavity could be out of position and never appear in the test."),
      discrete(numerical("A qualification plan checks independent representative carriers with perfect inspection and constant defect probability p. It accepts a trial only with zero defects. If p were 0.03, what is the smallest sample count making the probability of zero defects no more than 0.05?",
        "Sample count", "", 99, .001,
        "Write the probability that all n parts are free of defects.", [
          text("Under p = 0.03 the chance of observing no defects is 0.97ⁿ. Require 0.97ⁿ ≤ 0.05."),
          text("Dividing by the negative log of 0.97 reverses the inequality. The count must be at least ln(0.05)/ln(0.97) ≈ 98.3523. The smallest sufficient whole count is 99."),
        ], "At 98 parts the probability is about 0.05054. At 99 it falls to about 0.04902. This bound relies on the stated sampling and inspection model.",
        [[98, "Rounding down still gives a no-defect probability above 0.05. Test the integer against the inequality."]]),{count:['sample','samples','carrier','carriers']}),
    ]
  },
] satisfies RecallPair[]
