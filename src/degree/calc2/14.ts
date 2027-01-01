import {factorial} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/14'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[factorial],
  id: '14',
  title: 'Taylor polynomials and error bounds',
  question:
    'Can a cubic approximation replace a square root across the full sensor range, and how much of the uncertainty comes from the input itself?',
  goals: [
    'Match derivative data at a chosen center to construct a Taylor polynomial.',
    'Distinguish a finite approximation, a converging power series and equality to the original function.',
    'Choose and verify a degree from a remainder bound, including propagation of a bounded input error.',
  ],
  needs: [
    'Calculate higher derivatives and use factorial notation.',
    'Integrate or differentiate a power series inside its radius.',
    'Bound alternating remainders and apply the mean value theorem.',
    'For p(x) = 2 + 5x³, evaluate p‴(0). You should obtain 30. Dividing by 3! recovers the coefficient 5.',
  ],
  workshop: '08-02',
  sections: [
    {
      title: 'Build a local model from derivative data',
      steps: [
        {
          text: 'At a calibration point a, write the displacement h = x − a. Seek a polynomial that reproduces the value, slope, curvature information and further derivatives of f there through order n.',
          math: String.raw`P_n(a+h)=c_0+c_1h+\cdots+c_n h^n`,
        },
        {
          text: 'Differentiate k times and put h = 0. Lower powers have disappeared. Higher powers still contain h. The surviving coefficient carries a factor k factorial.',
          math: String.raw`c_k=\frac{f^{(k)}(a)}{k!},\qquad P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k`,
        },
        {
          text: 'A Maclaurin polynomial uses center zero. Choose a center near the intended inputs, with derivatives you can evaluate. A missing coefficient changes the number of nonzero terms. For example, the degree-four Taylor polynomial of sine at zero has highest nonzero power three.',
        },
      ],
    },
    {
      title: 'Turn a local match into an interval guarantee',
      steps: [
        {
          text: 'Suppose f has n + 1 continuous derivatives on an interval containing the center and the evaluation point. Taylor’s theorem places the error at a derivative value somewhere between them.',
          math: String.raw`R_n(x)=f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}`,
        },
        {
          text: 'Bound that derivative in magnitude by M throughout the intervening interval. For a whole operating range use the worst derivative bound and the largest distance h from the center.',
          math: String.raw`|R_n(x)|\le\frac{M h^{n+1}}{(n+1)!}`,
        },
        {
          text: 'A bound below the tolerance certifies the approximation. A larger bound leaves the question open. To show failure, exhibit an input with excessive actual error or derive a lower bound.',
        },
        {
          text: 'If a known series alternates with decreasing magnitudes at the chosen point, its first omitted term supplies another error bound. Check the sign pattern for negative inputs too.',
        },
      ],
    },
    {
      title: 'What cancels between two sensors?',
      steps: [
        {
          text: 'Suppose two sensors read a smooth profile f at positions a + h and a − h, where h is positive. Can you average them to estimate the reading at the midpoint? Expand to third order at a. Write the two remainders separately.',
          math: String.raw`\begin{aligned}f(a\pm h)&=f(a)\pm h f'(a)+\tfrac12h^2 f''(a)\\&\quad\pm\tfrac16 h^3 f'''(a)+R_\pm\end{aligned}`,
        },
        {
          text: 'Add the two expressions and halve the result. The first and third derivatives cancel. A curved profile leaves a systematic offset. If you know the curvature at the center you can subtract its contribution.',
          math: String.raw`\frac{f(a+h)+f(a-h)}{2}-f(a)=\frac{h^2}{2}f''(a)+\frac{R_++R_-}{2}`,
        },
        {
          text: 'Suppose the fourth derivative has magnitude at most M throughout the interval. Each remainder is at most Mh⁴/24 in magnitude. The average has the same bound. The two unknown derivative values can occur at different points, and their signs can agree.',
        },
        {
          text: 'Try f(x) = x⁴ centered at zero. Both sensors give h⁴. The midpoint value and curvature are zero. The fourth derivative equals 24, so the actual error reaches the bound at every spacing.',
        },
      ],
    },
    {
      title: 'Recognize the recurring expansions',
      steps: [
        {
          text: 'At zero all derivatives of the exponential are one. Derivatives of sine and cosine repeat in a cycle of four. On the interval from zero to a fixed x, every sine and cosine derivative has magnitude at most 1. All exponential derivatives are bounded there by exp(|x|). The factor |x|ⁿ/n! tends to zero because its successive ratio |x|/(n + 1) eventually stays below 1/2. The Taylor bound therefore tends to zero for each of these functions.',
          math: String.raw`\begin{aligned}e^x&=\sum_{k=0}^\infty\frac{x^k}{k!}\\ \sin x&=\sum_{k=0}^\infty\frac{(-1)^kx^{2k+1}}{(2k+1)!}\\ \cos x&=\sum_{k=0}^\infty\frac{(-1)^kx^{2k}}{(2k)!}\end{aligned}`,
        },
        {
          text: 'For a general real exponent α, repeated differentiation gives a falling product. The binomial expansion below holds for |z| below one. A nonnegative integer exponent gives a terminating polynomial valid everywhere. In the other cases write the coefficients as cₙ. Their recurrence (n + 1)cₙ₊₁ = (α − n)cₙ gives radius one by the ratio test. Let B be this power series. Matching coefficients yields (1 + z)B′ = αB inside the radius, so B(z)/(1 + z)^α has derivative zero. Its value at zero is one. This proves the claimed equality throughout the interval.',
          math: String.raw`(1+z)^\alpha=1+\alpha z+\frac{\alpha(\alpha-1)}{2!}z^2+\frac{\alpha(\alpha-1)(\alpha-2)}{3!}z^3+\cdots`,
        },
        {
          text: 'Integrating the geometric series for 1/(1 + z) gives the logarithm inside |z| below one. Endpoint behavior needs a separate argument.',
          math: String.raw`\ln(1+z)=z-\frac{z^2}{2}+\frac{z^3}{3}-\cdots`,
        },
        {
          text: 'Use dimensionless angles in radians and normalize physical variations by a reference quantity before applying these templates. Restore output units after approximating.',
        },
      ],
    },
    {
      title: 'When does the infinite series describe the function?',
      steps: [
        {
          text: 'A Taylor polynomial is exact at its center through the chosen derivative order. To obtain equality with the infinite series at another point, prove that the remainder at that point tends to zero.',
        },
        {
          text: 'Consider the function equal to exp(−1/x²) away from zero and defined to be zero at zero. Every derivative away from zero is a polynomial in 1/x times the same exponential.',
        },
        {
          text: 'The exponential beats any fixed inverse power as x approaches zero. Repeated difference quotients therefore give zero for every derivative at zero. Its Maclaurin series sums to zero everywhere even though the function is positive away from zero.',
        },
        {
          text: 'This is why local derivative matching, convergence of the series and agreement with the function are three different checks.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recenter a logarithmic calibration',
      prompt:
        'Estimate ln 2.2 using a cubic Taylor polynomial about 2. Give a rigorous error bound without evaluating ln 2.2 first.',
      steps: [
        {
          text: 'Factor the input as 2 times 1.1. The series for ln(1 + z) now uses z = (x − 2)/2, so the evaluation point has z = 0.1.',
          math: String.raw`P_3(x)=\ln2+z-\frac{z^2}2+\frac{z^3}3`,
        },
        {
          text: 'The cubic estimate is about 0.78848051. At this positive z the terms alternate with decreasing magnitudes. The first omitted term is negative.',
          math: String.raw`-\frac{0.1^4}{4}\le\ln(2.2)-P_3(2.2)\le0`,
        },
        {
          text: 'The unrounded polynomial therefore overestimates by at most 0.000025. Using ln(1 + z) directly with z = 1.2 would place the input outside its radius.',
        },
      ],
      check:
        'An independent logarithm evaluation gives approximately 0.78845736. The error has the predicted sign and lies below the bound.',
    },
    {
      title: 'Estimate a short integral without a simple primitive',
      prompt:
        'Approximate the integral of sin x divided by x from zero to 0.25 using the first three nonzero terms. Define the integrand at zero by its limit.',
      steps: [
        {
          text: 'Divide the sine series by x for nonzero x. The resulting constant term is one, supplying the continuous value at zero.',
          math: String.raw`\frac{\sin x}{x}=1-\frac{x^2}{6}+\frac{x^4}{120}-\frac{x^6}{5040}+\cdots`,
        },
        {
          text: 'The series converges on the whole interval and can be integrated term by term. Use b = 0.25.',
          math: String.raw`I\approx b-\frac{b^3}{18}+\frac{b^5}{600}\approx0.249133572`,
        },
        {
          text: 'The omitted integrated terms alternate and decrease here. The first omitted term is negative and has magnitude b⁷/(7 × 5040), less than 1.74 × 10⁻⁹ before rounding the approximation.',
        },
      ],
      check:
        'The integrand is positive and below one for positive x in this range. The integral should be just below 0.25.',
    },
    {
      title: 'Select a degree from a uniform bound',
      prompt:
        'Use the bound eˣ ≤ 2 for 0 ≤ x ≤ 0.5. What is the lowest Maclaurin order certified by that bound for absolute error no greater than 0.001 on this interval?',
      steps: [
        {
          text: 'Every derivative is the exponential, so the same upper bound works for every order. The maximum displacement is half a unit.',
          math: String.raw`B_n=\frac{2(0.5)^{n+1}}{(n+1)!}`,
        },
        {
          text: 'The ratio of one bound to the previous one is 0.5/(n + 1) for order n. The bounds decrease. At order three the bound is about 0.005208 and at order four it is about 0.000521.',
        },
        {
          text: 'Order four is the first certified by this bound. Its polynomial has five terms, including the constant.',
        },
      ],
      check:
        'A direct evaluation at x = 0.5 gives a fourth-order error around 0.000284. A pointwise check supports the interval proof but cannot replace it.',
    },
    {
      title: 'Resolve a small excess stress',
      prompt:
        'A fitted material law defines the excess above a linear response as S(z) = 200[exp(z) − 1 − z] MPa, with dimensionless extension 0 ≤ z ≤ 0.06. Can a cubic Maclaurin polynomial keep the error at or below 0.00010 MPa throughout? If it fails, test a quartic. Use exact arithmetic and exp(0.06) < 1.1.',
      steps: [
        {
          text: 'The constant and linear parts cancel. Retaining cubic order leaves just two powers. Every omitted term is nonnegative over the operating range.',
          math: String.raw`P_3(z)=200\left(\frac{z^2}2+\frac{z^3}6\right)\mathrm{MPa}`,
        },
        {
          text: 'A loose upper bound could leave the decision unresolved. To demonstrate failure, evaluate a lower bound at the largest input. Even the first missing term breaks the allowance.',
          math: String.raw`S(0.06)-P_3(0.06)\ge200\,\frac{(0.06)^4}{24}\,\mathrm{MPa}=0.000108\,\mathrm{MPa}`,
        },
        {
          text: 'Include the quartic term. The fifth derivative is 200 exp(z) MPa, bounded above by 220 MPa on the entire interval. Apply the Taylor bound with the full distance from zero.',
          math: String.raw`|S-P_4|\le\frac{220(0.06)^5}{120}\,\mathrm{MPa}=0.0000014256\,\mathrm{MPa}`,
        },
        {
          text: 'The quartic passes. At the far end it predicts 0.367308 MPa. The guarantee concerns the supplied law and exact arithmetic. It cannot validate the fit to material data.',
        },
      ],
      check:
        'The direct formula gives about 0.36730931 MPa at 0.06, slightly above the quartic. Both the direction and size of the gap agree with the bound.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A dimensionless calibration function satisfies f(3) = 4, f′(3) = −2 and f″(3) = 6. What does its quadratic Taylor polynomial predict at x = 3.2?',
      label: 'Quadratic prediction',
      unit: '',
      value: 3.72,
      abs: 0.0005,
      slips: [
        {
          value: 3.84,
          feedback: 'The second derivative is twice the coefficient of the squared displacement.',
        },
        {
          value: 3.6,
          feedback: 'That is the linear prediction. Include the second derivative contribution.',
        },
      ],
      hint: 'Use the offset from the center, 0.2, and divide the second derivative by 2!.',
      solution: [
        {
          text: 'The coefficient of the squared offset is three. The slope term lowers the prediction and the quadratic term raises it.',
          math: String.raw`P_2(3.2)=4-2(0.2)+3(0.2)^2=3.72`,
        },
      ],
      check:
        'Without a third-derivative bound or additional information about f, the exact value at 3.2 remains unknown.',
    },
    {
      kind: 'choice',
      prompt:
        'The Maclaurin series of a smooth real function converges for every real x. What extra evidence would show it equals the function at x = 1?',
      options: [
        {
          text: 'The function has derivatives of every order at zero.',
          feedback:
            'Those derivatives already define the coefficients. A smooth function can still differ from its Taylor series.',
        },
        {
          text: 'The difference f(1) − Pₙ(1) tends to zero.',
          feedback: 'This connects the limit of the polynomial values to the function value itself.',
        },
        {
          text: 'Only finitely many early Taylor coefficients are large.',
          feedback:
            'Coefficient size concerns the series. It does not identify its sum with the value of the original function.',
        },
      ],
      correct: 1,
      hint: 'Write the exact function value as a polynomial plus its remainder and take the limit.',
      solution: [
        {
          text: 'The partial sums of the series are precisely the Taylor polynomial values at that point. Their limit equals f(1) exactly when the remainders vanish.',
          math: String.raw`f(1)=P_n(1)+R_n(1)`,
        },
      ],
      check:
        'The smooth function with all zero Taylor coefficients and positive values away from zero shows why this additional step matters.',
    },
    {
      kind: 'number',
      prompt:
        'A normalized displacement follows exp(−u). Evaluate its cubic Maclaurin polynomial at u = 0.20. Give six decimal places.',
      label: 'Cubic approximation',
      unit: '',
      value: 1 - 0.2 + 0.2 ** 2 / 2 - 0.2 ** 3 / 6,
      abs: 0.00000055,
      slips: [
        {
          value: Math.exp(-0.2),
          feedback:
            'That is the exact exponential to the requested precision. Evaluate only through the cubic term.',
        },
        { value: 0.82, feedback: 'The quadratic polynomial ends here. One negative cubic term remains.' },
      ],
      hint: 'Substitute −u for x in the exponential expansion. Keep terms up to power three.',
      solution: [
        {
          text: 'Use the alternating signs that follow from the negative argument.',
          math: String.raw`P_3(0.20)=1-0.20+\frac{0.20^2}{2}-\frac{0.20^3}{6}\approx0.818667`,
        },
      ],
      check:
        'The next term is positive and smaller than 0.000067. The true exponential is slightly larger than the cubic value.',
    },
    {
      kind: 'number',
      prompt:
        'A 1.0 m arm has vertical displacement sin θ meters from horizontal. Replace sine by θ − θ³/6 for |θ| ≤ 0.30 rad. Using the first omitted sine term, what uniform absolute error bound follows in millimeters? Give five decimal places.',
      label: 'Error bound',
      unit: 'mm',
      value: 0.02025,
      abs: 0.0000051,
      slips: [
        {
          value: 4.5,
          feedback:
            'That is the first omitted term of a linear approximation. The cubic term is already retained.',
        },
      ],
      hint: 'Use the fifth power of the largest angle. Convert the length factor to millimeters.',
      solution: [
        {
          text: 'The alternating magnitudes decrease for these angles. The same magnitude bound holds for negative angles by odd symmetry.',
          math: String.raw`|E|\le1000\,\frac{0.30^5}{5!}\,\mathrm{mm}=0.02025\,\mathrm{mm}`,
        },
      ],
      check:
        'The cubic approximation removes the leading 4.5 mm correction that a purely linear model would omit at the upper endpoint.',
    },
    {
      kind: 'choice',
      prompt:
        'A proposed cubic formula has a proven error ceiling of 0.003 over a range with tolerance 0.002. What follows from this evidence alone?',
      options: [
        {
          text: 'The full range has been shown to fail.',
          feedback:
            'An upper bound supplies no lower bound on the error. Both a smaller true maximum and an actual violation are compatible with this ceiling.',
        },
        {
          text: 'The full range has been shown to pass.',
          feedback: 'The requested tolerance is specific. The current evidence allows error above it.',
        },
        {
          text: 'Compliance remains undecided.',
          feedback: 'A sufficient upper bound and evidence of actual failure are different claims.',
        },
      ],
      correct: 2,
      hint: 'An upper bound of 0.003 allows both 0.001 and 0.0025 as possible actual errors.',
      solution: [
        {
          text: 'A sharper proof might certify the same polynomial. An actual error over 0.002 at a permitted input would disqualify it. A higher-order approximation is another design option.',
        },
      ],
      check:
        'A certified bound of 0.0019 would suffice even without knowing which input has the largest error.',
    },
  ],
  assignment: {
    title: 'Separate polynomial error from input error',
    brief:
      'A sensor model maps a fractional input offset z to speed V(z) = 20√(1 + z) m/s. Both true and reported z lie in [−0.10, 0.10]. The computation budget allows 0.00015 m/s of polynomial error relative to the exact function at the reported input. A separate input specification permits |z_reported − z_true| ≤ 0.00010. Assume exact polynomial arithmetic.',
    deliverables: [
      'Derive the quadratic and cubic Maclaurin polynomials for V. State the dimensionless expansion variable.',
      'Demonstrate whether the quadratic passes by checking z = −0.10. Certify the cubic over the entire interval with the fourth derivative.',
      'Bound the additional error from input uncertainty using the mean value theorem. State a combined worst-case error ceiling relative to the true model speed.',
      'Decide whether increasing polynomial order alone could ensure total error below 0.00015 m/s, and justify the answer with a possible pair of inputs.',
    ],
    review: [
      {
        text: 'Use the generalized binomial coefficients for exponent one half. Dropping the final term gives the quadratic.',
        math: String.raw`P_3(z)=20\left(1+\tfrac12z-\tfrac18z^2+\tfrac1{16}z^3\right)\,\mathrm{m/s}`,
      },
      {
        text: 'At z = −0.10 the exact speed is about 18.973666 m/s. The quadratic gives 18.975, an error near 0.001334 m/s. The cubic gives 18.97375 at that point.',
      },
      {
        text: 'Each differentiation lowers the exponent by one. The fourth derivative is −20(15/16)(1 + z)^(−7/2) m/s. Its magnitude is largest at the lower endpoint because the power is negative. Use 1 + z ≥ 0.90 and |z| ≤ 0.10 over the full interval.',
        math: String.raw`|R_3|\le\frac{20(15/16)(0.90)^{-7/2}(0.10)^4}{24}<0.000113\ \mathrm{m/s}`,
      },
      {
        text: 'Insert the exact model speed at the reported input between the polynomial output and the true speed. This separates the polynomial error just bounded from a difference of two exact speeds. By the mean value theorem the latter is at most (10/√0.90) × 0.00010 m/s, about 0.0010541 m/s. Combining the two ceilings and rounding upward gives 0.001168 m/s.',
      },
      {
        text: 'Suppose the report reads zero. The true input could be −0.00010 or +0.00010. Their exact speeds differ by about 0.002 m/s. Every rule using that one report gives a single estimate and must miss at least one possible speed by half the separation or more. Even a 0.001 m/s miss exceeds the requested total tolerance. Additional polynomial terms cannot resolve the input ambiguity.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §6.3 · Taylor and Maclaurin Series',
      url: 'https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series',
      lookFor:
        'In the remainder theorem, distinguish the unknown intermediate point from an interval-wide derivative bound.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §6.4 · Working with Taylor Series',
      url: 'https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series',
      lookFor:
        'Derive the first four binomial coefficients and check how substituting or integrating changes the next omitted power.',
    },
    {
      title: 'Ohio State University Ximera · Introduction to Taylor series',
      url: 'https://ximera.osu.edu/mooculus/calculus2/introductionToTaylorSeries/digInIntroductionToTaylorSeries',
      lookFor:
        'Inspect the example defined to be zero at the origin. Verify from its coefficients that the resulting Taylor series is identically zero, then compare the original function at x = 1.',
    },
  ],
} satisfies Week
