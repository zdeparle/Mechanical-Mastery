import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'At the closest setting, what must be true of the difference between the request and the stage motion?',
      options: [
        {text: 'It has zero component along the guide', feedback: 'Any residual along the guide could be reduced by another move in that direction.'},
        {text: 'It is parallel to the guide', feedback: 'Such an error could be removed entirely by moving along the guide.'},
        {text: 'It has zero component along the request', feedback: 'The available adjustment follows the guide. There is no general freedom to adjust along the request.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If a second model uses direction (2, 4, 4), what happens to the coefficient t for the same optimum?',
      options: [
        {text: 'It doubles', feedback: 'That would multiply both factors of the displacement by two.'},
        {text: 'It remains 1 mm', feedback: 'The stage has the same line of travel, but each unit of the new coefficient now moves twice as far.'},
        {text: 'It falls to 0.5 mm', feedback: 'Doubling the direction vector and halving its coefficient leaves the physical motion unchanged.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 1, after: 1,
    start: {
      prompt: 'Move the reference point along the same shaft while keeping the handle and force fixed. How should the signed shaft torque respond?',
      options: [
        {text: 'It scales with the new distance to the handle', feedback: 'Distance along the shaft does not increase the lever arm about that axis.'},
        {text: 'It reverses when the reference passes the handle’s axial station', feedback: 'That change can reverse a transverse contribution to the moment, but leaves the axial projection intact.'},
        {text: 'It stays fixed', feedback: 'The added offset is axial. Its cross product with the force is perpendicular to the shaft.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A worksheet reports 125 N·m by dotting the moment with (0, 3, 4). What quality check catches the problem?',
      options: [
        {text: 'The x component must also contribute', feedback: 'The shaft has zero x component, so its projection gives zero weight to the x moment.'},
        {text: 'A component cannot exceed the full moment magnitude', feedback: 'Here the full moment is about 31 N·m. The direction used in that dot product has length five.'},
        {text: 'The positive answer contradicts the negative x moment', feedback: 'The sign depends on the components along the shaft, both of which contribute positively.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 3, after: 2,
    start: {
      prompt: 'A second controller traces this same curve at twice the original rate. Compare corresponding positions. Which quantity is unchanged?',
      options: [
        {text: 'Normal acceleration', feedback: 'Faster traversal requires more normal acceleration, proportional to speed squared at fixed curvature.'},
        {text: 'Curvature', feedback: 'Curvature measures the change in tangent direction per meter traveled.'},
        {text: 'Speed', feedback: 'It takes half the time to travel the same short segment, so speed doubles.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which independent check on the two acceleration components uses the original vector (0, 2, 6)?',
      options: [
        {text: 'Their squares should sum to 40 m²/s⁴', feedback: 'Tangential and normal directions are orthogonal, so the squares recover the squared acceleration magnitude.'},
        {text: 'Their sum should be 8 m/s²', feedback: 'The sum of the Cartesian components changes under a rotation of axes.'},
        {text: 'Their product should equal 22 m²/s³', feedback: 'That number is velocity dotted with acceleration. Multiplying two accelerations would also give different time units.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 1, after: 1,
    start: {
      prompt: 'A colleague samples approaching points only on the two coordinate axes. What can two agreeing traces establish?',
      options: [
        {text: 'Every straight approach gives their value', feedback: 'The axes check just two directions. Other lines still need an argument.'},
        {text: 'The only possible common limit is their value', feedback: 'If a limit exists, it must agree with both traces. Other approaches could still disagree.'},
        {text: 'Both denominator terms vanish at the same rate', feedback: 'One term is identically zero on each axis and the other is positive away from the origin.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Why might slopes that change with x uncover a problem even though every fixed slope passed?',
      options: [
        {text: 'A changing slope always yields a larger function value', feedback: 'Some curved paths still give zero in the limit. The relative powers of x and y matter.'},
        {text: 'The straight-line argument omitted all negative slopes', feedback: 'The reduced expression covers every fixed nonzero real slope.'},
        {text: 'The smallness required of x can depend on the chosen slope', feedback: 'In mx/(x² + m²), a slope tending to zero can make both denominator terms significant together.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 2, after: 2,
    start: {
      prompt: 'Why can the surface give a single smooth local height z near the specified point even though the equation contains z²?',
      options: [
        {text: 'The derivative with respect to z is nonzero there', feedback: 'The positive branch stays separated from the negative branch in a neighborhood of z = 1.'},
        {text: 'The surface is symmetric across z = 0', feedback: 'Symmetry produces two branches for many values of x and y. It cannot select one by itself.'},
        {text: 'Every surface normal has unit length', feedback: 'A gradient need not have length one. Its vertical component is the relevant test here.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The tangent estimate vanishes. If both input changes are halved, how should the small exact height error scale to leading order?',
      options: [
        {text: 'To half its current size', feedback: 'That would indicate a surviving first-order term along the chosen direction.'},
        {text: 'To zero exactly', feedback: 'The linear terms still cancel, but the squared input changes are both positive.'},
        {text: 'To one quarter its current size', feedback: 'The first surviving change in the equation comes from the sum of two squared increments.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'Before solving, evaluate the response at the feasible point (2, 0). What does this tell you about the maximum?',
      options: [
        {text: 'An upper bound of 6', feedback: 'A single trial cannot rule out larger values elsewhere on the ellipse.'},
        {text: 'The maximum is exactly 6', feedback: 'Moving a little toward positive y initially adds response while x changes only to second order.'},
        {text: 'A lower bound of 6', feedback: 'The best feasible setting cannot score less than a feasible trial.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Do you have to test the coordinate-axis crossings separately after writing these two multiplier equations?',
      options: [
        {text: 'No, either zero coordinate would contradict a nonzero objective derivative', feedback: 'The equations are valid there and already rule those points out as extrema on the smooth ellipse.'},
        {text: 'Yes, because the ellipse ends at those crossings', feedback: 'They are turning points of the coordinates along the curve, not endpoints of the curve.'},
        {text: 'Yes, because the constraint gradient vanishes there', feedback: 'One component vanishes, but the other remains nonzero at each crossing.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'Which bound on the integral follows before you choose a slicing direction?',
      options: [
        {text: 'Between e⁻¹ and 1', feedback: 'These are pointwise bounds. Integrating needs the area of the triangular support.'},
        {text: 'Between 1/(2e) and 1/2', feedback: 'The triangle has area one half and the integrand stays between e⁻¹ and 1.'},
        {text: 'Between 0 and 1/(2e)', feedback: 'The smallest possible height times the whole area belongs at the lower end of the estimate.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Imagine approximating a thin horizontal strip by a rectangle. Which part supplies a factor that can cancel the chain rule?',
      options: [
        {text: 'The strip’s length y', feedback: 'Across the strip the integrand is fixed, so integration in x supplies y, proportional to the derivative of y².'},
        {text: 'The strip’s thickness dy', feedback: 'The thickness supplies the integration differential but no extra power of y.'},
        {text: 'The remaining distance 1 − y', feedback: 'That length describes the other half of the square, where x is greater than y.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Take the polar inclination from +z. Which test point identifies the side of the cone to keep?',
      options: [
        {text: '(0, 0, 2) m lies inside', feedback: 'The point is inside the ball and its height exceeds its zero cylindrical radius.'},
        {text: '(2, 0, 0) m lies inside', feedback: 'This equatorial point sits below the cone at cylindrical radius 2 m.'},
        {text: '(0, 0, −2) m lies inside', feedback: 'The negative axis is outside the region above the upward-opening cone.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The allowed inclination spans half of the upper hemisphere’s angle range. How much of the upper hemisphere’s volume should you expect?',
      options: [
        {text: 'Exactly half', feedback: 'Equal inclination intervals correspond to unequal solid angles.'},
        {text: 'Less than half', feedback: 'The sin φ factor gives the near-axis intervals less weight than the intervals near the equator.'},
        {text: 'More than half', feedback: 'Every ray ends at the same spherical radius, so no extra radial reach offsets the smaller angular weight.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 2, after: 2,
    start: {
      prompt: 'Why does the restriction to the first quadrant matter for the new coordinates?',
      options: [
        {text: 'It forces u and v to vary together', feedback: 'The given bounds leave every point of the parameter rectangle available.'},
        {text: 'It avoids all points where xy is constant', feedback: 'The region includes many arcs of constant xy. These become coordinate lines.'},
        {text: 'It excludes a second point with both original signs reversed', feedback: 'Changing both signs preserves both the product and the ratio.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'At fixed u, compare equal small parameter rectangles near v = 2 and v = 4. Which has the larger physical area to first order?',
      options: [
        {text: 'The rectangle near v = 4, by a factor of two', feedback: 'The forward determinant doubles there, so the inverse area scale shrinks.'},
        {text: 'The rectangle near v = 2, by a factor of two', feedback: 'Each parameter area must be divided by the local forward determinant 2v.'},
        {text: 'They have equal physical area', feedback: 'Equal parameter areas would suffice for a constant Jacobian. Here it changes with v.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'Before calculating, which change is certain when you remove the offset disk?',
      options: [
        {text: 'The remaining mass center moves toward positive x', feedback: 'The removed material was on the positive side. Its first moment leaves with it.'},
        {text: 'The remaining spin inertia about the original axis decreases', feedback: 'Every removed mass element contributes a nonnegative squared distance, and this hole removes mass away from the axis.'},
        {text: 'The original-axis inertia falls by exactly the mass fraction', feedback: 'That requires the removed material to have the same mean squared radius as the whole disk.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Replace the circular hole by a point of missing mass at its center. How would that affect the two predictions?',
      options: [
        {text: 'Both predictions remain exact', feedback: 'The point preserves the first moment but loses the spread of mass across the hole.'},
        {text: 'The mass center changes and the spin inertia stays exact', feedback: 'Collapsing the hole preserves its mean position while altering its mean squared distance.'},
        {text: 'The mass center stays exact and the remaining inertia is overestimated', feedback: 'The point model subtracts too little inertia because it omits the hole’s own centroidal term.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'As a check, choose a path first horizontal from (0, 1) and then vertical to (2, 3). Which components contribute directly to the work?',
      options: [
        {text: 'The first component on the first leg and the second on the second leg', feedback: 'The differential displacement has just one nonzero component on each leg.'},
        {text: 'The second component on the first leg and the first on the second leg', feedback: 'Those are transverse to their respective motions and would enter a normal flux calculation.'},
        {text: 'The field magnitude along both legs', feedback: 'This counts force perpendicular to the displacement as doing positive work.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Someone sets g(y) to a constant. Where can you expose the error most directly?',
      options: [
        {text: 'Along y = 0 moving horizontally', feedback: 'The x derivative agrees everywhere, even for the incomplete candidate.'},
        {text: 'By changing only the potential’s reference value', feedback: 'An added constant has no effect on the derivative mismatch.'},
        {text: 'Along x = 0 moving upward from y = 1', feedback: 'The candidate stays constant there, while the vertical field component is 2y and does positive work.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 3, after: 2,
    start: {
      prompt: 'For a small box aligned with the axes, why compare the x component on the two x faces at matching y and z?',
      options: [
        {text: 'Only that test determines the local rotation', feedback: 'Rotation uses changes in transverse components too.'},
        {text: 'The x component must be largest on these faces', feedback: 'The face orientation selects a normal component regardless of its magnitude.'},
        {text: 'Opposite face normals give the two readings opposite signs in the flux', feedback: 'Matching y and z isolates any change in normal flow along x.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'At (1, 2, 3), rotate a tiny positively oriented loop so that its unit normal points along +y. What circulation per area should you approach?',
      options: [
        {text: '−4', feedback: 'The signed density is the projection of curl on the loop normal, here −2 times the y coordinate.'},
        {text: '+3', feedback: 'That is the projection for a loop normal to +z.'},
        {text: 'Zero', feedback: 'Zero divergence constrains net flux through a closed surface. The loop probes local circulation.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'With k fixed, reverse only c. What change in side flux should you expect?',
      options: [
        {text: 'No change', feedback: 'Vertical motion follows a generator of the side wall and has zero outward normal component.'},
        {text: 'A sign reversal', feedback: 'Reversing the radial velocity would reverse this flux. The change here is axial.'},
        {text: 'An added flow proportional to the base area', feedback: 'An axial component crosses a cap. The requested surface excludes both caps.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Keep k positive and H fixed. What happens to side flux if R doubles?',
      options: [
        {text: 'It doubles', feedback: 'This counts the increase in side area alone.'},
        {text: 'It quadruples', feedback: 'Both the side area and the outward speed at the wall double.'},
        {text: 'It increases eightfold', feedback: 'Height stays fixed, and only one factor of radius enters the wall speed.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 3, after: 2,
    start: {
      prompt: 'Compare spheres at R and 2R. How does the flux through a fixed small area patch normal to the field change, using local flux density?',
      options: [
        {text: 'It halves', feedback: 'The numerator scales with distance, but the denominator scales with distance cubed.'},
        {text: 'It falls to one quarter', feedback: 'The radial component has inverse-square dependence. The patch area is being held fixed.'},
        {text: 'It stays the same', feedback: 'A patch that spans a fixed solid angle would grow in area. The stated comparison fixes physical area.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For the punctured ball, which direction is outward on the inner boundary?',
      options: [
        {text: 'Toward the origin', feedback: 'Leaving the retained shell through the inner face takes you into the removed ball.'},
        {text: 'Away from the origin', feedback: 'That is outward from the removed ball itself, which reverses the shell’s inner orientation.'},
        {text: 'Tangent to the small sphere', feedback: 'A tangent direction lies in the boundary and cannot define outward flux.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
