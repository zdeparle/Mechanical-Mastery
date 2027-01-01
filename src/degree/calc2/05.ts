import {limit} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/05'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[limit],
  id: '05',
  title: 'Improper integrals and numerical error',
  question:
    'A sensor stops logging while power is still decaying. How much energy might be missing, including the error between samples?',
  goals: [
    'Define an integral at each infinite endpoint or interior singularity using independent limits.',
    'Decide convergence by a power law or comparison, and bound an omitted tail.',
    'Use midpoint, trapezoidal and Simpson estimates with justified smoothness, panel counts and error budgets.',
  ],
  needs: [
    'Evaluate one-sided limits and distinguish a finite limit from unbounded growth.',
    'Integrate powers, exponentials and reciprocal functions.',
    'Use a definite integral to accumulate a rate.',
    'Find the area under 1/√x from ε to 1 before letting ε fall to zero. Check the sign of the endpoint term. Removing a strip must reduce the area below 2.',
  ],
  workshop: '12-03',
  onPaper: {
    after: 'Translate an accuracy request into a panel count',
    title: 'Four or eight panels for the power record?',
    ask: 'You estimate energy over two seconds with the composite Simpson rule. Each power reading can be off by as much as 0.02 W, and all errors could have the same sign. If you use eight equal panels instead of four, can you guarantee that the reading errors contribute less than 0.03 J to the energy estimate? Ignore quadrature error.',
    steps: [
      {
        text: 'The four-panel grid has h = 0.5 s. Include h/3 when adding the positive quadrature weights. The resulting weights have units of time.',
        math: '\\sum_i w_i=\\frac{0.5}{3}(1+4+2+4+1)=2\\ \\mathrm s',
      },
      {
        text: 'The largest possible error occurs when every sample is high by 0.02 W or every sample is low by that amount. Both signs are allowed.',
        math: '\\left|\\sum_iw_i e_i\\right|\\le(0.02\\ \\mathrm W)(2\\ \\mathrm s)=0.04\\ \\mathrm J',
      },
      {
        text: 'The bound is attainable. It exceeds 0.03 J, and doubling the panel count leaves the sum of the weights unchanged.',
      },
    ],
    verify:
      'Simpson quadrature integrates a constant exactly. Add 0.02 W everywhere to a 1 W record and either grid returns 2.04 J. That is 0.04 J above the true 2 J. Refinement alone cannot eliminate the bias.',
  },
  sections: [
    {
      title: 'Replace the endpoint with a variable',
      steps: [
        {
          text: 'An infinite endpoint specifies a limit of finite integrals. Integrate to a movable cutoff B, keep every boundary term and then let B grow. Convergence means that limit exists as a finite number.',
          math: String.raw`\int_a^\infty f(x)\,dx=\lim_{B\to\infty}\int_a^B f(x)\,dx`,
        },
        {
          text: 'If the integrand blows up at the left endpoint of a finite interval, begin at a + ε and let ε decrease to zero. At an interior singularity, split into two integrals and require each one-sided limit separately.',
        },
        {
          text: 'Equal cutoffs can force cancellation. For 1/x between −1 and 1, the left integral tends to negative infinity and the right to positive infinity. The symmetric principal value is zero. The ordinary improper integral diverges.',
        },
        {
          text: 'When both endpoints are infinite, split at any ordinary finite point. A relation between the two cutoffs must never decide whether the ordinary integral exists.',
        },
      ],
    },
    {
      title: 'A power behaves differently near zero and far away',
      steps: [
        {
          text: 'For p different from one, the antiderivative contains a power with exponent 1 − p. At p equal to one a logarithm appears. Evaluate the endpoint in question before selecting a criterion.',
          math: String.raw`\int_1^B x^{-p}\,dx=\frac{B^{1-p}-1}{1-p}\quad(p\ne1)`,
        },
        {
          text: 'A negative exponent makes the boundary term vanish at infinity. A positive exponent makes it vanish at zero. The borderline logarithm diverges in both cases.',
          math: String.raw`\begin{aligned}\int_1^\infty x^{-p}\,dx&=\frac1{p-1}&& (p>1)\\ \int_0^1 x^{-p}\,dx&=\frac1{1-p}&& (p<1)\end{aligned}`,
        },
        {
          text: 'For a nonnegative function on a tail, a larger integrable function proves convergence and gives a remainder bound. A smaller function with divergent integral proves divergence. A larger divergent function gives no decision.',
        },
        {
          text: 'For a signed signal, bounding the integral of its absolute value controls the possible signed error. If that bound fails, cancellation may still permit convergence.',
        },
      ],
    },
    {
      title: 'What happens between recorded values?',
      steps: [
        {
          text: 'Use n equal panels of width h. Let fᵢ be the value at the ith node, starting at i = 0. Midpoint takes the value halfway across each panel. Trapezoids connect the endpoint values with straight lines.',
          math: String.raw`\begin{aligned}h&=(b-a)/n\\M_n&=h\sum_{i=0}^{n-1} f(a+(i+1/2)h)\\T_n&=h\left(\tfrac12 f_0+\sum_{i=1}^{n-1} f_i+\tfrac12 f_n\right)\end{aligned}`,
        },
        {
          text: 'For a convex function the chord lies above the graph, so trapezoids overestimate. Midpoint underestimates. Both inequalities reverse for a concave function.',
        },
        {
          text: 'Where does the weight of four come from? Center two panels of width h on zero. The straight part bt of a quadratic cancels between the left and right halves. Its constant part contributes 2ah and its curved part contributes 2ch³/3.',
          math: String.raw`q(t)=a+bt+ct^2,\qquad \int_{-h}^{h}q(t)\,dt=2ah+\frac{2ch^3}{3}`,
        },
        {
          text: 'Add the endpoint readings. Their sum is 2a + 2ch². Take four more copies of the middle reading a, then multiply by h/3. The result is exactly the integral above. A cubic term would cancel too, by the same left–right symmetry.',
          math: String.raw`\int_{-h}^{h}q(t)\,dt=\frac h3\left[q(-h)+4q(0)+q(h)\right]`,
        },
        {
          text: 'Simpson’s rule fits a quadratic through each group of three consecutive nodes spanning two panels. Use an even number of panels. Interior nodes shared by two groups receive weight two.',
          math: String.raw`S_n=\frac h3(f_0+4f_1+2f_2+\cdots+4f_{n-1}+f_n)`,
        },
        {
          text: 'A grid with 21 endpoint samples has 20 panels. Without a model, that grid contains no direct measurements at the 20 panel midpoints. Unequal time steps require separate treatment.',
        },
      ],
    },
    {
      title: 'Translate an accuracy request into a panel count',
      steps: [
        {
          text: 'Let K₂ bound the absolute second derivative on the entire interval, with that derivative continuous. For the exact integral I, these absolute errors have the same units as I.',
          math: String.raw`\begin{aligned}|I-M_n|&\le K_2(b-a)h^2/24\\|I-T_n|&\le K_2(b-a)h^2/12\end{aligned}`,
        },
        {
          text: 'If a continuous fourth derivative has absolute value bounded by K₄, an even n gives a stronger power of h for Simpson’s rule.',
          math: String.raw`|I-S_n|\le K_4(b-a)h^4/180`,
        },
        {
          text: 'For a relative error divide absolute error by the absolute exact value when it is nonzero. Near zero, specify an absolute tolerance in physical units instead. Bound cutoff, quadrature and measurement errors separately and add worst-case magnitudes.',
        },
        {
          text: 'A derivative bound needs justification between samples. Agreement on two grids is useful evidence, yet both grids can miss a narrow peak at the same place. A singularity also invalidates a smoothness bound across that point.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Finite area under an infinite peak',
      prompt:
        'A dimensionless profile is 1/√(2 − x) on 0 ≤ x < 2. Does its total area exist? Find it if it does.',
      steps: [
        {
          text: 'Keep the upper bound below two. The inner derivative is negative, so the primitive carries a minus sign.',
          math: String.raw`\int_0^{2-\varepsilon}(2-x)^{-1/2}\,dx=2\sqrt2-2\sqrt{\varepsilon}`,
        },
        {
          text: 'As ε approaches zero from above, the lost area tends to zero. The integral converges to 2√2 although the height becomes unbounded.',
        },
      ],
      check:
        'The local exponent is 1/2, below the near-zero threshold of one. Direct endpoint sampling would still try to divide by zero.',
    },
    {
      title: 'Bound a tail without integrating the original expression',
      prompt:
        'A dimensionless residual is 1/(1 + x³) for x ≥ 0. If the calculation stops at 20, bound the missing area.',
      steps: [
        {
          text: 'For x at least 20, removing the positive one from the denominator increases the integrand. The resulting comparison is a convergent power law.',
          math: String.raw`0\le\int_{20}^\infty\frac{dx}{1+x^3}\le\int_{20}^\infty x^{-3}\,dx`,
        },
        {
          text: 'Evaluate the comparison at a finite upper endpoint, then pass to the limit. The omitted area is at most 0.00125.',
          math: String.raw`\lim_{B\to\infty}\left(\frac1{2(20)^2}-\frac1{2B^2}\right)=\frac1{800}`,
        },
      ],
      check:
        'Doubling the cutoff would divide this bound by four. The actual missing area is smaller than the comparison value.',
    },
    {
      title: 'Three estimates from the same interval',
      prompt:
        'Estimate the integral of 1/(1 + x) from zero to one with four equal panels. Compare the three rules and verify one error bound.',
      steps: [
        {
          text: 'With width 1/4, the endpoint samples are 1, 4/5, 2/3, 4/7 and 1/2. The midpoint samples use denominators 9, 11, 13 and 15 after writing each value with numerator 8.',
        },
        {
          text: 'Weight the samples according to each rule. The positive second derivative predicts the ordering of midpoint and trapezoids.',
          math: String.raw`M_4\approx0.691220,\quad T_4\approx0.697024,\quad S_4\approx0.693254`,
        },
        {
          text: 'The exact integral is ln 2, about 0.693147. The fourth derivative is 24/(1 + x)⁵, so a maximum of 24 gives the bound below.',
          math: String.raw`|I-S_4|\le\frac{24}{180(4)^4}\approx0.000521`,
        },
      ],
      check:
        'The actual Simpson error is about 0.000107. The bound is conservative, yet it excludes errors larger than about 0.000521 without requiring the exact integral.',
    },
    {
      title: 'When should the energy recorder stop?',
      prompt:
        'A model gives a pulse P = 6 exp(−√u)/√u W with u = t/(4 s) and t > 0. A logger refuses a sample at zero. Can the pulse still have finite total energy? Find the first whole second by which at least 99% of that energy has arrived.',
      steps: [
        {
          text: 'Keep a positive lower time and a finite upper time. Put z = √u. The derivative of t supplies the very factor the denominator needs.',
          math: String.raw`t=(4\,\mathrm s)z^2,\qquad dt=(8\,\mathrm s)z\,dz,\qquad P\,dt=(48\,\mathrm J)e^{-z}\,dz`,
        },
        {
          text: 'The transformed integrand has a finite limit at the origin. Let the lower endpoint tend to zero first, then send the upper endpoint to infinity.',
          math: String.raw`E(T)=48(1-e^{-\sqrt{T/(4\,\mathrm s)}})\,\mathrm J,\qquad E_\infty=48\,\mathrm J`,
        },
        {
          text: 'Set the missing fraction to at most 0.01. Take logarithms and use the nonnegative square root before squaring.',
          math: String.raw`e^{-\sqrt{T/(4\,\mathrm s)}}\le0.01\quad\Longrightarrow\quad T\ge (4\,\mathrm s)(\ln100)^2\approx84.8304\,\mathrm s`,
        },
        {
          text: 'Choose 85 s. The missing share falls from about 1.023% at 84 s to 0.995% at 85 s. This screen concerns the omitted tail only.',
        },
      ],
      check:
        'At 16 s the model delivers about 41.504 J. One can integrate in z or treat the first interval exactly. A finite energy integral gives no finite power rating at t = 0.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'For x at least 1, the signal 1/√(x² + 4) falls to zero. Which comparison settles its integral to infinity?',
      options: [
        {
          text: 'It lies below 1/x, so its integral converges.',
          feedback: 'The upper comparison has divergent integral. It gives no finite ceiling.',
        },
        {
          text: 'It is at least 1/(x√5), so its integral diverges.',
          feedback:
            'For x ≥ 1 the denominator is at most √5 times x. The smaller reciprocal already has infinite area.',
        },
        {
          text: 'Its limit is zero, so its integral converges.',
          feedback:
            'Pointwise decay says little about the sum of all later contributions. The function 1/x also tends to zero.',
        },
      ],
      correct: 1,
      hint: 'For x ≥ 1, bound the constant 4 using a multiple of x².',
      solution: [
        {
          text: 'Use x² + 4 ≤ 5x². Taking the positive square root and then the reciprocal reverses the comparison at the reciprocal step.',
          math: String.raw`\int_1^B\frac{dx}{\sqrt{x^2+4}}\ge\frac{\ln B}{\sqrt5}`,
        },
      ],
      check: 'As B grows the lower bound becomes arbitrarily large. A finite total is impossible.',
    },
    {
      kind: 'number',
      prompt: 'Handle the interior singularity using separate one-sided limits. What total area results?',
      math: String.raw`\int_{-1}^4\frac{dx}{\sqrt{|x|}}`,
      label: 'Total area',
      unit: '',
      value: 6,
      abs: 0.0001,
      slips: [
        {
          value: 2,
          feedback:
            'Two is the area on the negative interval. Integrate from a positive cutoff to 4 as well, then take that cutoff to zero.',
        },
        {
          value: 4,
          feedback: 'That is the contribution to the right of zero. Evaluate the left piece as well.',
        },
      ],
      hint: 'Set u = −x on the negative interval, then integrate the same positive power law twice.',
      solution: [
        {
          text: 'On the left let u = −x so that reversing the limits cancels the minus sign from dx. The interval from −1 to −a contributes 2(1 − √a). On the right integrate from b to 4 to get 2(2 − √b). Each contribution has its own finite limit.',
          math: String.raw`\lim_{a\downarrow0}2(1-\sqrt a)+\lim_{b\downarrow0}2(2-\sqrt b)=6`,
        },
      ],
      check:
        'The right interval is four times as long, but its contribution is only twice as large because the antiderivative scales as a square root.',
    },
    {
      kind: 'number',
      prompt:
        'A trolley has measured signed velocities 0, 2, 3, −1 and −2 m/s at equal 0.50 s intervals. Estimate its signed displacement using composite Simpson weighting. Report three decimal places in meters.',
      label: 'Estimated displacement',
      unit: 'm',
      value: 4 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 8 / 3,
          feedback:
            'The sample spacing is half a second. Apply the time factor to the weighted velocity sum.',
        },
        {
          value: 1.5,
          feedback: 'That is the trapezoidal estimate. Inspect the alternating Simpson weights.',
        },
      ],
      hint: 'Five nodes form four panels. Keep the measured negative velocities when summing.',
      solution: [
        {
          text: 'The sample spacing multiplies the weighted velocity sum. Adjacent pairs of panels share the middle endpoint.',
          math: String.raw`S_4=\frac{0.50}{3}(0+4(2)+2(3)+4(-1)-2)\,\mathrm m\approx1.333\,\mathrm m`,
        },
      ],
      check:
        'The final negative readings reduce the displacement. Distance traveled would require handling the reversal and the magnitude of velocity.',
    },
    discrete({
      kind: 'number',
      prompt:
        'Use the composite Simpson error bound for x⁴ on [0, 1] with the exact fourth derivative. Count each equal subinterval between adjacent grid points as one panel. What is the smallest admissible panel count that guarantees error at most 0.0001?',
      label: 'Panels',
      unit: 'count',
      value: 8,
      abs: 0.001,
      slips: [
        { value: 6, feedback: 'At six panels the bound is about 0.0001029, just over the limit.' },
        {
          value: 7,
          feedback: 'Seven meets the numerical inequality. Simpson panels must also come in pairs.',
        },
        { value: 9, feedback: 'Nine is the number of endpoint samples for eight panels.' },
      ],
      hint: 'Solve the bound for n to the fourth power, then impose the rule’s parity condition.',
      solution: [
        {
          text: 'The fourth derivative is the constant 24. Isolate n before rounding.',
          math: String.raw`n\ge\left(\frac{24}{180(0.0001)}\right)^{1/4}\approx6.043`,
        },
        { text: 'Six panels miss the bound. Seven cannot form pairs of panels, so the first admissible grid has 8 panels and 9 sample points.' },
      ],
      check:
        'At eight panels the bound is about 0.0000326. Doubling to sixteen would reduce it by a factor of sixteen.',
    },{count:['panel','panels','subinterval','subintervals']}),
    {
      kind: 'choice',
      prompt:
        'A logger samples an unknown smooth power curve at one-second intervals. Which extra fact could justify a rigorous trapezoidal error bound over the full recorded interval?',
      options: [
        {
          text: 'A bound on the magnitude of the second derivative of power throughout the run.',
          feedback: 'That supplies the curvature information needed by the composite bound.',
        },
        {
          text: 'The largest magnitude of a secant slope formed from any two sampled powers.',
          feedback: 'The curve can bend sharply between samples while retaining all those slopes.',
        },
        {
          text: 'The change in the estimate after removing every other interior sample.',
          feedback: 'A narrow unsampled pulse could be missing from both grids.',
        },
      ],
      correct: 0,
      hint: 'Consider what could happen between two identical endpoint readings.',
      solution: [
        {
          text: 'A straight interpolant misses curvature. The theorem uses a second-derivative bound over the continuous interval. The measurement uncertainty would then need a separate allowance.',
        },
      ],
      check:
        'The error estimate applies to the finite window. It cannot certify how much energy the sensor missed after shutdown.',
    },
  ],
  assignment: {
    title: 'Specify the last sample and the sample rate',
    brief:
      'A model predicts residual heating power P(t) = 10 exp(−t/2) W for t ≥ 0, with t in seconds. Specify a uniform composite Simpson grid starting at zero to estimate all future energy with absolute error at most 0.010 J. Reserve at most 0.005 J each for the omitted tail and the finite-window quadrature. Assume exact samples and arithmetic.',
    deliverables: [
      'Choose the first whole-second cutoff satisfying the tail allowance. Show the limiting calculation.',
      'Bound the fourth derivative throughout the retained interval. Find the smallest even panel count justified by this bound and report the sample spacing and number of readings.',
      'Calculate the resulting energy estimate. Compare its actual error against the combined bound using the exact infinite integral.',
      'Explain which guarantee would require revision if the instrument rounded its power readings.',
    ],
    review: [
      {
        text: 'The omitted tail is 20 exp(−T/2) J. Solving the inequality gives a cutoff of at least 16.5881 s. Use T = 17 s, leaving about 0.004069 J unmeasured.',
      },
      {
        text: 'Every differentiation of the exponential multiplies by −1/2 per second. The maximum absolute fourth derivative occurs at zero and is 10/16 W/s⁴. With h = 17/n seconds, the Simpson bound K₄(17 s)h⁴/180 now contains five powers of 17. Solving for n gives a lower bound of about 31.512 before rounding.',
        math: String.raw`n\ge\left(\frac{(10/16)\,17^5}{180(0.005)}\right)^{1/4}`,
      },
      {
        text: 'Choose 32 panels and 33 readings with spacing 0.53125 s. The Simpson bound is about 0.004702 J. Together with the tail it gives an error ceiling of about 0.008771 J before rounding.',
      },
      {
        text: 'At the 33 nodes use Pᵢ = 10 exp(−17i/64) W, i = 0 through 32. Multiply the sum with weights 1, 4, 2, …, 4, 1 by (17/32)/3 seconds to obtain 19.996479 J. The finite-window value is about 19.995931 J, so the quadrature overestimates it by about 0.000548 J. This partially offsets the omitted tail. The error against the full 20 J is about 0.003521 J. The guarantee allows either sign.',
      },
      {
        text: 'If each reading were uncertain by at most δ W, the positive quadrature weights sum to 17 s and could add as much as 17δ J. The two existing bounds consume about 0.00877104 J. The remaining allowance divided by 17 s permits about 72.29 μW of absolute error per sample with this grid.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §3.7 · Improper Integrals',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-7-improper-integrals',
      lookFor:
        'Trace both limits at an interior singularity. Identify exactly which comparison direction proves each conclusion.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §3.6 · Numerical Integration',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration',
      lookFor:
        'Compare midpoint, trapezoidal and Simpson bounds for the same function. Check the derivative order and whether the interval count must be even.',
    },
  ],
} satisfies Week
