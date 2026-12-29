import figures from '../figures/numerical/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Boundary problems and mesh convergence',

  question:
    'Both ends of a heated bar have prescribed temperatures, but the starting slope is unknown. How can you solve the boundary problem and tell whether a reported peak temperature is accurate enough?',
  goals: [
    'Convert boundary conditions into a shooting residual or discrete equations.',
    'Assemble a tridiagonal finite-difference problem with correctly scaled source and boundary terms.',
    'Verify a numerical implementation against a manufactured solution and estimate mesh error.',
  ],
  needs: [
    'Solve a linear system and integrate an initial-value problem.',
    'Use a centered approximation to a second derivative and estimate an observed order.',
  ],
  onPaper: {
    after: 'Verify the equations, then the resolution',
    title: 'The midpoint of a discrete boundary problem',
    ask: 'Will the computed value at the midpoint lie above or below the exact solution? On the dimensionless interval 0 ≤ x ≤ 1, set u = x³(1 − x) and f = −u″. Impose zero endpoint values. Use centered second differences on an even number of equal panels of width h.',
    steps: [
      {
        text: 'Call the discrete negative second derivative A. Expanding the quartic at x ± h leaves the fourth-derivative term exactly. Here u⁽⁴⁾ = −24.',
        math: "Au=-u''-\\frac{h^2}{12}u^{(4)}=f+2h^2",
      },
      {
        text: 'Subtract the equations for the computed vector and the sampled exact solution. The residual becomes the forcing for a new boundary problem.',
        math: 'e=u_h-u,\\qquad Ae=f-(f+2h^2)=-2h^2',
      },
      {
        text: 'The quadratic x(1 − x) is zero at both endpoints and A maps it exactly to 2. Scale it to solve for the error. The midpoint falls below the exact value.',
        math: '\\begin{aligned}e(x_i)&=-h^2x_i(1-x_i)\\\\e(1/2)&=-h^2/4\\end{aligned}',
      },
    ],
    verify:
      'With two panels, the forcing f = 12x² − 6x vanishes at the only interior node. The discrete solution there is zero. The exact value is 1/16, giving the predicted error of −1/16.',
  },
  sections: [
    {
      title: 'Locate the missing information',
      steps: [
        {
          text: 'Two scalar conditions can close a second-order spatial equation even when only one is given at the left end. A specified value is a Dirichlet condition, a specified normal derivative is Neumann, and a linear combination is Robin.',
        },
        {
          text: 'For u″ = f(x,u,u′), suppose u(0) = A and u(L) = B. Guess a slope s at zero. Integrate the resulting initial-value problem and define a shooting residual from the endpoint miss.',
          math: String.raw`g(s)=u(L;s)-B,\qquad u(0;s)=A,\quad u'(0;s)=s`,
        },
        {
          text: 'Find a root using a bracket or a sensitivity-based method. Accuracy of g depends on the inner integration as well as the outer solve. For a linear problem the endpoint map is affine, so two distinct slopes with different endpoint values determine its root in exact arithmetic.',
        },
        {
          text: 'An exponentially growing solution can amplify initial slope and rounding errors over a long interval. Solving for all spatial values together avoids relying on one long initial-value integration. Ill-conditioning of the original boundary problem can still matter.',
        },
      ],
    },
    {
      title: 'Assemble a row for each interior point',
      steps: [
        {
          text: 'Consider −u″ = q(x) on a uniform grid xᵢ = ih with n subintervals and u₀ = A, uₙ = B. Approximate the second derivative by a centered difference. Multiplication by h² gives the interior equations below.',
          math: String.raw`-u_{i-1}+2u_i-u_{i+1}=h^2 q(x_i),\qquad 1\le i\le n-1`,
        },
        {
          text: 'Move each known endpoint term to the right with a positive sign. If there is just one interior point, both contributions enter the same row. Only the two adjacent unknowns and the point itself can appear in an interior row.',
        },
        {
          text: 'At the right end a prescribed outward derivative g can be imposed by (uₙ − uₙ₋₁)/h = g, a first-order approximation. For a smooth solution the three-point backward derivative is second order. At the left end the outward direction is negative x.',
          math: String.raw`\frac{3u_n-4u_{n-1}+u_{n-2}}{2h}\approx u'(L)`,
        },
        {
          text: 'A ghost point is an auxiliary value just beyond a boundary. At the left end let the specified outward derivative be g. The positive coordinate points into the domain, so the required coordinate derivative is −g. Use a centered difference about the boundary node.',
          math: String.raw`\frac{u_1-u_{-1}}{2h}=-g,\qquad u_{-1}=u_1+2hg`,
        },
        {
          text: 'For nodal temperatures with h = 0.05 m, g = 6 K/m and T₁ = 31 °C, the ghost value is 31.6 °C. Its role is to enforce the derivative. Substitute it into the boundary stencil and eliminate it. It does not represent an extra measurement.',
        },
        {
          text: 'For pure Neumann data on −u″ = q, integrate the entire equation. The outward derivatives are −u′(0) and +u′(L). Their sum is u′(L) − u′(0), the integral of u″. It must equal minus the integral of q. Even compatible derivatives leave an arbitrary additive constant. Specify a reference value or mean to fix it.',
        },
      ],
    },
    {
      title: 'Verify the equations, then the resolution',
      steps: [
        {
          text: 'Choose a smooth function with known values, differentiate it to construct the source, and compute matching boundary data. This manufactured solution tests the implemented signs, scales and boundary rows. Include terms beyond the stencil’s exact polynomial degree.',
        },
        {
          text: 'Predict the centered second-derivative error at x = 1 for x⁴. The exact derivative is 12. Which part of the Taylor series survives?',
          program: {
            source: `def error(h):
    d2 = ((1+h)**4 - 2 + (1-h)**4)/h**2
    return d2 - 12
print([error(h) for h in (.5, .25, .125)])`,
            output: '[0.5, 0.125, 0.03125]',
            explain:
              'The fourth derivative produces an exact truncation term 2h² here. Halving the spacing quarters that term.',
          },
        },
        {
          text: 'Check the linear residual in the discrete equations and compare the same physical quantity on at least three grids. Use coincident points or a controlled interpolation. If the quantity is a peak, search between samples as well. A mesh can reproduce all nodal values and still misplace the peak. For a single dominant error power with nonzero differences the apparent order is',
          math: String.raw`p_{\rm obs}=\log_2\left|\frac{Q_h-Q_{h/2}}{Q_{h/2}-Q_{h/4}}\right|`,
        },
        {
          text: 'For an observed second-order trend, let the change from the middle to the fine grid be +0.012 mm. If one leading term explains both results, a further correction of +0.004 mm reaches the projected limit. That is 4 μm. Test the model with a finer grid or an independent exact solution before treating the estimate as a limit on error.',
        },
        {
          text: 'Watch for changing signs, cancellation, boundary errors and insufficient algebraic solve accuracy. A tiny residual alone says little about the difference between the discrete and continuous solutions. A grid study also cannot establish whether a material law is physically valid.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recover the launch slope',
      prompt:
        'In dimensionless variables u″ = −6 on [0,2], with u(0) = 1 and u(2) = 5. Use shooting with trial slopes 0 and 10.',
      steps: [
        {
          text: 'The trial solution is u = 1 + sx − 3x², giving endpoint u(2) = 2s − 11. The two residuals are −16 and +4.',
        },
        {
          text: 'Linear interpolation to zero gives s = 0 + 10·16/20 = 8. The solution is u = 1 + 8x − 3x².',
        },
      ],
      check:
        'Substituting x = 2 gives 1 + 16 − 12 = 5. The slope changes by −12 over the span, consistent with the curvature.',
    },
    {
      title: 'Solve two unknown temperatures',
      prompt:
        'A bar from x = 0 to 3 m obeys −T″ = 4 K/m². End temperatures are 10 and 22 °C. Use a 1 m grid.',
      steps: [
        { text: 'The interior rows after incorporating endpoints are 2T₁ − T₂ = 14 and −T₁ + 2T₂ = 26.' },
        {
          text: 'Double the first equation and add the second to obtain 3T₁ = 54. Thus T₁ = 18 °C and T₂ = 22 °C.',
        },
        {
          text: 'The exact quadratic is 10 + 10x − 2x² with x in meters. The stencil reproduces its nodal values exactly.',
        },
      ],
      check:
        'Its maximum is 22.5 °C at 2.5 m. Reporting the largest sampled value would miss the true peak even with exact nodes.',
    },
    {
      title: 'Impose a convective end',
      prompt:
        'At a bar’s right end, −kT′ = H(T − T∞). Use k = 10 W/(m·K), H = 50 W/(m²·K), spacing 0.10 m, preceding value 80 °C and ambient 20 °C. Apply a first-order backward derivative.',
      steps: [
        { text: 'Substitution gives −100(Tₙ − 80) = 50(Tₙ − 20) in W/m². Rearranging gives 150Tₙ = 9000.' },
        {
          text: 'The surface estimate is 60 °C. The outward conductive flux and convection flux are both 2000 W/m².',
        },
      ],
      check:
        'The surface lies between the preceding node and ambient. A reversed normal sign could violate that check.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Midpoint temperature',
      unit: '°C',
      value: 36,
      abs: 0.005,
      slips: [
        {
          value: 30,
          feedback:
            'That is the straight line between the endpoints. Include the nonzero source on the right.',
        },
      ],
      prompt:
        'A 2 m bar has endpoints 20 and 40 °C and satisfies −T″ = 12 K/m². Use two equal subintervals and a centered second derivative to find the only unknown nodal temperature.',
      hint: 'Both known endpoint values contribute to the same interior equation.',
      solution: [{ text: 'The spacing is 1 m. The single row is 2T₁ = 20 + 40 + 12 = 72, so T₁ = 36 °C.' }],
      check: 'The positive source raises the midpoint above the 30 °C straight-line value.',
    },
    {
      kind: 'choice',
      prompt:
        'A steady equation −u″ = q uses only two prescribed end derivatives. The data satisfy the integral compatibility relation. Which extra information determines the additive constant?',
      hint: 'Consider the effect of replacing u by u + C.',
      options: [
        {
          text: 'A specified spatial mean of u.',
          feedback: 'The mean shifts by exactly the added constant and fixes the remaining freedom.',
        },
        {
          text: 'A second evaluation of the same derivative at the right end.',
          feedback: 'Any derivative of an added constant vanishes.',
        },
        {
          text: 'A finer grid using the same derivative conditions.',
          feedback: 'Grid resolution cannot select a missing physical reference.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'An imposed mean or one absolute reference value selects a member of the family. The derivative conditions alone describe only changes in the field.',
        },
      ],
      check: 'Changing the reference should leave every computed gradient unchanged.',
    },
    {
      kind: 'number',
      label: 'Slope',
      unit: '',
      value: 3,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback: 'Two is the change from the first slope to the root. Add the first trial slope.',
        },
      ],
      prompt:
        'For a linear dimensionless shooting problem, trial slope 1 gives endpoint residual −6 and trial slope 5 gives +6. Assuming the endpoint residual is affine in slope, find the required initial slope.',
      hint: 'The residuals have equal magnitude and opposite sign.',
      solution: [
        {
          text: 'The residual changes by 12 over a slope change of 4. Its derivative is 3. Starting at 1, the correction is +6/3 = 2, giving slope 3.',
        },
      ],
      check: 'The fitted residual 3s − 9 vanishes at s = 3.',
    },
    {
      kind: 'choice',
      prompt:
        'Interior differences are second-order accurate. A boundary derivative is approximated with first-order accuracy and contributes a leading boundary error. How should global accuracy be assessed?',
      hint: 'Check how errors at an endpoint can affect an entire solution.',
      options: [
        {
          text: 'Assign the interior order to the full solution.',
          feedback: 'A boundary error can propagate through every interior value.',
        },
        {
          text: 'Compare two boundary methods over refined grids.',
          feedback: 'Compare output convergence using first-order and consistent second-order boundary formulas. That isolates a possible boundary limitation.',
        },
        {
          text: 'Solve the same boundary equations to more digits.',
          feedback: 'Algebraic accuracy cannot change the boundary truncation order.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Use mesh refinement for the quantity being reported. A low-order boundary approximation can dominate even when most rows are more accurate.',
        },
      ],
      check: 'A slope error can produce a linear field error extending across the entire domain.',
    },
    {
      kind: 'number',
      label: 'Estimated limiting flux',
      unit: 'W/m²',
      value: 100,
      abs: 0.005,
      slips: [
        { value: 100.5, feedback: 'That is the finer value before extrapolating the second-order error.' },
      ],
      prompt:
        'A common surface flux is estimated as 102 and 100.5 W/m² after halving the grid spacing. Assuming Qₕ = Q + Ch², estimate Q.',
      hint: 'The two errors are in ratio four to one.',
      solution: [
        {
          text: 'The correction to the fine estimate is (100.5 − 102)/3 = −0.5 W/m². The extrapolated flux is 100 W/m².',
        },
      ],
      check: 'The inferred errors 2 and 0.5 W/m² have ratio four.',
    },
  ],
  assignment: {
    title: 'Manufacture a bar with a known center temperature',
    brief:
      'Let x denote distance in meters along a 1 m bar. Choose the exact temperature in °C as T(x) = 20 + 80x(1 − x) + 16x²(1 − x)². Manufacture a source q for −T″ = q with fixed end values. Use centered interior differences on 2, 4 and 8 equal subintervals.',
    deliverables: [
      'Derive q in K/m² and the boundary temperatures. Explain why the quartic term matters.',
      'Solve for the midpoint on all three grids and estimate the order from successive changes.',
      'Verify the errors independently. Select the coarsest tested grid giving midpoint error below 0.10 °C and state what this test establishes.',
    ],
    review: [
      {
        text: 'Differentiation gives q = 128 + 192x − 192x² in K/m² and 20 °C at each end. A quadratic alone would be reproduced exactly by this interior stencil.',
      },
      {
        text: 'The discrete midpoints are 42, 41.25 and 41.0625 °C. The successive differences have magnitude ratio 0.75/0.1875 = 4, giving observed order two.',
      },
      {
        text: 'The exact center is 41 °C. The discrete solution exceeds the analytic function at the nodes by 16h²x(1 − x) with distances inserted in meters. The exact quartic has fourth derivative 384. The centered second derivative adds 384h²/12 = 32h² to its exact curvature. Because the equation uses the negative second derivative, this leaves a residual of −32h². The proposed correction has zero endpoints and contributes +32h² to every interior row before scaling by h².',
      },
      {
        text: 'Only eight subintervals achieve the specified midpoint accuracy among the tested grids. The test checks the source scaling, boundary handling and discretization for this known field. Physical heat generation still needs separate evidence.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Two-point BVP',
      url: 'https://fncbook.com/python/tpbvp/',
      lookFor:
        'Identify the two-point boundary conditions and the role of uniqueness in the continuous problem.',
    },
    {
      title: 'Driscoll & Braun · Shooting',
      url: 'https://fncbook.com/python/shooting/',
      lookFor: 'Track the inner initial-value calculation and the outer boundary residual.',
    },
    {
      title: 'Driscoll & Braun · Collocation for linear problems',
      url: 'https://fncbook.com/python/linear/',
      lookFor: 'Compare a discrete interior row with the boundary rows in a finite-difference system.',
    },
    {
      title: 'NASA Glenn · Examining spatial convergence',
      url: 'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',
      lookFor: 'Check the assumptions required before extrapolating from a mesh sequence.',
    },
  ],
} satisfies Week
