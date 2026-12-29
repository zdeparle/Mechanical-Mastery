import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'If only the last sensor changes by +0.1 m/s, can three signed components reproduce the revised readings exactly?',
      options: [
        {text: 'Yes, increase z by 0.1 m/s', feedback: 'That also changes x − z unless x moves, which creates a new conflict in x + y.'},
        {text: 'Yes, the three sensors determine three unknowns', feedback: 'Counting equations misses the dependence among their left sides.'},
        {text: 'No, the last two readings must sum to the first', feedback: 'The z terms cancel in the sum. The revised sum would be 6.1 m/s.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which extra reading would distinguish two different values of t in the original solution family?',
      options: [
        {text: 'x + z', feedback: 'This sum becomes 2 + 2t and changes with t.'},
        {text: 'x − z', feedback: 'This equals 2 m/s throughout the family.'},
        {text: 'x + 2y + z', feedback: 'The t terms cancel, leaving 10 m/s for every member.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'Which geometric fact determines whether every force in the plane is attainable with signed commands?',
      options: [
        {text: 'The directions are not parallel', feedback: 'Each adds a force direction that the other alone cannot supply.'},
        {text: 'Both directions have the same horizontal component', feedback: 'Matching one component would also hold for identical directions.'},
        {text: 'The second direction has greater magnitude', feedback: 'Longer and shorter vectors can still lie on the same line.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A redesign reverses just the first cable, giving (−1, 0) N per unit command. Can the original target be reached by pulling?',
      options: [
        {text: 'No, the vertical component still fixes the second command at 3', feedback: 'That sets the horizontal amount to cancel. The reversed first cable can now do so.'},
        {text: 'Yes, use 3 units on each', feedback: 'Their horizontal forces cancel and the second supplies all 3 N upward.'},
        {text: 'Yes, use only the second cable', feedback: 'That leaves an unwanted 3 N horizontal force.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'A technician checks both operation orders only on horizontal vectors. Why could the test miss a difference?',
      options: [
        {text: 'The stretch vanishes on horizontal vectors', feedback: 'A nonzero horizontal component is doubled by D.'},
        {text: 'The shear leaves every horizontal input horizontal and unchanged', feedback: 'The stretch also preserves that line, so the shear does nothing in either order on this test.'},
        {text: 'The shear rotates every horizontal input to vertical', feedback: 'S adds the vertical component to x. A horizontal input has no such component.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For which family of inputs is the horizontal discrepancy between DS and SD exactly +1, taking DS minus SD?',
      options: [
        {text: 'All inputs with x = 1', feedback: 'The two x coefficients match, so the x value cancels.'},
        {text: 'All inputs with x + y = 1', feedback: 'That fixes the sheared coordinate, but leaves the difference between the two routes variable.'},
        {text: 'All inputs with y = 1', feedback: 'Subtracting the two first rows gives (0, 1), which extracts y.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 2, after: 2,
    start: {
      prompt: 'In partial pivoting, which candidates compete to become the first pivot?',
      options: [
        {text: '2, 1 and 0 in column one', feedback: 'Row exchanges move one of these entries into the first diagonal position.'},
        {text: '2, 2 and 1 in row one', feedback: 'Searching across the row would require changing the unknown order to bring a new column forward.'},
        {text: '2, 1 and 3 on the diagonal', feedback: 'The third diagonal entry cannot enter the first column by a row swap.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Check PA = LU before solving. What would go wrong if the earlier 1/2 multiplier stayed in row two of L?',
      options: [
        {text: 'The last pivot of U would have to vanish', feedback: 'The triangular factor already has a nonzero last pivot. The problem is reconstruction.'},
        {text: 'Row two of LU would start with 1 instead of 0', feedback: 'Half the first row of U contributes 1 in column one, while the permuted second row came from the original third row.'},
        {text: 'The right side would need no permutation', feedback: 'A row swap in the matrix still changes which equation each right-side entry belongs to.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'Which simulated report is impossible for exact readings in the stated order?',
      options: [
        {text: '(3, −1, −2) K', feedback: 'The temperatures (3, 0, 1) in a common relative scale reproduce those differences.'},
        {text: '(−1, 0, 1) K', feedback: '(0, 1, 1) gives these differences. The last pair closes the loop.'},
        {text: '(1, 1, 1) K', feedback: 'A circuit of comparisons must return to its starting temperature. Three equal positive rises cannot do that.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which fourth measurement removes the invisible direction?',
      options: [
        {text: 'The mean of x, y and z', feedback: 'Adding a common shift changes that mean by the full shift.'},
        {text: 'The largest temperature minus the smallest', feedback: 'Common shifts preserve every temperature difference, including the range.'},
        {text: 'The difference x − z', feedback: 'This adds the first two outputs and stays unchanged under a common shift.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 1, after: 1,
    start: {
      prompt: 'Before solving for the new weights, how could you check that they are unique?',
      options: [
        {text: 'Check that both new vectors have positive x components', feedback: 'Two parallel vectors can both point to the right.'},
        {text: 'Check that their two-column determinant is nonzero', feedback: 'The two columns then provide independent directions in the plane.'},
        {text: 'Check that their lengths differ', feedback: 'Scaling a vector changes its length without adding an independent direction.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the second new basis vector doubles from (1, 1) to (2, 2). How must the weights change to leave the same displacement?',
      options: [
        {text: 'Both weights must halve', feedback: 'Only the second column has changed. Halving the first weight changes its horizontal contribution.'},
        {text: 'The first weight must double', feedback: 'That adds horizontal motion, while the change in vertical scale already dictates how to handle the second column.'},
        {text: 'Only the second weight must halve', feedback: 'A doubled column with half the weight contributes exactly the original vector.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 3, after: 1,
    start: {
      prompt: 'Which test input best exposes the greatest contraction by the diagonal map?',
      options: [
        {text: '(1, 0)', feedback: 'This isolates the largest gain.'},
        {text: '(1, 1)/√2', feedback: 'Its first component is heavily amplified, masking what happens in the second direction.'},
        {text: '(0, 1)', feedback: 'Only the small diagonal entry acts on this unit input.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'An output reading carries an additive error of 0.002 in its second component. What error appears there after applying the inverse diagonal map?',
      options: [
        {text: '0.000002', feedback: 'That applies the forward contraction a second time.'},
        {text: '2', feedback: 'Reconstruction divides by the small gain 0.001, magnifying the error.'},
        {text: '0.002', feedback: 'A unit determinant preserves area. It does not preserve distances along this axis.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Which displacement from the target to a candidate slider position must be present at every setting?',
      options: [
        {text: 'A vertical component of +1 mm', feedback: 'The slider remains at y = 5 mm while the target is at y = 4 mm.'},
        {text: 'A horizontal component of −6 mm', feedback: 'That is true at the start. Travel changes the horizontal separation.'},
        {text: 'A vertical component of −1 mm', feedback: 'That uses the direction from slider to target. The requested vector runs the other way.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the stop were extended to 7 mm of travel, where would the optimum fall?',
      options: [
        {text: 'At 7 mm because the target x coordinate is 8 mm', feedback: 'The stage already starts at x = 2 mm. At travel 7 mm it overshoots the target’s x coordinate.'},
        {text: 'At 5 mm to share the error between axes', feedback: 'The vertical gap cannot be reduced by keeping a horizontal error.'},
        {text: 'At 6 mm because the residual is then purely vertical', feedback: 'The free projection would now lie inside the allowed interval.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 1, after: 2,
    start: {
      prompt: 'Why should fitting a free intercept force the signed output residuals to sum to zero?',
      options: [
        {text: 'It forces the line through the zero-load reading', feedback: 'A fitted intercept need not equal the observation at zero.'},
        {text: 'A common vertical shift could otherwise reduce the squared error', feedback: 'Changing the intercept shifts all predictions equally. A nonzero mean residual leaves a useful shift available.'},
        {text: 'The fit must give two positive and two negative residuals', feedback: 'Unequal counts can still balance in magnitude. The necessary condition concerns the sum.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If all measured outputs rise by 1 mV, what happens to the fitted line?',
      options: [
        {text: 'The offset rises by 1 mV and the gain stays fixed', feedback: 'The centered load column sums to zero, so its inner product with a constant shift is zero.'},
        {text: 'The gain rises by 1 mV/kN and the offset stays fixed', feedback: 'A gain change would move the largest load reading more than the zero-load reading.'},
        {text: 'The offset and gain both rise', feedback: 'Increasing both introduces a load-dependent shift despite a common output correction.'},
      ],
      correct: 0,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'Which test distinguishes the two matrices even though their characteristic polynomials match?',
      options: [
        {text: 'Compare the sum of their eigenvalues', feedback: 'Both have trace 6.'},
        {text: 'Compare the signed area factors', feedback: 'Both determinants are 9.'},
        {text: 'Apply each to a vertical unit vector', feedback: 'The off-diagonal entry of B contributes to the horizontal output on that input.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which test alone proves that a nonzero direction v is an eigenvector of B here?',
      options: [
        {text: 'Bv − 3v must vanish with v nonzero', feedback: 'The only possible eigenvalue is 3, so the difference must vanish component by component.'},
        {text: 'Bv must have length three times the length of v', feedback: 'Matching lengths alone does not establish parallelism. B maps (1, −3) to (−3, −9), for example.'},
        {text: 'Bv − 3v must be perpendicular to v', feedback: 'An extra transverse component could remain. A vertical input gives exactly that problem.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'How can the first error component become nonzero if it starts at zero?',
      options: [
        {text: 'The current second error feeds the next first error', feedback: 'The top row includes a coupling term, even when its own input component vanishes.'},
        {text: 'The first diagonal entry supplies a constant 0.8', feedback: 'That coefficient multiplies the current first error, which is initially zero.'},
        {text: 'The first error must stay zero in a triangular system', feedback: 'The zero below the diagonal isolates the second update. The first still receives both inputs.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The first component has grown twice. What can the next update test?',
      options: [
        {text: 'Whether the second component changes sign', feedback: 'The lower row halves its current positive value, preserving its sign.'},
        {text: 'Whether the shrinking contribution from the second component still outweighs loss in the first', feedback: 'At step two the feed is 6 × 0.25 while the loss is 0.2 × 7.8. The growth is about to reverse.'},
        {text: 'Whether all subsequent values must be below one', feedback: 'A single extra step cannot bound all future states, and the current first component is still large.'},
      ],
      correct: 1,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Keep the magnitudes of two nonzero displacement components fixed. Which signs give lower strain energy?',
      options: [
        {text: 'Opposite signs', feedback: 'Their product is negative, giving a positive contribution from the negative off-diagonal entries.'},
        {text: 'Matching signs', feedback: 'The two coupling terms then subtract from the diagonal energy.'},
        {text: 'Signs cannot change a quadratic energy', feedback: 'Reversing both signs leaves it unchanged. Reversing only one changes the cross term.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which candidate actually belongs to the requested 2 mm displacement set?',
      options: [
        {text: '(2, 2) mm', feedback: 'The pair has length 2√2 mm, even though each entry is 2 mm.'},
        {text: '(1, −1) mm', feedback: 'This indicates a stiff direction, but its length is only √2 mm.'},
        {text: '(√2, −√2) mm', feedback: 'Its squared components add to 4 mm² and it follows the stiffer mode.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'Which adjustment to any candidate command pair leaves the measured total unchanged?',
      options: [
        {text: 'Decrease the first by 2 and increase the second by 1', feedback: 'The output changes by −2 + 2 × 1 = 0.'},
        {text: 'Increase the first by 1 and decrease the second by 2', feedback: 'The gain on the second actuator makes this a net change of −3.'},
        {text: 'Decrease both by 1', feedback: 'The two contributions have the same sign and add to a decrease of 3.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'How could you challenge the candidate (2, 4) without changing the output?',
      options: [
        {text: 'Scale both entries by 0.9', feedback: 'The total falls from 10 to 9.'},
        {text: 'Transfer one unit directly from the second actuator to the first', feedback: 'This loses two output units and adds only one back.'},
        {text: 'Test adjustments perpendicular to (1, 2)', feedback: 'All such adjustments have zero effect on output. Their dot product with the candidate also vanishes, so each nonzero adjustment increases squared norm.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 3, after: 2,
    start: {
      prompt: 'Why should this freely sliding pair have a zero-frequency mode?',
      options: [
        {text: 'The masses are unequal', feedback: 'Equal free masses would also share a translation mode.'},
        {text: 'The axial spring has no stiffness in compression', feedback: 'The linear spring model resists either sign of relative displacement.'},
        {text: 'Equal displacements do not change the spring length', feedback: 'The whole pair can translate together without a restoring force.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'In the oscillatory mode, which relation between slider amplitudes a and b keeps the center of mass fixed?',
      options: [
        {text: 'a + b = 0', feedback: 'Opposite equal amplitudes would work for equal masses. The heavier slider here would dominate the motion of the center.'},
        {text: '2a + 3b = 0', feedback: 'The two mass-weighted displacements must cancel when only internal spring forces act.'},
        {text: '3a + 2b = 0', feedback: 'The coefficients must belong to the sliders whose amplitudes they weight. This swaps the masses.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
