import figures03 from '../figures/returns/aero/03'
import figures04 from '../figures/returns/aero/04'
import figures05 from '../figures/returns/aero/05'
import figures10 from '../figures/returns/aero/10'
import figures11 from '../figures/returns/aero/11'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Reconcile measured forces and coefficients when two reports use different reference areas.",
    checks:[
      numerical("A classroom tunnel report lists a drag coefficient of 0.080 using a reference area of 0.12 m². A second report on the same run uses 0.20 m². With force and dynamic pressure unchanged, what drag coefficient belongs in the second report?",
        "Rebased drag coefficient", "", .048, .0001,
        "Recover the product of coefficient and reference area first.", [
          text("The measured drag divided by dynamic pressure equals the original product 0.080 × 0.12 = 0.0096 m²."),
          text("The same product divided by 0.20 m² gives a coefficient of 0.048."),
        ], "The larger area must give a smaller coefficient at fixed force. Both reports reconstruct the same dimensional drag.",
        [[.08*.2/.12, "This reverses the area ratio. The coefficient compensates for the larger denominator."]]),
      decide("A lab reports lift coefficient using planform area and drag coefficient using frontal area. For positive forces the frontal area is smaller. How does their raw coefficient ratio compare with actual lift divided by drag?", [
          ["It exceeds the force ratio.","The smaller drag reference increases the numerical drag coefficient and reduces the ratio."],
          ["It equals the force ratio.","The area factors cancel only if the reference areas match or are explicitly reconciled."],
          ["It is below the force ratio.","The coefficient ratio contains a frontal-to-planform area factor below one."],
        ], 2, "Write the two coefficient denominators before canceling the common dynamic pressure.", [
          text("Dividing the reported coefficients gives lift divided by drag times frontal area divided by planform area."),
          text("That area fraction is less than one. Restore a common reference to recover the force ratio."),
        ], "Choosing half as much area for drag would halve the apparent coefficient ratio without changing either force."),
    ]
  },
  {
    week:"02", anchor:3, objective:"Track shared measurements through a tunnel reduction before assigning uncertainty contributions.",
    checks:[
      decide("A tunnel display infers speed U from dynamic pressure q and a fixed reference density ρ₀. An export script reconstructs pressure as ½ρU² using an independent density ρ from a new sensor. Assume both densities and q are positive and ignore rounding. How is the exported pressure related to q?", [
          ["It equals q times ρ/ρ₀.", "At fixed displayed speed the output scales with the new density. The denominator still contains the display’s reference density."],
          ["It equals q times ρ₀/ρ.", "Raising the new sensor reading increases the reconstructed pressure. It cannot appear in the denominator."],
          ["It equals q for every sensor reading.", "Exact cancellation requires using the same density in both calculations."],
        ], 0, "Keep the two density labels distinct while substituting for the displayed speed squared.", [
          text("The display computes U² = 2q/ρ₀. Substitution gives ½ρ(2q/ρ₀) = qρ/ρ₀."),
          text("A change in the new sensor reading can change the export even when the measured pressure stays fixed."),
        ],
        "If the new reading is 2% above the reference, the export is 2% high relative to q. Reusing the reference would restore exact cancellation."),
      numerical("A pressure transducer reads 100 Pa with a hard error bound of 4 Pa. An exact lift of 6 N acts on 0.12 m². Speed is inferred from this same pressure and density using the ideal low-speed relation, then used with the same density to compute lift coefficient. Find the largest true coefficient consistent with the pressure error bound.",
        "Upper coefficient", "", 6/(.12*96), .0002,
        "Simplify the denominator to the measured pressure times area, then choose its smallest permitted value.", [
          text("Using the same density in both conversions makes the reconstructed dynamic pressure equal to the pressure input. Its lower endpoint is 96 Pa."),
          text("The upper coefficient is 6/(96 × 0.12) ≈ 0.52083."),
        ], "At nominal pressure the coefficient is 0.50. Lower actual pressure raises the lift coefficient for a fixed force.",
        [[6/(.12*104), "The 104 Pa endpoint gives the smallest coefficient. Pressure appears in the denominator."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:3, objective:"Locate the resultant pressure load using the first moment of the signed chordwise loading.",
    checks:[
      numerical("A thin section is divided into two equal chordwise panels. The lower-minus-upper pressure coefficient is uniform at +1.00 on the front half and −0.20 on the rear half. Treat both loads as normal to the chord, at a common dynamic pressure and with negligible shear. Find the resultant location aft of the leading edge as a fraction of chord.",
        "Resultant location", "", 0.125, 0.0005,
        "Use the signed force of each panel in both the force sum and the first moment.", [
          text("The signed normal coefficients are +0.50 and −0.10. Their lines of action are at 0.25 and 0.75 chord."),
          text("Divide the first moment about the leading edge by the nonzero net normal coefficient.", String.raw`\frac{x_R}{c}=\frac{0.50(0.25)-0.10(0.75)}{0.50-0.10}=0.125`),
        ],
        "The rear force acts downward. It shifts the upward resultant ahead of the front panel’s centroid. Both moments about 0.125 chord have magnitude 0.0625 in coefficient form.",
        [[0.3333333333333333, "This uses unsigned panel loads. The negative rear contribution must reverse both its force and its moment."]]),
      decide("A thin-section pressure reduction gives equal upward and downward panel forces acting at distinct chordwise locations. What equivalent most faithfully represents this normal loading?", [
          ["A single zero force at midchord","This loses the nonzero moment created by the separated force pair."],
          ["A pure pitching couple","The forces cancel in the normal balance. Their separated lines of action leave a moment that survives a change of reference."],
          ["A finite resultant located at the more forward panel","The total normal force is zero, regardless of which panel is chosen as reference."],
        ], 1, "Sum the signed normal forces separately from their moments.", [
          text("Equal opposite normal forces give zero net normal force. Taking moments about one line leaves the other force times their separation."),
          text("This couple cannot be represented by placing a single resultant normal force anywhere along the chord."),
        ], "A center-of-pressure formula dividing by net normal force is undefined for this case."),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:4, objective:"Superpose ideal velocities before using the quadratic pressure relation.",
    checks:[
      decide("An inviscid incompressible potential-flow model adds two velocity fields under a shared freestream reference. To evaluate pressure from the total steady speed with one Bernoulli constant, which operation is valid?", [
          ["Add each field’s pressure coefficient.","Each pressure reduction is quadratic in speed and may also contain its own reference offset."],
          ["Add the two local speed magnitudes regardless of direction.","Opposing or oblique velocities do not combine as ordinary positive lengths."],
          ["Add the velocity vectors and square their resultant speed.","This preserves directional cancellation and the cross term in the kinetic energy."],
        ], 2, "Compare two equal contributions pointing in opposite directions.", [
          text("The velocity field is a linear combination of its vector contributions. The speed squared includes twice their dot product."),
          text("Use that combined speed in the pressure relation. Adding separate pressure coefficients would miss both the vector interaction and the shared reference."),
        ], "Equal opposite local velocities yield a stagnation point in the combined flow."),
      numerical("At one point of a steady incompressible potential flow, the uniform stream contributes (10, 0) m/s and the disturbance contributes (−4, 8) m/s. The freestream speed is 10 m/s and total pressure is uniform. Find the local pressure coefficient.",
        "Pressure coefficient", "", 0, .0005,
        "The local direction changes. Determine the speed from both components.", [
          text("The velocity sum is (6, 8) m/s. Its squared magnitude is 36 + 64 = 100 m²/s²."),
          text("The local speed equals the freestream speed, so the coefficient is 1 − 100/100 = 0."),
        ], "A zero pressure difference need not indicate an undisturbed velocity direction.",
        [[.64, "This uses only the streamwise velocity of 6 m/s. The transverse component contributes to kinetic energy too."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:1, objective:"Keep the circulation orientation fixed when relating a two-dimensional airfoil’s lift to the surrounding flow.",
    checks:[
      decide("In an ideal attached section model with air moving right and lift positive upward, positive circulation is counterclockwise. At fixed speed and density the signed circulation changes from −0.6 to −0.3 m²/s. What happens to lift per span?", [
          ["It becomes downward with half the magnitude.","The circulation stays clockwise, so the lift direction does not reverse."],
          ["It remains upward at half the previous value.","The signed lift is proportional to minus circulation under the stated convention."],
          ["It remains upward and doubles.","Halving circulation magnitude halves lift at unchanged speed and density."],
        ], 1, "Keep the minus sign required by the stated circulation direction.", [
          text("Clockwise circulation strengthens rightward flow over the upper side. In the ideal model the signed lift per span is −ρUΓ."),
          text("Both circulations are negative. The second has half the magnitude, giving half the upward lift."),
        ], "Reversing circulation while preserving its magnitude would reverse lift in this model."),
      numerical("A two-dimensional teaching section has upward lift per unit span of 18 N/m in a rightward 12 m/s stream of density 1.25 kg/m³. Use the ideal circulation relation with counterclockwise circulation positive. Find signed circulation.",
        "Circulation", "m²/s", -1.2, .002,
        "Decide which circulation direction produces upward lift for this stream.", [
          text("With these axes, positive lift is associated with clockwise circulation. The sign relation is L′ = −ρUΓ."),
          text("Divide −18 N/m by 1.25 × 12 in SI units. The circulation is −1.20 m²/s."),
        ], "Density times speed times circulation has units of force per span. Reversing the sign would imply downward lift.",
        [[1.2, "This has the right magnitude for the stated load but uses clockwise-positive circulation. The prompt takes counterclockwise as positive."]]),
    ]
  },
  {
    week:"06", anchor:1, objective:"Recover a zero-lift incidence from the linear section law with the correct angular unit.",
    checks:[
      numerical("An attached thin section has measured lift coefficient π/15 at +1° incidence. Assume exactly the ideal two-dimensional slope of 2π per radian. Find the implied signed zero-lift incidence in degrees.",
        "Zero-lift incidence", "°", 1-6/Math.PI, .003,
        "The observed coefficient gives the angle above zero lift in radians.", [
          text("The angular excess is (π/15)/(2π) = 1/30 rad, or 6/π degrees. This exceeds the +1° geometric incidence."),
          text("Subtract the excess from the incidence. The zero-lift angle is approximately −0.910°."),
        ], "Moving from that negative incidence to +1° adds 1/30 rad, restoring the given coefficient.",
        [[1-1/30, "This subtracts a radian difference directly from a degree reading. Put both angular values in the same unit first."]]),
      decide("Two attached thin sections have a common linear lift slope of 2π per radian. Section B’s zero-lift angle is 2° lower than section A’s. At a common small incidence in the linear range, what is the difference in lift coefficients?", [
          ["B exceeds A by about 0.219.","The effective angle is larger for B by 2° or about 0.0349 radians. Multiplication by 2π gives 0.219."],
          ["A exceeds B by about 0.219.","Lowering the zero-lift angle increases the effective angle at fixed incidence."],
          ["They have identical coefficients.","The slope specifies how lift changes. The intercept is set independently by the zero-lift angle."],
        ], 0, "Compare the horizontal shifts of the two linear lift curves.", [
          text("At fixed α the difference in effective angle for B minus A is α₀,A − α₀,B = +2°."),
          text("Convert to radians and multiply by the common slope. The lift difference is positive and independent of incidence on this linear branch."),
        ], "Setting the test at A’s zero-lift angle leaves only B with positive lift."),
    ]
  },
  {
    week:"07", anchor:3, objective:"Recover dimensional induced drag before comparing span and area changes.",
    checks:[
      numerical("A finite-wing model has estimated induced drag 0.90 N at a span of 1.20 m. For an ideal lifting-line comparison at unchanged lift, dynamic pressure and span efficiency, what induced drag follows if the span becomes 1.80 m?",
        "Induced drag", "N", .4, .001,
        "Eliminate lift coefficient and aspect ratio in favor of dimensional lift and span.", [
          text("Using aspect ratio b²/S and lift coefficient L/(qS) gives induced drag proportional to 1/b² when L, q and span efficiency stay fixed."),
          text("The span ratio is 1.5. Divide 0.90 N by 1.5² to get 0.40 N."),
        ], "The products of induced drag and span squared match for the two cases. Other drag contributions can change independently.",
        [[.6, "One inverse span factor is missing. Dimensional induced drag depends on span squared at fixed lift."]]),
      decide("Two ideal tunnel wings have the same span, planform area and span efficiency at the same dynamic pressure. The second carries twice the lift. How does induced drag change in the lifting-line model?", [
          ["It doubles.","The lift coefficient doubles but enters induced drag quadratically."],
          ["It stays fixed because aspect ratio is unchanged.","Aspect ratio is only one term. The required lift coefficient also matters."],
          ["It quadruples.","Both the lift and the small induced angle scale with the load, giving a squared dependence."],
        ], 2, "Express induced drag as dynamic pressure times area times the induced drag coefficient.", [
          text("With q and S fixed, doubling lift doubles the lift coefficient. Aspect ratio and efficiency remain unchanged."),
          text("Squaring the lift coefficient in the induced term multiplies that term by four. Its force conversion is unchanged."),
        ], "The result applies only where both operating points remain within the lifting-line assumptions."),
    ]
  },
  {
    week:"08", anchor:2, objective:"Integrate a changing local skin friction to identify the drag share contributed by part of a plate.",
    checks:[
      decide("A smooth flat plate in uniform flow stays laminar over its entire length L. Local wall shear varies as x to the power −1/2 from the leading edge. With constant width, which region contributes half the friction drag on one face?", [
          ["The first half of the length","Its drag fraction is √0.5, which exceeds one half."],
          ["The first quarter of the length","The cumulative drag is proportional to √x. One quarter of the length therefore carries half the drag."],
          ["The last quarter of the length","Shear is lower downstream. The last quarter contributes only 1 − √0.75 of the total."],
        ], 1, "Integrate the shear over the face width and the length already covered.", [
          text("At constant width the integrated shear from zero to x is proportional to 2√x. The leading-edge singularity has a finite integral."),
          text("Set √(x/L) = 0.5 to obtain x/L = 0.25."),
        ], "Equal lengths need not deliver equal drag when the boundary layer grows downstream."),
      numerical("On a laminar flat-plate teaching model with uniform external speed and constant width, the local shear on one face follows τ = K/√x. That face has total skin drag 1.50 N from the leading edge to x = 1.00 m. Find the part of this force arising from x = 0.36 to 1.00 m.",
        "Downstream drag", "N", .60, .002,
        "Subtract the integral over the first 0.36 m from the full-face integral.", [
          text("Integrated drag to x scales as √x. The first 0.36 m contributes √0.36 = 0.60 of the full face’s drag."),
          text("The remaining fraction is 0.40, giving 0.40 × 1.50 = 0.60 N."),
        ], "Although the downstream region covers 64% of the length, it accounts for less than half the total drag.",
        [[.96, "This allocates drag in proportion to length. The stated shear decreases downstream."]]),
    ]
  },
  {
    week:"09", anchor:4, objective:"Distinguish evidence of a local flow change from a resolved decrease in integrated lift.",
    checks:[
      {...numerical("A classroom wing test reports lift coefficients of 0.94 and 0.88 at successive higher incidences. A common additive calibration error is identical in both readings. Each reading also has its own residual error bounded by ±0.015, with all residual combinations permitted. Find the smallest guaranteed fall in true lift coefficient.",
        "Minimum fall", "", 0.03, 0,
        "Subtract the readings symbolically before assigning worst-case signs.", [
          text("The indicated fall is 0.060. The shared additive term cancels. To minimize the true fall, the first residual can read high by 0.015 and the second low by 0.015."),
          text("The remaining fall is 0.060 − 0.030 = 0.030."),
        ],
        "The lower bound is positive for these points. It resolves a decline over this step without locating the exact maximum between settings.",
        [[0.045, "One residual alone can reduce the apparent fall by 0.015. Both residuals may act in opposite directions."]]),context:"specified limit",
        limitFeedback:{
          below:"That fall is smaller than necessary for a guaranteed bound. The common calibration term cancels, leaving two separate residuals.",
          above:"The true fall can be smaller. Move the first reading down and the second up by their allowed residuals before taking the difference.",
        }},
      decide("A short surface strip begins showing reverse flow as incidence increases. Corrected, adequately resolved lift measurements continue to rise through the highest tested angle. Which conclusion best matches these observations?", [
          ["The local reversal does not establish a peak in the measured lift curve.","A separated region may coexist with rising integrated lift. The tests did not bracket a decrease."],
          ["The first reversed strip locates maximum lift exactly.","A local surface observation gives no direct integral of the pressure and shear over the entire wing."],
          ["The rising lift rules out local reversal.","An increased overall force need not imply forward motion of every near-wall fluid element."],
        ], 0, "Identify which measurement covers a patch and which covers the whole wing.", [
          text("Surface reversal is evidence about the local boundary layer. Lift combines contributions across the model."),
          text("These measurements can coexist if force increases elsewhere more than compensate the local change. Report the observed range and leave the peak unresolved."),
        ], "A later, resolved lift decline could help bracket the peak while retaining the local evidence."),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:1, objective:"Accumulate wake momentum loss strip by strip and recognize the bias from averaging speed first.",
    checks:[
      decide("Two equal-width strips in a teaching wake have different positive streamwise speeds below a uniform freestream U. Density is constant and static pressure has recovered. How does replacing both speeds by their mean affect the total estimate using u(U − u)?", [
          ["It gives the same estimate.","The expression contains a squared velocity term. Equal mean velocities alone do not preserve that term."],
          ["It gives a larger estimate.","The product is concave in u. Removing velocity variation raises its average at fixed mean."],
          ["It gives a smaller estimate.","Averaging before squaring decreases the subtracted mean-square term and therefore raises the result."],
        ], 1, "Compare the average of u² with the square of the average.", [
          text("The linear term Uu is unchanged on averaging. The average of u² exceeds the square of the mean by the velocity variance."),
          text("The squared term enters with a minus sign. Using the mean first makes the estimated drag too large."),
        ], "The bias disappears if the two strips have identical speeds."),
      numerical("A two-dimensional wake at constant density 1.20 kg/m³ is divided into two strips, each 0.050 m wide with speeds 8 and 12 m/s. The freestream is 14 m/s, pressure has recovered and the rest of the traverse is undisturbed. Find the modeled drag per unit span.",
        "Drag per span", "N/m", 4.32, .003,
        "Use each strip’s own mass flow and velocity deficit.", [
          text("The first strip contributes 1.20 × 0.050 × 8 × (14 − 8) = 2.88 N/m. The second contributes 1.44 N/m."),
          text("Adding these gives 4.32 N/m. No static-pressure term remains under the stated conditions."),
        ], "The faster strip has a smaller velocity deficit and contributes less here. Undisturbed flow would give zero contribution.",
        [[4.8, "Using the average 10 m/s over the entire width changes the mean squared speed. The local products must be integrated first."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Recover the absolute static and total pressure ratio before using an isentropic relation.",
    checks:[
      numerical("A subsonic air-tunnel probe reads +3.0 kPa at its total port and −2.0 kPa at its static port relative to a common 97.0 kPa atmosphere. Find the dimensionless absolute total-to-static pressure ratio.",
        "Absolute ratio", "", 100/95, .0001,
        "Apply the reference pressure separately to both ports before dividing.", [
          text("The absolute total pressure is 97 + 3 = 100 kPa. The absolute static pressure is 97 − 2 = 95 kPa."),
          text("The ratio is 100/95 ≈ 1.05263."),
        ], "Total pressure exceeds static pressure. Their difference remains 5 kPa whether gauge or absolute pressures are used.",
        [[-1.5, "Dividing the gauge readings directly loses the common reference. A ratio changes under an additive offset."]]),
      decide("A frictionless ideal-gas stream slows isentropically to rest in a pressure probe. Only the measured difference between total and static pressure is saved. The absolute pressure level is unknown. With a known specific-heat ratio and a nonzero positive difference, is Mach number determined?", [
          ["Yes, because the difference is independent of gauge zero.","The difference is independent of that zero but the pressure ratio also needs an absolute pressure level."],
          ["Yes, because gas composition fixes the speed of sound.","The specific-heat ratio alone does not set the temperature or absolute pressure ratio."],
          ["No, an absolute pressure reference is still needed.","A fixed difference divided by different absolute static pressures gives different pressure ratios and Mach numbers."],
        ], 2, "Write total-to-static pressure ratio as one plus a normalized pressure difference.", [
          text("For isentropic deceleration the pressure ratio determines Mach magnitude. That ratio is 1 + Δp/p with absolute static pressure p."),
          text("The same Δp can arise at more than one absolute pressure level, giving distinct Mach values."),
        ], "At Δp = 0 the ratio would be unity for any positive static pressure. The question excludes that special case."),
    ]
  },
  {
    week:"12", anchor:2, objective:"Compare the speed minimizing drag with the speed minimizing required power for the same parabolic model.",
    checks:[
      decide("A low-speed teaching model uses D = AV² + B/V², with A and B positive. Both candidate optima lie in the tested range. Which operating speed is lower?", [
          ["The minimum-power speed","Multiplication by speed penalizes the high-speed end. The power optimum has fourth power B/(3A)."],
          ["The minimum-drag speed","At a positive drag minimum, power is already increasing because speed multiplies the drag."],
          ["The speeds coincide.","Power and drag have different derivatives because power includes an extra speed factor."],
        ], 0, "Differentiate D and VD separately for positive speed.", [
          text("The drag minimum satisfies AV⁴ = B. Required power is AV³ + B/V and has minimum at 3AV⁴ = B."),
          text("The power-optimum speed is therefore the drag-optimum speed divided by the fourth root of three."),
        ], "At the drag optimum the derivative of power equals D + V times the derivative of D, leaving a positive D."),
      numerical("A low-speed model has level-flight drag D = AV² + B/V², with positive constant coefficients. At 18 m/s the quadratic contribution is 9 N and the inverse-square contribution is 3 N. Both positive-speed optima are in the tested interval. Find the speed that minimizes required propulsive power DV.",
        "Minimum-power speed", "m/s", 10.392304845413264, 0.005,
        "At any trial speed, identify how each of the two measured contributions scales. Minimize their sum after multiplying by speed.", [
          text("Write r = V/(18 m/s). Drag becomes 9r² + 3/r² in newtons. Required power in watts is 18(9r³ + 3/r)."),
          text("Setting its derivative to zero gives 27r² = 3/r². The positive solution has r⁴ = 1/9, so r = 1/√3."),
          text("The minimum-power speed is 18/√3 ≈ 10.392 m/s. The power derivative changes from negative to positive there."),
        ],
        "At this point the quadratic drag is 3 N and the inverse-square drag is 9 N. The factor of three is the signature of minimum power.",
        [[13.677042341728667, "At this speed the drag components would be equal. That minimizes drag, while power also includes the speed factor."]]),
    ]
  },
  {
    week:"13", anchor:3, objective:"Separate a zero pitching moment from a restoring pitching response near a trim condition.",
    checks:[
      numerical("A fixed-control classroom model has nose-up moment coefficient +0.018 at 1° incidence and −0.030 at 5°. Assume a linear relation across this interval. Find the incidence at zero pitching moment.",
        "Zero-moment incidence", "°", 2.5, .005,
        "The zero lies between the measurements and nearer the smaller absolute moment.", [
          text("The coefficient changes by −0.048 over 4°, giving a slope of −0.012 per degree. The first observation is +0.018."),
          text("A further 0.018/0.012 = 1.5° removes that positive moment. Starting at 1° gives a root at 2.5°."),
        ], "The slope is restoring in this convention. Separate force balance would still be needed for complete steady trim.",
        [[1.5, "This is the change from the first observation. The first observation itself was at 1° incidence."]]),
      decide("A classroom balance gives a negative linear slope of nose-up moment coefficient versus incidence with controls fixed. An adjustment adds a constant positive moment coefficient across the tested interval and leaves that slope unchanged. Assuming both moment zeros remain inside the interval, how does the zero move?", [
          ["To lower incidence with a stronger restoring slope","A constant moment shift cannot alter the slope. At lower incidence the original moment would be even more positive."],
          ["To higher incidence with the same restoring slope","At the old zero the added moment is positive. Increasing incidence supplies the negative correction on this branch."],
          ["It remains at the original incidence because the slope is unchanged","The slope determines response to a perturbation. The intercept still sets where the moment vanishes."],
        ], 1, "Evaluate the revised moment at the old zero before moving along the line.", [
          text("The original zero now has a positive moment. The negative slope means a positive incidence change is needed to bring it back to zero."),
          text("The slope remains negative and unchanged. The shift changes the zero-moment incidence while preserving this local static tendency."),
        ], "This compares pitching moments only. Complete trim would also require a force balance."),
    ]
  },
  {
    week:"14", anchor:1, objective:"Reconstruct a tunnel balance reading from timed zero checks and a separate support load before using data for acceptance.",
    checks:[
      decide("A small tunnel balance is checked before and after a run. The two unloaded readings differ. A support-only test with the flow on also gives a repeatable positive lift. Assume linear zero drift, additive forces and negligible support interference. Which reduction separates these effects?", [
          ["Subtract the timed zero and the independently zero-corrected support force.","The first correction removes instrument offset at the run time. The second removes an actual aerodynamic load carried by the support."],
          ["Subtract the later zero and leave the support force in the model lift.","The final zero belongs to a different time. Support loading remains mixed with model loading."],
          ["Subtract the raw support reading after correcting the run zero.","The raw support reading contains its own offset. This would subtract an instrument contribution twice if the two offsets matched."],
        ], 0, "Write separate equations for the loaded test and the zero-corrected support-only test.", [
          text("The run includes model force, support force and a time-dependent offset. Estimate the offset at the run time from the two zero checks."),
          text("The remaining force includes the support. Remove the independently corrected support-only force, assuming support interference is negligible."),
        ], "A support-only repeat should then reduce to zero model force under unchanged conditions."),
      numerical("A model balance reads +5.70 N at minute 3. Unloaded zeros are +0.10 N at minute 0 and +0.50 N at minute 8. Assume linear zero drift and an independently corrected support contribution of +0.40 N that adds directly to model lift. What signed model lift remains?",
        "Model lift", "N", 5.05, .002,
        "Interpolate the offset at the sample time, then remove the separate support force.", [
          text("Three eighths of the zero change has occurred. The inferred offset is 0.10 + (3/8) × 0.40 = 0.25 N."),
          text("The model contribution is 5.70 − 0.25 − 0.40 = +5.05 N."),
        ], "The reconstructed reading is 5.05 + 0.40 + 0.25 = 5.70 N. The corrections use two different observations.",
        [[5, "This uses the midpoint zero of 0.30 N. The sample was taken before the midpoint in time."]]),
    ]
  },
] satisfies RecallPair[]
