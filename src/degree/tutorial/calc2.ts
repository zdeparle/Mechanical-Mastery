import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 4, after: 2,
    start: {
      prompt: 'A joule delivered at 1 s still appears on the counter at 5 s. How can we count each joule exactly once when finding the mean arrival time?',
      options: [
        {text: 'Weight time by the counter reading.', feedback: 'That would count early energy repeatedly because cumulative readings keep it on the record.'},
        {text: 'Weight time by the increase in the counter.', feedback: 'Each increment counts only energy newly delivered over that small interval.'},
        {text: 'Weight time by the fraction still outstanding.', feedback: 'That fraction tracks energy yet to arrive. It does not count arrivals during this interval.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose a fixed 5 J is added to every counter reading. How should the two terms in the integration-by-parts numerator change?',
      options: [
        {text: 'Only the product at the end gains 30 J·s.', feedback: 'The offset persists under the whole six-second integral, so its area changes too.'},
        {text: 'Neither term changes because the slope is fixed.', feedback: 'The slope is unchanged, but both terms now contain the shifted cumulative reading.'},
        {text: 'The product and the subtracted area both gain 30 J·s.', feedback: 'The changes cancel. The total delivered energy in the denominator also stays fixed.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 4, after: 1,
    start: {
      prompt: 'Compare equal tiny angular intervals at θ = 0 and π/2. Which gets more time in a mean-square calculation?',
      options: [
        {text: 'The interval at π/2 gets three times as much.', feedback: 'At π/2 the timing cosine is −1. The shaft sweeps that interval more quickly.'},
        {text: 'Both intervals get the same time.', feedback: 'Equal angular steps imply equal times only for a uniform rotation rate.'},
        {text: 'The interval at zero gets three times as much.', feedback: 'The time weights are proportional to 1.5 and 0.5. Use the time spent before averaging.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The timing correction contains cos 2θ, whose mean is zero. Why might its product with cos² θ survive the integration?',
      options: [
        {text: 'Both factors contain the same doubled frequency.', feedback: 'Writing cos² θ as (1 + cos 2θ)/2 exposes a squared cosine with a positive average.'},
        {text: 'The integration covers an odd number of half-turns.', feedback: 'A full revolution contains two half-turns and two complete cycles of the doubled frequency.'},
        {text: 'The timing correction never changes sign.', feedback: 'The full time weight is positive. Its cosine correction alone changes sign twice per half-turn.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 4, after: 1,
    start: {
      prompt: 'Before integrating, what does the 100 mm/s estimate establish about travel time?',
      options: [
        {text: 'It gives a lower bound for the trip.', feedback: 'The center is the fastest point. Each off-center millimeter takes longer.'},
        {text: 'It gives an upper bound for the trip.', feedback: 'An upper time bound would come from using a speed no larger than any actual speed.'},
        {text: 'It gives the exact time by symmetry.', feedback: 'Opposite positions have equal speeds, but the slow portions on either side both add time.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The lower angle is negative. Why do the magnitudes of the two gate angles add in elapsed time?',
      options: [
        {text: 'The slider reverses at the origin.', feedback: 'Its speed remains positive. Only the sign of position changes.'},
        {text: 'The chosen angle increases through zero.', feedback: 'Upper minus lower subtracts a negative angle, counting both sides of the pass.'},
        {text: 'The cosine changes sign at the center.', feedback: 'Cosine stays positive across this branch, including at the center.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 2,
    start: {
      prompt: 'Suppose someone tries only a constant over each of x, x² and x² + 1. What obstruction appears after clearing denominators?',
      options: [
        {text: 'No term could contribute a constant.', feedback: 'A constant over x² becomes a multiple of x² + 1, which supplies the needed constant.'},
        {text: 'The original denominator would have an extra power of x.', feedback: 'All three proposed denominators divide x²(x² + 1), so clearing them is possible.'},
        {text: 'Making the linear term would also create an unwanted cubic.', feedback: 'Only the 1/x part supplies x. Its x³ partner needs another source of cubic terms for cancellation.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For the numerator −x + 1 over x² + 1, how will its two pieces compete in the definite integral?',
      options: [
        {text: 'The constant contribution is larger.', feedback: 'Beyond the lower endpoint the magnitude of −x is greater than one and the denominator is common.'},
        {text: 'The negative contribution has larger magnitude.', feedback: 'The numerator vanishes at x = 1 then stays negative through x = 2. This checks the sign of that part.'},
        {text: 'They cancel because the lower endpoint is a zero.', feedback: 'One endpoint has zero value. The rest of the integration interval lies entirely on one side of that zero.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 4, after: 2,
    start: {
      prompt: 'Which local comparison helps decide whether the missing sample at zero destroys the energy calculation?',
      options: [
        {text: 'Compare the pulse with a constant upper bound.', feedback: 'The power increases without bound as time approaches zero, so no finite constant can dominate it there.'},
        {text: 'Compare from above with a multiple of 1/√t.', feedback: 'The exponential never exceeds one. The integral of t⁻¹ᐟ² is finite at zero.'},
        {text: 'Compare from above with a multiple of 1/t.', feedback: 'That larger comparison has infinite area at zero. It cannot certify a finite pulse area.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which test is exactly equivalent to capturing at least 99% of the total pulse energy?',
      options: [
        {text: 'The omitted integral is at most 0.48 J.', feedback: 'The allowed tail is one percent of 48 J. Its area has the same units as total energy.'},
        {text: 'The current power is at most 0.48 W.', feedback: 'Power is instantaneous. The energy still coming depends on how long the remaining pulse lasts.'},
        {text: 'The mean recorded power is at most 0.48 W.', feedback: 'A small time average can result from extending the record. It does not express the requested fraction.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 4, after: 1,
    start: {
      prompt: 'Consider strips at x = +0.6 and −0.6 cm. What feature decides whether their swept material overlaps?',
      options: [
        {text: 'The common radius and shared vertical range.', feedback: 'A full turn puts both at the same distance from the axis. Material at shared heights occupies the same space.'},
        {text: 'The opposite signs of their x coordinates.', feedback: 'The initial sides differ, but after a full rotation each strip visits both sides.'},
        {text: 'The difference in heights alone.', feedback: 'Unequal heights can still overlap. Check their vertical intervals as well as their distance to the axis.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the entire negative-x portion were removed before rotation, what would happen to the solid?',
      options: [
        {text: 'An empty core of radius 1 cm would appear.', feedback: 'The positive side already contains every radius from zero to one.'},
        {text: 'The outer radius would fall from 2 to 1 cm.', feedback: 'The largest radius comes from the positive endpoint, which remains.'},
        {text: 'Its occupied volume would stay the same.', feedback: 'For each removed radius the right strip already sweeps every height supplied by the left strip.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'If both the dry back face and the free surface see the same rise in atmospheric pressure, how does the net panel load change?',
      options: [
        {text: 'It rises in proportion to the atmospheric increase.', feedback: 'The back face also receives this extra pressure. Net load depends on the difference.'},
        {text: 'It decreases because the dry side pushes harder.', feedback: 'The liquid transmits the same increase to the wet side at every depth.'},
        {text: 'It stays fixed at the same water depths.', feedback: 'Equal additions on both sides cancel strip by strip, leaving the hydrostatic contribution.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Two equal strips are centered at depths 1.5 and 2.5 m. In the thin-strip limit, what is the ratio of their opening moments, deeper over shallower?',
      options: [
        {text: '5/3', feedback: 'This is the pressure ratio alone. The deeper strip also acts farther from the hinge.'},
        {text: '5', feedback: 'Multiply the 5/3 pressure ratio by the 3-to-1 ratio of distances from the top edge.'},
        {text: '25/9', feedback: 'Squaring the depth ratio would place the hinge at the water surface rather than at the panel’s top.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'At a self-crossing, how should a plotting program organize the tangent calculation?',
      options: [
        {text: 'Average the incoming and outgoing slopes at that point.', feedback: 'The same coordinate can occur on two separate passes. An average need not describe either pass.'},
        {text: 'Keep a separate tangent calculation for every parameter visit.', feedback: 'The parameter fixes the direction of motion on that pass. Solve for all visits before comparing directions.'},
        {text: 'Select the visit with the largest speed.', feedback: 'A slower regular crossing still has a tangent. Speed alone does not select a unique branch.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For nearby points with x ≠ 0 the secant slope from the origin is y/x = u. What happens on the earlier pass through the origin as u increases?',
      options: [
        {text: 'It approaches zero because both coordinates vanish.', feedback: 'Their ratio can have a nonzero limit. Follow the parameter value on the earlier branch.'},
        {text: 'It approaches +1 because y² has a positive square root.', feedback: 'Taking only the positive root loses a branch. The earlier zero of x occurs at a negative u.'},
        {text: 'It approaches −1 because that visit has u near −1.', feedback: 'The identity y = ux holds on both sides of that visit, so the secant slopes approach the same negative value.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 4, after: 1,
    start: {
      prompt: 'How should the probe’s distance to the directrix be measured on the specified branch?',
      options: [
        {text: 'Take the horizontal gap 16 − x.', feedback: 'The shortest line to the vertical directrix is horizontal. On this branch the point lies to its left.'},
        {text: 'Take the radial gap 16 − r.', feedback: 'Radius measures distance along the ray. On an oblique ray this distance is not the horizontal gap to the directrix.'},
        {text: 'Take the distance to the point (16, 0).', feedback: 'That fixes one point on the line. The nearest point generally has the same y as the probe.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'As θ rises from zero, which event must occur before the positive-radius formula reaches its first pole?',
      options: [
        {text: 'The numerator of r falls to zero.', feedback: 'The numerator is the fixed length 24 mm. All angular variation is in the denominator.'},
        {text: 'The denominator falls through 0.4.', feedback: 'It starts at 2.5 and drops continuously toward zero. At 0.4 the radius already reaches the 60 mm limit.'},
        {text: 'The probe crosses to the right of the directrix.', feedback: 'On the positive branch the focus relation requires x < 16. The denominator can vanish without crossing that line.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'After a logger has counted N pulses, what is the first energy it has yet to include?',
      options: [
        {text: '12(0.6)ᴺ⁻¹ J', feedback: 'That exponent belongs to the Nth pulse, which the logger already counted.'},
        {text: '12(0.6)ᴺ⁺¹ J', feedback: 'Starting from exponent zero, this skips the first missing pulse and begins one too late.'},
        {text: '12(0.6)ᴺ J', feedback: 'The first pulse has no reduction. Reaching pulse N + 1 takes exactly N reductions.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A technician stops whenever the next pulse alone is below 0.10 J. Why could this stop too soon?',
      options: [
        {text: 'The complete tail is 2.5 times that pulse.', feedback: 'The first missing pulse is followed by a geometric train with the same ratio. Its sum multiplies that first term by 1/(1 − 0.6).'},
        {text: 'The complete tail is 0.6 times that pulse.', feedback: 'The factor 0.6 links neighbors. A positive tail already contains at least the first omitted term.'},
        {text: 'The complete tail has no finite upper bound.', feedback: 'The remaining pulses shrink geometrically with ratio below one, so their total is finite.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 4, after: 2,
    start: {
      prompt: 'For a positive decreasing correction curve, which unit interval has area at least as large as the first omitted term at n = N + 1?',
      options: [
        {text: 'From N + 1 to N + 2', feedback: 'Here the curve lies below its value at the left endpoint. That rectangle supplies an upper estimate for the area.'},
        {text: 'From N to N + 1', feedback: 'The omitted term is the right-endpoint height. Every earlier point on this strip is at least that high.'},
        {text: 'From N + 0.5 to N + 1.5 by monotonicity alone', feedback: 'One half lies above the midpoint value and the other below. Decrease alone gives no comparison for their sum.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'At 15 retained terms the upper bound exceeds the allowance. Which conclusion is justified so far?',
      options: [
        {text: 'The actual omitted sum must exceed 0.50 nm.', feedback: 'An upper bound above the limit permits a smaller true value. A lower bound would be needed to establish excess.'},
        {text: 'The bound should be rounded down to 0.50 nm.', feedback: 'Rounding away the excess would remove the guarantee. Keep the comparison at full precision.'},
        {text: 'An exact tail calculation could still certify 15 terms.', feedback: 'The rectangles need not fill their bounding strips. Investigate cancellation in the discrete sum before rejecting 15.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 4, after: 2,
    start: {
      prompt: 'Which comparison of finite records stays faithful to how the second program actually processes terms?',
      options: [
        {text: 'Count positive and negative entries separately at complete blocks.', feedback: 'Each block contains two odd reciprocals and one negative even reciprocal. Their largest indices advance at different rates.'},
        {text: 'Use the first three ordinary terms for every three entries processed.', feedback: 'The first rearranged block uses the same terms as the first three ordinary entries. Later blocks need a new check of the indices.'},
        {text: 'Treat each block as a copy of the first scaled by a common ratio.', feedback: 'The odd and even denominators grow by addition. Their reciprocals do not shrink by a fixed common factor.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'After m complete blocks, which harmonic sum represents just the positive entries of the second program?',
      options: [
        {text: 'H₂ₘ − ½Hₘ', feedback: 'That keeps only the first m odd reciprocals. Each of the m blocks consumes two positives.'},
        {text: 'H₄ₘ − H₂ₘ', feedback: 'This removes the lower half of the index range, including many required odd terms, and leaves some even ones.'},
        {text: 'H₄ₘ − ½H₂ₘ', feedback: 'The first 4m denominators contain 2m odd and 2m even terms. The even subtotal is half of H₂ₘ.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 4, after: 2,
    start: {
      prompt: 'Which pair of values must a candidate response match at the origin before higher coefficients matter?',
      options: [
        {text: 'A zero value and a zero slope.', feedback: 'The product zy vanishes there, but the constant forcing in the slope equation remains.'},
        {text: 'A zero value and unit slope.', feedback: 'Insert z = 0 into both conditions. The prescribed initial value fixes the intercept and the rule fixes the first derivative.'},
        {text: 'A unit value and a zero slope.', feedback: 'The unit constant belongs to the derivative equation. The sensor output itself starts at zero.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'At z = 0.5 the omitted terms shown by this recurrence all have positive sign. How could the first omitted term help certify a small total error?',
      options: [
        {text: 'Bound all later term ratios by a number below one.', feedback: 'A decreasing ratio permits an upper geometric sum beginning with the first unretained term.'},
        {text: 'Use it as an upper bound on the entire tail.', feedback: 'Every later term adds to it. The first omission alone is a lower bound for this positive tail.'},
        {text: 'Double it because only odd powers appear.', feedback: 'The spacing of exponents does not by itself control their magnitudes. A ratio estimate is needed to justify a multiplier.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 4, after: 1,
    start: {
      prompt: 'If a proposed cubic error ceiling is larger than the allowance, what would establish that the cubic actually fails?',
      options: [
        {text: 'An even larger upper bound valid across the interval.', feedback: 'A larger ceiling still allows a small actual error. It cannot produce a counterexample.'},
        {text: 'A positive error at one test input.', feedback: 'A nonzero error can remain within the stated tolerance. Its magnitude matters.'},
        {text: 'A lower bound above tolerance at one allowed input.', feedback: 'One confirmed violation disproves a guarantee over the entire interval.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Each omitted power is nonnegative for these extensions. At which input does the first omitted term give its strongest lower bound?',
      options: [
        {text: 'At zero, where the expansion is centered.', feedback: 'Every positive power vanishes at the expansion center. This gives no evidence against the cubic.'},
        {text: 'At 0.06, where the fourth power is largest.', feedback: 'The fourth-power coefficient is positive. Increasing the nonnegative input makes this contribution larger.'},
        {text: 'At 0.03, halfway across the fitted range.', feedback: 'A midpoint can be useful for sampling, but the fourth power continues to increase up to the endpoint.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
