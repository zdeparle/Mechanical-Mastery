import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 1,
    start: {
      prompt: 'Assume binary64 arithmetic rounded to nearest at each operation. Which intermediate quantity needs special care if you want the tiny change in length?',
      options: [
        {text: 'The sum of one and the squared offset.', feedback: 'The increment is tiny compared with one. Check its size against the spacing near one before trusting any later subtraction.'},
        {text: 'The offset squared by itself.', feedback: 'A value near 10⁻¹⁶ is well inside the normal binary64 range. Its absolute smallness matters most when combined with a much larger number.'},
        {text: 'The final subtraction of nearby stored numbers.', feedback: 'Nearby binary64 numbers of this size can be subtracted exactly. They may already have lost the difference the geometry needs.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If a revised calculation keeps h² in the numerator and divides by √(1 + h²) + 1, why can it tolerate the same rounding of the sum?',
      options: [
        {text: 'The square root reconstructs the lost low bits.', feedback: 'Taking the square root of stored one returns one. The missing bits cannot be recovered there.'},
        {text: 'The exact extension is zero at this displacement.', feedback: 'The displaced point has a strictly longer distance from the pivot. A reported zero reflects finite precision.'},
        {text: 'Rounding affects a divisor near two by a tiny relative amount.', feedback: 'The numerator still contains the small change. The divisor can retain its leading value without resolving the tiny correction.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 2, after: 1,
    start: {
      prompt: 'Apply an equal small force perturbation along each axis in separate trials. Which trial should move the system farther in the infinity norm?',
      options: [
        {text: 'The first axis, with the larger original load.', feedback: 'The original load sets the starting displacement. The extra motion depends on the stiffness along the perturbed axis.'},
        {text: 'The second axis, with the smaller diagonal entry.', feedback: 'A unit of displacement there needs very little force. The same change in load produces much more travel along that direction.'},
        {text: 'The two trials should give equal displacements.', feedback: 'The axes are independent, but their slopes relating force to displacement differ by four orders of magnitude.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Could the missing component pass a rule requiring every individual force mismatch to be less than 1% of its own nonzero load?',
      options: [
        {text: 'No, the second mismatch spans the whole second load.', feedback: 'Its ratio to 0.0001 is one. Normalizing the vector by the largest load hides how large the local mismatch is.'},
        {text: 'Yes, the largest mismatch divided by the largest load is below 1%.', feedback: 'That checks the global residual. The requested rule uses the corresponding load as a separate scale on each axis.'},
        {text: 'No, the first component alone fails at 100%.', feedback: 'The first component reproduces the full first load. Reproducing a load leaves zero mismatch there.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 3, after: 2,
    start: {
      prompt: 'For the two-coordinate symmetric matrix here, what could make a power iteration stay on the smaller mode forever in exact arithmetic?',
      options: [
        {text: 'Scaling each iterate to unit length.', feedback: 'A common nonzero scale leaves the ratio of the modal amplitudes unchanged.'},
        {text: 'Starting with two equal positive components.', feedback: 'Equal components reinforce each other through both positive off-diagonal entries. That direction is the larger mode here.'},
        {text: 'Starting with equal and opposite components.', feedback: 'The two rows treat the coordinates symmetrically. Opposite entries stay opposite, and cross-coupling reduces their common magnitude relative to equal entries.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The quotient has produced a nonzero residual. Would rescaling the current vector while recomputing the quotient ever give an exact eigenvector?',
      options: [
        {text: 'Yes, making the residual unit length isolates the eigenvalue.', feedback: 'Normalizing changes the scale of a residual. A nonzero residual still signals that the matrix image and the vector are misaligned.'},
        {text: 'No, any nonzero rescaling keeps the directions unchanged.', feedback: 'The quotient is independent of scale and the residual scales with the vector. A change in direction is needed here.'},
        {text: 'Yes, the residual is perpendicular to the vector.', feedback: 'An orthogonal residual is built into the quotient. Only a zero residual establishes the eigenpair.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'You want a guaranteed speed tolerance from a small head mismatch. Which property would make that guarantee weakest for a fixed residual magnitude?',
      options: [
        {text: 'The curve can be nearly flat between the candidate and root.', feedback: 'A long change in speed can then produce very little head change. An error bound needs a slope magnitude kept away from zero.'},
        {text: 'The curve is steep throughout that interval.', feedback: 'A steep monotone response needs only a small change in speed to remove a given head mismatch.'},
        {text: 'The sign of the curve’s slope is negative.', feedback: 'A negative sign tells you which way to move. The size of the slope controls how much travel may be needed.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A reviewer divides the mismatch by the slope magnitude at 2.01 m/s instead of by the interval minimum. How would you classify that result?',
      options: [
        {text: 'A guaranteed upper bound because the local slope is known exactly.', feedback: 'A known tangent need not be as shallow as the secant joining the trial to the actual root.'},
        {text: 'A local estimate that can underestimate the error.', feedback: 'The candidate lies above the root on this decreasing branch. The slope magnitude falls toward the root, so the tangent suggests too small a correction.'},
        {text: 'A lower bound only if the curve were linear.', feedback: 'A straight line would give equality. The increasing slope magnitude with speed makes this tangent correction smaller than the true error.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'The two equations have different geometry. Which residual must vanish after one exact, full Newton step from the given starting point?',
      options: [
        {text: 'The circular constraint alone.', feedback: 'Its tangent captures only the first-order change. A finite correction contributes additional quadratic terms.'},
        {text: 'The straight-line constraint.', feedback: 'Its linearization is the entire equation. The given start also gives two independent constraint gradients, so the step exists uniquely.'},
        {text: 'Both residuals because the correction has two components.', feedback: 'The two components solve the pair of linearized equations. Curvature can leave a residual in the original pair.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Before solving for the correction, can you predict the sign of x² + y² − 10 after the step?',
      options: [
        {text: 'Negative, because the starting point lies inside the circle.', feedback: 'The correction removes the full linearized deficit. The starting sign alone does not set the sign after the move.'},
        {text: 'Zero, because 4δₓ + 2δᵧ supplies the missing five.', feedback: 'The expansion of the squared distance also contains a term for the length of the correction squared.'},
        {text: 'Positive, because the unmodeled terms are the squares of a nonzero step.', feedback: 'The linear contribution cancels the deficit. The exact residual is then δₓ² + δᵧ², which is strictly positive here.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'If the same constant bias is added to all three readings of y, which fitted quantity should be immune?',
      options: [
        {text: 'The value of a because x is centered.', feedback: 'Centering the inputs leaves an explicit constant term in the response. That coefficient can absorb the entire bias.'},
        {text: 'The predicted response at x = 50.', feedback: 'The center of the line moves with the rest of the fit when every response moves by the same amount.'},
        {text: 'The slope b.', feedback: 'Moving every point vertically preserves the response differences. Adjusting only the intercept keeps each residual unchanged.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Now increase only the middle response by 3. How does the equal-weight fit change?',
      options: [
        {text: 'The fitted center rises by 1 while the slope stays fixed.', feedback: 'The mean responds to a three-unit change in one of three readings. The changed reading has zero weight in the projection onto the centered x column.'},
        {text: 'The fitted center rises by 3 while the slope stays fixed.', feedback: 'A least-squares line balances all three residuals. It need not pass through the changed middle point.'},
        {text: 'The slope rises and the fitted center stays fixed.', feedback: 'The center point has no horizontal lever arm about x = 50. Its response does affect the mean.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'All three ordinates are raised by 0.04. What should this do to a quadratic interpolant anywhere between the knots?',
      options: [
        {text: 'Raise it by 0.04 everywhere.', feedback: 'Adding a constant gives another polynomial of degree at most two that meets all the shifted conditions. Three distinct knots determine it uniquely.'},
        {text: 'Raise it by less than 0.04 between knots.', feedback: 'Even a curved interpolant reproduces a constant increment exactly. Smoothing a shift would change the interpolation conditions.'},
        {text: 'Raise it by 0.04 only at the three knots.', feedback: 'The difference from the shifted original would be a quadratic with three distinct zeros. It must vanish everywhere.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the first two ordinate errors are both +0.04, which allowed error at the last knot maximizes the upward shift at x = 0.5?',
      options: [
        {text: '+0.04, to raise every data value.', feedback: 'The last coefficient is negative. Raising that datum offsets part of the positive contribution from the first two.'},
        {text: 'Zero, to remove the negative contribution.', feedback: 'Zero avoids a decrease from the last knot, but a negative error there can add a positive term.'},
        {text: '−0.04, to make all three contributions positive.', feedback: 'The far weight is −1/8. Multiplying it by the most negative allowable perturbation pushes the prediction upward.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Why compare successive differences instead of taking ratios of the reported heat fluxes themselves?',
      options: [
        {text: 'Differences remove every higher-order contribution.', feedback: 'Subtraction removes the common limit. A sum of several grid-dependent errors would still produce several powers in the differences.'},
        {text: 'Differences remove the unknown limiting flux.', feedback: 'A common leading power then scales both differences by the same factor when the grid is halved again.'},
        {text: 'Differences make the sign of the error irrelevant to extrapolation.', feedback: 'You can estimate the order from magnitudes in this case, but the signed trend is needed to choose a correction direction.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A fourth grid halves the spacing once more. Which reading would most strongly challenge the observed single-power trend if rounding were negligible?',
      options: [
        {text: '80.30 W/m².', feedback: 'This moves upward from the finest supplied value. A single positive power with fixed coefficient predicts another decrease.'},
        {text: '80.03125 W/m².', feedback: 'The fall is 0.09375 W/m², one quarter of the previous fall. That is exactly the predicted continuation.'},
        {text: '80.032 W/m².', feedback: 'This is slightly above the continuation. The discrepancy is much smaller than the change of direction in the other trial.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 1, after: 1,
    start: {
      prompt: 'Imagine an upward correction of 1 kPa to just one interior pressure reading, preserving linear interpolation. Which correction would increase the impulse more?',
      options: [
        {text: 'The earlier interior reading, since the peak is there.', feedback: 'For linear segments, the area added per unit height depends on the neighboring durations. The original height cancels out.'},
        {text: 'Both equally, since each is shared by two segments.', feedback: 'The adjacent segments have unequal lengths. A height correction influences a wider part of one record.'},
        {text: 'The later interior reading, since its two neighboring intervals span more time.', feedback: 'The correction adds two triangular areas. Their combined bases span 0.07 s there versus 0.05 s around the earlier reading.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the 20 kPa reading occurred at 0.06 s instead of 0.05 s, with the other readings unchanged. How would the pressure integral respond?',
      options: [
        {text: 'It would decrease by 0.15 kPa·s.', feedback: 'The longer interval would have the higher average pressure of the two affected intervals, so it gains more area than the last interval loses.'},
        {text: 'It would increase by 0.15 kPa·s.', feedback: 'The middle interval gains 0.01 s at an average of 25 kPa and the last loses 0.01 s at 10 kPa.'},
        {text: 'It would stay fixed because the total time is unchanged.', feedback: 'Total duration alone fixes area only when the average pressure also stays fixed. This change gives more time to the higher pressures.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 1, after: 1,
    start: {
      prompt: 'Starting from the given state, which short-time behavior is consistent with the free oscillator?',
      options: [
        {text: 'Position and velocity both increase initially.', feedback: 'Positive spring displacement produces a restoring acceleration toward the origin. It reduces the positive velocity immediately.'},
        {text: 'Position increases while velocity decreases initially.', feedback: 'The mass still travels outward but the spring already pulls inward. The signs of the two rates differ.'},
        {text: 'Position and velocity both decrease initially.', feedback: 'The inward force first has to remove the outward velocity. Position is still increasing at the starting instant.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A program uses the midpoint velocity to advance the position, but uses the initial position to compute the full velocity increment. Which part of the step fails the midpoint rule?',
      options: [
        {text: 'Only the position update.', feedback: 'That update uses the trial midpoint velocity, which is the appropriate slope for position.'},
        {text: 'Neither, because the spring law is linear.', feedback: 'A linear law evaluated at different positions still gives different forces. Linearity does not make the slope constant in time.'},
        {text: 'Only the velocity update.', feedback: 'The acceleration for the full increment belongs at the trial midpoint position. Using the initial position gives a different velocity change.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'As the step size tends to zero from above, which behavior singles out the physically continuous solution of the implicit equation?',
      options: [
        {text: 'Its value approaches the original value of one.', feedback: 'Over a vanishing time interval the finite starting rate produces a vanishing state change. This gives a branch test before solving the quadratic.'},
        {text: 'Its value must approach zero.', feedback: 'The derivative is negative, but finite at the start. Reaching zero in an arbitrarily short time would require a discontinuity here.'},
        {text: 'Its magnitude grows without bound in the negative direction.', feedback: 'The other quadratic root can behave this way. It has no continuous connection to the initial state.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If you solved the implicit equation to machine precision without changing the time step, what uncertainty would remain?',
      options: [
        {text: 'Only the choice between roots.', feedback: 'The nonnegative branch already fixes the discrete solution. The finite time step still approximates the time history.'},
        {text: 'The time error due to using the end rate over the whole step.', feedback: 'A tight nonlinear solve enforces the discrete update. The continuous rate evolves during the interval.'},
        {text: 'None, since the underlying differential equation is first order.', feedback: 'The order of the derivative does not make a one-step approximation exact. Compare with an independently integrated trajectory.'},
      ],
      correct: 1,
    },
  },
  {
    week: '12', example: 2, after: 2,
    start: {
      prompt: 'Before assembling the finite differences, compare the interior temperature with the straight line through the end values. Where should it lie?',
      options: [
        {text: 'Below the line, because the second derivative is negative.', feedback: 'A negative second derivative makes the slope decrease. A curve with that property arches above its chord.'},
        {text: 'On the line, because the end temperatures are prescribed.', feedback: 'The end values fix the chord. A straight profile would require zero second derivative throughout the interval.'},
        {text: 'Above the line, because the profile is concave down.', feedback: 'The given curvature is negative everywhere. Subtracting the chord leaves a positive arch with zero values at both ends.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The nodes at 2 m and 3 m have the same temperature. With the stated differential equation, what does this imply about the last meter?',
      options: [
        {text: 'Temperature is constant for that entire meter.', feedback: 'Equal endpoint values allow interior variation. A flat segment would have zero curvature.'},
        {text: 'A higher temperature occurs somewhere between the nodes.', feedback: 'The secant is horizontal and the profile is strictly concave down. Its interior values must lie above that secant.'},
        {text: 'The last node has zero temperature gradient.', feedback: 'The average slope vanishes. A falling slope reaches zero inside the interval and is already negative at the last node.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'When checking an insulated pair with different capacities, which quantity should an update preserve if the capacities stay fixed?',
      options: [
        {text: 'The sum of the two temperatures.', feedback: 'Equal and opposite heat quantities generally lead to unequal temperature changes when the capacities differ.'},
        {text: 'The sum of capacity times temperature for both cells.', feedback: 'With constant capacities, the change of this sum measures the net energy change. An internal heat transfer should cancel out.'},
        {text: 'The sum of temperature divided by capacity.', feedback: 'Dividing converts a heat quantity into temperature change. To recover an energy balance from temperatures, multiply by capacity.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the program applies the heat loss to cell one, then recalculates the rate before adding energy to cell two. What error does that introduce over this second?',
      options: [
        {text: 'It adds 24 J to the pair.', feedback: 'After the first update the driving temperature difference is smaller. The recipient will get less energy than the donor lost.'},
        {text: 'It conserves total energy but changes the final temperatures.', feedback: 'Different face rates for the two cells transfer different amounts across the same boundary. The mismatch survives in the sum.'},
        {text: 'It removes 24 J from the pair.', feedback: 'The first cell loses 120 J and reaches 68 °C. The recomputed rate supplies only 96 J to the second cell. Reuse one transfer for both.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 3, after: 2,
    start: {
      prompt: 'At the given start, which direction should you inspect first when deciding whether a shared step length could make a coordinate overshoot?',
      options: [
        {text: 'The y direction, whose gradient changes more rapidly with displacement.', feedback: 'Its curvature is ten times larger. The same step length takes a much larger fraction of its distance to zero.'},
        {text: 'The x direction, whose slope is smaller.', feedback: 'A small slope gives a small displacement for the same step length. The steeper coordinate is more likely to cross zero.'},
        {text: 'Treat the two directions equally since the coordinates start equal.', feedback: 'Equal starting distances need different corrections because the cost weights those coordinates differently.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If you now try a fixed step length of 0.10, what happens over many iterations from (1, 1)?',
      options: [
        {text: 'Both coordinates approach zero with alternating signs.', feedback: 'The y multiplier has magnitude one at this step, so its sign can change without any decay.'},
        {text: 'The x coordinate decays, while y alternates between equal magnitudes.', feedback: 'The two multipliers are 0.8 and −1. Only the first removes error on repeated steps.'},
        {text: 'The larger initial drop in cost guarantees convergence.', feedback: 'Decreasing one coordinate can reduce the total cost even if the other component never approaches its minimizer.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
