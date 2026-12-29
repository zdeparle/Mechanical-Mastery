import figures from '../figures/numerical/05'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Newton, secant and nonlinear systems',

  question:
    'Two link lengths determine a joint location above or below a base. How can a solver converge to a mathematically correct joint position that belongs to the wrong assembly?',
  goals: [
    'Derive Newton and secant updates and identify the assumptions behind fast local convergence.',
    'Protect a bracket against an unsafe trial and distinguish step size from residual size.',
    'Assemble a Jacobian, solve one coupled correction and check a geometric branch constraint.',
  ],
  needs: [
    'Use tangent lines and partial derivatives to linearize equations.',
    'Solve a small linear system with a pivot check.',
    'Construct and update a sign-changing bracket on a continuous domain.',
  ],
  sections: [
    {
      title: 'Use a local linear model to propose the next state',
      steps: [
        {
          text: 'At an estimate xₖ replace the residual by its first-order Taylor approximation f(xₖ) + f′(xₖ)δ. Solve the linearized balance for a correction and add it to the current estimate.',
          math: String.raw`\delta_k=-\frac{f(x_k)}{f'(x_k)},\qquad x_{k+1}=x_k+\delta_k`,
        },
        {
          text: 'Near a simple root with nonzero derivative and a bounded continuous second derivative, sufficiently close Newton starts give at least quadratic local convergence. The leading error term scales as the square of the old error. Far from that neighborhood the tangent can cross the axis almost anywhere.',
        },
        {
          text: 'At a multiple root the derivative vanishes. For f(x) = (x − a)ᵐ with integer m > 1, the ordinary update multiplies the error by (m − 1)/m. Convergence is linear even with exact arithmetic.',
        },
        {
          text: 'A secant step estimates the derivative from the last two points. It needs only function values. Near a simple root, under suitable smoothness and starting conditions, it converges superlinearly. Nearly equal residuals can make the denominator unusable.',
          math: String.raw`x_{k+1}=x_k-f(x_k)\frac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}`,
        },
      ],
    },
    {
      title: 'Keep a safe route to convergence',
      steps: [
        {
          text: 'When a valid bracket is available, retain it. Reject a trial with a failed derivative evaluation, nonfinite value or a point outside the interval. A rule that accepts Newton only in the middle half of the bracket and otherwise uses the midpoint limits the worst-case retained width to three quarters.',
        },
        {
          text: 'Update the bracket by signs after evaluating the accepted point. Check an exact zero first. If a trial is rejected before evaluating its residual, the trial position alone does not identify a half to keep. Evaluate the fallback and use its sign.',
        },
        {
          text: 'Here the tangent trial near zero would leave the admissible interval. Predict the accepted value.',
          program: {
            source: `lo, hi = 0.0, 2.0
x = 0.1
trial = x - (x*x - 2)/(2*x)
margin = (hi - lo)/4
if not lo + margin <= trial <= hi - margin:
    trial = (lo + hi)/2
print(trial)`,
            output: '1.0',
            explain:
              'The raw Newton trial is 10.05. The central-region guard rejects it and selects the midpoint. A complete solver would evaluate the mismatch at that accepted point before updating the endpoints.',
          },
        },
        {
          text: 'A different rule is backtracking. Require an admissible trial and a smaller residual magnitude. For f(x) = x² − 8 on [1, 6], the current x = 1 has f = −7. The Newton correction is +3.5. The full trial lies inside the bracket but makes the mismatch larger.',
          math: String.raw`f(4.5)=12.25,\qquad f(1+0.5\cdot3.5)=-0.4375`,
        },
        {
          text: 'Retry from the same original point with half the correction. The second trial passes both tests. A production loop also needs a stopping rule for unsuccessful backtracking.',
        },
        {
          text: 'Specify both a residual tolerance in the balance units and a location requirement. A small step from aggressive damping or rounding can imitate convergence while leaving a large mismatch. A hard iteration limit and failure state keep those cases visible.',
        },
      ],
    },
    {
      title: 'Use one row for each mismatch',
      steps: [
        {
          text: 'For n equations in n unknowns, collect the residuals into F and their partial derivatives into J. Row i contains the gradient of the ith constraint. Solve a linear system at each iteration.',
          math: String.raw`J(x_k)\delta=-F(x_k),\qquad x_{k+1}=x_k+\alpha\delta,\qquad 0<\alpha\le1`,
        },
        {
          text: 'With a nonsingular Jacobian near a regular root and smooth equations, the full step α = 1 can recover Newton’s fast local convergence. Away from a root, backtracking lowers α until a scaled residual decreases sufficiently or a declared failure threshold is reached.',
        },
        {
          text: 'Scale mixed equations before comparing residual magnitudes. A length mismatch in millimeters and an angle mismatch in radians should be compared against their own tolerances. For a bar of target length L > 0 and computed length d, the residual d² − L² has units of area. Divide by d + L to recover the signed length mismatch d − L.',
        },
        {
          text: 'For a joint at position p and a fixed pivot at a, the gradient of squared distance with respect to joint position is 2(p − a). The Jacobian rows point along the bars. Parallel rows or a vanishing row leave at least one direction of joint motion undetected to first order. This can occur even when a nonlinear distance constraint still limits finite motion.',
        },
        {
          text: 'Enforce assembly constraints explicitly. A zero residual on a reflected joint, a negative physical thickness or a parallel kinematic branch can violate the original engineering problem.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare two ways to improve a square root',
      prompt:
        'For x² − 5 = 0 on the positive branch, compute the Newton trial from x = 2 and the secant trial using the points 2 and 3.',
      steps: [
        { text: 'At 2 the residual is −1 and derivative is 4. Newton gives 2 − (−1)/4 = 2.25.' },
        {
          text: 'The residual at 3 is 4. The secant slope is (4 + 1)/(3 − 2) = 5. Its crossing is 2 + 1/5 = 2.2.',
        },
        {
          text: 'Their residuals are +0.0625 and −0.16. Both points lie within the original bracket and together provide a smaller sign-changing interval.',
        },
      ],
      check:
        'The exact positive root is about 2.23607. Both trial points improve on their nearest starting endpoint.',
    },
    {
      title: 'A two-point cycle in Newton’s method',
      prompt:
        'Consider f(x) = x³ − 2x + 2. Start Newton’s method at zero. Does the iteration approach a root?',
      steps: [
        {
          text: 'At zero, f = 2 and f′ = −2, so the next point is 1. At 1 both residual and derivative equal 1, giving a next point of zero.',
        },
        {
          text: 'The iteration repeats the same two states. Neither has a zero residual. Yet f(−2) = −2 and f(−1) = 3 bracket a negative root.',
        },
      ],
      check:
        'The derivative is positive throughout [−2, −1], so that continuous bracket selects one unique negative root. A different start or bracket safeguard can recover it.',
    },
    {
      title: 'Correct two coupled balances',
      prompt:
        'Solve one Newton step for x² + y² = 10 and x − y = 2 from (2, 1), using dimensionless variables.',
      steps: [
        {
          text: 'The residual vector is (−5, −1). The gradients give the rows (4, 2) and (1, −1).',
          math: String.raw`4\delta_x+2\delta_y=5,\qquad \delta_x-\delta_y=1`,
        },
        {
          text: 'Substitution gives δₓ = 7/6 and δᵧ = 1/6. The next point is (19/6, 7/6). The linear constraint now holds exactly.',
        },
        {
          text: 'The quadratic residual is (19² + 7²)/36 − 10 = 25/18. The update reduces the mismatch but one Newton step does not solve the nonlinear equation exactly.',
        },
      ],
      check:
        'The exact solutions are (3, 1) and (−1, −3). A positive-coordinate requirement would select the first.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Next iterate',
      unit: '',
      value: 1.5,
      abs: 0.0005,
      slips: [{ value: 0.5, feedback: 'That is the correction. Add it to the starting value.' }],
      prompt: 'Use one ordinary Newton step for f(x) = x² − 2 from x₀ = 1. Find x₁.',
      hint: 'Evaluate the residual and derivative at the same starting point.',
      solution: [{ text: 'The residual is −1 and slope is 2. Thus x₁ = 1 − (−1)/2 = 1.5.' }],
      check: 'The new residual is 0.25, smaller in magnitude than the original one.',
    },
    {
      kind: 'choice',
      prompt:
        'A secant method has two distinct inputs but their computed residuals are exactly equal and nonzero. Which conclusion follows?',
      hint: 'Inspect the slope of the line joining the two residual samples.',
      options: [
        { text: 'Either input is a verified root.', feedback: 'Both residuals are stated to be nonzero.' },
        {
          text: 'This secant update is undefined.',
          feedback: 'The horizontal secant line cannot furnish a unique crossing with the axis.',
        },
        {
          text: 'The function has no roots on the real line.',
          feedback: 'Two equal outputs do not determine the rest of the function.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The secant formula divides by a residual difference. Use a bracketing fallback where valid, choose different data or report that the proposed update is unavailable.',
        },
      ],
      check: 'The function x² − 1 has equal values at ±2 and also has two real roots.',
    },
    {
      kind: 'number',
      label: 'Secant trial',
      unit: 'mm',
      value: 4.5,
      abs: 0.0005,
      slips: [
        {
          value: 5,
          feedback:
            'The midpoint is a bisection trial. The secant also uses the unequal endpoint force magnitudes.',
        },
      ],
      prompt:
        'A scalar force imbalance is −3 N at 3 mm and +5 N at 7 mm. Find the zero of the line through those two measurements.',
      hint: 'Compute the slope in N/mm and translate the −3 N mismatch into a positive displacement correction.',
      solution: [
        {
          text: 'The slope is (5 + 3)/(7 − 3) = 2 N/mm. Starting from 3 mm the correction is 3/2 = 1.5 mm, giving 4.5 mm.',
        },
      ],
      check: 'The crossing lies closer to the endpoint with smaller absolute residual.',
    },
    {
      kind: 'choice',
      prompt:
        'A linkage solver reports a tiny change in every coordinate after the step multiplier was reduced to 10⁻⁸. One link is still 4 mm too long against a 0.01 mm limit. What should the report say?',
      hint: 'Separate the applied step from the actual geometric residual.',
      options: [
        {
          text: 'Converged by the small update test.',
          feedback: 'A deliberately tiny multiplier suppresses change independently of the residual.',
        },
        {
          text: 'No feasible geometry can exist.',
          feedback: 'A failed trial is insufficient evidence of infeasibility.',
        },
        {
          text: 'The current point fails the geometry test.',
          feedback: 'The geometry still misses the specified limit. Check the Jacobian and branch or report the failed solve.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'A small accepted step with a large scaled residual signals stagnation or an ineffective correction. It does not certify the requested geometry.',
        },
      ],
      check: 'A valid final state must reproduce each required length within its stated tolerance.',
    },
    {
      kind: 'number',
      label: 'Remaining error ratio',
      unit: '',
      value: 0.75,
      abs: 0.0005,
      slips: [
        { value: 0.25, feedback: 'One quarter of the error is removed. The question asks how much remains.' },
      ],
      prompt:
        'For f(x) = (x − 3)⁴ and x ≠ 3, find the ratio of absolute error after one ordinary Newton update to absolute error before it.',
      hint: 'Cancel the common power in f/f′ before computing the new error.',
      solution: [{ text: 'The correction is −(x − 3)/4, leaving 3(x − 3)/4. The ratio is 0.75.' }],
      check: 'The ratio stays constant for this exact multiple root, showing linear convergence.',
    },
  ],
  assignment: {
    title: 'Select the upper assembly of a planar linkage',
    brief:
      'A joint connects by two rigid 5 cm bars to fixed pivots (0, 0) and (6, 0) cm. Its required y coordinate is positive. Solve with squared-distance residuals and start at (4, 3) cm. Each actual length must be within 0.001 cm of its target.',
    deliverables: [
      'Write both residuals and their Jacobian. Identify the starting states where the Jacobian is singular.',
      'Compute the first full Newton correction and continue until the actual length error satisfies the criterion.',
      'Find both exact assemblies geometrically. Check the selected branch and explain why a start on the base line is troublesome.',
    ],
    review: [
      {
        text: 'Use F₁ = x² + y² − 25 and F₂ = (x − 6)² + y² − 25 in cm². The Jacobian rows are (2x, 2y) and (2x − 12, 2y), with determinant 24y in numerical centimeter coordinates. It loses rank at y = 0.',
      },
      {
        text: 'The first residual is (0, −12) cm². Solving for the correction gives (−1, 4/3) cm, reaching (3, 13/3) cm. Once x = 3, subtracting the two rows of each Newton system gives δₓ = 0. The remaining equation is 2yδᵧ = 16 − y², so the next height is (y + 16/y)/2. The second height is about 4.01282 cm, leaving a length error of 0.01026 cm. This requires a third step, to about 4.0000205 cm.',
      },
      {
        text: 'At the third iterate the squared residual magnitude per equation is about 0.000164 cm². Divide by the sum of actual and target lengths to get about 0.0000164 cm of length error. Both links pass.',
      },
      {
        text: 'Subtract the exact equations to get x = 3 and then y = ±4. Only +4 satisfies the assembly condition. On the base line neither squared-distance derivative detects a vertical correction to first order.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Newton’s method',
      url: 'https://fncbook.com/python/newton/',
      lookFor: 'Check why quadratic convergence requires a simple root and a suitable initial value.',
    },
    {
      title: 'Driscoll & Braun · Interpolation-based methods',
      url: 'https://fncbook.com/python/secant/',
      lookFor: 'Track which pairs of points define successive secant slopes.',
    },
    {
      title: 'Driscoll & Braun · Newton for nonlinear systems',
      url: 'https://fncbook.com/python/newtonsys/',
      lookFor: 'Compare a scalar tangent step with a Jacobian correction for a vector residual.',
    },
  ],
} satisfies Week
