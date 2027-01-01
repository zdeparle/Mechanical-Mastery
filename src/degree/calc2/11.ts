import {geometric} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/11'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[geometric],
  id: '11',
  title: 'Convergence tests for positive series',
  question:
    'A deflection estimate keeps one positive contribution from each mode. How many modes are enough to bound everything left out?',
  goals: [
    'Choose a convergence test from the structure of the terms and check its hypotheses.',
    'Use direct and limit comparison, distinguishing a failed test from a divergent series.',
    'Bound a positive tail from both sides and turn a physical tolerance into a defensible truncation index.',
  ],
  needs: [
    'Work with partial sums and the tail of a geometric series.',
    'Evaluate improper integrals of powers and logarithmic substitutions.',
    'Solve inequalities for a positive integer.',
    'Compare the first four terms of 1/n and 1/n². The second list is smaller. Which list would need a finite total to put an upper bound on both? A ceiling on the larger list would cover the smaller one too.',
  ],
  workshop: '12-03',
  sections: [
    {
      title: 'Start with the term and then the sum',
      steps: [
        {
          text: 'If terms fail to approach zero, stop. Their sum diverges. If they do approach zero, study the partial sums. With nonnegative terms the partial sums are nondecreasing, so a finite upper bound proves convergence.',
        },
        {
          text: 'Changing finitely many finite terms changes the sum by a finite amount and preserves convergence behavior. This lets you work on a tail where a sign or monotonicity condition first becomes true.',
        },
        {
          text: 'Suppose 0 ≤ aₙ ≤ bₙ from index N onward. If the b-series converges, the entire b-tail gives one finite bound for every partial sum of the a-tail. The a-series then converges. Equivalently, divergence of the smaller series forces divergence of the larger.',
          math: String.raw`\sum_{n=N}^M a_n\le\sum_{n=N}^M b_n\le\sum_{n=N}^\infty b_n<\infty\qquad(M\ge N)`,
        },
        {
          text: 'A separate finite number for each M would be too weak. Take aₙ = bₙ = 1/n. Every finite comparison holds, yet no single ceiling contains all the partial sums.',
        },
        {
          text: 'When a direct inequality is awkward, divide by a known positive comparison sequence. If the quotient approaches a finite, strictly positive number, eventual upper and lower constant multiples force the same convergence behavior.',
          math: String.raw`\frac{a_n}{b_n}\to L,\quad 0<L<\infty\quad\Longrightarrow\quad\frac L2 b_n\le a_n\le 2L b_n\ \text{eventually}`,
        },
      ],
    },
    {
      title: 'Put an integral on each side of the remainder',
      steps: [
        {
          text: 'Suppose f is continuous, positive and decreasing from some index onward and f(n) = aₙ. Compare each unit-width rectangle with the curve beside it. On [n, n + 1] the rectangle of height f(n) lies above the curve, while on [n − 1, n] it lies below. Thus the term f(n) is bounded below by the integral on its right and above by the integral on its left.',
        },
        {
          text: 'After keeping terms through N within that decreasing range, the omitted terms start at N + 1. The two integrals bracket the same sum. Convergence of the integral and the series agree.',
          math: String.raw`\int_{N+1}^\infty f(x)\,dx\le R_N=\sum_{n=N+1}^\infty a_n\le\int_N^\infty f(x)\,dx`,
        },
        {
          text: 'For positive p this proves that the sum of 1/nᵖ converges exactly when p exceeds one. For p ≤ 0 the terms fail the zero-limit test. The integral and the sum generally have different numerical values.',
        },
        {
          text: 'If you add the midpoint of the remainder bracket to the partial sum, the new error is at most half the bracket width. This can tighten an estimate without changing which terms were computed.',
        },
      ],
    },
    {
      title: 'Factorials, powers and a geometric ceiling',
      steps: [
        {
          text: 'For a positive integer n, the factorial n! multiplies the integers from 1 through n. Define 0! = 1. Since (n + 1)! = (n + 1)n!, a ratio of neighboring terms can remove a long product. Try this with eventually positive terms containing factorials or fixed powers. For an entire expression raised to n, try the nth root. Use a limit only when it exists.',
          math: String.raw`L_{\rm ratio}=\lim_{n\to\infty}\frac{a_{n+1}}{a_n},\qquad L_{\rm root}=\lim_{n\to\infty}\sqrt[n]{a_n}`,
        },
        {
          text: 'When the limit L is below one, choose q strictly between L and one. For a root test, eventually the nth root is below q, so aₙ ≤ qⁿ. For a ratio test, eventually every new term is at most q times the previous one. Both comparisons give a convergent geometric ceiling. A limit above one, including positive infinity, forces failure of the term test. A limit of one leaves both outcomes possible.',
        },
        {
          text: 'To certify a numerical tail using ratios, establish a specific q below one for every ratio starting at the first omitted term. The limiting ratio alone may be too small for the current index.',
          math: String.raw`\frac{a_{n+1}}{a_n}\le q\quad(n\ge N+1)\quad\Longrightarrow\quad R_N\le\frac{a_{N+1}}{1-q}`,
        },
        {
          text: 'The first omitted positive term is also a lower bound. If it already exceeds the tolerance, the chosen truncation fails regardless of how fast the later terms decay.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A rational expression with a square root',
      prompt:
        'Determine whether the positive series with terms √(4n² + 1)/(n³ + 2) converges, starting at n = 1.',
      steps: [
        {
          text: 'The numerator grows like 2n and the denominator like n³. Choose 1/n² as a comparison, then verify the guess using a limit.',
          math: String.raw`\frac{\sqrt{4n^2+1}/(n^3+2)}{1/n^2}=\frac{\sqrt{4+1/n^2}}{1+2/n^3}\to2`,
        },
        {
          text: 'The positive finite quotient limit transfers convergence from the p-series with p = 2. The value two describes a limiting ratio, so it need not equal the sum.',
        },
      ],
      check:
        'For n at least one, the numerator is at most √5 times n and the denominator is at least n³. Direct comparison supplies a second proof.',
    },
    {
      title: 'A logarithm changes the borderline',
      prompt:
        'For n ≥ 2 compare the sums of 1/(n ln n) and 1/[n(ln n)²]. Both lie below the harmonic term for sufficiently large n. Is that enough?',
      steps: [
        {
          text: 'The harmonic series diverges. A smaller positive series could do either. Use the integral test instead. Both denominators are positive and increasing for x ≥ 2.',
        },
        {
          text: 'Set u = ln x. The factor dx/x becomes du and the lower bound becomes ln 2.',
          math: String.raw`\int_2^\infty\frac{dx}{x(\ln x)^p}=\int_{\ln2}^\infty u^{-p}\,du`,
        },
        {
          text: 'The first case p = 1 diverges logarithmically in u. The second case p = 2 converges, even though the two term sequences differ by just one power of a logarithm.',
        },
      ],
      check:
        'For p = 2 the tail after N lies below 1/ln N. Even this convergent series can demand a very long direct summation for a small tolerance.',
    },
    {
      title: 'A ratio for the whole tail',
      prompt:
        'The dimensionless series with terms 2ⁿ/n! begins at n = 0. Bound the sum omitted after retaining through n = 5.',
      steps: [
        {
          text: 'The ratio from term n to its successor is 2/(n + 1). It decreases toward zero. The first omitted term is at n = 6, so the largest ratio within the omitted tail is 2/7.',
        },
        {
          text: 'Use that ratio for a larger geometric series with the same first term.',
          math: String.raw`\frac{2^6}{6!}\le R_5\le\frac{2^6/6!}{1-2/7}=\frac{28}{225}`,
        },
        {
          text: 'The omitted sum lies between about 0.08889 and 0.12444. The upper bound follows from every later ratio being at most 2/7.',
        },
      ],
      check:
        'Taking the limiting ratio of zero as the current ratio would count only the first omitted term and miss the remaining positive terms.',
    },
    {
      title: 'Does the tail bound ask for an extra term?',
      prompt:
        'Successive positive corrections to a length are 8/[n(n + 1)] nm, starting at n = 1. The omitted length may be at most 0.50 nm. Find the first count certified by the integral-test upper bound using this expression, then the first count that actually suffices.',
      steps: [
        {
          text: 'The continuous extension is positive and decreasing for x ≥ 1. For each omitted integer n, the area on [n − 1, n] is at least the height at n times one. Sum those areas.',
          math: String.raw`R_N\le\int_N^\infty\frac{8\,dx}{x(x+1)}\,\mathrm{nm}=8\ln\!\left(\frac{N+1}N\right)\mathrm{nm}`,
        },
        {
          text: 'Partial fractions give the difference of the logarithms of x and x + 1. Their difference tends to zero. At N = 15 the bound is 0.51631 nm. At 16 it is 0.48500 nm. The decreasing bound first certifies 16.',
        },
        {
          text: 'Now split the discrete terms before sending the last index M to infinity. The adjacent fractions cancel exactly.',
          math: String.raw`\sum_{n=N+1}^M\left(\frac8n-\frac8{n+1}\right)=\frac8{N+1}-\frac8{M+1}`,
        },
        {
          text: 'The true tail is 8/(N + 1) nm. Fifteen terms leave exactly 0.50 nm, and fourteen leave about 0.53333 nm. The integral estimate cost one extra term.',
        },
      ],
      check:
        'A bound above the allowance leaves the decision open. Here the exact calculation settled it. If the requirement were strictly less than 0.50 nm, the count would change.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'For each of the series with terms 1/n and 1/n², the limit of successive-term ratios equals one. Which conclusion is justified?',
      options: [
        {
          text: 'The ratio test proves divergence for both series.',
          feedback: 'The p-series with p = 2 converges even though its ratio limit equals one.',
        },
        {
          text: 'The ratio test proves convergence for both series.',
          feedback:
            'The harmonic terms also decrease at every step. Their ratios get arbitrarily close to one.',
        },
        {
          text: 'The ratio test cannot decide either series.',
          feedback:
            'Integrating the reciprocal gives an unbounded logarithm, while the reciprocal square has a finite tail integral.',
        },
      ],
      correct: 2,
      hint: 'A useful geometric comparison needs a fixed ratio strictly below one throughout the tail.',
      solution: [
        {
          text: 'For any positive p the ratio is (n/(n + 1))ᵖ, with limit one. The p-series criterion instead looks at the exponent itself.',
        },
      ],
      check: 'The same inconclusive ratio can accompany two different convergence behaviors.',
    },
    {
      kind: 'number',
      prompt:
        'For the terms 5/[n(ln n)²] starting at n = 2, retain through n = 4. Give the standard integral-test upper bound for the entire omitted tail, to three decimal places.',
      label: 'Tail upper bound',
      unit: '',
      value: 5 / Math.log(4),
      abs: 0.00055,
      slips: [
        {
          value: 5 / Math.log(5),
          feedback:
            'Starting the integral at five gives the lower comparison. To cover the rectangle at five from above, start one unit earlier.',
        },
      ],
      hint: 'The first missing rectangle is at five. Which adjacent integral lies above a decreasing rectangle?',
      solution: [
        {
          text: 'For x ≥ 4 the function is positive, continuous and decreasing. Substitute u = ln x in the upper comparison integral.',
          math: String.raw`R_4\le5\int_{\ln4}^\infty u^{-2}\,du=\frac5{\ln4}\approx3.607`,
        },
      ],
      check:
        'The lower comparison is about 3.107. Both include all later terms, even though the first omitted term is much smaller.',
    },
    {
      kind: 'choice',
      prompt:
        'For n ≥ 1 let aₙ = (0.7 + 0.1 cos n)ⁿ. Which argument proves convergence of the series ∑aₙ without assuming that cos n has a limit?',
      options: [
        {
          text: 'Compare each term with the upper bound 0.8ⁿ.',
          feedback:
            'Every base lies between 0.6 and 0.8, so a single convergent geometric series dominates all terms.',
        },
        {
          text: 'Average cos n to get an nth-root limit of 0.7.',
          feedback:
            'An average does not establish a pointwise limit. A uniform upper bound is available instead.',
        },
        {
          text: 'Bound each term by the constant one.',
          feedback: 'A constant upper bound on individual terms gives no finite bound on the partial sums.',
        },
      ],
      correct: 0,
      hint: 'The cosine factor stays within a fixed range for every integer n.',
      solution: [
        {
          text: 'Use the maximum possible base. For n starting at one, the resulting geometric upper sum is four.',
          math: String.raw`0<a_n\le(0.8)^n,\qquad \sum_{n=1}^\infty(0.8)^n=4`,
        },
      ],
      check: 'The comparison does not require that any sample actually attain the maximum.',
    },
    {
      kind: 'number',
      prompt:
        'A positive sequence has terms aₙ = n³(4/5)ⁿ. Find the limit of the nth root of aₙ. Enter the limiting number, then decide what it says about the sum.',
      label: 'Root-test limit',
      unit: '',
      value: 0.8,
      abs: 0.0001,
      slips: [
        {
          value: 1,
          feedback:
            'The polynomial’s nth root tends to one, but the exponential contributes an additional factor.',
        },
        {
          value: 0,
          feedback: 'The sequence itself tends to zero. The requested quantity takes the nth root first.',
        },
      ],
      hint: 'Write the nth root of n³ as exp(3 ln n / n).',
      solution: [
        {
          text: 'For t ≥ 1 we have 1/t ≤ 1/√t. Integrate from 1 to n to obtain 0 ≤ ln n ≤ 2(√n − 1). Divide by n. The upper bound tends to zero, so the exponent 3 ln n / n does too. The factor from the exponential part is independent of n.',
          math: String.raw`\sqrt[n]{a_n}=\frac45\exp\left(\frac{3\ln n}n\right)\to\frac45`,
        },
        { text: 'A root-test limit of 0.8 is strictly below one, so the series converges.' },
      ],
      check:
        'The ratio of successive terms also tends to 0.8. Some early terms can grow before the eventual decrease.',
    },
    {
      kind: 'number',
      prompt:
        'The only information about a missing positive tail is that it lies between 0.018 and 0.026 mm. Add the midpoint of that interval to your partial sum. What worst-case absolute error remains in mm?',
      label: 'Guaranteed error ceiling',
      unit: 'mm',
      value: 0.004,
      abs: 0.00001,
      slips: [
        { value: 0.008, feedback: 'That is the full width. The midpoint is equally far from the two ends.' },
        {
          value: 0.022,
          feedback:
            'That is the correction itself. Measure its maximum possible distance from the actual tail.',
        },
      ],
      hint: 'The furthest possible error occurs at one of the two endpoints.',
      solution: [
        {
          text: 'The correction is 0.022 mm. The greatest possible departure is half the width of the bracket.',
          math: String.raw`(0.026-0.018)/2=0.004\ \mathrm{mm}`,
        },
      ],
      check:
        'Both endpoint tails give exactly the stated error. A smaller guarantee requires additional evidence.',
    },
  ],
  assignment: {
    title: 'How many modes should the calculation retain?',
    brief:
      'An idealized model adds positive deflection contributions of 90/nᵖ micrometers for mode numbers n = 1, 2, … . First take p = 3. The omitted deflection must be no greater than 0.005 micrometers. Use the standard integral-test upper bound with f(x) = 90/xᵖ.',
    deliverables: [
      'Justify the integral test. Find the smallest last mode index certified by this bound and check the preceding index.',
      'Bracket the remaining deflection. Use the midpoint correction and report its maximum mathematical error.',
      'The fitted exponent is later revised to 2.5, with the same coefficient. Recalculate the required index. Explain what the mathematical error bound can certify about model error.',
    ],
    review: [
      {
        text: 'For p above one the function is positive, continuous and decreasing on x ≥ 1. Its integral from N to infinity is the upper bound. Replace N with N + 1 for the lower bound.',
        math: String.raw`U_N=\frac{90}{p-1}N^{1-p}\quad\text{in micrometers}`,
      },
      {
        text: 'For p = 3 solve 45/N² ≤ 0.005. At N = 94 the bound is about 0.005093. At N = 95 it is about 0.00498615. This is the first certified count using this bound.',
      },
      {
        text: 'The lower value is 45/96² = 0.0048828125 micrometers. The bracket midpoint is about 0.00493448 micrometers, with error at most 0.00005167 micrometers after rounding the ceiling upward.',
      },
      {
        text: 'For p = 2.5 solve 60/N^(3/2) ≤ 0.005, or N ≥ 12000^(2/3). At 524 modes the bound is about 0.0050021 μm. At 525 it is about 0.00498784 μm, so 525 is the first certified count. The previous bound alone cannot prove that 524 modes would miss the actual tolerance. A change in decay rate matters even though both sums converge.',
      },
      {
        text: 'Each calculation bounds the omission under its assumed infinite model. Deciding which exponent describes an actual structure requires separate evidence about the high modes.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §5.3 · Divergence and Integral Tests',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-3-the-divergence-and-integral-tests',
      lookFor:
        'Sketch the rectangles just beyond the last retained index. Compare the two integral limits used for a remainder.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §5.4 · Comparison Tests',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-4-comparison-tests',
      lookFor:
        'Separate the hypotheses of direct and limit comparison, especially when the quotient tends to zero.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §5.6 · Ratio and Root Tests',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-6-ratio-and-root-tests',
      lookFor:
        'Identify when a ratio simplifies factorials, when an nth root removes a power, and when the resulting limit decides nothing.',
    },
  ],
} satisfies Week
