import figures from '../figures/numerical/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Polynomial interpolation and cubic splines',

  question:
    'A valve table levels off at its last two measured settings. Can a smooth interpolating curve predict a flow larger than either endpoint, and should a controller trust that prediction?',
  goals: [
    'Construct local linear and global polynomial interpolants through distinct samples.',
    'Estimate interpolation error from a derivative bound and separate it from sensitivity to uncertain data.',
    'Build a natural cubic spline and check whether endpoint conditions and intermediate values fit the physical task.',
  ],
  needs: [
    'Evaluate a polynomial and compute divided slopes.',
    'Solve a small tridiagonal system.',
    'Distinguish an interpolating model from a least-squares fit.',
  ],
  onPaper: {
    after:"Specify how a spline ends",
    title:"A speed limit between three lift commands",
    ask:"A lift must pass through heights 0, 2 and 8 mm at times 0, 0.5 and 1 s. Fit a cubic on each interval, matching position, velocity and acceleration at the join. Start and end at rest. Derive the joining speed, find the greatest speed anywhere along the two cubics and decide whether a 15 mm/s limit holds. Use only this interpolation model.",
    steps:[
      {text:"On each half-second interval use a local fraction u from zero to one. Call the common slope with respect to u at the join m. The physical speed in mm/s is twice the local slope."},
      {text:"Use the two heights and two slopes on each interval to set the cubic coefficients. Both expressions give heights in mm.",
        math:"\\begin{aligned}L(u)&=(6-m)u^2+(m-4)u^3\\\\R(u)&=2+mu+(18-2m)u^2+(m-12)u^3\\end{aligned}"},
      {text:"The intervals have equal duration, so matching second derivatives in u also matches physical accelerations. The joining speed is 12 mm/s.",
        math:"L''(1)=-12+4m=36-4m=R''(0)\\quad\\Longrightarrow\\quad m=6"},
      {text:"The first speed rises to 12. The second is a concave quadratic with its maximum at u = 1/3. Both speeds stay nonnegative.",
        math:"v_L=12u^2,\\qquad v_R=12+24u-36u^2\\quad\\text{in mm/s}"},
      {text:"At t = 2/3 s the speed reaches 16 mm/s. Checking only the command times would miss the 1 mm/s excess."},
    ],
    verify:"Integrate each speed over its own half second. The increments are 2 mm and 6 mm and the speeds agree at the join. A single cubic clamped at both ends of the entire move would pass through 4 mm at midtime, violating the middle command.",
  },
  sections: [
    {
      title: 'Choose the interval before computing the value',
      steps: [
        {
          text: 'Let the data be pairs (xᵢ, yᵢ) with strictly increasing x coordinates. Interpolation requests a value inside the sampled range and reproduces the stored observations at their knots. A request outside the range is extrapolation and needs an additional assumption.',
        },
        {
          text: 'Between adjacent knots a straight line gives a weighted average. The fraction s must be computed using the local interval length, even on an uneven grid.',
          math: String.raw`s=\frac{x-x_i}{x_{i+1}-x_i},\qquad P(x)=(1-s)y_i+s y_{i+1}`,
        },
        {
          text: 'When 0 ≤ s ≤ 1 the output remains between the two values. Perturbing each value by at most ε can change the interpolation by at most ε. If |f″| ≤ M throughout the interval, the degree-one interpolation remainder below bounds the exact-data error by M(x − xᵢ)(xᵢ₊₁ − x)/2. The two distances add to h, so their product is largest when each is h/2. This gives the uniform bound Mh²/8.',
        },
        {
          text: 'This example brackets the query explicitly before evaluating it. Decide which pair of samples the code uses.',
          program: {
            source: `x = [0.0, 1.0, 4.0]
y = [0.0, 6.0, 12.0]
q = 2.0
i = next(i for i in range(2) if x[i] <= q <= x[i+1])
s = (q - x[i]) / (x[i+1] - x[i])
print(i, y[i] + s*(y[i+1] - y[i]))`,
            output: '1 8.0',
            explain:
              'The second interval extends from 1 to 4. The query is one third of the way across it. Using the first interval’s width instead would put the estimate at the wrong endpoint.',
          },
        },
      ],
    },
    {
      title: 'Build the unique global polynomial',
      steps: [
        {
          text: 'There is exactly one polynomial of degree at most n through n + 1 distinct abscissas. The difference of two candidates would have n + 1 distinct zeros and degree no greater than n, forcing it to vanish identically.',
        },
        {
          text: 'Lagrange basis polynomial ℓᵢ equals one at knot i and zero at every other knot. The interpolant is their data-weighted sum.',
          math: String.raw`\ell_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j},\qquad P_n(x)=\sum_i y_i\ell_i(x)`,
        },
        {
          text: 'For sufficiently smooth f the error equals a derivative factor evaluated at some intermediate ξ times a knot product. The product can vary sharply near the ends.',
          math: String.raw`f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{j=0}^{n}(x-x_j)`,
        },
        {
          text: 'The sum of the absolute basis weights bounds noise amplification. Equally spaced high-degree fits can oscillate strongly. If sample locations are selectable, Chebyshev points cluster toward the ends and improve the worst-case behavior of polynomial interpolation.',
        },
        {
          text: 'Barycentric evaluation rewrites the same polynomial as a quotient of sums using weights built from node differences. A query exactly at a knot should return its stored value directly to avoid division by zero. Better evaluation cannot remove an unsuitable global shape.',
        },
      ],
    },
    {
      title: 'Specify how a spline ends',
      steps: [
        {
          text: 'A cubic spline fits a separate cubic on each interval, matching values and matching first and second derivatives at interior knots. Two extra endpoint conditions complete the model. A natural spline sets both end curvatures to zero. A clamped spline specifies the two end slopes.',
        },
        {
          text: 'On a uniform grid let Mᵢ be the spline second derivative at knot i. Equality of adjacent first derivatives gives a tridiagonal relation.',
          math: String.raw`M_{i-1}+4M_i+M_{i+1}=\frac{6}{h^2}(y_{i+1}-2y_i+y_{i-1})`,
        },
        {
          text: 'On unequal intervals let a and b be the widths immediately left and right of the knot, and let p and q be the two secant slopes in that order. Integrating the linear curvature profile on each interval gives two candidate tangents at the common knot.',
          math: String.raw`S_i^{\prime-}=p+\frac a6(M_{i-1}+2M_i),\qquad S_i^{\prime+}=q-\frac b6(2M_i+M_{i+1})`,
        },
        {
          text: 'Equate the tangents. The coefficient on the middle curvature is 2(a + b) after multiplication by six. Equal widths recover the uniform relation above. To evaluate a particular segment, use its own width for h in the next formula.',
        },
        {
          text: 'On each interval the second derivative of a cubic is linear. Interpolate the endpoint second derivatives, integrate twice and fix the two constants with the knot values. The result is the straight interpolant P plus a cubic correction that vanishes at both endpoints. Here s is the same local fraction as before.',
          math: String.raw`S=P+\frac{h^2}{6}\left[M_i((1-s)^3-(1-s))+M_{i+1}(s^3-s)\right]`,
        },
        {
          text: 'For a segment parameter 0 ≤ s ≤ 1, consider the scaled response 2 + 0.5s − 0.4s². Its endpoint values are 2 and 2.1. The derivative changes sign at s = 5/8 and the peak there is 2.15625. A midpoint check alone gives 2.15 and misses the peak.',
          math: String.raw`P^\prime(s)=0.5-0.8s,\qquad P^\prime(1)=-0.3`,
        },
        {
          text: 'On a cubic segment the derivative is at most quadratic. Test the original polynomial at both ends and at every interior stationary point. For monotonicity, also check the derivative sign between its roots.',
        },
        {
          text: 'Smoothness alone does not guarantee monotonicity or bounds. For a monotone calibration where overshoot has consequences, compare a shape-preserving piecewise cubic or a linear table and obtain an independent measurement in the uncertain interval.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A force table with a curvature bound',
      prompt:
        'At displacements 2 and 5 mm a model gives 8 and 20 N. Estimate the force at 3 mm by linear interpolation. Assume exact endpoint data and |F″| ≤ 0.8 N/mm². Bound the error throughout this interval.',
      steps: [
        { text: 'The local fraction is (3 − 2)/(5 − 2) = 1/3. The line predicts 8 + 12/3 = 12 N.' },
        {
          text: 'With h = 3 mm the interval-wide error bound is 0.8·3²/8 = 0.9 N. At the query the sharper product bound is (0.8/2)|3 − 2||3 − 5| = 0.8 N.',
        },
      ],
      check:
        'Halving the maximum interval length would divide the interval-wide bound by four if the same curvature limit applied.',
    },
    {
      title: 'A negative interpolation weight',
      prompt:
        'Interpolate the data (0, 2), (1, 3), (2, 8) by a quadratic. Evaluate at x = 0.5 and bound the effect of independent input errors of magnitude at most 0.04 in y.',
      steps: [
        {
          text: 'The three Lagrange weights at this query are 3/8, 3/4 and −1/8. Their sum is one. The interpolated value is 2·3/8 + 3·3/4 − 8·1/8 = 2.',
        },
        {
          text: 'The absolute weights sum to 1.25. The worst allowed ordinate perturbations can therefore shift the result by 1.25·0.04 = 0.05.',
        },
      ],
      check:
        'The polynomial 2x² − x + 2 reproduces all three knots and yields 2 at the query. The negative far-knot weight allows noise amplification.',
    },
    {
      title: 'A natural spline through a central peak',
      prompt: 'Use a natural cubic spline through (0, 0), (1, 2) and (2, 0) on a unit grid. Find S(0.5).',
      steps: [
        {
          text: 'Both endpoint curvatures vanish. The interior equation is 4M₁ = 6(0 − 4 + 0), giving M₁ = −6.',
        },
        {
          text: 'At x = 0.5 the line gives 1 and the curvature correction is (−6/6)(0.5³ − 0.5) = 0.375. Thus S = 1.375.',
        },
      ],
      check:
        'The first polynomial is 3x − x³. It matches both values, has zero second derivative at zero and zero slope at the central peak.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Interpolated temperature',
      unit: '°C',
      value: 34,
      abs: 0.005,
      slips: [
        {
          value: 38,
          feedback:
            'The query lies one quarter of the way across the interval. A simple average uses its midpoint.',
        },
      ],
      prompt:
        'A table gives 30 °C at 2 s and 46 °C at 10 s. Estimate the reading at 4 s using a straight segment.',
      hint: 'Find the fraction of the eight-second interval already elapsed.',
      solution: [{ text: 'The fraction is (4 − 2)/(10 − 2) = 1/4. Thus the estimate is 30 + 16/4 = 34 °C.' }],
      check: 'The segment has slope 2 K/s. Two seconds after the first sample gives a 4 K rise.',
    },
    {
      kind: 'choice',
      prompt:
        'A lookup table has nondecreasing ordinates. Which construction guarantees a value between its bracketing samples for every interior query?',
      hint: 'Check whether the local weights can ever be negative.',
      options: [
        {
          text: 'A natural cubic spline through the same knots.',
          feedback: 'Derivative continuity allows local overshoot.',
        },
        {
          text: 'Piecewise linear interpolation on increasing knot coordinates.',
          feedback: 'The two weights are nonnegative and sum to one.',
        },
        {
          text: 'One polynomial through the full set of samples.',
          feedback: 'High-degree polynomials can introduce new extrema between samples.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Inside one interval the linear estimate is a convex combination of the two endpoint values. It cannot leave their range.',
        },
      ],
      check: 'The guarantee no longer follows if you extrapolate beyond an endpoint.',
    },
    {
      kind: 'number',
      label: 'Interval error bound',
      unit: 'N',
      value: 0.25,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback: 'Include the factor of one eighth in the uniform straight-segment error bound.',
        },
      ],
      prompt:
        'On a 2 mm interval a force curve has |F″| ≤ 0.50 N/mm². What uniform bound Mh²/8 applies to the linear interpolation error for exact endpoints?',
      hint: 'Square the interval width before applying the curvature limit.',
      solution: [{ text: 'The bound is 0.50·2²/8 = 0.25 N.' }],
      check: 'Curvature times length squared recovers force units.',
    },
    {
      kind: 'choice',
      prompt:
        'The two end slopes of a calibration curve are known independently and must be matched exactly. Which endpoint treatment enforces them in a cubic interpolating spline?',
      hint: 'Distinguish slope from curvature at an endpoint.',
      options: [
        {
          text: 'Natural endpoints.',
          feedback: 'Natural conditions set the endpoint second derivatives to zero.',
        },
        {
          text: 'Periodic endpoints.',
          feedback:
            'Periodic closure joins ends of a repeating profile and need not match two arbitrary measured slopes.',
        },
        {
          text: 'Clamped endpoints.',
          feedback: 'The two first-derivative constraints supply the required end conditions.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Use continuity of first and second derivatives inside, exact values at the knots and the two measured first derivatives at the boundary.',
        },
      ],
      check:
        'If the prescribed slopes are zero, a clamped spline is horizontal at its ends while its endpoint curvature may remain nonzero.',
    },
    {
      kind: 'number',
      label: 'Middle basis weight',
      unit: '',
      value: 0.75,
      abs: 0.0005,
      slips: [
        {
          value: 0.5,
          feedback:
            'That would be a two-point linear weight. Include both other knots in the quadratic basis function.',
        },
      ],
      prompt:
        'For Lagrange interpolation at knots 0, 2 and 4, what is the basis weight on the middle ordinate when evaluating at x = 1?',
      hint: 'Construct the polynomial that is zero at 0 and 4 and one at 2.',
      solution: [{ text: 'The middle basis polynomial must vanish at 0 and 4 and equal one at 2. At x = 1 its weight is (1 − 0)(1 − 4)/((2 − 0)(2 − 4)) = 3/4 = 0.75.' }],
      check: 'The other weights are 3/8 and −1/8. All three sum to one.',
    },
  ],
  assignment: {
    title: 'Choose a valve lookup rule at a plateau',
    brief:
      'At command settings 0, 1 and 2 the reported flows are 0, 4 and 4 L/min. Treat these data as exact. An interpolated command table must stay nondecreasing and never exceed 4.2 L/min over [0, 2]. Compare a straight-segment table, the interpolating quadratic and a natural cubic spline.',
    deliverables: [
      'Compute the three estimates at command 1.5. Show the natural spline’s interior curvature.',
      'Apply the monotonicity and maximum-flow criteria over the whole interval. Identify a justified choice among the three.',
      'Explain what the selected mathematical rule does and does not establish about the real valve.',
    ],
    review: [
      {
        text: 'The straight segment gives 4 L/min. The polynomial 6x − 2x² gives 4.5 L/min. For the natural spline, 4M₁ = 6(4 − 8 + 0), so M₁ = −6. On the second interval put s = x − 1 and use M₁ = −6, M₂ = 0. This gives S = 4 + (1 − s) − (1 − s)³. At s = 0.5 this is 4.375 L/min. The largest value is about 4.385 L/min at 1 − s = 1/√3.',
      },
      {
        text: 'The polynomial and spline both exceed the allowed maximum at the test point. Each must then fall back to 4 at command 2, so both also violate monotonicity. The piecewise line has slopes 4 and 0 and stays in [0, 4].',
      },
      {
        text: 'The linear rule meets the numerical specification. The actual valve might still overshoot or exhibit hysteresis. Test intermediate commands in both directions before treating the table as validated hardware behavior.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Polynomial interpolation',
      url: 'https://fncbook.com/python/polynomial/',
      lookFor: 'Check how Lagrange basis values reproduce one ordinate and cancel the others at the knots.',
    },
    {
      title: 'Driscoll & Braun · Cubic splines',
      url: 'https://fncbook.com/python/splines/',
      lookFor: 'Identify the two endpoint conditions needed to define a cubic spline uniquely.',
    },
    {
      title: 'Driscoll & Braun · Stability of polynomial interpolation',
      url: 'https://fncbook.com/python/stability-1/',
      lookFor: 'Compare interpolation at equally spaced points with grids clustered near the endpoints.',
    },
  ],
} satisfies Week
