import figures from '../figures/statistics/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Estimation and confidence intervals',

  question:
    'Ten compressors average 8.2 A under a fixed test. How precise is that estimate of the production mean, and does an interval for the mean describe the current of the next compressor?',
  goals: [
    'Compare point estimators by bias, variance and likelihood.',
    'Construct intervals for a mean and variance under explicit sampling assumptions.',
    'Estimate a binomial proportion with a score interval and interpret confidence as procedure coverage.',
  ],
  needs: [
    'Calculate a sample mean, standard deviation and standard error.',
    'Use normal probabilities and differentiate a logarithmic function.',
  ],
  onPaper: {
    after:"Handle a low event count",
    title:"What can fifty quiet screens rule out?",
    ask:"Inspect 50 independent castings once each for pores, with a common unknown fraction p affected. A screen detects 80% of affected castings, never flags sound ones and acts independently across parts. Treat its sensitivity as known. No screens flag. Derive the exact one-sided 95% upper confidence bound on p by inverting the probability of zero flags. How many independent parts would a fixed plan need for zero flags to give a bound at most 5%?",
    steps:[
      {text:"A flag requires both a pore and detection. A quiet result can come from a sound casting or a missed pore. Multiply the quiet probabilities across n parts.",
        math:"P_p(X=0)=(1-0.80p)^n"},
      {text:"A larger affected fraction makes this result less likely. At the upper boundary, the lower tail containing just zero observations has probability 0.05.",
        math:"p_U=\\frac{1-0.05^{1/50}}{0.80}\\approx0.07269"},
      {text:"The upper bound is about 7.27%. To plan for a 5% bound, evaluate zero flags at p = 0.05 and require that probability to be at most 0.05. Dividing by the negative logarithm reverses the inequality.",
        math:"0.96^n\\le0.05\\quad\\Longrightarrow\\quad n\\ge\\frac{\\ln(0.05)}{\\ln(0.96)}\\approx73.39"},
    ],
    verify:"Use 74 independent castings. The zero-flag probability at the target falls from about 0.05079 for 73 parts to 0.04876 for 74. At 40% detection the same calculation would require 149 parts.",
  },
  sections: [
    {
      title: 'Choose an estimator and a loss',
      steps: [
        {
          text: 'An estimator is a statistic used to infer a parameter θ. Before sampling it varies across studies. After data collection it yields a numerical estimate. Its bias is E[θ̂] − θ. Under squared error, variation and bias both contribute to expected loss.',
          math: String.raw`E[(\hat\theta-\theta)^2]=\operatorname{Var}(\hat\theta)+\big(E[\hat\theta]-\theta\big)^2`,
        },
        {
          text: 'A likelihood treats the data as fixed and compares parameter values under a probability model. For k successes in n independent Bernoulli trials with common p, omit factors constant in p and take a logarithm.',
          math: String.raw`\ell(p)=k\log p+(n-k)\log(1-p)+\text{constant}`,
        },
        {
          text: 'For 0 < k < n, setting the derivative k/p − (n − k)/(1 − p) to zero gives the maximum likelihood estimate k/n. The log likelihood has negative second derivative. For zero or all successes the maximum is at the corresponding boundary.',
        },
        {
          text: 'A point estimate of zero failures in a small sample does not establish that the process will never fail. Compare plausible parameters through their uncertainty as well as their fit.',
        },
      ],
    },
    {
      title: 'Invert a sampling distribution',
      steps: [
        {
          text: 'Let X₁ through Xₙ be independent observations from a common normal population. With known σ the standardized mean is standard normal. For a central confidence level 1 − α, let z be the standard normal cumulative quantile at 1 − α/2. Rearrange the central probability statement to bound μ. For a planned total interval width W, the permitted margin on each side is W/2. Solve for the sample size before collecting the data and round the count upward. When the critical value depends on sample size, verify the result at that count and its predecessor.',
          math: String.raw`\bar x\pm z\frac{\sigma}{\sqrt n}`,
        },
        {
          text: 'If σ is unknown, replacing it with the sample standard deviation changes the distribution. Under the normal assumptions the statistic has Student’s t distribution with ν = n − 1 degrees of freedom. Use its cumulative quantile t at 1 − α/2.',
          math: String.raw`\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1},\qquad \bar x\pm t\frac{s}{\sqrt n}`,
        },
        {
          text: 'If the plan calls for an upper confidence bound on μ, place the full tail probability α on the side where the sample mean falls too low. Symmetry of the t distribution gives the bound below. Use its cumulative quantile at 1 − α.',
          math: String.raw`\frac{\bar X-\mu}{S/\sqrt n}\ge -t_{1-\alpha,n-1}\quad\Longleftrightarrow\quad\mu\le\bar X+t_{1-\alpha,n-1}\frac{S}{\sqrt n}`,
        },
        {
          text: 'At n = 6, a mean of 42 s and a standard error of 0.8 s, the one-sided 95% upper bound using a critical value of 2.015 is 43.612 s. This is a limit on a process mean under the sampling model. Individual observations can exceed it.',
        },
        {
          text: 'For the same independent normal model, (n − 1)S²/σ² has a chi-square distribution. Let qₚ be its cumulative p quantile with n − 1 degrees of freedom. Start with qlow ≤ (n − 1)S²/σ² ≤ qhigh. With positive quantiles, the large quantile goes into the denominator of the lower variance endpoint. The small quantile gives the upper endpoint. This reverses their order and gives an asymmetric confidence interval for the population variance.',
          math: String.raw`\left[\frac{(n-1)s^2}{q_{1-\alpha/2}},\frac{(n-1)s^2}{q_{\alpha/2}}\right]`,
        },
        {
          text: 'For three independent normal readings with sample standard deviation 1 mm, the pivot for variance has two degrees of freedom. Take a central 80% interval. The cumulative quantiles at 0.10 and 0.90 are about 0.21072 and 4.60517. Enter the larger one first in the denominators.',
          math: String.raw`\sigma^2\text{ interval in mm}^2:\quad [2/4.60517,\ 2/0.21072]\approx[0.4343,\ 9.4913]`,
        },
        {
          text: 'Taking both square roots gives approximately 0.659 to 3.081 mm for σ. Wide limits are unsurprising with only two independent deviations.',
        },
        {
          text: 'A 95% confidence procedure covers the fixed parameter in 95% of repeated samples under the model when coverage is exact. After observation this particular interval either covers it or misses it. A large-sample normal approximation can have different actual coverage.',
        },
      ],
    },
    {
      title: 'Handle a low event count',
      steps: [
        {
          text: 'An elementary normal interval for a proportion inserts the observed fraction into its own standard error. At zero successes that standard error vanishes. Instead, test candidate probabilities using each candidate’s own variance and retain those within z standard errors.',
        },
        {
          text: 'Retain each candidate p for which n(p̂ − p)² ≤ z²p(1 − p). Move all terms to the left to get (n + z²)p² − (2np̂ + z²)p + np̂² ≤ 0. The interval between the roots is the approximate Wilson score interval below. Use p̂ = k/n, d = 1 + z²/n and the two-sided standard normal critical value z.',
          math: String.raw`\frac{\hat p+z^2/(2n)}{d}\ \pm\ \frac z d\sqrt{\frac{\hat p(1-\hat p)}{n}+\frac{z^2}{4n^2}}`,
        },
        {
          text: 'Predict the upper endpoint after observing zero events in forty independent trials. Compare it with a claim of zero process risk.',
          program: {
            source: `n, z = 40, 1.96
center = z*z/(2*(n+z*z))
print(round(center-center, 4), round(2*center, 4))`,
            output: '0.0 0.0876',
            explain:
              'At zero observed events the Wilson half-width equals its center. The upper endpoint remains positive, reflecting limited evidence from forty trials.',
          },
        },
        {
          text: 'For required guaranteed minimum coverage under a binomial model, consider exact interval inversion. Specify whether a one-sided bound or two-sided interval was planned. A change made after seeing the data changes the procedure’s operating properties.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Estimate mean pressure with a known process spread',
      prompt:
        'A stable normal process has known σ = 6 kPa. A random sample of 36 independent readings gives mean 102 kPa. Find a central 95% confidence interval with z = 1.96.',
      steps: [
        { text: 'The theoretical standard error is 6/√36 = 1 kPa. The margin is 1.96 kPa.' },
        { text: 'Add and subtract the margin to obtain [100.04, 103.96] kPa for the process mean.' },
      ],
      check:
        'Individual readings still have standard deviation 6 kPa. This interval is too narrow to describe a typical individual reading range.',
    },
    {
      title: 'Use a small sample of normal data',
      prompt:
        'Five independently sampled springs have sample mean rate 44 N/mm and s = 2 N/mm. Assume a common normal population with unknown variance. Use t₀.₉₇₅ = 2.776 for four degrees of freedom.',
      steps: [
        {
          text: 'The estimated standard error is 2/√5 ≈ 0.8944 N/mm. The 95% margin is 2.776·2/√5 ≈ 2.483 N/mm.',
        },
        { text: 'The confidence interval for the mean is approximately [41.517, 46.483] N/mm.' },
      ],
      check:
        'Using the known-variance normal multiplier 1.96 would make the interval narrower without accounting for uncertainty in the estimated spread.',
    },
    {
      title: 'Quantify a small reject fraction',
      prompt:
        'Three of twenty independent parts fail a test under a common failure probability. Compute an approximate two-sided 95% Wilson interval using z = 1.96.',
      steps: [
        { text: 'The estimate is 3/20 = 0.15. In the Wilson formula d = 1 + 1.96²/20 = 1.19208.' },
        {
          text: 'The adjusted center is about 0.2064 and the half-width about 0.1540. The interval is approximately [0.0524, 0.3604].',
        },
      ],
      check:
        'The center shifts toward one half. Both endpoints remain possible probabilities despite the small count.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Estimated probability',
      unit: '',
      value: 0.125,
      abs: 0.0005,
      slips: [
        {
          value: 0.875,
          feedback: 'That estimates the complementary probability. The counted event is a reject.',
        },
      ],
      prompt:
        'Under an independent common-probability Bernoulli model, 6 of 48 items are rejected. Find the maximum likelihood estimate of the reject probability.',
      hint: 'Maximize the binomial likelihood with respect to the event probability.',
      solution: [
        {
          text: 'The log-likelihood derivative is 6/p − 42/(1 − p). Setting it to zero gives p̂ = 6/48 = 0.125. The second derivative is negative.',
        },
      ],
      check: 'At this estimate the fitted expected count is six.',
    },
    {
      kind: 'choice',
      prompt:
        'Which statement describes the coverage of an exact 95% confidence interval procedure for a fixed population mean?',
      hint: 'Identify what varies across repeated samples.',
      options: [
        {
          text: 'An interval covers 95% of the individual observations.',
          feedback:
            'Coverage concerns the parameter, while an individual-value range addresses a different question.',
        },
        {
          text: 'The random interval covers the fixed mean with probability 0.95.',
          feedback: 'The random endpoints are generated afresh in repeated studies of the same population.',
        },
        {
          text: 'The population mean varies between samples to fit the interval.',
          feedback: 'The parameter stays fixed. The data and endpoints vary.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'For an exact procedure, the probability over repeated sampling that the random lower and upper limits enclose μ is 0.95.',
        },
      ],
      check: 'Even a valid procedure misses the mean in some samples.',
    },
    {
      kind: 'number',
      label: 'Lower endpoint',
      unit: 'N',
      value: 48.04,
      abs: 0.005,
      slips: [
        {
          value: 51.96,
          feedback: 'The upper endpoint adds the margin. Subtract it for the requested lower endpoint.',
        },
      ],
      prompt:
        'A normal population has known σ = 8 N. An independent sample of 64 gives mean 50 N. Find the lower endpoint of a central 95% confidence interval for the mean using z = 1.96.',
      hint: 'The standard error is the known standard deviation divided by √64.',
      solution: [{ text: 'The standard error is 1 N. The lower endpoint is 50 − 1.96·1 = 48.04 N.' }],
      check: 'A central interval puts this endpoint below the sample mean.',
    },
    {
      kind: 'choice',
      prompt:
        'Four independent measurements come from the same normal population of unknown mean μ and variance. For sample average x̄ and sample standard deviation s, which distribution describes (x̄ − μ)/(s/2)?',
      hint: 'The mean was estimated from the same observations used to calculate spread.',
      options: [
        {
          text: 'A standard normal distribution exactly.',
          feedback: 'The spread in the denominator is an estimate from only four observations.',
        },
        {
          text: 'A chi-square distribution with four degrees of freedom.',
          feedback: 'A chi-square pivot is useful for the variance under normality.',
        },
        {
          text: 'A t distribution with three degrees of freedom.',
          feedback: 'Estimating the common mean leaves three degrees of freedom in the sample variance.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'For independent normal observations, (X̄ − μ)/(S/√n) follows t with n − 1 degrees of freedom, here three.',
        },
      ],
      check: 'The heavier tails reflect uncertainty in the standard deviation estimate.',
    },
    {
      kind: 'number',
      label: 'Confidence half-width',
      unit: 'mm',
      value: 0.4612,
      abs: 0.000055,
      slips: [
        {
          value: 0.9224,
          feedback:
            'That is the width from one endpoint to the other. Report the distance from the center to one endpoint.',
        },
      ],
      prompt:
        'Nine independent lengths from one normal population have sample standard deviation 0.60 mm. With unknown population variance and t₀.₉₇₅ = 2.306 for eight degrees of freedom, find the two-sided 95% confidence half-width for the mean to four decimals.',
      hint: 'Multiply the estimated standard error by the critical t value.',
      solution: [
        { text: 'The estimated standard error is 0.60/3 = 0.20 mm. Multiplying by 2.306 gives 0.4612 mm.' },
      ],
      check: 'The whole interval has width 0.9224 mm.',
    },
  ],
  assignment: {
    title: 'Review a compressor current claim',
    brief:
      'Ten independently sampled compressors draw 8.4, 8.2, 8.0, 8.3, 7.9, 8.1, 8.2, 8.5, 8.0 and 8.4 A at a fixed operating point. Assume a stable normal population. For nine degrees of freedom use t₀.₉₇₅ = 2.262 and chi-square cumulative quantiles q₀.₀₂₅ = 2.700 and q₀.₉₇₅ = 19.023.',
    deliverables: [
      'Compute the sample mean and standard deviation, then a central 95% interval for the process mean.',
      'Find a separate central 95% interval for the population variance and convert its endpoints to standard deviations.',
      'A reviewer will accept a mean-current claim only if the entire planned mean interval is below 8.30 A. Decide and explain whether this rule addresses individual compressors.',
    ],
    review: [
      {
        text: 'The mean is 8.20 A and the centered sum of squares is 0.36 A². Division by nine gives s² = 0.040 A² and s = 0.20 A. The mean interval is 8.20 ± 2.262·0.20/√10, about [8.057, 8.343] A.',
      },
      {
        text: 'The variance interval is [0.36/19.023, 0.36/2.700], about [0.01892, 0.13333] A². Taking square roots gives approximately [0.138, 0.365] A for σ. Each interval has its own coverage statement.',
      },
      {
        text: 'The upper mean limit exceeds 8.30 A, so the stated acceptance criterion is unmet. This result alone does not show that the mean exceeds 8.30 A. For one new independent compressor under the same normal model, the prediction error Xnew − X̄ has variance σ²(1 + 1/n). The corresponding 95% prediction interval is 8.20 ± 2.262·0.20√1.1, about [7.726, 8.674] A. It is wider because the next unit adds its own variation. A claim about a fraction of all units would require a population-content analysis.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 415 · Estimation (Part I)',
      url: 'https://online.stat.psu.edu/stat415/Lesson02',
      lookFor:
        'Compare point estimation through moments and likelihood, including what is held fixed in a likelihood.',
    },
    {
      title: 'NIST · Confidence limits for the mean',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm',
      lookFor: 'Check the assumptions and degrees of freedom behind a confidence interval for a mean.',
    },
    {
      title: 'NIST · Confidence intervals for proportions',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm',
      lookFor:
        'Trace the Wilson construction and compare its boundaries with an interval using the observed fraction alone.',
    },
  ],
} satisfies Week
