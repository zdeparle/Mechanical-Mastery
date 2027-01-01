import figures from '../figures/statistics/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Paired trials, independent groups and proportions',

  question:
    'Two assembly procedures run on the same eight machines. Should the comparison use sixteen independent cycle times or eight within-machine differences?',
  goals: [
    'Choose paired or independent analysis from the assignment and sampling design.',
    'Construct a paired t interval or a Welch interval for a mean difference.',
    'Compare independent binomial proportions and distinguish pooled testing from unpooled estimation.',
  ],
  needs: [
    'Interpret a t statistic, confidence interval and significance level.',
    'Calculate the variance of a difference and retain the physical sign convention.',
  ],
  onPaper: {
    after:"Define the difference and preserve the match",
    title:"Could a coin flip account for the higher pull force?",
    ask:"In each of six matched pairs of joints, one joint receives a new finish and the other the old finish. Independent fair coins assign the new finish within each pair. Recorded pull-force differences, new minus old in N, are 1, 2, 2, 2, 3 and −1. Assuming no effect on any joint and no interaction between joints, compute the exact chance of a sum at least as large. The upward direction was specified in advance. Would the evidence meet a 5% one-sided rule?",
    steps:[
      {text:"If the finishes change no joint’s outcome, swapping labels within a pair reverses its difference and preserves its magnitude. The six coin tosses give 64 equally likely sign patterns.",
        math:"2^6=64,\\qquad S_{\\rm obs}=9\\ \\mathrm N"},
      {text:"Start with all signs positive, a sum of 11 N. Assigning a negative sign to a magnitude x lowers the sum by 2x. To stay at or above 9 N the negative magnitudes can total at most 1 N.",
        math:"11-2\\sum_{i:\\,d_i<0}|d_i|\\ge9"},
      {text:"One pattern has all positive signs. Either of the two 1 N pairs could be the only negative. These three patterns give 3/64, exactly 4.6875%, meeting the one-sided rule."},
    ],
    verify:"By symmetry an equally extreme decrease has the same probability. A prespecified two-sided test using absolute sums would give 6/64, exactly 9.375%. Specify the direction before testing to keep the intended false alarm rate.",
  },
  sections: [
    {
      title: 'Define the difference and preserve the match',
      steps: [
        {
          text: 'Write down which condition comes first in the difference and what a positive result means. If every machine receives both modes, a within-machine difference can remove a stable machine effect. The independent units for this comparison are the machines.',
        },
        {
          text: 'Let Dᵢ = Aᵢ − Bᵢ for n independent pairs. If the differences share a common normal distribution with positive variance, use a one-sample t interval on those n differences. The degrees of freedom are n − 1 because each independent pair yields one difference. The two sets of raw measurements need not be independent within each pair.',
          math: String.raw`\bar d\pm t_{1-\alpha/2,n-1}\frac{s_D}{\sqrt n}`,
        },
        {
          text: 'Because Var(A − B) = Var(A) + Var(B) − 2Cov(A,B), positive within-pair association can improve precision. Artificially matching unrelated units after seeing the data invalidates that justification.',
        },
        {
          text: 'Predict the sample standard deviation of the differences before inspecting the separate spreads. Subtract the two conditions within each physical unit.',
          program: {
            source: `from statistics import mean, stdev
a = [11, 15, 19, 22]
b = [10, 13, 16, 20]
d = [x-y for x,y in zip(a,b)]
print(d, mean(d), round(stdev(d), 4))`,
            output: '[1, 2, 3, 2] 2 0.8165',
            explain:
              'The shared machine levels largely cancel. The remaining four differences vary over a much smaller range than the raw measurements.',
          },
        },
        {
          text: 'Balance or randomize procedure order when possible. A fixed sequence can confound a change in procedure with warm-up, learning or wear. Carryover may require a reset or a different design.',
        },
      ],
    },
    {
      title: 'Compare separate groups with unequal spread',
      steps: [
        {
          text: 'If different independent units receive each condition, estimate μ₁ − μ₂ by the difference of sample means. For independent groups its estimated variance is the sum of two estimated mean variances. Let vᵢ = sᵢ²/nᵢ.',
          math: String.raw`\mathrm{SE}=\sqrt{v_1+v_2},\quad \nu\approx\frac{(v_1+v_2)^2}{v_1^2/(n_1-1)+v_2^2/(n_2-1)}`,
        },
        {
          text: 'Welch’s approximate t interval uses the estimated difference plus and minus the t critical value at ν degrees of freedom times this standard error. Use a suitable implementation for fractional degrees of freedom or state a table approximation.',
        },
        {
          text: 'Check independence, extreme observations and distribution shape. With normal groups and an independently justified common variance, a pooled estimate can instead combine within-group sums of squares. It uses n₁ + n₂ − 2 degrees of freedom.',
        },
        {
          text: 'For a common-variance model, pool the squared deviations around each group’s own mean. Six observations with sample variance 9 s² and eleven observations with sample variance 4 s² give 45 and 40 s² of within-group variation.',
          math: String.raw`s_p^2=\frac{(6-1)9+(11-1)4}{6+11-2}=\frac{85}{15}\ \mathrm s^2`,
        },
        {
          text: 'To obtain the standard error of the difference, multiply the pooled variance by (1/6 + 1/11) and take the square root. Pooling all raw values around one grand mean would include variation due to a possible treatment effect.',
        },
        {
          text: 'A nonsignificant comparison of variances is weak justification for pooling, especially with small samples. Plan the analysis from the physical design and prior information.',
        },
      ],
    },
    {
      title: 'Handle a binary outcome on independent units',
      steps: [
        {
          text: 'Let p̂₁ and p̂₂ be the observed success proportions. A test of equal probabilities uses a common estimated probability p̂ from the total successes divided by the total trials. Its standard error follows the null hypothesis.',
          math: String.raw`z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)(1/n_1+1/n_2)}}`,
        },
        {
          text: 'For a basic large-sample interval for the difference, estimate the variance separately in each group. Multiply the following standard error by a normal critical value for the half-width.',
          math: String.raw`\mathrm{SE}_{\rm diff}=\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}+\frac{\hat p_2(1-\hat p_2)}{n_2}}`,
        },
        {
          text: 'These normal approximations require adequate event and nonevent counts. For sparse data consider a suitable exact test or a score-based interval. Even with adequate counts a pooled test and an unpooled interval need not agree exactly near a decision boundary.',
        },
        {
          text: 'For paired binary observations, the two proportions are dependent. Call the counts passing only the first screen and only the second b and c. The difference of observed pass proportions is (b − c)/n. Under independent identically distributed pairs and equal marginal pass rates, either direction of disagreement has probability one half conditional on disagreement. If b + c > 0, compare b with a binomial count in b + c trials. Reusing the independent-group calculation loses the match. In a comparison of 50 matched pieces, suppose six pass only the first screen and one passes only the second. The observed rate difference is 5/50 = 0.10. For a prespecified excess in the first direction, the exact conditional probability of at least six such outcomes among the seven disagreements is (7 + 1)/128 = 0.0625 under equal marginal rates. The 43 agreements still contribute to the denominator of the reported rate difference.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Calculate a paired improvement',
      prompt:
        'A positive difference means a reduction in time. Five independent machines show reductions of 1, 2, 2, 3 and 2 s. Assume normal differences. Use a two-sided 95% t multiplier of 2.776.',
      steps: [
        {
          text: 'The mean difference is 2 s. The sum of squared deviations is 2 s² and the sample variance is 2/4 = 0.5 s².',
        },
        {
          text: 'The standard error is √(0.5/5) ≈ 0.3162 s. The interval is 2 ± 2.776·0.3162, approximately [1.122, 2.878] s.',
        },
      ],
      check:
        'The lower limit is positive, supporting a reduction under this model. It does not guarantee improvement on every machine.',
    },
    {
      title: 'Compare independent lots',
      prompt:
        'Independent normal samples from lots A and B give means 52 and 48 N, standard deviations 3 and 4 N, and counts 12 and 16 respectively. Obtain the approximate 95% Welch interval for μₐ − μᵦ. Use t ≈ 2.056 for approximately 26 degrees of freedom.',
      steps: [
        {
          text: 'The variance contributions are 9/12 = 0.75 and 16/16 = 1 N². The standard error is √1.75 ≈ 1.3229 N.',
        },
        {
          text: 'The Welch degrees of freedom are 1.75²/(0.75²/11 + 1²/15) ≈ 26. The estimated difference is 4 N.',
        },
        { text: 'The margin is 2.056√1.75 ≈ 2.720 N, giving about [1.280, 6.720] N.' },
      ],
      check:
        'Reversing the order of the lots negates both endpoints and reverses their ordering. The interval width stays fixed.',
    },
    {
      title: 'Compare proportions on independent lines',
      prompt:
        'Line A has 36 rejects in 200 items and B has 30 in 300. Assume independent binomial samples. Test equal probabilities with a two-sided cutoff 1.96 and form a basic approximate 95% interval for A minus B.',
      steps: [
        {
          text: 'The proportions are 0.18 and 0.10. Under equality the pooled estimate is 66/500 = 0.132. The test statistic is 0.08/√[0.132·0.868·(1/200 + 1/300)] ≈ 2.589. Reject equality.',
        },
        {
          text: 'For the difference interval use the unpooled standard error √[0.18·0.82/200 + 0.10·0.90/300] ≈ 0.03222. The interval is about [0.01685, 0.14315].',
        },
      ],
      check:
        'The estimated difference is eight percentage points. A comparison of existing lines can include differences in product mix or operating conditions.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Mean reduction',
      unit: 's',
      value: 1.5,
      abs: 0.005,
      slips: [
        {
          value: -1.5,
          feedback: 'The sign convention is old minus new. A shorter new time is a positive reduction.',
        },
      ],
      prompt:
        'Four paired cycle times in seconds, listed as (old, new), are (12, 11), (16, 14), (9, 9) and (20, 17). Find the mean reduction defined as old minus new.',
      hint: 'Subtract within each listed pair.',
      solution: [{ text: 'The four reductions are 1, 2, 0 and 3 s. Their mean is 6/4 = 1.5 s.' }],
      check: 'One machine has no change, yet the mean reduction is positive.',
    },
    {
      kind: 'choice',
      prompt:
        'Two destructive tests use different randomly assigned coupons from a well-mixed population. No matching variable or batch grouping was used. Which mean comparison fits this design?',
      hint: 'Can a measurement from one procedure be linked to a specific counterpart under the other?',
      options: [
        {
          text: 'Pair coupons by rank after the tests.',
          feedback: 'Sorting on the observed outcome creates a pairing that was absent from the experiment.',
        },
        {
          text: 'Use a comparison of independent groups such as Welch’s method.',
          feedback:
            'Distinct independently assigned coupons support separate group variance estimates under the sampling assumptions.',
        },
        {
          text: 'Compute one paired difference for each reading of either instrument.',
          feedback: 'There is no physical match between the two sets of coupons.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Analyze the two groups as independent samples and check the distribution and residual assumptions. Record any actual blocking if the experiment is repeated.',
        },
      ],
      check: 'Different sample sizes pose no obstacle to the Welch calculation.',
    },
    {
      kind: 'number',
      label: 'Standard error of the difference',
      unit: 'N',
      value: Math.sqrt(5),
      abs: 0.00055,
      slips: [
        { value: 3, feedback: 'The two individual standard errors add in quadrature under independence.' },
      ],
      prompt:
        'Nine coupons cut from one batch and sixteen fresh coupons from another have sample standard deviations of 3 N and 8 N, respectively. Treat all breaking loads as independent. Without pooling the variances, estimate the standard error of the difference in means to three decimal places.',
      hint: 'Add the two estimated variances of the sample means and take the square root.',
      solution: [
        {
          text: 'The Welch calculation keeps a variance estimate for each batch. The estimated variance of the difference is 3²/9 + 8²/16 = 1 + 4 = 5 N². The standard error is √5 ≈ 2.236 N.',
        },
      ],
      check: 'The result exceeds either separate standard error but is below their sum.',
    },
    {
      kind: 'choice',
      prompt:
        'The same 60 items undergo two pass/fail screens. Which information is especially relevant to a matched comparison of marginal pass probabilities?',
      hint: 'A pair passing both screens contributes equally to the two pass totals.',
      options: [
        {
          text: 'Only the grand number of passes across both screens.',
          feedback: 'Pooling the totals erases which screen passed each item.',
        },
        {
          text: 'Counts passing both screens and failing both screens.',
          feedback: 'These pairs have the same outcome twice. They add nothing to the difference between the two pass counts.',
        },
        {
          text: 'Counts passing only the first and only the second screen.',
          feedback: 'These discordant pairs determine the difference between the two pass totals.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Tabulate both screen outcomes on each item. The matched comparison uses the two directions of disagreement while respecting the shared unit.',
        },
      ],
      check: 'If all pairs agree, the observed marginal pass rates must coincide.',
    },
    {
      kind: 'number',
      label: 'Pooled probability',
      unit: '',
      value: 0.14,
      abs: 0.0005,
      slips: [
        {
          value: 0.15,
          feedback:
            'A simple average of the two fractions gives unequal weighting per item when the group sizes differ.',
        },
      ],
      prompt:
        'Independent samples contain 6 successes among 60 items and 8 among 40. Calculate the pooled success probability for testing equality.',
      hint: 'Add the counts in both numerators and both denominators.',
      solution: [{ text: 'The pooled estimate is (6 + 8)/(60 + 40) = 14/100 = 0.14.' }],
      check: 'It lies closer to 0.10 than to 0.20 because the first group is larger.',
    },
  ],
  assignment: {
    title: 'Evaluate a paired cycle-time improvement',
    brief:
      'Eight machines were independently sampled. Each was run under both procedures with randomized order and a reset between runs. The old-minus-new differences in seconds were 2, 1, 0, 3, 2, 4, 1, 3. Assume independent normal differences. Require the entire two-sided 95% interval for mean reduction to exceed 1 s. Use t₀.₉₇₅ = 2.365 for seven degrees of freedom.',
    deliverables: [
      'Compute the mean, sample spread and standard error of the paired differences.',
      'Calculate the confidence interval. Distinguish evidence for any mean reduction from meeting the practical requirement.',
      'Explain what additional data would be needed to examine order effects or estimate the two procedures’ separate variances.',
    ],
    review: [
      {
        text: 'The mean is 2 s. The sum of squared deviations is 12 s², giving sample standard deviation √(12/7) ≈ 1.3093 s and standard error √(12/56) ≈ 0.4629 s.',
      },
      {
        text: 'The interval is 2 ± 2.365√(12/56), approximately [0.9052, 3.0948] s. It excludes zero but includes reductions below 1 s. The planned practical criterion is unmet. The estimated reduction of 2 s clears the target as a point estimate, but the lower confidence limit of 0.9052 s does not. This interval also leaves reductions larger than 1 s plausible.',
      },
      {
        text: 'Retain each machine identifier, both raw times, procedure order and any run-level conditions. Differences alone do not identify the separate spreads or permit a comparison by randomized sequence without the order labels.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Analysis of paired observations',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm',
      lookFor: 'Identify the unit of analysis and how the differences enter the test for paired data.',
    },
    {
      title: 'NIST · Two-sample t test',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm',
      lookFor:
        'Compare the pooled and unequal-variance two-sample t procedures and their degrees of freedom.',
    },
    {
      title: 'NIST · Comparing two proportions',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section3/prc33.htm',
      lookFor:
        'Identify the common probability estimate used in a two-process test and the role of expected counts.',
    },
  ],
} satisfies Week
