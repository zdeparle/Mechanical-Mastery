import figures from '../figures/numerical/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Floating-point error and conditioning',

  question:
    'A calculation says a link did not extend at all when one end moved sideways. Is the change physically zero, hidden by finite precision or too small to distinguish with the available measurements?',
  goals: [
    'Separate rounding, algorithmic error and input uncertainty using meaningful error scales.',
    'Estimate local sensitivity from a derivative and identify cancellation in computed expressions.',
    'Reformulate a calculation and verify it with an independent bound or limiting argument.',
  ],
  needs: [
    'Read Python arithmetic with parentheses, powers and formatted output.',
    'Use a first-order Taylor expansion and differentiate a function.',
    'Keep units and a reference scale attached to errors.',
  ],
  sections: [
    {
      title: 'Say which error you are measuring',
      steps: [
        {
          text: 'Call the target value x and its approximation x̂. Absolute error has the same physical units. Relative error divides by a nonzero reference magnitude and is dimensionless.',
          math: String.raw`e_{\rm abs}=|\hat x-x|,\qquad e_{\rm rel}=\frac{|\hat x-x|}{|x|}\quad(x\ne0)`,
        },
        {
          text: 'When the target can vanish, state an absolute floor tied to the use of the result. A mixed test compares absolute error with an absolute tolerance plus a relative tolerance times an agreed scale.',
        },
        {
          text: 'Here the two allowances add. For a reference of 20 mm, an absolute allowance of 0.03 mm and a relative allowance of 0.002 give 0.07 mm in total. A difference of 0.05 mm passes. A test using the larger allowance alone permits only 0.04 mm and fails the same comparison. Record which rule governs a reproduction test.',
        },
        {
          text: 'The reference can be an analytical solution of the model, a higher-precision calculation or an independent measurement. These answer different questions. Matching the exact algebraic formula verifies a computation but leaves the physical model and data open to challenge.',
        },
        {
          text: 'Forward error concerns the output. A backward error asks how much the input would need to change to make the reported output exact. Small input perturbations can cause large output changes if the problem is sensitive.',
        },
      ],
    },
    {
      title: 'Understand the spacing of stored values',
      steps: [
        {
          text: 'Assume IEEE binary64 arithmetic with round-to-nearest, ties to even. A normal number has 53 significant binary digits including its leading bit. For positive normal numbers the gap to the next larger value stays constant within each power-of-two interval, apart from the overflow boundary. At a power of two above the smallest normal value the gap above is twice the gap below. Subnormal values have the same spacing as the smallest normal interval.',
          math: String.raw`2^e\le x<2^{e+1}\quad\Longrightarrow\quad \text{spacing}=2^{e-52}`,
        },
        {
          text: 'The spacing just above one is 2⁻⁵². Unit roundoff is half of this, 2⁻⁵³. For a correctly rounded basic operation giving a normal finite result away from overflow and underflow, a useful model is an exact operation multiplied by 1 + δ with |δ| at most unit roundoff.',
        },
        {
          text: 'Many familiar decimal fractions have no finite binary expansion. Printing a rounded decimal string hides some of the difference. Formatting the display changes neither the stored value nor the arithmetic already performed.',
        },
        {
          text: 'Trace where a small increment competes with the spacing of a large intermediate value. The result depends on the order of operations.',
          program: {
            source: `base = float(2**53)
a = (base + 1.0) - base
b = (base - base) + 1.0
print(a, b)`,
            output: '0.0 1.0',
            explain:
              'The next representable number above the base is two units away. Adding one creates an exact tie rounded to the base. Subtracting the base first makes the final one exactly representable.',
          },
        },
      ],
    },
    {
      title: 'Conditioning belongs to the problem',
      steps: [
        {
          text: 'Near a smooth scalar map y = f(x), a small perturbation h changes the output by roughly f′(x)h. For nonzero x and f(x), divide the relative output change by the relative input change to obtain the local relative condition number.',
          math: String.raw`\kappa_f(x)=\left|\frac{x f'(x)}{f(x)}\right|`,
        },
        {
          text: 'A large value signals amplification of relative input errors. A first-order estimate requires a small enough perturbation and can fail near a singularity. For multiple inputs, vary each under a stated uncertainty model or use the gradient.',
        },
        {
          text: 'Consider a dimensionless loss y = 1/x with x between 0.9 and 1.1. The relative condition number at x = 1 is one. A linear estimate there suggests a change of about 10% in either direction. Monotonicity gives an exact interval.',
          math: String.raw`\frac{10}{11}\le y\le\frac{10}{9},\qquad \max |y-1|=\frac19`,
        },
        {
          text: 'Here the low input produces the larger absolute deviation. For a nonmonotone response also check interior turning points.',
        },
        {
          text: 'Subtracting nearly equal approximate quantities can expose error inherited from both inputs. The subtraction itself can even be exact. If the original data are well resolved, algebraic reformulation may avoid losing the quantity of interest inside a rounded intermediate.',
        },
        {
          text: 'Scale the problem, preserve full precision in intermediates and check a second expression. If the measured inputs themselves cannot distinguish two plausible answers, rearranging the arithmetic cannot recover the missing information.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A small change in the length of a link',
      prompt:
        'For a unit-length horizontal link in normalized coordinates, one end moves transversely by h = 10⁻⁸. Compare direct evaluation of √(1 + h²) − 1 with an equivalent expression.',
      steps: [
        {
          text: 'The squared transverse offset h² is 10⁻¹⁶, just below half the binary64 spacing above one, 2⁻⁵³ ≈ 1.1102 × 10⁻¹⁶. Under the stated rounding, 1 + h² rounds to one. Direct subtraction then returns zero.',
        },
        {
          text: 'Multiply by the conjugate to preserve the small quantity in the numerator.',
          math: String.raw`\sqrt{1+h^2}-1=\frac{h^2}{\sqrt{1+h^2}+1}\approx5\times10^{-17}`,
        },
        {
          text: 'The denominator can round to two without losing the leading value. The exact extension is strictly positive for any nonzero h.',
        },
      ],
      check:
        'The small-h expansion begins with h²/2. Halving the side movement should reduce the extension by approximately four.',
    },
    {
      title: 'A sensitive clearance from accurate dimensions',
      prompt:
        'A nominal slot is 10.010 mm wide and the insert is 10.000 mm wide. Each measurement has an independent allowable deviation of ±0.004 mm. Bound the possible clearance without a probabilistic model.',
      steps: [
        {
          text: 'Nominal clearance is 0.010 mm. Smallest clearance uses the smallest slot and largest insert, giving 10.006 − 10.004 = 0.002 mm.',
        },
        {
          text: 'Largest clearance is 10.014 − 9.996 = 0.018 mm. The interval half-width is 0.004 + 0.004 = 0.008 mm, or 80% of nominal clearance. With only hard bounds, both extreme errors can occur together. Combining them by a root sum of squares would not give a guaranteed bound.',
        },
        {
          text: 'An accurately rounded subtraction of the nominal values cannot shrink this physical uncertainty interval.',
        },
      ],
      check:
        'Each measured width has a relative uncertainty near 0.04%. Subtraction has amplified the relative uncertainty of the much smaller difference.',
    },
    {
      title: 'A local sensitivity estimate',
      prompt:
        'For a circular shaft at fixed torque, the model stress varies as d⁻³ for positive diameter d. Estimate the sensitivity to a 0.5% increase in d and compare with the exact model ratio.',
      steps: [
        {
          text: 'Writing f(d) = Kd⁻³ gives d f′/f = −3. The relative condition number is 3. A 0.5% increase predicts a 1.5% decrease in stress.',
        },
        {
          text: 'The exact ratio is 1.005⁻³ ≈ 0.985149, a decrease of about 1.485%. The local estimate has the correct scale and direction.',
        },
      ],
      check:
        'A positive diameter change lowers stress in this model. A condition number alone reports amplification magnitude, so retain the signed derivative for direction.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Absolute error',
      unit: 'mm',
      value: 0.007,
      abs: 0.00005,
      slips: [
        {
          value: -0.007,
          feedback: 'The signed discrepancy is negative. Take its magnitude for absolute error.',
        },
      ],
      prompt:
        'A mesh solution predicts 1.243 mm at a reference point whose exact model displacement is 1.250 mm. Find the absolute error.',
      hint: 'Subtract the two displacements in the same units and take the magnitude.',
      solution: [{ text: 'The difference is −0.007 mm. Its absolute value is 0.007 mm.' }],
      check: 'Dividing by 1.250 mm would give a dimensionless relative error of 0.0056.',
    },
    {
      kind: 'choice',
      prompt:
        'A displacement model has an exact symmetry value of zero. Which error check is meaningful there?',
      hint: 'Inspect the denominator of the usual relative error.',
      options: [
        {
          text: 'Divide the discrepancy by the zero reference.',
          feedback: 'The ordinary relative error is undefined there.',
        },
        {
          text: 'Use an absolute displacement tolerance.',
          feedback: 'A physical floor remains meaningful at zero.',
        },
        {
          text: 'Count matching decimal characters in the two printed strings.',
          feedback: 'Display formatting changes the count independently of the actual discrepancy.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'An absolute limit directly tests the size of the computed symmetry defect. A stated nonzero characteristic length can also normalize that limit.',
        },
      ],
      check: 'Changing from meters to millimeters requires scaling the absolute tolerance by 1000.',
    },
    {
      kind: 'number',
      label: 'Relative condition number',
      unit: '',
      value: 0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.25,
          feedback: 'That is the derivative at x = 4. Multiply by x/f(x) for relative sensitivity.',
        },
      ],
      prompt: 'For f(x) = √x at x = 4, find the local relative condition number.',
      hint: 'Compare a fractional output change with a fractional input change.',
      solution: [
        { text: 'The derivative is 1/(2√x) = 1/4 here. The relative condition number is |4·(1/4)/2| = 1/2 = 0.5.' },
      ],
      check: 'A small 1% increase in the input produces about a 0.5% increase in its square root.',
    },
    {
      kind: 'number',
      label: 'Spacing',
      unit: '',
      value: 8,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback:
            'That is the spacing just below this power of two. The question asks for the next value above it.',
        },
      ],
      prompt:
        'Assuming binary64 normal arithmetic, what is the gap from 2⁵⁵ to the next larger representable value?',
      hint: 'The bin starting at 2⁵⁵ has a spacing exponent of 55 − 52.',
      solution: [{ text: 'The gap is 2^(55 − 52) = 2³ = 8.' }],
      check: 'The bin width 2⁵⁵ contains 2⁵² equally spaced intervals, giving the same result.',
    },
    {
      kind: 'choice',
      prompt:
        'A small positive x makes 1 − cos x lose useful digits. Which alternative most directly removes cancellation?',
      hint: 'Use a half-angle identity with a small argument.',
      options: [
        {
          text: 'Round cos x to four decimal places first.',
          feedback: 'Rounding reduces the information about how close the cosine is to one.',
        },
        {
          text: 'Compute cos x − 1 and negate it.',
          feedback: 'The same two nearly equal values are still subtracted.',
        },
        {
          text: 'Evaluate 2 sin²(x/2).',
          feedback:
            'The half-angle identity computes a small positive quantity without differencing values near one.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The identity is exact. For small x, sin(x/2) is approximately x/2, so the revised form returns a leading value near x²/2.',
        },
      ],
      check: 'The new expression is nonnegative for every real x, consistent with the original.',
    },
  ],
  assignment: {
    title: 'Decide what precision can fix in a length estimate',
    brief:
      'A straight span of horizontal length L = 2 m acquires a transverse offset h = 200 μm. A model reports the extension as √(L² + h²) − L. Treat L as exact. An independent measurement places h between 195 and 205 μm. The decision rule accepts an extension no greater than 10.2 nm.',
    deliverables: [
      'Derive a numerically stable expression and estimate the extension in nanometers at nominal h.',
      'Bound the extension over the stated interval. Decide whether every allowed offset satisfies the rule.',
      'Explain why more floating-point digits and better measurement of h address different limitations.',
    ],
    review: [
      {
        text: 'Use h²/[√(L² + h²) + L]. At nominal h the denominator is nearly 4 m and the extension is approximately 10.000 nm.',
      },
      {
        text: 'The extension increases with positive h. Endpoint evaluations give about 9.506 and 10.506 nm. The nominal estimate is below 10.2 nm but the upper endpoint exceeds it. The data cannot guarantee acceptance. As an independent check, set the extension to δ = 10.2 nm. Squaring L + δ gives a limiting offset h = √(2Lδ + δ²) ≈ 202.0 μm, inside the measured interval.',
      },
      {
        text: 'The conjugate form protects the small computed difference. A higher precision calculation would refine those endpoint values. A narrower uncertainty on the offset would be needed to narrow the physical interval.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Floating-point numbers',
      url: 'https://fncbook.com/python/floating-point/',
      lookFor:
        'Locate the hidden leading bit and distinguish spacing from the bound on relative rounding error.',
    },
    {
      title: 'Driscoll & Braun · Problems and conditioning',
      url: 'https://fncbook.com/python/conditioning/',
      lookFor: 'Identify the scaling in the relative condition number of a scalar map.',
    },
    {
      title: 'Python tutorial · Floating-point arithmetic and representation',
      url: 'https://docs.python.org/3/tutorial/floatingpoint.html',
      lookFor: 'Compare a stored binary approximation with its printed decimal representation in Python.',
    },
  ],
} satisfies Week
