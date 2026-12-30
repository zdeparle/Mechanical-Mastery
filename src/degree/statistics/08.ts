import figures from '../figures/statistics/08'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Hypothesis tests, power and sample size',

  question:
    'A process engineer wants a high chance of detecting a 2 N shift while keeping false alarms infrequent. What threshold and sample size should be set before the first part is tested?',
  goals: [
    'Formulate a null hypothesis, a directional or two-sided alternative and a preplanned decision rule.',
    'Interpret p-values, false-alarm probability and power at a stated alternative.',
    'Choose a sample size for a specified mean shift and distinguish detection from practical adequacy.',
  ],
  needs: [
    'Standardize an independent sample mean under a normal model.',
    'Use cumulative quantiles and construct a confidence interval.',
  ],
  sections: [
    {
      title: 'Choose the decision before looking at the data',
      steps: [
        {
          text: 'A hypothesis test compares observed evidence with a reference model. State the population, parameter, collection plan and consequence of rejecting the null. If only an increase matters, one possible pair is H₀ that μ ≤ μ₀ and H₁ that μ > μ₀.',
        },
        {
          text: 'For independent normal measurements with known standard deviation σ, evaluate the largest false-alarm probability of an upper-tail rule at the boundary μ = μ₀. Let zₚ denote the cumulative p quantile of a standard normal variable.',
          math: String.raw`Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n},\qquad \text{reject if }Z>z_{1-\alpha}`,
        },
        {
          text: 'A two-sided alternative μ ≠ μ₀ usually splits the significance level between two tails. Reject when |Z| exceeds z at cumulative probability 1 − α/2. Choosing a direction after inspecting the sign can inflate false alarms.',
        },
        {
          text: 'Under independent normal sampling with unknown σ, replace σ by the sample standard deviation and use the t reference with n − 1 degrees of freedom. Check the normal model and unusually influential observations before trusting a small-sample result.',
        },
      ],
    },
    {
      title: 'Measure evidence and distinguish two kinds of error',
      steps: [
        {
          text: 'For a specified test statistic, a p-value measures the chance under the null reference of an outcome at least as unfavorable to that null as the observed statistic. In an upper-tail normal test it is 1 − Φ(zobs). For a two-sided standard normal reference use 2[1 − Φ(|zobs|)]. In a t test evaluate the corresponding tails of the t distribution at the stated degrees of freedom.',
        },
        {
          text: 'Rejecting a true null is a Type I error. The significance level α limits this probability under the null model. A Type II error occurs when the rule misses a specific true alternative. Its probability β depends on the alternative, the spread and the sample size.',
        },
        {
          text: 'A small p-value does not measure the size of the effect or the probability that the hypothesis is true. Report the estimated shift, its uncertainty and the practical threshold. A failure to reject may reflect limited power.',
        },
        {
          text: 'To demonstrate equivalence, specify a tolerable mean difference interval (−d, d) before sampling. One approach tests the two null claims separately, that the difference is at most −d and that it is at least d. Require rejection of both at a fixed level α below one half. For the usual symmetric continuous t or normal pivot this is equivalent to putting the central 1 − 2α interval wholly inside (−d, d). A wide interval containing zero can still admit important changes.',
        },
        {
          text: 'For a prespecified two-sided test and its matching confidence procedure, rejecting a point null at level α corresponds to excluding the point from the central 1 − α interval, with a consistent boundary convention.',
        },
      ],
    },
    {
      title: 'Design for a shift worth detecting',
      steps: [
        {
          text: 'For a known spread, the threshold in physical units for an upper-tail test is c = μ₀ + z₁₋α σ/√n. Under a true mean μ₀ + δ with δ > 0, standardize c using the new mean. Power is the probability that the sample mean exceeds c.',
          math: String.raw`1-\beta(\delta)=\Phi\left(\frac{\delta\sqrt n}{\sigma}-z_{1-\alpha}\right)`,
        },
        {
          text: 'For a reduction, fix a lower-tail rejection threshold in the original units. Suppose the rule flags a mean below 18 s. With independent normal readings and a known standard error of 0.5 s, the threshold sits one standard error above a true mean of 17.5 s.',
          math: String.raw`P_{17.5}(\bar X<18)=\Phi\!\left(\frac{18-17.5}{0.5}\right)=\Phi(1)\approx0.8413`,
        },
        {
          text: 'At a true mean of 18.5 s the same threshold gives about 0.1587. Moving the process mean changes the probability of crossing the rule. The threshold itself stays fixed.',
        },
        {
          text: 'To reach target power 1 − β, require δ√n/σ − z₁₋α ≥ z₁₋β. When the sum of the two quantiles is positive, isolate √n, square, then round the minimum count up. If target power is no greater than α, this inequality imposes no extra sample-size requirement. The expression assumes known σ, normal independent data, an upper-tail test and a fixed sample size. For unknown spread, a planning estimate of σ requires a sensitivity check.',
          math: String.raw`n\ge\left[\frac{(z_{1-\alpha}+z_{1-\beta})\sigma}{\delta}\right]^2`,
        },
        {
          text: 'Predict the new sample size if a smaller shift must be detected with the same α, power and spread. The code uses fixed rounded planning quantiles.',
          program: {
            source: `from math import ceil
def size(delta):
    return ceil(((1.645 + .842)*3/delta)**2)
print(size(2), size(1))`,
            output: '14 56',
            explain:
              'Before integer rounding, halving the target shift multiplies the required count by four. Take the ceiling only after calculating each continuous requirement.',
          },
        },
        {
          text: 'Repeated looks at accumulating data create more opportunities for a false alarm. Fix the stopping plan in advance or adopt a validated sequential procedure. With several separate comparisons, control the intended family error rate explicitly.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare a one-sided and two-sided test',
      prompt:
        'Sixteen independent normal readings with known σ = 4 N have sample mean 21.8 N. Test against a reference of 20 N. Compare preplanned upper-tail and two-sided rules at α = 0.05 using Φ(1.8) = 0.96407.',
      steps: [
        { text: 'The standard error is 4/4 = 1 N. The observed statistic is (21.8 − 20)/1 = 1.8.' },
        {
          text: 'The upper-tail p-value is 1 − 0.96407 = 0.03593. The two-sided p-value is twice that, 0.07186. Only the preplanned upper-tail rule rejects at 0.05.',
        },
      ],
      check:
        'The same evidence answers different predeclared questions. Selecting the more favorable tail after computing both would invalidate the advertised level.',
    },
    {
      title: 'Check a t-test decision using an interval',
      prompt:
        'Nine independent normal observations have sample mean 14.5 mm and sample standard deviation 1.5 mm. Test H₀ that μ = 13 mm against a two-sided alternative at 5%. Use t₀.₉₇₅ = 2.306 for eight degrees of freedom.',
      steps: [
        {
          text: 'The estimated standard error is 1.5/3 = 0.5 mm. The t statistic is (14.5 − 13)/0.5 = 3, exceeding the two-sided critical magnitude.',
        },
        {
          text: 'The matching 95% interval is 14.5 ± 2.306·0.5, or [13.347, 15.653] mm. It excludes 13 mm, agreeing with rejection.',
        },
      ],
      check:
        'The estimated mean shift is +1.5 mm. A separate engineering requirement is needed to judge its importance.',
    },
    {
      title: 'Limit a family of false alarms',
      prompt:
        'Five prespecified upper-tail checks are planned on one process. Require the chance of at least one false rejection to be at most 0.05 under any dependence. Give a sufficient equal per-check level.',
      steps: [
        {
          text: 'By the union bound the probability of at least one false rejection is at most the sum of the individual false-rejection probabilities.',
        },
        {
          text: 'Assigning 0.05/5 = 0.01 to each check is sufficient. This Bonferroni rule may be conservative for strongly related tests.',
        },
      ],
      check:
        'Under independent true nulls, five tests at 0.05 each would give 1 − 0.95⁵ ≈ 0.2262 for at least one false alarm.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Standardized test statistic',
      unit: '',
      value: -2,
      abs: 0.0005,
      slips: [{ value: 2, feedback: 'Keep the signed departure. The sample mean is below the reference.' }],
      prompt:
        'An independent sample of 25 normal observations has mean 58 N. The known population standard deviation is 5 N. Calculate the signed z statistic against a reference mean of 60 N.',
      hint: 'Use the sample mean minus the reference, divided by the standard error.',
      solution: [{ text: 'The standard error is 5/√25 = 1 N. Therefore z = (58 − 60)/1 = −2.' }],
      check: 'This would be evidence in the lower direction.',
    },
    {
      kind: 'choice',
      prompt:
        'A study reports a two-sided p-value of 0.03 for a prespecified mean test. Which statement is warranted under its model?',
      hint: 'Identify the assumed reference distribution when computing a p-value.',
      options: [
        {
          text: 'The null hypothesis has a 3% chance of being true.',
          feedback:
            'That is a probability for a hypothesis given data, requiring a different inferential model.',
        },
        {
          text: 'Under the null, outcomes at least as extreme have probability 3%.',
          feedback: 'The tail event is defined by the preplanned two-sided statistic.',
        },
        {
          text: 'The mean has shifted by exactly 3% of the reference value.',
          feedback: 'A p-value is not a relative effect estimate.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The probability calculation conditions on the null model and its sampling assumptions. Report the estimated shift and interval separately.',
        },
      ],
      check: 'Changing the sample size can change the p-value for the same observed mean shift.',
    },
    {
      kind: 'number',
      label: 'Upper critical mean',
      unit: 'kPa',
      value: 103.29,
      abs: 0.005,
      slips: [
        {
          value: 116.45,
          feedback:
            'The reference spread is for individual observations. Divide by the square root of the sample count.',
        },
      ],
      prompt:
        'Independent normal pressures have known σ = 10 kPa. For n = 25, μ₀ = 100 kPa and an upper-tail test with z₀.₉₅ = 1.645, find the critical sample mean in kPa.',
      hint: 'Convert the standardized cutoff to a displacement above μ₀.',
      solution: [
        { text: 'The standard error is 10/5 = 2 kPa. The threshold is 100 + 1.645·2 = 103.29 kPa.' },
      ],
      check: 'It lies above the null boundary because the alternative is an increase.',
    },
    {
      kind: 'choice',
      prompt:
        'A test designed to detect a substantial shift fails to reject equality. What would support a stronger claim that the mean difference lies within a specified small tolerance band?',
      hint: 'The engineering claim concerns how large an effect can still be consistent with the data.',
      options: [
        {
          text: 'Show equivalence against two prespecified limits.',
          feedback: 'A suitable pair of one-sided tests can evaluate whether both tolerance limits are met.',
        },
        {
          text: 'Treat p > 0.05 in the original test as equality.',
          feedback: 'The original study might have little power for important differences.',
        },
        {
          text: 'Collect fewer observations to make rejection harder.',
          feedback: 'Less precision makes a narrow equivalence claim harder to defend.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'State the acceptable difference range in advance. Test each boundary against a shift toward the allowed band. For two one-sided tests at 5% each, both must reject. With matching central intervals and the usual continuous reference, this amounts to placing the entire 90% confidence interval strictly inside the two limits.',
        },
      ],
      check: 'A very wide interval containing zero may also contain unacceptable effects.',
    },
    discrete({
      kind: 'number',
      label: 'Required independent observations',
      unit: '',
      value: 20,
      abs: 0.01,
      slips: [
        {
          value: 19,
          feedback: 'The continuous requirement exceeds 19. Round up to preserve the power target.',
        },
      ],
      prompt:
        'For an upper-tail known-σ normal mean test, detect a +4 N shift with at least 90% power at α = 0.05. Use σ = 6 N, z₀.₉₅ = 1.645 and z₀.₉₀ = 1.282. Find the minimum integer sample count.',
      hint: 'Square the product of σ/δ and the sum of the two positive quantiles.',
      solution: [
        { text: 'The continuous requirement is [(1.645 + 1.282)·6/4]² ≈ 19.28. The minimum integer is 20.' },
      ],
      check: 'With 19 observations the standardized shift is 4√19/6 ≈ 2.906, short of the required 2.927. With 20 it is about 2.981, so 20 is the first count that meets the power target.',
    },{count:['observation','observations','sample','samples']}),
  ],
  assignment: {
    title: 'Preplan a force-shift investigation',
    brief:
      'A stable process has known σ = 4 N and independent normal output. The null is μ ≤ 30 N. Detect an increase to 32 N with at least 80% power at upper-tail α = 0.05. Use z₀.₉₅ = 1.645, z₀.₈₀ = 0.842, Φ(0.855) ≈ 0.80372, Φ(0.80449) ≈ 0.78944 and Φ(1.375) ≈ 0.91543.',
    deliverables: [
      'Select the minimum sample size and express the decision rule in newtons.',
      'Compute power at the target alternative and verify that one fewer observation would be inadequate.',
      'After the planned sample is complete the mean is 31.10 N. Report the p-value and decision. Address a request to keep sampling until the decision changes.',
    ],
    review: [
      {
        text: 'The continuous requirement is [(1.645 + 0.842)·4/2]² ≈ 24.74. Use 25 observations. The rejection threshold is 30 + 1.645·4/5 = 31.316 N.',
      },
      {
        text: 'At μ = 32 N the power is Φ(2·5/4 − 1.645) = Φ(0.855) ≈ 0.80372. With 24 observations it drops to Φ(2√24/4 − 1.645) ≈ Φ(0.80449) ≈ 0.78944.',
      },
      {
        text: 'The observed standardized mean is (31.10 − 30)/0.8 = 1.375. The upper-tail p-value is 0.08457. The rule does not reject. This single result is compatible with a missed shift. Repeated unplanned testing would change the false-alarm probability, so design any follow-up separately.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Testing a process mean',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm',
      lookFor:
        'Identify the reference statistic for a single process mean and the effect of known versus estimated spread.',
    },
    {
      title: 'NIST · Sample sizes required',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc222.htm',
      lookFor:
        'Relate a desired detectable departure to the required probability of detection and the planning standard deviation.',
    },
    {
      title: 'Penn State STAT 415 · Hypothesis Tests (Part I)',
      url: 'https://online.stat.psu.edu/stat415/Lesson09',
      lookFor: 'Separate probabilities of errors under the null and under a specific alternative.',
    },
  ],
} satisfies Week
