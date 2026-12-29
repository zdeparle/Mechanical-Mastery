import figures from '../figures/statistics/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Continuous densities and lifetime models',

  question:
    'A seal has already survived 500 hours. Is it as likely as a new one to complete the next 250 hours? The answer depends on the shape of its lifetime distribution.',
  goals: [
    'Recover probabilities and moments by integrating a continuous density.',
    'Standardize a normal measurement and transform a positive random variable.',
    'Distinguish unconditional survival, conditional survival and hazard in exponential and Weibull models.',
  ],
  needs: [
    'Integrate polynomial and exponential functions over stated limits.',
    'Calculate a conditional probability and use natural logarithms.',
  ],
  sections: [
    {
      title: 'Integrate over the possible values',
      steps: [
        {
          text: 'For an absolutely continuous random variable X, its probability density f is nonnegative and integrates to one. The cumulative distribution F(x) accumulates area from the lower tail. A difference of cumulative probabilities gives an interval probability.',
          math: String.raw`F(x)=\int_{-\infty}^{x}f(u)\,du,\qquad P(a<X\le b)=F(b)-F(a)`,
        },
        {
          text: 'A density for a length in mm has units 1/mm and may exceed one. A probability is dimensionless. A single exact value has probability zero under this continuous model. An instrument reporting rounded readings assigns an interval to each displayed value.',
        },
        {
          text: 'Compute E[g(X)] by weighting g with the density. A uniform distribution on [a,b] assigns constant density 1/(b − a) there. Integration gives its midpoint as mean and (b − a)²/12 as variance.',
          math: String.raw`E[X]=\int x f(x)\,dx,\qquad \operatorname{Var}(X)=\int x^2f(x)\,dx-(E[X])^2`,
        },
        {
          text: 'A spring extension X is uniform between 0 and 2 mm. With stiffness 6 N/mm, the energy in N·mm is 3X² when X is entered in mm. Integrate the energy against the original density.',
          math: String.raw`E[3X^2]=\frac12\int_0^2 3x^2\,dx=4\ \mathrm{N\,mm}`,
        },
        {
          text: 'The mean extension is 1 mm, which would store only 3 N·mm. Averaging after the nonlinear calculation preserves the contribution of the larger extensions.',
        },
        {
          text: 'For Y = g(X) with a strictly increasing map, write P(Y ≤ y) as P(X ≤ g⁻¹(y)) within the transformed support. Differentiate where the inverse is smooth. A flat interval carrying positive probability can put a point mass at one output value, so this change of variables needs care when the map is not one-to-one. The density gains a factor equal to the absolute derivative of the inverse. For a decreasing map the inequality reverses before differentiation.',
        },
      ],
    },
    {
      title: 'Use location and scale to calculate a tolerance fraction',
      steps: [
        {
          text: 'A normal variable with mean μ and standard deviation σ > 0 becomes standard normal after subtracting μ and dividing by σ. Denote its standard cumulative distribution by Φ. The standardized limits measure signed distances from the mean in standard deviations.',
          math: String.raw`P(L<X<U)=\Phi\left(\frac{U-\mu}{\sigma}\right)-\Phi\left(\frac{L-\mu}{\sigma}\right)`,
        },
        {
          text: 'Choose a model using process knowledge and data. A normal distribution assigns some probability to every real interval. That can be acceptable for a tightly controlled dimension far from zero and implausible for a highly variable positive lifetime.',
        },
        {
          text: 'For a positive quantity measured relative to a reference x₀, one alternative is lognormal. If log(X/x₀) is normal with mean m and variance s², the median of X is x₀exp(m). Its mean is x₀exp(m + s²/2). The upper tail shifts the mean above the median when s is positive.',
        },
        {
          text: 'Tolerance limits are engineering requirements. A fitted distribution estimates a fraction meeting them under the assumed process. Uncertainty in fitted parameters and changes across production can dominate a very small estimated tail.',
        },
      ],
    },
    {
      title: 'Condition on survival to the current age',
      steps: [
        {
          text: 'For lifetime T ≥ 0, the survival function S(t) is P(T > t). At ages with positive survival, the hazard h(t) is an instantaneous conditional rate with inverse-time units. Over a short duration Δt, the conditional failure probability is approximately h(t)Δt.',
          math: String.raw`S(t)=1-F(t),\qquad h(t)=\frac{f(t)}{S(t)},\qquad P(T>t+u\mid T>t)=\frac{S(t+u)}{S(t)}`,
        },
        {
          text: 'Since S′(t) = −f(t), the hazard is the negative slope of log S(t). For constant λ > 0 and S(0) = 1, integrating this slope gives S(t) = exp(−λt). Integrating S over positive time then gives mean lifetime 1/λ. The conditional survival over an additional u depends only on u. A two-parameter Weibull model lets the hazard change with age through its positive shape β and time scale η.',
          math: String.raw`S(t)=e^{-(t/\eta)^\beta},\qquad h(t)=\frac{\beta}{\eta}(t/\eta)^{\beta-1}`,
        },
        {
          text: 'To find the age by which a fraction p has failed, use survival 1 − p. Invert the Weibull law with a positive scale, a positive shape and 0 < p < 1.',
          math: String.raw`e^{-(t_p/\eta)^\beta}=1-p,\qquad t_p=\eta[-\ln(1-p)]^{1/\beta}`,
        },
        {
          text: 'At η = 600 h and β = 3 the age 300 h leaves survival exp(−1/8). It is about the 11.75th failure percentile. Check an inverse calculation by putting the recovered age back into the original survival law.',
        },
        {
          text: 'For positive age the hazard increases when β > 1, is constant at β = 1 and decreases for β < 1. At age η the survival equals exp(−1) for any shape. Comparing shapes at equal η matches that one survival level. It need not match average lifetimes. That age is generally neither the mean nor the median.',
        },
        {
          text: 'Predict the chance of surviving one additional unit of time starting at age two. Compare a constant hazard with an increasing one at a common scale of four time units.',
          program: {
            source: `from math import exp
def survive(t, shape):
    return exp(-(t/4)**shape)
for_shape = [survive(3,b)/survive(2,b) for b in (1,2)]
print([round(x, 6) for x in for_shape])`,
            output: '[0.778801, 0.731616]',
            explain:
              'For shape one the exponent difference is 1/4. For shape two it is (9 − 4)/16, producing a smaller conditional survival over this interval.',
          },
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Normalize a ramp density',
      prompt:
        'A dimensionless position X has density cx on [0,2] and zero elsewhere. Find c, P(X > 1) and the mean.',
      steps: [
        {
          text: 'Integrating cx from 0 to 2 gives 2c. Set this equal to one, so c = 1/2. The cumulative function inside the support is F(x) = x²/4.',
        },
        {
          text: 'The probability above one is 1 − F(1) = 3/4. Integrate x·x/2 over [0,2] to obtain E[X] = 4/3.',
        },
      ],
      check:
        'More density lies toward the upper endpoint, making a mean above the interval midpoint plausible.',
    },
    {
      title: 'Evaluate asymmetric manufacturing limits',
      prompt:
        'A stable normal dimension has μ = 10.02 mm and σ = 0.02 mm. The allowed interval is 9.98 to 10.04 mm. Use Φ(−2) = 0.02275 and Φ(1) = 0.84134. Estimate the passing fraction.',
      steps: [
        {
          text: 'The lower standardized limit is (9.98 − 10.02)/0.02 = −2. The upper one is (10.04 − 10.02)/0.02 = 1.',
        },
        {
          text: 'Subtract the lower cumulative value from the upper. The estimated fraction is 0.84134 − 0.02275 = 0.81859.',
        },
      ],
      check:
        'The upper tail is 0.15866, much larger than the lower 0.02275. A symmetric tolerance calculation would miss that imbalance.',
    },
    {
      title: 'Transform a speed into a kinetic energy',
      prompt:
        'A 2 kg mass has speed uniformly distributed from 0 to 3 m/s. With speed entered in m/s, numerical energy in J is Y = V². Find the energy distribution and P(Y ≤ 4 J).',
      steps: [
        { text: 'The energy support runs from 0 to 9 J. For y on that interval, Fᵧ(y) = P(V ≤ √y) = √y/3.' },
        {
          text: 'The density is 1/(6√y) for 0 < y < 9 with y entered in joules. Its integrable singularity at zero represents extra probability per small energy interval near zero.',
        },
        { text: 'Evaluating the cumulative function at 4 gives 2/3.' },
      ],
      check:
        'An energy of at most 4 J corresponds to a speed of at most 2 m/s, two thirds of the uniformly occupied speed range.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Probability',
      unit: '',
      value: 0.3,
      abs: 0.0005,
      slips: [
        {
          value: 0.6,
          feedback: 'That is the interval width in millimeters. Divide by the full support width.',
        },
      ],
      prompt:
        'A positioning error is uniform on [−1, 1] mm. Find the probability of an absolute error no larger than 0.3 mm.',
      hint: 'Determine the length of the acceptable interval on both sides of zero.',
      solution: [
        {
          text: 'The interval [−0.3, 0.3] has width 0.6 mm within a total width of 2 mm. Its probability is 0.3.',
        },
      ],
      check: 'The probability is dimensionless even though both widths have length units.',
    },
    {
      kind: 'choice',
      prompt:
        'An instrument rounds a continuously distributed length to the nearest 0.1 mm. Which event corresponds to a displayed 5.0 mm, ignoring zero-probability ties?',
      hint: 'Find the boundaries halfway to the neighboring displayed values.',
      options: [
        {
          text: 'An exact unrounded length of 5.0 mm only.',
          feedback: 'A continuous distribution gives a single exact value probability zero.',
        },
        {
          text: 'Any unrounded value from 4.95 up to 5.05 mm.',
          feedback: 'These are the rounding boundaries for the displayed value.',
        },
        {
          text: 'Any unrounded value from 4.9 to 5.1 mm.',
          feedback: 'The ends of that interval would round to the adjacent displays.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Integrate the underlying density between 4.95 and 5.05 mm. The resulting display probability can be positive even though the underlying variable is continuous.',
        },
      ],
      check: 'Successive 0.1 mm display bins should meet without overlapping positive-length ranges.',
    },
    {
      kind: 'number',
      label: 'Standardized upper limit',
      unit: '',
      value: 1.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.06,
          feedback: 'That is a difference in millimeters. Divide by the standard deviation to remove units.',
        },
      ],
      prompt:
        'A normal diameter has mean 8.00 mm and standard deviation 0.04 mm. What is the standardized upper limit for 8.06 mm?',
      hint: 'Subtract the mean before dividing by the standard deviation.',
      solution: [{ text: 'The limit lies (8.06 − 8.00)/0.04 = 1.5 standard deviations above the mean.' }],
      check: 'An upper limit above the mean must have a positive standardized coordinate.',
    },
    {
      kind: 'choice',
      prompt:
        'A Weibull lifetime has shape 2 and a fixed positive scale. For two equal future intervals, how does survival probability conditioned on being alive at the start change with starting age?',
      hint: 'Expand the difference (t + u)² − t² at a fixed positive u.',
      options: [
        { text: 'It stays constant at all ages.', feedback: 'That memoryless property holds at shape one.' },
        {
          text: 'It rises with increasing age.',
          feedback: 'This model specifies an increasing hazard at positive ages.',
        },
        {
          text: 'It decreases as starting age increases.',
          feedback: 'The conditional exponent magnitude grows with the term 2tu.',
        },
      ],
      correct: 2,
      solution: [
        { text: 'The ratio S(t + u)/S(t) equals exp[−(2tu + u²)/η²]. For u > 0 it decreases as t grows.' },
      ],
      check: 'At t = 0 the formula returns the survival of a new item over u.',
    },
    {
      kind: 'number',
      label: 'Survival probability',
      unit: '',
      value: Math.exp(-0.5),
      abs: 0.0005,
      slips: [
        {
          value: Math.exp(-2.5),
          feedback:
            'That is survival from installation through the final age. Condition on the known earlier survival.',
        },
      ],
      prompt:
        'An exponential lifetime has mean 400 h. Given survival through 800 h, find the probability of surviving another 200 h to three decimal places.',
      hint: 'For a constant hazard, the remaining survival probability depends on additional duration.',
      solution: [{ text: 'The rate is 1/400 per hour. Conditional survival is exp(−200/400) ≈ 0.607.' }],
      check: 'The same value follows from S(1000)/S(800).',
    },
  ],
  assignment: {
    title: 'Assess a seal at two service ages',
    brief:
      'A proposed seal lifetime model is Weibull with scale 1000 h and shape 2, starting at installation. Assume unchanged operating conditions and no competing failure mechanisms. A planned run lasts 250 h. Compare a new seal with one known to be working at 500 h.',
    deliverables: [
      'Find each seal’s conditional probability of completing the run and its corresponding failure probability.',
      'Find the age by which 10% have failed and the median life under the model.',
      'Repeat the conditional comparison for an exponential model with the same scale. Explain what field records would help choose the hazard shape.',
    ],
    review: [
      {
        text: 'New-seal survival is exp(−0.25²) ≈ 0.93941. Used-seal survival is exp[−(0.75² − 0.50²)] ≈ 0.73162. Failure probabilities over the run are about 0.06059 and 0.26838.',
      },
      {
        text: 'Solving S(t) = 0.9 gives 1000√[−log(0.9)] ≈ 324.59 h. At S(t) = 0.5 the median is 1000√log 2 ≈ 832.55 h.',
      },
      {
        text: 'Shape one with scale 1000 h gives exp(−0.25) ≈ 0.77880 at both ages. Compare failure times and the exposure of units still working when observation ends. Record operating conditions and removals. Treating every surviving unit as a failure at the cutoff would distort the fitted hazard.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Normal distribution',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm',
      lookFor:
        'Connect the normal location and scale parameters to the standardized cumulative distribution.',
    },
    {
      title: 'NIST · Exponential life model',
      url: 'https://www.itl.nist.gov/div898/handbook/apr/section1/apr161.htm',
      lookFor: 'Compare constant hazard and exponential reliability with an observed age.',
    },
    {
      title: 'NIST · Weibull life model',
      url: 'https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm',
      lookFor: 'Map the scale and shape parameters to survival and hazard before using a Weibull lifetime.',
    },
  ],
} satisfies Week
