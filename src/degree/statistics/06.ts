import figures from '../figures/statistics/06'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Sampling distributions and the central limit theorem',

  question:
    'A laboratory can afford one hundred readings. Should it measure one hundred parts once or twenty-five parts four times each to estimate the production mean?',
  goals: [
    'Distinguish a distribution of measurements from a sampling distribution of estimates.',
    'Calculate standard errors for independent, finite-population and clustered samples.',
    'Assess a normal approximation or a resampling plan in light of skew, sample size and dependence.',
  ],
  needs: [
    'Use expectation, variance and independence for sums of random variables.',
    'Evaluate a normal probability from a supplied cumulative value.',
  ],
  sections: [
    {
      title: 'Repeat the sampling plan in thought',
      steps: [
        {
          text: 'Imagine repeating the entire study, drawing a fresh sample under the same rules each time. The statistic computed from each sample has its own distribution. Its standard deviation over repeated studies is called its standard error.',
        },
        {
          text: 'For independent observations from the same population with finite variance σ², the sample mean is unbiased for μ. The n equal coefficients are 1/n. Adding their squared contributions gives the variance of the mean.',
          math: String.raw`E[\bar X]=\mu,\quad \operatorname{Var}(\bar X)=\frac{\sigma^2}{n},\quad \operatorname{SE}(\bar X)=\frac{\sigma}{\sqrt n}`,
        },
        {
          text: 'The individual units still vary on scale σ. The estimate varies on scale σ/√n. When σ is unknown, s/√n is an estimated standard error. Quadrupling the independent sample count halves the theoretical standard error.',
        },
        {
          text: 'Enumerate all ordered samples of size two drawn independently with replacement from the equally likely values 2, 4 and 6. Predict the center and the ratio of the two population variances.',
          program: {
            source: `from statistics import mean, pvariance
x = [2, 4, 6]
means = [(a+b)/2 for a in x for b in x]
print(mean(means), pvariance(means)/pvariance(x))`,
            output: '4.0 0.5',
            explain:
              'The list covers every equally likely ordered pair. Repeated sample means must retain their multiplicity. Their variance is exactly half the original variance.',
          },
        },
      ],
    },
    {
      title: 'Decide what averaging can justify',
      steps: [
        {
          text: 'The law of large numbers says the sample mean of independent identically distributed variables with finite absolute mean converges in probability to the population mean. The central limit theorem describes the approximate shape and scale of its fluctuations when variance is finite and positive.',
          math: String.raw`\frac{\bar X-\mu}{\sigma/\sqrt n}\ \xrightarrow{\ d\ }\ N(0,1)`,
        },
        {
          text: 'If the observations are themselves independent normal variables from a common distribution, the mean is normal at every sample size. For a skewed distribution convergence can be slow, especially for tail events. No universal threshold on n guarantees a desired accuracy.',
        },
        {
          text: 'A sample proportion is the mean of zero-one indicators. Under independent trials with constant probability p its standard error is √[p(1 − p)/n]. If successes or failures are rare, use exact binomial probabilities where practical.',
        },
        {
          text: 'For a normal approximation to an integer count, a continuity correction can help. Approximate P(X ≤ k) using a continuous upper boundary of k + 0.5. Check that both tails and the support remain plausible before relying on the approximation.',
        },
      ],
    },
    {
      title: 'Match the uncertainty model to the actual sample',
      steps: [
        {
          text: 'A simple random sample of n units without replacement from a fixed population of N > 1 has negatively associated draws. With population variance σ² computed using denominator N, two distinct draws have covariance −σ²/(N − 1). Given a first deviation d from the lot mean, the remaining deviations sum to −d and their average is −d/(N − 1). Averaging d times that conditional mean gives the covariance. Combining n variance terms and n(n − 1) covariance terms gives the correction below.',
          math: String.raw`\operatorname{SE}(\bar X)=\frac{\sigma}{\sqrt n}\sqrt{\frac{N-n}{N-1}}`,
        },
        {
          text: 'Conversely, measurements sharing a part, fixture or batch may be positively correlated. For n observations with equal positive variance and the same correlation ρ for every distinct pair, add their covariance terms to obtain',
          math: String.raw`\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}[1+(n-1)\rho]`,
        },
        {
          text: 'Eight independent runs each contain three readings. Each reading has variance 9 N² and each pair in the same run has correlation 0.5. Within one run the three variance terms and six ordered covariance terms give the variance of its mean.',
          math: String.raw`\operatorname{Var}(\bar X_{\rm run})=\frac{3(9)+6(4.5)}{3^2}=6\ \mathrm{N}^2`,
        },
        {
          text: 'Now average the eight independent run means. The variance is 6/8 = 0.75 N². Treating all 24 readings as independent would give only 9/24 = 0.375 N². Equal run sizes make the average of run means equal to the average of all readings.',
        },
        {
          text: 'A common additive bias survives every average. A random offset shared by the whole run also survives averaging within that run and contributes to run-to-run uncertainty. Distinguish these mechanisms before recommending more samples.',
        },
        {
          text: 'A nonparametric bootstrap approximates repeated sampling by drawing observed units with replacement, keeping the original sample size, and recomputing the statistic many times. Resample intact independent units such as part records. Resampling isolated repeats would lose their dependence. A bootstrap cannot recover a class of observations excluded by selection. With four independent parts A through D, one resample could be C, B, C, A. Both copies of C carry every original reading on that part. D happens to receive no weight in this resample. Compute the study statistic using the same rule as in the original analysis, then repeat the draws.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Separate part variation from mean precision',
      prompt:
        'Individual bearing loads are independent normal observations with mean 120 N and standard deviation 12 N. For a sample of 36, find P(sample mean > 124 N). Use Φ(2) = 0.97725.',
      steps: [
        {
          text: 'The mean has standard error 12/√36 = 2 N. A sample mean of 124 N is (124 − 120)/2 = 2 standard errors above the population mean.',
        },
        { text: 'The requested upper tail is 1 − 0.97725 = 0.02275.' },
      ],
      check:
        'A single bearing at 124 N would be only one third of an individual standard deviation above the mean. The events differ substantially.',
    },
    {
      title: 'Sample most of a fixed lot',
      prompt:
        'A fixed lot of 100 items has population standard deviation 5 g using denominator 100. Select 64 items uniformly without replacement. Find the standard error of their mean for estimating this lot’s mean.',
      steps: [
        {
          text: 'Ignoring depletion gives 5/8 = 0.625 g. The finite-population factor is √[(100 − 64)/99] = √(36/99).',
        },
        {
          text: 'Multiplying gives about 0.37689 g. This correction concerns the mean of this particular finite lot.',
        },
      ],
      check:
        'At a census of all 100 items the sampling error for the fixed lot becomes zero. Measurement error would remain.',
    },
    {
      title: 'Check a low-count approximation',
      prompt:
        'A fault occurs independently with p = 0.01 on each of 50 cycles. Assess a normal approximation for the probability of no faults. Compare its continuity-corrected prediction with the exact probability.',
      steps: [
        {
          text: 'The count mean is 0.5 and variance is 50·0.01·0.99 = 0.495. A normal approximation to P(X ≤ 0) uses boundary 0.5, exactly at the mean. It gives 0.5.',
        },
        {
          text: 'The exact probability is 0.99⁵⁰ ≈ 0.60501. Only half a success is expected, so a symmetric continuous approximation near the lower support boundary is poor.',
        },
      ],
      check:
        'A large-looking trial count alone was insufficient. The expected event count exposed the problem.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Standard error',
      unit: 'N',
      value: 1.5,
      abs: 0.005,
      slips: [
        {
          value: 0.25,
          feedback: 'The variance divides by n. The standard deviation divides by the square root of n.',
        },
      ],
      prompt:
        'Independent force readings have common standard deviation 9 N. Find the theoretical standard error of their mean for n = 36.',
      hint: 'Determine the square root of the number of independent observations.',
      solution: [{ text: 'The mean’s standard error is 9/√36 = 9/6 = 1.5 N.' }],
      check: 'The individual standard deviation is still 9 N.',
    },
    {
      kind: 'choice',
      prompt:
        'A sensor adds the same unknown fixed offset to every observation. What happens to its contribution to the sample mean when the number of independent readings quadruples?',
      hint: 'Write the average of n copies of the same constant.',
      options: [
        { text: 'It is divided by four.', feedback: 'Only the independent error variance scales that way.' },
        {
          text: 'It is divided by two.',
          feedback: 'The independent component of the standard error halves.',
        },
        {
          text: 'It stays unchanged.',
          feedback: 'Every observation contains it, so averaging reproduces the offset exactly.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The mean of values Xᵢ + b is the mean of Xᵢ plus b. Assess the bias using reference evidence or calibration.',
        },
      ],
      check: 'Even a noiseless set of readings could all share the same error.',
    },
    {
      kind: 'number',
      label: 'Standard error of a proportion',
      unit: '',
      value: Math.sqrt((0.25 * 0.75) / 100),
      abs: 0.000055,
      slips: [
        { value: 0.001875, feedback: 'That is the variance. Take its square root for a standard error.' },
      ],
      prompt:
        'Each of 100 independent trials has success probability 0.25. Find the standard error of the observed success proportion as a fraction to four decimal places.',
      hint: 'A proportion is the average of success indicators.',
      solution: [{ text: 'The variance is 0.25·0.75/100 = 0.001875. Its square root is about 0.0433.' }],
      check: 'A fraction of 0.0433 corresponds to 4.33 percentage points.',
    },
    {
      kind: 'choice',
      prompt:
        'Twenty independently selected valves each receive ten repeat readings under one setup. You want a bootstrap estimate of uncertainty in the mean over valves. What should one resample under a model of independent valve records?',
      hint: 'Identify the records that can be treated as independent draws from the target population.',
      options: [
        {
          text: 'Twenty complete valve records with replacement.',
          feedback:
            'This preserves the observed within-valve structure and represents variability from selecting valves.',
        },
        {
          text: 'Two hundred individual readings with replacement.',
          feedback: 'This would give repeats the status of independently selected hardware.',
        },
        {
          text: 'Twenty copies of the original grand mean.',
          feedback: 'Repeated copies of a fixed mean have no sampling variation.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Resample the valve records and recompute the mean over sampled valves. This targets the observed per-valve protocol. Other levels of sampling may require a multilevel design.',
        },
      ],
      check:
        'A selected valve can appear multiple times in a bootstrap sample while each copy retains its full record.',
    },
    discrete({
      kind: 'number',
      label: 'Independent sample count',
      unit: '',
      value: 144,
      abs: 0.01,
      slips: [
        {
          value: 48,
          feedback:
            'Tripling sample size reduces standard error only by √3. Square the desired improvement factor.',
        },
      ],
      prompt:
        'A sampling plan uses 16 independent parts. At the same population spread, how many total independent parts would reduce the standard error of the mean to one third of its current value?',
      hint: 'Write the ratio of the two standard errors and set it equal to 1/3.',
      solution: [{ text: 'Solve √(16/n) = 1/3. Squaring gives 16/n = 1/9, so n = 144.' }],
      check: 'The square roots of the two sample sizes are 4 and 12.',
    },{count:['part','parts','observation','observations','sample','samples','independent parts','independent observations']}),
  ],
  assignment: {
    title: 'Spend one hundred readings',
    brief:
      'The true force across independently selected parts has standard deviation 6 N. Independent zero-mean measurement errors have standard deviation 4 N and are independent of true forces. Compare plan A with 100 parts measured once each and plan B with 25 parts measured four times each. Estimate the population mean by averaging the part means.',
    deliverables: [
      'Derive the variance of the estimator for n parts with m equal repeats each.',
      'Calculate the two standard errors and select a plan for mean precision. State one useful reason to retain repeats.',
      'Add an independent run offset with zero mean and standard deviation 0.5 N shared by all readings within one study. Recalculate both standard errors across runs.',
    ],
    review: [
      {
        text: 'A part mean has variance 36 + 16/m in N². Averaging n independent part means gives 36/n + 16/(nm). Repeats reduce only the measurement contribution.',
      },
      {
        text: 'Plan A gives √0.52 ≈ 0.7211 N. Plan B gives √1.60 ≈ 1.2649 N. Choose A for the stated mean-precision goal. Repeats in B would also support a repeatability study.',
      },
      {
        text: 'The run offset contributes its full 0.25 N² to each estimator variance. The revised standard errors are √0.77 ≈ 0.8775 N and √1.85 ≈ 1.3601 N. Splitting a fixed-count plan evenly over r independent runs replaces 0.25 by 0.25/r in N² if the different runs also use independent parts. Averaging additional readings within a single run cannot reveal its shared offset.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 414 · The Central Limit Theorem',
      url: 'https://online.stat.psu.edu/stat414/Lesson27',
      lookFor:
        'Inspect the centering and scaling in the central limit theorem. Check which assumptions relate to the individual observations.',
    },
    {
      title: 'MIT 18.05 · Probability readings',
      url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf',
      lookFor:
        'Find the distinction between concentration of a sample mean and the shape of its standardized fluctuations.',
    },
    {
      title: 'MIT 18.05 · Statistics readings',
      url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_statistics.pdf',
      lookFor:
        'Read how repeatedly resampled datasets can approximate the sampling distribution of a statistic.',
    },
  ],
} satisfies Week
