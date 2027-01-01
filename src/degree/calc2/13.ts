import {ratio} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/13'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[ratio],
  id: '13',
  title: 'Power series and endpoints',
  question:
    'A fast controller uses a polynomial in place of a calibration curve. How far from its center can that expansion be trusted?',
  goals: [
    'Find the center, radius and full real interval of convergence, including zero or infinite radius.',
    'Test each endpoint independently and recheck it after differentiation or integration.',
    'Build a power series from a geometric identity and bound a finite approximation over a whole operating interval.',
  ],
  needs: [
    'Use the ratio and root tests on absolute values.',
    'Recognize geometric, harmonic and alternating series.',
    'Differentiate and integrate integer powers.',
    'Differentiate 2 + 3z + 5z² + 7z³. The z² term in the derivative comes from the cubic and has coefficient 21. Track the old power as well as the new one.',
  ],
  workshop: '02-04',
  onPaper: {
    after:"Build new functions on the interior",
    title:"How much resistance does a taper add?",
    ask:"A conducting strip has constant resistivity. At normalized position u from −1 to 1 its cross-sectional area is A₀(1 + zu), with |z| ≤ 0.4. Assume one-dimensional conduction, so the series resistance in ohms is 6 times the integral of 1/(1 + zu) over this interval. Derive the expansion through z⁴. Does its absolute error stay below 0.01 Ω throughout the range?",
    steps:[
      {text:"Use the geometric series with ratio −zu. Its magnitude is bounded by 0.4 across the strip, so a single shrinking geometric tail controls the whole integral.",
        math:"\\frac1{1+zu}=\\sum_{j=0}^{\\infty}(-zu)^j"},
      {text:"Opposite positions cancel the odd powers. Reversing the strip has no effect on its resistance. The even powers all contribute positively.",
        math:"R=12\\sum_{k=0}^{\\infty}\\frac{z^{2k}}{2k+1}\\ \\mathrm\\Omega,\\qquad R_4=12\\left(1+\\frac{z^2}{3}+\\frac{z^4}{5}\\right)\\mathrm\\Omega"},
      {text:"The first missing denominator is 7. Replace every later denominator by 7 as well to obtain a geometric upper bound.",
        math:"0\\le R-R_4\\le\\frac{12(0.4)^6}{7(1-0.4^2)}\\ \\mathrm\\Omega<0.00836\\ \\mathrm\\Omega"},
      {text:"The quartic meets the 0.01 Ω requirement. The quartic always underestimates the exact resistance for a nonzero taper."},
    ],
    verify:"Integrate directly at z = 0.4. The result is 15 ln(7/3) Ω, about 12.70947 Ω. The polynomial gives 12.70144 Ω. At zero taper both give the uniform value of 12 Ω.",
  },
  sections: [
    {
      title: 'The variable determines a family of series',
      steps: [
        {
          text: 'A power series centered at c assigns a new numerical series to each input x. Treat its constant term separately at x = c. Every other term then vanishes.',
          math: String.raw`f(x)=a_0+\sum_{n=1}^{\infty}a_n(x-c)^n`,
        },
        {
          text: 'Suppose the series converges at a point a positive distance d from its center. Its individual terms there must be bounded. At any smaller distance, multiply this bound by a decaying geometric factor.',
          math: String.raw`|a_n(x-c)^n|\le M\left(\frac{|x-c|}{d}\right)^n,\quad |x-c|<d`,
        },
        {
          text: 'That comparison explains why the interior is symmetric about the center and absolutely convergent. There is a radius R. Outside it, the series diverges. At exactly R the geometric argument loses its strict inequality.',
        },
        {
          text: 'For R = 0 only the center works. For R infinite every real input works. With a positive finite radius, substitute both c − R and c + R into the original series and classify the two outcomes separately.',
        },
      ],
    },
    {
      title: 'Extract the radius without losing missing powers',
      steps: [
        {
          text: 'For eventually nonzero coefficients, use a ratio of neighboring term magnitudes at x different from c. Factor out the common distance to the center.',
          math: String.raw`\left|\frac{a_{n+1}(x-c)^{n+1}}{a_n(x-c)^n}\right|=\left|\frac{a_{n+1}}{a_n}\right||x-c|`,
        },
        {
          text: 'If the coefficient ratio tends to a finite positive L, the interior satisfies L times |x − c| below one. The radius is 1/L. A zero limit gives infinite radius and a ratio tending to infinity gives zero radius.',
        },
        {
          text: 'When intervening coefficients vanish, dividing consecutive coefficients can be meaningless. Apply the test to successive displayed nonzero terms instead, or use a new variable for repeated powers. Convert its convergence condition back into an inequality for x.',
        },
      ],
    },
    {
      title: 'Build new functions on the interior',
      steps: [
        {
          text: 'Start with the geometric identity for |z| less than one. Scaling and shifting z changes the interval in the original variable.',
          math: String.raw`\frac1{1-z}=\sum_{n=0}^\infty z^n`,
        },
        {
          text: 'Inside the radius, a power series can be differentiated or integrated term by term. For integration, anchor the constant by starting at the center. Both new series retain the original radius, though their endpoint behavior can change.',
          math: String.raw`\begin{aligned} f'(x)&=\sum_{n=1}^\infty n a_n(x-c)^{n-1}\\ \int_c^x f(t)\,dt&=\sum_{n=0}^\infty\frac{a_n}{n+1}(x-c)^{n+1}\end{aligned}`,
        },
        {
          text: 'Work on a closed subinterval strictly inside the radius. A larger interior distance supplies a geometric bound on the entire smaller interval, which controls the integrated tail. The derivative introduces an extra n, still dominated by geometric decay there.',
        },
        {
          text: 'Suppose a running sum weights the nth reading by its position n. Differentiating zⁿ brings n down but also lowers the power. Multiply by z to restore it. The constant term drops out.',
          math: String.raw`z\frac{d}{dz}\left(\frac{1}{1-z}\right)=\sum_{n=1}^\infty n z^n=\frac{z}{(1-z)^2}`,
        },
        {
          text: 'At z = 1/2 the weighted sum is 2. Compare its first four terms, 0.5 + 0.5 + 0.375 + 0.25 = 1.625. They fall short in the expected direction. Repeating the operation would attach another factor of n.',
        },
        {
          text: 'For two series about the same center, align equal powers to add them. In a product, all coefficient pairs whose indices add to n contribute to the coefficient of power n. Absolute convergence inside the common interval justifies the collection.',
          math: String.raw`c_n=\sum_{k=0}^n a_k b_{n-k}`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Two different outcomes at the boundary',
      prompt:
        'Find the full real interval of convergence for the series with terms (x − 5)ⁿ/(n 4ⁿ), starting at n = 1.',
      steps: [
        {
          text: 'At x = 5 the series is zero. Otherwise simplify the absolute ratio. Its limit depends only on distance from five.',
          math: String.raw`\lim_{n\to\infty}\frac n{n+1}\frac{|x-5|}4=\frac{|x-5|}4`,
        },
        {
          text: 'This gives radius four and the open interval (1, 9). At x = 1 the series is alternating harmonic and converges conditionally. At x = 9 every term equals 1/n, so it diverges.',
        },
        {
          text: 'Include the left endpoint only. The real interval is [1, 9). The ratio limit at both boundary values was one and gave no decision.',
        },
      ],
      check:
        'The distances to both endpoints are equal. Their signs inside the original powers differ, which is enough to change convergence.',
    },
    {
      title: 'The same factorial on opposite sides',
      prompt:
        'Compare the radii of the series with terms (x − 2)ⁿ/n! and n!(x − 2)ⁿ, each starting at n = 0.',
      steps: [
        {
          text: 'At the center both series reduce to one. Away from the center, their absolute ratios have opposite dependence on n.',
          math: String.raw`\frac{|x-2|}{n+1}\quad\text{and}\quad(n+1)|x-2|`,
        },
        {
          text: 'The first ratio approaches zero for each fixed input, giving infinite radius. The second grows without bound for every nonzero displacement. Its series converges only at two, with radius zero.',
        },
      ],
      check:
        'A very small nonzero displacement can make the second sequence of terms decrease initially. Eventually the factorial wins. A short numerical trace could conceal divergence.',
    },
    {
      title: 'Obtain inverse tangent by integration',
      prompt:
        'Build a power series for arctan x from a geometric series. Determine what happens at both endpoints and justify the value at x = 1.',
      steps: [
        {
          text: 'Set z = −t² in the geometric formula. For |x| below one, integrate from zero to x. The denominator 1 + t² produces inverse tangent.',
          math: String.raw`\arctan x=\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{2n+1}`,
        },
        {
          text: 'At x = 1 the series is alternating with decreasing magnitudes. At −1 the entire series changes sign. Absolute convergence fails at both ends by comparison with the harmonic series.',
        },
        {
          text: 'To identify the endpoint value directly, stop the geometric identity after n = N. Its exact remainder is (−t²)^(N+1)/(1 + t²). Integrating this remainder up to one gives a bound tending to zero.',
          math: String.raw`|E_N|\le\int_0^1 t^{2N+2}\,dt=\frac1{2N+3}`,
        },
        {
          text: 'Thus at x = 1 the integrated series really does sum to arctan 1 = π/4. The explicit finite remainder supplied the endpoint justification.',
        },
      ],
      check:
        'The original geometric series at t = 1 has terms alternating between 1 and −1, so it diverges. Integration preserved radius one while gaining both endpoints.',
    },
    {
      title: 'Build a response from a rule for its slope',
      prompt:
        'A dimensionless sensor model gives y(0) = 0 and y′(z) = 1 + z y(z). Derive a power series about zero. Can three nonzero terms recover y(0.5) with absolute error below 0.000080?',
      steps: [
        {
          text: 'Suppose y is a power series. The starting value gives a₀ = 0. Differentiation lowers every positive power by one, while the factor z on the right raises the powers by one.',
          math: String.raw`\sum_{k=0}^{\infty}(k+1)a_{k+1}z^k=1+\sum_{k=1}^{\infty}a_{k-1}z^k`,
        },
        {
          text: 'Match constants to get a₁ = 1. For k ≥ 1, divide the coefficient on the right by k + 1. Even coefficients trace back to zero.',
          math: String.raw`a_{k+1}=\frac{a_{k-1}}{k+1},\qquad y=z+\frac{z^3}3+\frac{z^5}{15}+\frac{z^7}{105}+\cdots`,
        },
        {
          text: 'From a term of odd degree j to its successor, the magnitude ratio is |z|²/(j + 2). This tends to zero for every fixed nonzero z. The series therefore converges everywhere, and differentiation verifies the slope rule. At zero it has the required value. To check uniqueness, let h be the difference of any two solutions. Then h′ = zh and h(0) = 0. By the product rule h(z) exp(−z²/2) has derivative zero and starts at zero, so the two solutions agree.',
        },
        {
          text: 'At z = 0.5 the first three terms give 0.54375. The first missing term has degree seven. All later ratios are at most 0.25/9. Bound the positive tail geometrically.',
          math: String.raw`0<y(0.5)-0.54375\le\frac{(0.5)^7/105}{1-0.25/9}<0.00007654`,
        },
      ],
      check:
        'The three terms meet the tolerance. As a local check, differentiating them gives 1 + z² + z⁴/3. The first discrepancy with 1 + zy is z⁶/15, supplied by differentiating z⁷/105.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt: 'Find the radius of convergence in x. The exponent advances by two.',
      math: String.raw`\sum_{n=0}^\infty\frac{(x+2)^{2n}}{9^n}`,
      label: 'Radius',
      unit: '',
      value: 3,
      abs: 0.0001,
      slips: [
        { value: 9, feedback: 'The bound of nine applies to the squared distance. Recover distance itself.' },
        {
          value: 1,
          feedback:
            'One is the critical magnitude of the geometric ratio. The ratio must be strictly smaller for convergence. Translate that condition back to x.',
        },
      ],
      hint: 'Write the entire nth term as one quantity raised to n.',
      solution: [
        {
          text: 'The geometric ratio is the squared distance from −2 divided by nine. Require its magnitude to be below one.',
          math: String.raw`\frac{(x+2)^2}9<1\quad\Longleftrightarrow\quad |x+2|<3`,
        },
      ],
      check: 'The endpoints are −5 and 1. At either endpoint every term equals one, so neither is included.',
    },
    {
      kind: 'choice',
      prompt:
        'A power series centered at zero converges at x = −4 and diverges at x = 6. Which conclusion must hold?',
      options: [
        {
          text: 'It converges absolutely at x = 3.',
          feedback: 'Distance three is strictly inside a known convergence distance of four.',
        },
        {
          text: 'It also converges at the opposite point x = 4.',
          feedback:
            'Four might be an endpoint. Convergence at the opposite endpoint alone cannot settle this one.',
        },
        {
          text: 'Its radius is exactly 5.',
          feedback:
            'These observations bound the radius between four and six. They do not locate it exactly.',
        },
      ],
      correct: 0,
      hint: 'Use the strict interior comparison and distinguish the two sides of a possible boundary.',
      solution: [
        {
          text: 'The terms at −4 are bounded because their series converges. At x = 3 the magnitudes are bounded by a constant times (3/4)ⁿ.',
          math: String.raw`|a_n3^n|\le M(3/4)^n`,
        },
      ],
      check:
        'Both a radius of four with a convergent left endpoint and an open interval of radius six can match the observations.',
    },
    {
      kind: 'number',
      prompt: 'Differentiate a geometric series to evaluate this sum exactly. Give four decimal places.',
      math: String.raw`\sum_{n=1}^\infty n\left(\frac15\right)^{n-1}`,
      label: 'Weighted sum',
      unit: '',
      value: 25 / 16,
      abs: 0.000055,
      slips: [
        {
          value: 5 / 16,
          feedback: 'The extra factor of 1/5 would suit exponent n. The exponent here is n − 1.',
        },
        {
          value: 5 / 4,
          feedback:
            'That sums the unweighted geometric series. Differentiating produces n as well as reducing the power.',
        },
      ],
      hint: 'The derivative of zⁿ is n z^(n−1). Substitute the numerical value only after differentiating.',
      solution: [
        {
          text: 'The derivative of the geometric sum is the reciprocal square. The evaluation point is strictly inside the radius.',
          math: String.raw`\left.\frac1{(1-z)^2}\right|_{z=1/5}=\frac{25}{16}=1.5625`,
        },
      ],
      check: 'The first three terms already sum to 1.52. The remaining terms are positive.',
    },
    {
      kind: 'choice',
      prompt:
        'A series is formed by integrating the geometric series for 1/(1 − t) from 0 to x. What is the full interval of convergence of the resulting real power series?',
      options: [
        {
          text: '−1 < x < 1.',
          feedback:
            'The radius stays one, but integration introduces a denominator that can change the endpoints.',
        },
        { text: '−1 ≤ x ≤ 1.', feedback: 'Substituting one yields the positive harmonic series.' },
        {
          text: '−1 ≤ x < 1.',
          feedback:
            'The negative endpoint alternates with decreasing magnitudes. The positive endpoint diverges.',
        },
      ],
      correct: 2,
      hint: 'Write the integrated terms before you substitute −1 and 1.',
      solution: [
        {
          text: 'Inside the original radius the primitive equals −ln(1 − x). Analyze the two endpoints of its new series independently.',
          math: String.raw`\sum_{n=1}^\infty\frac{x^n}{n}`,
        },
        { text: 'At −1 the alternating test applies. At 1 the positive harmonic series diverges.' },
      ],
      check:
        'Differentiating again removes the denominators and restores divergence of the derivative series at both endpoints.',
    },
    {
      kind: 'number',
      prompt: 'For |x| below one, expand the product shown. What is the coefficient of x⁴?',
      math: String.raw`\left(\sum_{n=0}^\infty x^n\right)\left(\sum_{n=0}^\infty\frac{x^n}{2^n}\right)`,
      label: 'Fourth-power coefficient',
      unit: '',
      value: 31 / 16,
      abs: 0.0001,
      slips: [
        {
          value: 1 / 16,
          feedback:
            'That includes only the constant from the first factor and x⁴ from the second. Check all index pairs adding to four.',
        },
        {
          value: 2,
          feedback:
            'That is the entire infinite geometric sum. Exactly five pairs contribute to this coefficient.',
        },
      ],
      hint: 'List the index pairs (0, 4), (1, 3) and continue until the second index is zero.',
      solution: [
        {
          text: 'For a power k from the second factor, choose power 4 − k from the first. The five weights, for k from 0 to 4, sum to 31/16 = 1.9375.',
          math: String.raw`c_4=1+\frac12+\frac14+\frac18+\frac1{16}=\frac{31}{16}`,
        },
      ],
      check:
        'The coefficient grows toward two as the power increases but stays below two at every finite index.',
    },
  ],
  assignment: {
    title: 'Certify a gain approximation over an interval',
    brief:
      'A calibration law has dimensionless gain G(z) = 1/(1 − z)², where z is a signed fractional offset. A controller will use consecutive powers through degree N about zero. Require absolute gain error at most 0.001 throughout −0.20 ≤ z ≤ 0.20. Assume exact arithmetic.',
    deliverables: [
      'Derive the coefficients by differentiating a geometric series. Give the radius and test both endpoints of that series for the gain.',
      'Derive the remainder after degree N from the finite geometric remainder. Justify where the largest absolute error occurs over the operating interval.',
      'Find the least acceptable degree and give the actual polynomial. Evaluate the error at the unfavorable endpoint for the preceding degree.',
      'If the controller doubles its operating range, identify which parts of the argument still apply and whether the original polynomial remains adequate.',
    ],
    review: [
      {
        text: 'Differentiate the geometric formula. Reindex so the coefficient of zⁿ is n + 1. Radius is one. At either endpoint the term magnitude grows without bound.',
      },
      {
        text: 'The geometric tail starting at power N + 2 is z^(N+2)/(1 − z). Its derivative is the gain remainder starting at power N + 1.',
        math: String.raw`R_N(z)=\frac{z^{N+1}[(N+2)-(N+1)z]}{(1-z)^2}`,
      },
      {
        text: 'All gain coefficients are positive. The triangle inequality bounds the whole error by the positive tail at 0.20. Equality occurs there. The degree-four error is 0.0025 and degree-five error is 0.00058. Smaller degrees have larger positive tails.',
      },
      {
        text: 'The least acceptable polynomial has six terms.',
        math: String.raw`P_5(z)=1+2z+3z^2+4z^3+5z^4+6z^5`,
      },
      {
        text: 'On the doubled interval, 0.40 still lies within the radius. The same positive-tail argument puts the largest error there. Degree five gives an error of about 0.05234, well over 0.001. If the longer range is needed, the same formula gives about 0.002039 at degree nine and 0.0008855 at degree ten. Ten is the first degree to meet the longer-range requirement.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 7.1 · Power series',
      url: 'https://www.jirka.org/diffyqs/html/powerseries_section.html',
      lookFor: 'Shift the powers in a derivative so coefficients can be matched at the same index.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §6.1 · Power Series and Functions',
      url: 'https://openstax.org/books/calculus-volume-2/pages/6-1-power-series-and-functions',
      lookFor:
        'Find the center, establish the open interval first, then evaluate each candidate endpoint in the original sum.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §6.2 · Properties of Power Series',
      url: 'https://openstax.org/books/calculus-volume-2/pages/6-2-properties-of-power-series',
      lookFor:
        'Trace the index shift when differentiating. Compare the radius with the full convergence interval after integration.',
    },
  ],
} satisfies Week
