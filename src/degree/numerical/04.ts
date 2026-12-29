import figures from '../figures/numerical/04'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Bracketing roots and fixed-point convergence',

  question:
    'A pump curve and a pipe-system curve meet between two measured flow settings. What evidence supports reporting a flow interval, and how should an uncertain static lift change the claim?',
  goals: [
    'Find a root bracket and check continuity, physical domain and uniqueness separately.',
    'Predict the bisection work needed for a stated absolute error and translate a residual into a location bound.',
    'Construct a fixed-point map, test contraction on an interval and recognize a poor rearrangement.',
  ],
  needs: [
    'Evaluate and differentiate a scalar function.',
    'Apply the intermediate value theorem and mean value theorem.',
    'Use a geometric convergence bound and a logarithm to base two.',
  ],
  sections: [
    {
      title: 'A bracket is a conditional guarantee',
      steps: [
        {
          text: 'Write one scalar mismatch f(x) in meaningful units, such as available head minus required head. A root is a state at which the mismatch vanishes. Specify the admissible x interval before searching.',
        },
        {
          text: 'For continuous f on [a, b], opposite signs at the endpoints ensure at least one root in the interval. Strict monotonicity ensures there is at most one. If either endpoint gives a verified zero, record it directly.',
        },
        {
          text: 'A pole can produce a sign change without a root. Conversely a double root can touch zero without changing sign. Check denominators, piecewise switches and the assumptions behind the supplied model before trusting a sign test.',
        },
        {
          text: 'Bisection evaluates the midpoint and retains the half with opposite endpoint signs. Compare the signs directly in finite arithmetic. Multiplying two very large or very small values just to check the product’s sign risks overflow or underflow.',
        },
      ],
    },
    {
      title: 'Stop on the required quantity',
      steps: [
        {
          text: 'After n completed halvings of an interval of initial width W, the retained width is W/2ⁿ. Report the midpoint of the retained interval, which need not be the last trial point. With exact signs and arithmetic this midpoint lies within half the retained width of a root that remains in that interval.',
          math: String.raw`|x_{\rm mid}-x_*|\le\frac{W}{2^{n+1}}`,
        },
        {
          text: 'A small residual also supports a location bound when the function is differentiable and a positive lower bound m on |f′| holds throughout the bracket. For a candidate inside that bracket the mean value theorem gives f(x̂) − f(x*) = f′(ξ)(x̂ − x*) at an intermediate ξ. Use f(x*) = 0 and the lower bound on slope to obtain',
          math: String.raw`|\hat x-x_*|\le\frac{|f(\hat x)|}{m}`,
        },
        {
          text: 'A displacement estimate gives a computed mismatch of +0.10 N with possible evaluation error up to 0.15 N. The true mismatch can have either sign. Suppose a separate bracket contains the estimate and a root, and the derivative magnitude stays at least 5 N/mm there. The largest compatible absolute residual still gives a useful position bound.',
          math: String.raw`|\hat x-x_*|\le\frac{0.10+0.15}{5}\ \mathrm{mm}=0.050\ \mathrm{mm}`,
        },
        {
          text: 'This test can certify the position without deciding which side of the estimate contains the root. A derivative sampled at one point would provide insufficient evidence for the bound.',
        },
        {
          text: 'A residual measured in newtons cannot be compared directly with a displacement tolerance in millimeters. The derivative converts between those scales. At a flat or multiple root a useful lower slope bound may be unavailable.',
        },
        {
          text: 'Predict the retained interval after three actual halvings. The output is the bracket itself. Compare it with the last point tested.',
          program: {
            source: `a, b = 1.0, 2.0
for step in range(3):
    c = a + (b - a)/2
    if c*c < 2.0:
        a = c
    else:
        b = c
print(a, b)`,
            output: '1.375 1.5',
            explain:
              'The three trials are 1.5, 1.25 and 1.375. A strictly increasing square on this interval tells which endpoint to update. The final width is 1/8.',
          },
        },
        {
          text: 'Also stop with a clear warning if the midpoint rounds to an endpoint while the tolerance remains unmet, if an evaluation is nonfinite or if the step limit is reached.',
        },
      ],
    },
    {
      title: 'Evaluate a fixed-point rearrangement',
      steps: [
        {
          text: 'A different method rewrites f(x) = 0 as x = g(x) and iterates xₖ₊₁ = g(xₖ). First check that this algebra preserves the desired roots and domain. Squaring or dividing can add or remove solutions.',
        },
        {
          text: 'If a differentiable g maps a closed interval into itself and |g′| ≤ q < 1 throughout, it has one fixed point there and iteration from any point of the interval converges. The derivative bound controls how far apart successive outputs can be.',
        },
        {
          text: 'A fixed point with |g′| > 1 locally repels nearby nonzero errors. At |g′| = 1 the derivative test alone is inconclusive. Equivalent equations can have very different iteration behavior.',
        },
        {
          text: 'When q is known, bound the remaining error by q/(1 − q) times the latest change. Retain the physical mismatch as a separate diagnostic. A convergent rearrangement of the wrong balance still gives the wrong operating point.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'How many halvings?',
      prompt:
        'A continuous monotonically decreasing force imbalance changes sign over a travel range from 4 to 12 mm. How many completed bisections ensure the final midpoint is within 0.02 mm of a root?',
      steps: [
        {
          text: 'The starting midpoint error can be at most 4 mm. Each completed halving divides this maximum by two. Require 4/2ⁿ ≤ 0.02.',
        },
        {
          text: 'The inequality is 2ⁿ ≥ 200. Since 2⁷ = 128 and 2⁸ = 256, eight halvings suffice. The retained interval width is 0.03125 mm.',
        },
      ],
      check: 'Its half-width is 0.015625 mm. Seven halvings would have left a possible error of 0.03125 mm.',
    },
    {
      title: 'A flow residual becomes a speed bound',
      prompt:
        'A head mismatch f(v) = 12 − 3v² has units m for speed v in m/s. A candidate speed is 2.01 m/s in the interval [1.8, 2.2]. Bound its location error without first solving the equation.',
      steps: [
        {
          text: 'The residual is 12 − 3·2.01² = −0.1203 m. The derivative −6v has magnitude at least 10.8 m per (m/s) throughout the interval.',
        },
        {
          text: 'A sign change brackets a root. Dividing 0.1203 by 10.8 gives a bound of about 0.01114 m/s. The negative sign at the candidate and decreasing f place the candidate above the root.',
        },
      ],
      check: 'The exact positive root is 2 m/s. The actual error 0.01 m/s falls below the bound.',
    },
    {
      title: 'Two maps for one intersection',
      prompt: 'Solve x² + x − 2 = 0 on [0.5, 1.5]. Compare iterations g(x) = 2 − x² and h(x) = 2/(1 + x).',
      steps: [
        {
          text: 'Both maps fix x = 1. The first has derivative −2 at the root and sends 1.5 to −0.25 outside the interval. Its derivative magnitude exceeds one at the root, so sufficiently small nonzero errors grow on the next step.',
        },
        {
          text: 'The second maps the full interval into [0.8, 4/3]. Its derivative magnitude is 2/(1 + x)², at most 8/9 here. Thus h is a contraction on the prescribed interval.',
        },
      ],
      check:
        'The other algebraic root −2 lies outside the physical range. The derivative of h at +1 is −0.5, predicting alternating local errors.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A residual f(x) = 1/(x − 2) has opposite signs at 1 and 3. Is [1, 3] a valid continuous-function root bracket?',
      hint: 'Inspect the domain before applying a sign theorem.',
      options: [
        {
          text: 'Yes, the two endpoint signs suffice.',
          feedback: 'The intermediate value theorem requires continuity over the entire interval.',
        },
        {
          text: 'Yes, the midpoint is a repeated root.',
          feedback: 'At the midpoint the denominator vanishes and the residual is undefined.',
        },
        {
          text: 'No, the sign change crosses a pole.',
          feedback: 'The numerator stays equal to one. No defined input gives zero.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The two endpoint values belong to disconnected parts of the domain. The continuity argument cannot join them through x = 2.',
        },
      ],
      check: 'On either side of the pole the function keeps a constant sign.',
    },
    {
      kind: 'number',
      label: 'Maximum midpoint error',
      unit: 'mm',
      value: 0.125,
      abs: 0.0005,
      slips: [
        {
          value: 0.25,
          feedback:
            'That is the width of the retained interval. The midpoint is half that distance from either endpoint.',
        },
      ],
      prompt:
        'An initial displacement bracket is 16 mm wide. After six completed bisections, find the largest possible error in the midpoint of the retained bracket. Assume exact evaluations and no early stop.',
      hint: 'Apply six width halvings and then take the radius.',
      solution: [
        {
          text: 'The new width is 16/64 = 0.25 mm. Its midpoint is at most 0.125 mm from any contained root.',
        },
      ],
      check: 'A seventh completed halving would reduce the bound to 0.0625 mm.',
    },
    {
      kind: 'number',
      label: 'Location bound',
      unit: 'mm',
      value: 0.03,
      abs: 0.0005,
      slips: [
        {
          value: 0.12,
          feedback: 'The residual still has force units. Divide by the minimum stiffness magnitude.',
        },
      ],
      prompt:
        'A differentiable monotone force residual has |f′| ≥ 4 N/mm throughout an interval containing the root and the candidate. The candidate leaves a residual of −0.12 N. Find the mean-value bound on position error.',
      hint: 'Divide by a guaranteed lower bound on the derivative magnitude.',
      solution: [{ text: 'Absolute location error is at most 0.12/4 = 0.030 mm.' }],
      check:
        'A steeper guaranteed minimum slope would allow a smaller location error for the same imbalance.',
    },
    {
      kind: 'choice',
      prompt:
        'A differentiable iteration g maps [0, 1] into itself and has |g′| ≤ 0.6 there. What is justified for a start at 0.9?',
      hint: 'Use both interval invariance and the derivative bound.',
      options: [
        {
          text: 'Convergence to the unique fixed point in that interval.',
          feedback: 'The closed interval is invariant and the map is contractive there.',
        },
        {
          text: 'An exact solution after two updates.',
          feedback: 'A contraction gives a geometric bound, generally without finite termination.',
        },
        {
          text: 'There are no other fixed points anywhere on the real line.',
          feedback: 'The assumptions cover only the stated interval.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The contraction principle gives existence and uniqueness within [0, 1] and convergence from every starting point in it.',
        },
      ],
      check:
        'An error can shrink by a factor as close to 0.6 as the bound permits. Successive iterates need not be monotone.',
    },
    discrete({
      kind: 'number',
      label: 'Minimum completed halvings',
      unit: '',
      value: 7,
      abs: 0.001,
      slips: [
        {
          value: 8,
          feedback:
            'The reported midpoint already contributes a factor of two between interval width and error.',
        },
      ],
      prompt:
        'A continuous root bracket starts at [0, 10]. How many complete halvings are minimally required for a worst-case midpoint error no larger than 0.04? Assume no exact root is hit.',
      hint: 'The starting midpoint error bound is 5. Divide by a power of two until the requirement holds.',
      solution: [
        { text: 'Require 5/2ⁿ ≤ 0.04, equivalently 2ⁿ ≥ 125. The first sufficient power is 128, so n = 7.' },
      ],
      check: 'Six halvings give an error bound of 0.078125. Seven give about 0.03906.',
    },{count:['halving','halvings','bisection','bisections','update','updates']}),
  ],
  assignment: {
    title: 'Bracket a pump operating point',
    brief:
      'Let Q be the numerical flow in L/min. Available head is 24 − 0.08Q² m and the system demands 6 + 0.12Q² m. Treat both formulas as continuous and valid for Q in [8, 12]. Report a nominal flow with a maximum numerical location error of 0.05 L/min. Then allow static head to rise from 6 to 7 m.',
    deliverables: [
      'Prove existence and uniqueness on the stated range. Choose a sufficient number of bisections.',
      'Give the closing bracket and midpoint. Use a derivative bound as a second numerical check.',
      'Predict the effect of the higher static head and compare that shift with the requested numerical tolerance.',
    ],
    review: [
      {
        text: 'The mismatch f = 18 − 0.20Q² falls strictly from +5.2 to −10.8 m. Six halvings give a maximum midpoint error of 2/64 = 0.03125 L/min.',
      },
      {
        text: 'The six trials are 10, 9, 9.5, 9.25, 9.375 and 9.4375 L/min. The final bracket [9.4375, 9.5] has midpoint 9.46875. There the residual is about +0.06855 m. Over [8, 12] the derivative magnitude is 0.40Q ≥ 3.2 m per (L/min). Using the unrounded residual gives an error bound of 0.02143 L/min rounded upward.',
      },
      {
        text: 'The nominal exact root is √90 ≈ 9.4868 L/min. With 7 m static head the root becomes √85 ≈ 9.2195 L/min, a reduction of about 0.2673 L/min. The model change dominates the requested numerical tolerance.',
      },
    ],
  },
  readings: [
    {
      title: 'University of Illinois CS 357 · Solving nonlinear equations',
      url: 'https://cs357.cs.illinois.edu/textbook/notes/solve_nd.html',
      lookFor: 'Follow the sign test and the bisection error bound while tracking the iteration index.',
    },
    {
      title: 'Driscoll & Braun · Fixed-point iteration',
      url: 'https://fncbook.com/python/fixed-point/',
      lookFor: 'Compare the local derivative test with the stronger contractive interval argument.',
    },
    {
      title: 'Driscoll & Braun · The rootfinding problem',
      url: 'https://fncbook.com/python/rootproblem/',
      lookFor: 'Relate residual size to the sensitivity of a simple root.',
    },
  ],
} satisfies Week
