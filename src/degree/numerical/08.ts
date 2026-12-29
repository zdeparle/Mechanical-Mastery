import figures from '../figures/numerical/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Numerical differentiation and extrapolation',

  question:
    'Your position sensor can sample closer together in time. Will that always improve a velocity estimate, or can smaller differences amplify measurement error faster than they reduce truncation error?',
  goals: [
    'Derive forward, centered and one-sided finite differences from Taylor expansions.',
    'Estimate derivative error from truncation, finite arithmetic and bounded sample uncertainty.',
    'Use refinement ratios and Richardson extrapolation only when the observed errors support the assumed order.',
  ],
  needs: [
    'Expand a smooth function near a point with a Taylor remainder.',
    'Interpret a derivative as a physical rate.',
    'Propagate worst-case errors through weighted sums.',
  ],
  sections: [
    {
      title: 'Choose the stencil and its location',
      steps: [
        {
          text: 'A stencil is a set of sample locations and weights used to estimate a derivative. Expand f(x + h) and f(x − h) about x. The forward difference retains a leading error proportional to h, while symmetric subtraction cancels the even powers of h.',
          math: String.raw`D_h^+f=\frac{f(x+h)-f(x)}h=f'(x)+\frac h2 f''(x)+O(h^2)`,
        },
        {
          text: 'For a sufficiently smooth function, the centered first derivative has leading error proportional to h². The centered second derivative is obtained by adding the two expansions and subtracting twice the center value.',
          math: String.raw`D_hf=\frac{f(x+h)-f(x-h)}{2h}=f'(x)+\frac{h^2}6 f'''(x)+O(h^4)`,
        },
        {
          text: 'The centered second derivative is [f(x + h) − 2f(x) + f(x − h)]/h². It has second-order truncation error when the fourth derivative is bounded. A second derivative amplifies small sample errors more strongly than a first derivative.',
        },
        {
          text: 'At a left boundary there is no earlier sample. Seek weights a, b and c on the values at offsets 0, h and 2h, then divide by h. Matching constants, slopes and quadratics requires a + b + c = 0, b + 2c = 1 and b + 4c = 0. Solving gives the second-order one-sided formula below.',
          math: String.raw`f'(x)\approx\frac{-3f(x)+4f(x+h)-f(x+2h)}{2h}`,
        },
        {
          text: 'A value at time zero has neighbors at −a and +b with a and b positive. Let L and R be the secants from −a to zero and from zero to b. For quadratic motion their errors at zero are −a times half the acceleration and +b times half the acceleration. Weight each secant by the opposite interval length.',
          math: String.raw`D(0)=\frac{bL+aR}{a+b}`,
        },
        {
          text: 'For a = 0.2 s, b = 0.1 s, L = 4 m/s and R = 7 m/s, the quadratic fit gives 6 m/s. The outer secant instead gives 5 m/s at the midpoint of the outer times, −0.05 s. Both agree with constant acceleration 20 m/s².',
        },
        {
          text: 'Use actual timestamps. Applying equal-spacing weights to jittered data can bias the result even when each value is accurate.',
        },
      ],
    },
    {
      title: 'Balance truncation and sample uncertainty',
      steps: [
        {
          text: 'Suppose both position readings in a centered first difference can be wrong by at most ε. The numerator error can reach 2ε. Dividing by the interval 2h gives a derivative error bound ε/h from the data alone.',
        },
        {
          text: 'If |f‴| ≤ M on the interval, the total bound below combines smooth-function truncation and worst-case input error. For positive M and ε the derivative is Mh/3 − ε/h². Setting this to zero gives Mh³ = 3ε. The derivative changes from negative to positive, so this choice minimizes the bound.',
          math: String.raw`B(h)=\frac{M h^2}{6}+\frac{\epsilon}{h},\qquad h_{\rm opt}=\left(\frac{3\epsilon}{M}\right)^{1/3}`,
        },
        {
          text: 'For computed function values, floating-point errors can play a similar role. The relevant scale depends on the function and evaluation algorithm. A large offset in the readings can increase loss of small increments even if physical derivatives are unchanged.',
        },
        {
          text: 'Choose from available spacings. Verify that the smoothness assumption holds over the full stencil and that the estimate is associated with the intended time. A centered formula needs a future sample, which matters in real-time control.',
        },
      ],
    },
    {
      title: 'Remove a supported leading error term',
      steps: [
        {
          text: 'Suppose a numerical estimate satisfies Dₕ = D + Chᵖ plus higher-order terms. Two approximations on successively halved grids permit algebraic elimination of Chᵖ.',
          math: String.raw`D_{\rm ext}=D_{h/2}+\frac{D_{h/2}-D_h}{2^p-1}`,
        },
        {
          text: 'For centered derivatives with a smooth even-power expansion, p = 2 removes the h² term. Three grids provide an order check by comparing consecutive differences. When the leading coefficient is nonzero, both successive differences should have the same sign and their ratio should approach 2ᵖ. Opposite signs warn of oscillatory error, noise or competing terms. A zero difference makes the ratio test inconclusive.',
        },
        {
          text: 'Predict the correction for a cubic at x = 1. The symmetry of this stencil makes the leading-term formula exact for this polynomial.',
          program: {
            source: `def centered(h):
    return ((1+h)**3 - (1-h)**3)/(2*h)
coarse = centered(0.5)
fine = centered(0.25)
print(coarse, fine, (4*fine - coarse)/3)`,
            output: '3.25 3.0625 3.0',
            explain:
              'For this cubic, the centered derivative is 3 + h². The extrapolation cancels the h² contribution and leaves the exact derivative.',
          },
        },
        {
          text: 'For a first-order estimate the extrapolated value is twice the fine result minus the coarse one. If their separate hard error bounds are 0.12 and 0.08 in the same unit, a valid bound on this contribution is 0.32. Before calling that bound sharp, expand the two estimates back into coefficients on the original readings. A reused reading can have only one error.',
        },
        {
          text: 'An apparently perfect order from a short table can be accidental. Extrapolation combines noisy readings with signed weights. Budget their effect separately before claiming extra measured precision.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Estimate a boundary slope',
      prompt:
        'A smooth position record gives x = 2.00, 2.21 and 2.44 mm at t = 0, 0.1 and 0.2 s. Estimate the initial speed from the first two values and then from a quadratic through all three.',
      steps: [
        { text: 'The two-point forward estimate is (2.21 − 2.00)/0.1 = 2.1 mm/s.' },
        {
          text: 'The one-sided quadratic derivative is (−3·2 + 4·2.21 − 2.44)/0.2 = 2.0 mm/s. The second-order formula uses all three data points.',
        },
      ],
      check:
        'A quadratic x = 2 + 2t + t² in the stated units fits the samples and has initial derivative 2 mm/s. Other smooth curves through those points may have a different initial derivative.',
    },
    {
      title: 'Why acceleration is sensitive',
      prompt:
        'An acceleration estimate uses three equally spaced position readings at h = 0.01 s. Each has possible error ±0.003 mm. Bound the acceleration error due to the readings alone.',
      steps: [
        {
          text: 'The second-difference weights in the numerator are 1, −2 and 1. Their absolute values sum to four. Worst-case numerator error is 4·0.003 = 0.012 mm.',
        },
        {
          text: 'After division by h² the bound is 120 mm/s². A common offset in all three readings would cancel, but opposite endpoint and center errors can attain this bound.',
        },
      ],
      check:
        'Halving h while retaining the same independent error limits increases this data-error bound to 480 mm/s².',
    },
    {
      title: 'Test an apparent order',
      prompt:
        'Estimates of a heat flux on grids h, h/2 and h/4 are 82.0, 80.5 and 80.125 W/m². Estimate the observed order and an extrapolated flux under a single leading power.',
      steps: [
        {
          text: 'The successive differences have magnitudes 1.5 and 0.375 W/m². Their ratio is four, suggesting p = log₂4 = 2.',
        },
        {
          text: 'Correct the finest result by (80.125 − 80.5)/(4 − 1) = −0.125 W/m². The extrapolated flux is 80 W/m².',
        },
      ],
      check:
        'The three deviations from 80 are 2, 0.5 and 0.125 W/m². Their fourfold reduction is internally consistent. An independent grid or balance would provide stronger evidence.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Centered velocity',
      unit: 'mm/s',
      value: 20,
      abs: 0.005,
      slips: [
        {
          value: 40,
          feedback: 'The two points lie one interval on either side of the center. Divide by 2h.',
        },
      ],
      prompt:
        'A carriage is at 3.2 mm at 0.48 s and 4.0 mm at 0.52 s. Estimate its velocity at 0.50 s using the centered difference.',
      hint: 'Use the elapsed time between the two actual samples.',
      solution: [{ text: 'The difference is 0.8 mm over 0.04 s, yielding 20 mm/s.' }],
      check: 'At constant speed this estimate reproduces the exact rate.',
    },
    {
      kind: 'choice',
      prompt:
        'A hard stop creates an abrupt change in velocity. What goes wrong if a centered difference uses displacement samples immediately before and after impact to estimate velocity at the impact instant?',
      hint: 'Ask whether the same Taylor expansion applies on both sides.',
      options: [
        {
          text: 'It gives the outgoing velocity at the jump.',
          feedback: 'The estimate also includes motion before contact.',
        },
        {
          text: 'The two-sided derivative fails at the jump.',
          feedback:
            'Separate one-sided limits are the relevant quantities at an ideal velocity discontinuity.',
        },
        {
          text: 'Refinement restores fourth-order accuracy there.',
          feedback: 'The required smooth even-power error expansion may be absent.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'A secant across the event estimates a mixture of the two motions. Use separate one-sided records to infer the incoming and outgoing velocities.',
        },
      ],
      check: 'A velocity jump from +1 to −1 m/s can give zero centered slope with neither side at rest.',
    },
    {
      kind: 'number',
      label: 'Data error bound',
      unit: 'mm/s',
      value: 0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.25,
          feedback: 'Either endpoint can be in error. Opposite signs double the possible numerator change.',
        },
      ],
      prompt:
        'A centered first derivative uses positions at t ± 0.02 s. Each position has absolute error at most 0.010 mm. Find the worst-case derivative error from the data alone.',
      hint: 'Add the absolute error magnitudes, then divide by the full endpoint separation.',
      solution: [
        {
          text: 'The largest numerator error is 0.020 mm. The full separation is 0.040 s. Their ratio is 0.5 mm/s.',
        },
      ],
      check: 'Identical constant biases would cancel. The worst case allows different endpoint errors.',
    },
    {
      kind: 'choice',
      prompt:
        'At an interior point, which operation first cancels even Taylor powers in the centered first-derivative formula?',
      hint: 'Compare the signs of h raised to odd and even powers at opposite points.',
      options: [
        {
          text: 'Adding f(x + h) and f(x − h).',
          feedback: 'Addition cancels the odd powers, including the first derivative term.',
        },
        {
          text: 'Dividing both function values by h².',
          feedback: 'A change of scale alone cannot cancel their common terms.',
        },
        {
          text: 'Subtracting f(x − h) from f(x + h).',
          feedback: 'The even powers have the same sign in both expansions and therefore cancel.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The difference removes the constant term, the quadratic term and all higher even powers. Dividing by 2h retains the first derivative with a leading h² error.',
        },
      ],
      check: 'The same subtraction applied to a constant gives exactly zero in exact arithmetic.',
    },
    {
      kind: 'number',
      label: 'Extrapolated rate',
      unit: 'm/s',
      value: 5,
      abs: 0.0005,
      slips: [{ value: 5.1, feedback: 'That is the fine value before removing the estimated leading term.' }],
      prompt:
        'Two centered velocity estimates at h and h/2 are 5.4 and 5.1 m/s. Under the model Dₕ = D + Ch², find D by extrapolation.',
      hint: 'The fine-grid leading error is one quarter of the coarse-grid error.',
      solution: [{ text: 'The correction is (5.1 − 5.4)/3 = −0.1 m/s. Add it to 5.1 to get 5.0 m/s.' }],
      check: 'Errors of 0.4 and 0.1 m/s around this value have the assumed ratio.',
    },
  ],
  assignment: {
    title: 'Choose a velocity stencil under bounded measurement error',
    brief:
      'Centered position pairs in mm are (−1.08, 5.08) at ±0.100 s, (0.49, 3.51) at ±0.050 s and (1.24875, 2.75125) at ±0.025 s. Each pair lists earlier then later position. Treat these as nominal values. Every reading can err by 0.010 mm. Assume |x‴| ≤ 480 mm/s³ over the whole interval.',
    deliverables: [
      'Compute all three nominal velocity estimates and the observed convergence order.',
      'Compare the combined worst-case bounds Mh²/6 + ε/h and recommend one of the available spacings.',
      'Extrapolate the two finest nominal estimates. Bound the propagated sample uncertainty of that combination and discuss whether the extra digits are justified.',
    ],
    review: [
      {
        text: 'The estimates are 30.8, 30.2 and 30.05 mm/s. The successive difference magnitudes are 0.6 and 0.15 mm/s, giving apparent order two.',
      },
      {
        text: 'The combined bounds are 0.8 + 0.1 = 0.9, 0.2 + 0.2 = 0.4 and 0.05 + 0.4 = 0.45 mm/s. The continuous minimum is at h = (3 × 0.010/480)^(1/3) ≈ 0.0397 s. Among the available choices h = 0.050 s gives the smallest bound.',
      },
      {
        text: 'The extrapolated nominal estimate is (4·30.05 − 30.2)/3 = 30.0 mm/s. With distinct endpoint readings the input-error bound is (4·0.4 + 0.2)/3 = 0.6 mm/s before any remaining truncation error. The nominal pattern alone cannot justify extra measured digits.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Finite differences',
      url: 'https://fncbook.com/python/finitediffs/',
      lookFor: 'Construct derivative formulas by matching derivatives of an interpolating polynomial.',
    },
    {
      title: 'Driscoll & Braun · Convergence of finite differences',
      url: 'https://fncbook.com/python/fd-converge/',
      lookFor: 'Identify where roundoff can reverse a derivative refinement trend.',
    },
    {
      title: 'NASA Glenn · Examining spatial convergence',
      url: 'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',
      lookFor: 'Read the qualifications on estimating an observed convergence rate from three refinements.',
    },
  ],
} satisfies Week
