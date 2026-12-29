import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 1, after: 1,
    start: {
      prompt: "Use positive axial force toward the trailing edge and positive normal force above the chord. At zero incidence, what should this wind-axis conversion do to the same two component readings?",
      options: [
        {text: "It should set drag to zero.", feedback: "A zero angle removes the normal projection onto drag. The axial component remains."},
        {text: "Drag is A and lift is N.", feedback: "The two coordinate systems then coincide. A negative component keeps its sign."},
        {text: "It should give drag equal to the magnitude of A.", feedback: "Taking an absolute value would change the force direction when A is negative."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "At the stated 6° incidence a second report pairs the shown drag with a lift of exactly 31 N. Can that be the same force in orthogonal axes?",
      options: [
        {text: "No, even that lift alone exceeds the resultant magnitude.", feedback: "The original resultant is about 30.07 N. One projection cannot be larger than the whole force."},
        {text: "Yes, a rotation can increase either component without limit.", feedback: "A projected component can increase but is bounded by the original length of the vector."},
        {text: "No, because lift can never exceed the original 30 N normal component.", feedback: "An axial projection can increase lift a little beyond the original normal force. The length of the entire vector is the relevant bound."},
      ],
      correct: 0,
    },
  },
  {
    week: "02", example: 3, after: 1,
    start: {
      prompt: "The drag force, density and area are taken as exact. Which additional measurement could make the coefficient insensitive to this speed error if used in place of calculated dynamic pressure?",
      options: [
        {text: "A second copy of the same speed log.", feedback: "The same multiplicative bias would remain in both copies."},
        {text: "A new area estimate from the original drawing.", feedback: "Better geometric data do not remove a velocity error from the normalization."},
        {text: "Independent dynamic pressure data.", feedback: "The coefficient needs force divided by dynamic pressure times area. A direct independent pressure value bypasses the biased speed."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A second report uses a speed 2% too low. Is its positive coefficient bias equal in magnitude to the first report’s negative bias?",
      options: [
        {text: "Yes, because the speed errors are equal and opposite.", feedback: "Equal magnitudes apply in the tangent approximation. The exact inverse square is nonlinear."},
        {text: "No, it is slightly larger.", feedback: "Dividing by 0.98² gives about 1.0412 times the true coefficient. That increase exceeds the first decrease."},
        {text: "No, it is slightly smaller.", feedback: "The inverse-square curve is steeper on the low-speed side of the reference."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 2, after: 1,
    start: {
      prompt: "If the interior tap were moved while its coefficient stayed at 1.5 and both end readings stayed zero, which property of this piecewise-linear load would remain unchanged?",
      options: [
        {text: "The normal coefficient.", feedback: "The two triangles keep the same height and a combined base of one chord, so their total area stays fixed."},
        {text: "The first moment about the leading edge.", feedback: "Moving the peak shifts the centroid. The same total load acts through a different arm."},
        {text: "The share carried by the leading panel.", feedback: "Its base follows the interior tap, so its area changes."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose the tap moves to ξ = 0.80 with the same readings. Where does the centroid move relative to midchord?",
      options: [
        {text: "It stays at midchord.", feedback: "Equal endpoint pressures alone do not give a symmetric load. The peak is displaced."},
        {text: "It moves forward of midchord.", feedback: "The new shape is the reflection of the original triangle toward the trailing edge."},
        {text: "It moves aft of midchord.", feedback: "The vertices have chord coordinates 0, 0.80 and 1. Their centroid lies at 0.60 chord."},
      ],
      correct: 2,
    },
  },
  {
    week: "04", example: 2, after: 1,
    start: {
      prompt: "Use inviscid, incompressible flow without circulation, with the stream along +x and θ measured counterclockwise from +x. Which component must vanish everywhere on the positive y-axis outside this cylinder?",
      options: [
        {text: "The horizontal component.", feedback: "At large radius that component approaches the full free-stream speed."},
        {text: "The radial component.", feedback: "At the top the radial direction is vertical. Fore-aft symmetry of this ideal cylinder field makes the velocity horizontal there."},
        {text: "The tangential component.", feedback: "At this angle the tangential unit vector points horizontally. It carries the local flow."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "At θ = 90° the tangential speed magnitude is U times one plus (a/r)². If the radius of observation doubles from 2a to 4a, how does the excess speed above U change?",
      options: [
        {text: "The excess halves.", feedback: "A first-power radial dependence would halve. The disturbance here is proportional to inverse radius squared."},
        {text: "The excess stays at 3 m/s.", feedback: "Only the uniform stream is independent of radius. The cylinder disturbance decays away from the surface."},
        {text: "The excess falls to 0.75 m/s.", feedback: "At four radii the excess is one sixteenth of the 12 m/s stream, a quarter of the earlier excess."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 1, after: 1,
    start: {
      prompt: "Assume an ideal point vortex. If the integration path is traversed clockwise while the physical flow stays the same, how should its line integral compare with the counterclockwise integral?",
      options: [
        {text: "Same magnitude and opposite sign.", feedback: "Reversing the path reverses every oriented line element. The physical velocity field is unchanged."},
        {text: "Same magnitude and sign.", feedback: "This would require reversing both the path and the velocity, rather than the path alone."},
        {text: "Zero, because the circle closes.", feedback: "A closed curve can carry a nonzero circulation when it encloses the vortex."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Add a uniform horizontal stream. How much does that stream contribute to the counterclockwise integral around either complete circle?",
      options: [
        {text: "The speed times the circumference.", feedback: "This assumes the stream is tangent everywhere, despite its fixed direction."},
        {text: "Zero.", feedback: "The constant velocity dotted with the sum of all oriented displacements gives zero on a closed path."},
        {text: "The speed times the diameter.", feedback: "Opposite segments of the circle project onto the horizontal direction with opposite signs and cancel."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 3, after: 1,
    start: {
      prompt: "In the normal-force model, imagine reducing lift to zero while retaining a nonzero quarter-chord moment. Where could the normal resultant alone reproduce that moment?",
      options: [
        {text: "At quarter chord.", feedback: "A zero force has zero moment even at a reference point away from its nominal line of action."},
        {text: "At the trailing edge.", feedback: "The trailing edge offers a finite arm, which still gives zero moment with zero force."},
        {text: "At no finite point.", feedback: "A nonzero couple cannot be represented by shifting a vanishing normal force."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "If the moment coefficient instead became +0.050 at positive lift coefficient 0.40, where would the resultant lie?",
      options: [
        {text: "At 0.125 chord, forward of quarter chord.", feedback: "A positive moment shifts the zero-moment reference forward by 0.050/0.40 chord in this convention."},
        {text: "At 0.375 chord, aft of quarter chord.", feedback: "That location would balance a negative moment of the same magnitude."},
        {text: "At 0.20 chord, forward of quarter chord.", feedback: "The moment coefficient is normalized by dynamic pressure and geometry. Divide it by the force coefficient to get the arm fraction."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 3, after: 1,
    start: {
      prompt: "For this comparison use the finite-wing induced-drag model only. At unchanged lift, speed and density, which separate changes would favor opposite outcomes?",
      options: [
        {text: "Increasing span and increasing efficiency.", feedback: "Both raise the effective span-squared factor and reduce induced drag."},
        {text: "Increasing span and decreasing efficiency.", feedback: "More span reduces induced drag, while less efficient loading increases it. The relative sizes decide the net change."},
        {text: "Decreasing span and decreasing efficiency.", feedback: "Both changes increase the modeled induced drag."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "With the same 20% span increase, what value of the new loading efficiency would make induced drag unchanged?",
      options: [
        {text: "0.750.", feedback: "This would offset a first-power span increase. The drag model contains span squared."},
        {text: "0.900.", feedback: "At unchanged efficiency the full span advantage survives."},
        {text: "0.625.", feedback: "The new efficiency times 1.20² must equal the old efficiency of 0.90."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 1, after: 1,
    start: {
      prompt: "Assume a Newtonian fluid and y increasing away from the wall. If the fitted thickness doubles with U, viscosity and profile shape fixed, what happens to wall shear magnitude?",
      options: [
        {text: "It halves.", feedback: "The same change in speed is distributed over twice the distance. The wall slope scales inversely with thickness."},
        {text: "It stays fixed.", feedback: "The dimensionless slope stays fixed. The physical velocity gradient also contains the inverse thickness."},
        {text: "It doubles.", feedback: "A larger thickness reduces the dimensional gradient even at identical outer speed."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "A second fit uses a straight line from no slip to the same U at the stated δ. What shear does this linear fit predict?",
      options: [
        {text: "0.180 Pa.", feedback: "This keeps the parabolic profile’s steeper wall slope, twice the slope of the straight line."},
        {text: "0.090 Pa.", feedback: "The line has gradient 15/0.003 = 5000 s⁻¹. Multiplication by viscosity gives the lower shear."},
        {text: "0.360 Pa.", feedback: "The linear slope is smaller than the curved fit’s wall slope. Doubling that wall gradient moves in the wrong direction."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 3, after: 1,
    start: {
      prompt: "Suppose the only error were one common additive offset shared across all angles. Which change would that introduce in differences between neighboring readings?",
      options: [
        {text: "A possible error twice the offset bound.", feedback: "That requires opposite errors on the two readings, impossible for the same additive offset."},
        {text: "No change in the differences.", feedback: "Subtracting two readings cancels the same offset exactly. This would differ from the stated independent hard bounds."},
        {text: "A possible error equal to the offset bound.", feedback: "An offset applied to just one point would remain. A common offset enters both terms."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Return to the independent ±0.025 bounds. Which admissible pair at 12° and 14° rules out a guaranteed decrease after 12°?",
      options: [
        {text: "1.115 and 1.135.", feedback: "The first value is at its low edge and the second at its high edge. This permits a rise of 0.020."},
        {text: "1.165 and 1.085.", feedback: "These adverse extremes reinforce a fall. They cannot show that a rise is possible."},
        {text: "1.140 and 1.160.", feedback: "The second value is outside the allowed range around 1.11."},
      ],
      correct: 0,
    },
  },
  {
    week: "10", example: 3, after: 1,
    start: {
      prompt: "Assume a steady two-dimensional wake, full capture and ambient pressure on the side boundaries. If static pressure at the traverse is lower than upstream, how does that enter the drag estimate?",
      options: [
        {text: "As a subtraction from the momentum deficit.", feedback: "A downstream pressure deficit reduces the opposing pressure force on the fluid, increasing the drag needed for the balance."},
        {text: "It drops out for any steady flow.", feedback: "Steadiness eliminates momentum storage. It does not make pressure forces vanish."},
        {text: "As an addition to the momentum deficit.", feedback: "The upstream pressure force exceeds the opposing downstream pressure force, so more drag is needed for the same momentum change."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "At a different station the velocity term stays 1.8 N/m but static pressure is 3 Pa above ambient across the same 0.20 m. What is the revised estimate?",
      options: [
        {text: "2.4 N/m.", feedback: "That is the result for a pressure deficit. The pressure contribution has now changed sign."},
        {text: "1.2 N/m.", feedback: "Using ambient minus local pressure gives −0.60 N/m. Adding that signed contribution reduces the estimate."},
        {text: "1.8 N/m.", feedback: "That would require zero integrated pressure difference. A positive local excess is still a pressure force."},
      ],
      correct: 1,
    },
  },
  {
    week: "11", example: 1, after: 1,
    start: {
      prompt: "For a calorically perfect gas at a fixed Mach number and γ, suppose the absolute static pressure doubles. What happens to dynamic pressure and the isentropic stagnation-minus-static pressure difference?",
      options: [
        {text: "Both double.", feedback: "Their ratios to static pressure depend only on γ and Mach number in this model."},
        {text: "Only dynamic pressure doubles.", feedback: "The stagnation pressure ratio stays fixed. Its dimensional pressure difference still scales with static pressure."},
        {text: "Neither changes.", feedback: "The same Mach number fixes nondimensional ratios. A pressure scale is needed for dimensional values."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For isentropic deceleration, how does stagnation minus static pressure compare with dynamic pressure at positive M?",
      math: "\\frac{p_0}{p}=(1+0.2M^2)^{3.5}",
      options: [
        {text: "The pressure difference is always equal to q.", feedback: "Equality holds in the leading low-Mach approximation. Higher-order terms remain at positive Mach number."},
        {text: "The pressure difference is smaller than q.", feedback: "The pressure-ratio curve lies above its tangent as a function of M² because the exponent exceeds one."},
        {text: "The pressure difference is larger than q.", feedback: "The linear term in M² gives 0.7pM². Upward curvature of the pressure ratio adds to that value."},
      ],
      correct: 2,
    },
  },
  {
    week: "12", example: 1, after: 1,
    start: {
      prompt: "A two-parameter model uses a constant plus a multiple of CL². Why reserve the highest-lift measurement rather than use it to choose the coefficients?",
      options: [
        {text: "It is too far away to have any influence on the fit.", feedback: "A point at large squared lift can strongly influence a fitted slope."},
        {text: "It would force the fitted intercept to zero.", feedback: "An additional observation adds a constraint on the fit. It does not fix the zero-lift intercept by itself."},
        {text: "It can challenge a prediction beyond the fitted range.", feedback: "Two distinct squared lift values already determine the model. A held-out point tests transfer to a new condition."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "At CL = −0.80, what could a separate drag reading test that a repeated +0.80 reading cannot?",
      options: [
        {text: "Whether drag must reverse with lift.", feedback: "Streamwise drag need not reverse when lift changes sign."},
        {text: "Whether drag is even in lift over that pair.", feedback: "The fitted model gives equal drag at opposite signs. A resolved difference would contradict that symmetry."},
        {text: "Whether the zero-lift intercept is exactly zero.", feedback: "Changing the sign of lift leaves its squared magnitude unchanged. The intercept still mixes with the slope contribution."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 2, after: 1,
    start: {
      prompt: "Use h increasing aft and positive nose-up moment. The force is held fixed. If the normal coefficient were zero and the shift purely along the chord, how would the moment change?",
      options: [
        {text: "It would reverse sign.", feedback: "Reversing a sign requires a nonzero change in moment. Zero normal force gives none for this shift."},
        {text: "It would stay fixed.", feedback: "The chordwise translation has no moment arm against a chordwise force, and the transverse force is zero."},
        {text: "It would vanish.", feedback: "A pure couple can remain when the normal force vanishes. Moving the reference cannot remove that couple."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Return to the original positive normal force. At which h between 0.24 and 0.28 is the shifted moment zero?",
      options: [
        {text: "0.26.", feedback: "A 0.02 chord move adds 0.012 to the original −0.012, exactly canceling it."},
        {text: "0.24.", feedback: "The stated moment there is negative, so the original reference does not lie on the line of action."},
        {text: "0.28.", feedback: "The full shift adds twice the magnitude required to reach zero."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 2, after: 1,
    start: {
      prompt: "Treat the drag and dynamic pressure bounds as independent and all combinations inside them as admissible. Which pair tests the largest possible drag coefficient?",
      options: [
        {text: "Smallest drag with smallest pressure.", feedback: "The small denominator raises the ratio, but the numerator can still be increased."},
        {text: "Largest drag with largest pressure.", feedback: "The large pressure divides down the effect of the largest drag."},
        {text: "Largest drag with smallest pressure.", feedback: "The coefficient increases with drag and decreases with positive dynamic pressure at fixed area."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "If improved pressure measurements narrow q to 200 ± 2 Pa while drag and area stay unchanged, what does the new upper bound establish at this incidence?",
      options: [
        {text: "It remains above 0.032 because drag is unchanged.", feedback: "The high-drag endpoint remains, but a larger minimum denominator can lower the upper bound."},
        {text: "It is below the 0.032 ceiling.", feedback: "The high drag 0.63 N divided by 198 Pa times 0.100 m² in the denominator gives about 0.03182."},
        {text: "It is exactly the central value of 0.030.", feedback: "The drag and pressure intervals still have nonzero width. The adverse combination differs from the central one."},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
