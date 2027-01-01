import figures from '../figures/statistics/13'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Analysis of variance and variance components',

  question:
    'A laboratory has twelve measurements. In one study they compare three chosen heat treatments. In another they repeat a gauge on four randomly selected parts. Why do nearly identical calculations answer different questions?',
  goals: [
    'Decompose one-way variation into between-group and within-group sums of squares.',
    'Test a fixed collection of means and interpret a planned contrast.',
    'Estimate repeatability and part-to-part variance in a balanced one-way random-effects model.',
  ],
  needs: [
    'Calculate a centered sum of squares and variance of a linear combination.',
    'Apply a supplied t or F cutoff under a stated normal model.',
  ],
  sections: [
    {
      title: 'Separate group shifts from scatter within groups',
      steps: [
        {
          text: 'A fixed-effects one-way study compares g particular group means. For observation j in group i use Yᵢⱼ = μᵢ + εᵢⱼ. The ordinary exact F reference assumes independent normal errors with a common variance. The null states that all g group means are equal.',
        },
        {
          text: 'Use a grand mean ȳ weighted by the group sizes nᵢ. Subtract and add the group mean in each centered observation. When squared and summed the cross term vanishes because the within-group residuals sum to zero.',
          math: String.raw`\begin{aligned}SS_B&=\sum_i n_i(\bar y_i-\bar y)^2\\SS_W&=\sum_i\sum_j(y_{ij}-\bar y_i)^2\\SS_T&=SS_B+SS_W\end{aligned}`,
        },
        {
          text: 'For N observations and g groups the between-group degrees of freedom are g − 1 and the within-group degrees of freedom are N − g. For independent normal errors with a common variance, the two sums of squares use orthogonal parts of the data. Under equal means, dividing each sum by the common variance gives independent chi-square variables at their respective degrees of freedom. That is why the ratio of mean squares has an F distribution. A large ratio is evidence against equal means.',
          math: String.raw`F=\frac{MS_B}{MS_W}=\frac{SS_B/(g-1)}{SS_W/(N-g)}`,
        },
        {
          text: 'Predict the two sums for one closely spaced group and another group with the same internal scatter but a higher location.',
          program: {
            source: `from statistics import mean
groups = [[1, 2, 3], [4, 5, 6]]
all_y = sum(groups, [])
grand = mean(all_y)
between = sum(len(g)*(mean(g)-grand)**2 for g in groups)
within = sum((y-mean(g))**2 for g in groups for y in g)
print(between, within, between+within)`,
            output: '13.5 4 17.5',
            explain:
              'Each group contributes two squared units internally. Their means are 1.5 units on either side of the grand mean, and each represents three observations.',
          },
        },
      ],
    },
    {
      title: 'Ask which comparison matters',
      steps: [
        {
          text: 'A global rejection says at least one population mean differs. It does not identify the group or establish that every pair differs. Plan scientifically relevant contrasts before studying outcomes. A contrast has coefficients cᵢ summing to zero.',
        },
        {
          text: 'For a fixed contrast of independent group means with common variance, use the within-group mean square to estimate its standard error. Compare a single preplanned contrast with t at N − g degrees of freedom.',
          math: String.raw`\hat L=\sum_i c_i\bar y_i,\qquad \widehat{\mathrm{SE}}(\hat L)=\sqrt{MS_W\sum_i\frac{c_i^2}{n_i}}`,
        },
        {
          text: 'For many selected comparisons, use a family-wise method suited to the planned claims. For example, Bonferroni divides a total significance allowance among the tests. A full set of ordinary unadjusted intervals can miss its advertised joint coverage.',
        },
        {
          text: 'Inspect the spread within each group and how errors vary with run order. Strongly unequal spread, clustering or uncontrolled process drift can invalidate the ordinary F reference. A treatment applied once to each batch must be analyzed with batch-level replication.',
        },
      ],
    },
    {
      title: 'Estimate variation among randomly selected parts',
      steps: [
        {
          text: 'Draw g parts independently from production. Record m repeats on each under one protocol. Given the actual parts, the repeat errors are mutually independent. Before conditioning on the part, two readings on it share the same unknown part effect. In Yᵢⱼ = μ + Aᵢ + εᵢⱼ, the random part effect Aᵢ has mean zero and variance σ²ₐ. Repeat errors have mean zero and variance σ²ₑ and are independent of all part effects.',
        },
        {
          text: 'Within-part deviations remove the part term, so the within mean square estimates σ²ₑ. A part mean has variance σ²ₐ + σ²ₑ/m. Multiplication by m explains the expected between-part mean square.',
          math: String.raw`E[MS_W]=\sigma_e^2,\quad E[MS_B]=\sigma_e^2+m\sigma_A^2`,
        },
        {
          text: 'In a balanced study the between-part sum of squares counts each part mean m times. Dividing by g − 1 gives m times the ordinary sample variance of the g independent part means. For comparison, the variance of a single part mean contains just one copy of the part variance.',
          math: String.raw`MS_B=m\,s_{\bar Y_i}^2,\qquad E[MS_B]=m\left(\sigma_A^2+\frac{\sigma_e^2}{m}\right)`,
        },
        {
          text: 'The equality between the observed mean square and m times the sample variance relies on equal replication. With missing repeats, plugging the average repeat count into this derivation is generally unjustified.',
        },
        {
          text: 'For the balanced method-of-moments estimate of part variance, subtract the within mean square from the between mean square and divide by m. A negative estimate is possible in a small study. It signals limited resolution under this estimator. A physical variance cannot be negative. Report the issue and state any constrained estimation procedure.',
        },
        {
          text: 'For example, a between-part mean square of 2 μm² and a within-part mean square of 3 μm² with five repeats give a raw estimate of −0.2 μm². No real standard deviation has that square. Report the mean squares and the limitation. A constrained fit can put this component at zero, which still leaves uncertainty about small positive part variation.',
        },
        {
          text: 'The correlation of two independent-error repeats on the same part equals σ²ₐ/(σ²ₐ + σ²ₑ), the intraclass correlation. A high value means parts vary more than repeats under this protocol. It cannot establish calibration accuracy or performance across untested operators.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare three specified treatments',
      prompt:
        'Independent normal strength observations in MPa are A (10, 11, 12), B (10, 12, 14) and C (15, 16, 17). Assume equal variances. Test all means equal at 5% with F cutoff 5.143 for 2 and 6 degrees of freedom.',
      steps: [
        {
          text: 'The means are 11, 12 and 16 MPa. The grand mean is 13 MPa. Between-group SS is 3(4 + 1 + 9) = 42 MPa².',
        },
        {
          text: 'The within-group sums are 2, 8 and 2 MPa², for a total of 12 MPa². Divide by the degrees of freedom to get mean squares 21 and 2 MPa².',
        },
        {
          text: 'F = 21/2 = 10.5 exceeds 5.143. Reject the hypothesis that all three treatment means coincide.',
        },
      ],
      check:
        'The nine squared deviations from the grand mean sum to 54 MPa², equal to 42 + 12. Three observations per group give little evidence for the equal-variance assumption.',
    },
    {
      title: 'Evaluate a prespecified contrast',
      prompt:
        'Three independent groups of three observations from normal populations with a common variance have means 11, 12 and 16 MPa. The common within-group mean square is 2 MPa². Before sampling the team chose C minus the average of A and B. Use a 95% multiplier of 2.447 at six degrees of freedom.',
      steps: [
        {
          text: 'Weights are −0.5, −0.5 and 1. They sum to zero. The contrast estimate is 16 − (11 + 12)/2 = 4.5 MPa.',
        },
        {
          text: 'The estimated variance is 2·(0.25 + 0.25 + 1)/3 = 1 MPa². The confidence interval is 4.5 ± 2.447, or [2.053, 6.947] MPa.',
        },
      ],
      check: 'Adding a common calibration offset to all three groups would cancel in this contrast.',
    },
    {
      title: 'Resolve two variance components',
      prompt:
        'A balanced one-way random part study uses four repeats per part with independent measurement errors. Between and within mean squares are 41 and 5 μm². Estimate part variance and single-reading variance.',
      steps: [
        {
          text: 'The repeatability variance estimate is 5 μm². Subtract it from 41 and divide by four to get part variance 9 μm².',
        },
        {
          text: 'A single measurement on a random part has estimated variance 9 + 5 = 14 μm². Two repeats on the same part share only the part term, giving estimated correlation 9/14 ≈ 0.643.',
        },
      ],
      check:
        'A four-reading average has estimated variance 9 + 5/4 = 10.25 μm², also equal to the between mean square divided by four.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Within-group degrees of freedom',
      unit: '',
      value: 16,
      abs: 0.01,
      slips: [
        {
          value: 19,
          feedback:
            'That is the total degrees of freedom after estimating a grand mean. Each group uses a separate mean.',
        },
      ],
      prompt:
        'A one-way analysis has four groups of five independent observations each. Find the within-group degrees of freedom.',
      hint: 'Count the free residuals separately within each group.',
      solution: [{ text: 'Each group contributes 5 − 1 = 4 degrees of freedom. Four groups contribute 16.' }],
      check: 'Adding the three between-group degrees of freedom gives the total of nineteen.',
    },{count:['degree of freedom','degrees of freedom','DOF','df']}),
    {
      kind: 'choice',
      prompt:
        'An omnibus one-way F test rejects equality of four fixed group means. What is the strongest direct conclusion from that test?',
      hint: 'Write the logical complement of the null that every population mean is identical.',
      options: [
        {
          text: 'All six pairwise comparisons are significant.',
          feedback: 'One large difference can drive the overall test.',
        },
        {
          text: 'The data support a difference among the means.',
          feedback:
            'The global test addresses joint equality, leaving identification of particular differences to further comparisons.',
        },
        {
          text: 'The highest sample mean identifies the best population.',
          feedback: 'A ranking of sample means does not account for its uncertainty.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Report the global finding and use prespecified contrasts or multiplicity-adjusted comparisons for individual statements.',
        },
      ],
      check: 'Two groups can have equal population means while a third differs sharply.',
    },
    {
      kind: 'number',
      label: 'F statistic',
      unit: '',
      value: 6,
      abs: 0.0005,
      slips: [
        {
          value: 1.5,
          feedback:
            'That is the ratio of sums of squares. Divide each sum by its own degrees of freedom first.',
        },
      ],
      prompt:
        'A one-way model has between sum of squares 36 with 2 degrees of freedom and within sum of squares 24 with 8 degrees of freedom. Calculate F.',
      hint: 'Use the ratio of the two mean squares.',
      solution: [{ text: 'The mean squares are 36/2 = 18 and 24/8 = 3. Their ratio is 6.' }],
      check: 'The squared response units cancel in the test statistic.',
    },
    {
      kind: 'choice',
      prompt:
        'Twelve parts are randomly drawn from production to estimate the spread across future parts. Which role should part identity play in a balanced repeatability model?',
      hint: 'The selected identities represent a larger population of possible parts.',
      options: [
        {
          text: 'One offset drawn for each part, shared by all readings of that part.',
          feedback: 'This estimates between-part variation for the population represented by the sample.',
        },
        {
          text: 'An independent new identity for every repeat reading.',
          feedback: 'That would discard the shared part associated with each set of readings.',
        },
        {
          text: 'A known offset equal to zero for every part.',
          feedback: 'That would remove the very source of variation being studied.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Represent part identity as a random intercept and retain each observation’s part label. Estimate within-part and between-part variation separately.',
        },
      ],
      check:
        'Additional repeats on the same parts can clarify repeatability but do not create more independently sampled parts.',
    },
    {
      kind: 'number',
      label: 'Part standard deviation',
      unit: 'μm',
      value: 4,
      abs: 0.005,
      slips: [{ value: 16, feedback: 'That is the part variance in μm². Report its square root.' }],
      prompt:
        'A one-way balanced random part study has three repeats per part, between mean square 52 μm² and within mean square 4 μm². Estimate the part standard deviation by moments.',
      hint: 'Subtract the repeat component, divide by repeat count, then take a square root.',
      solution: [{ text: 'The variance estimate is (52 − 4)/3 = 16 μm². Its positive square root is 4 μm.' }],
      check: 'Reconstructing the expected between mean square gives 4 + 3·16 = 52 μm².',
    },
  ],
  assignment: {
    title: 'Separate gauge repeatability from part variation',
    brief:
      'Four randomly selected spacers have deviations in μm measured three times each. Readings grouped by part are A (−3, −1, −2), B (2, 0, 1), C (0, 1, −1) and D (4, 6, 5). Assume a balanced random part model with an independent measurement error after each repositioning, one operator, a stable instrument and no drift.',
    deliverables: [
      'Calculate group means, the grand mean and both mean squares with their degrees of freedom.',
      'Estimate part and repeatability standard deviations and the correlation of two repeats on the same part.',
      'Compare the spread of single readings with three-reading part means. Recommend a follow-up to address a limitation of the study.',
    ],
    review: [
      {
        text: 'Part means are −2, 1, 0 and 5 μm. The grand mean is 1 μm. Between SS = 3(9 + 0 + 1 + 16) = 78 μm² on three degrees of freedom. Within SS = 8 μm² on eight degrees. Mean squares are 26 and 1 μm².',
      },
      {
        text: 'Part variance is estimated as (26 − 1)/3 = 25/3 μm², so the standard deviation is 2.887 μm. Repeatability standard deviation is 1 μm. The estimated intraclass correlation is (25/3)/(28/3) = 25/28 ≈ 0.893.',
      },
      {
        text: 'A single reading across random parts has estimated standard deviation √(28/3) ≈ 3.055 μm. A three-reading part mean has √(26/3) ≈ 2.944 μm. More sampled parts would improve the basis for estimating between-part spread. Cross operators and days in a further study to evaluate reproducibility.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · One-way analysis of variance',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section4/prc431.htm',
      lookFor:
        'Follow the decomposition of variability into a treatment contribution and residual variation.',
    },
    {
      title: 'NIST · Variance components',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section4/prc44.htm',
      lookFor: 'Compare estimation of random variance components with comparison of specified fixed levels.',
    },
    {
      title: 'NIST · Issues in gauge studies',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm',
      lookFor:
        'List conditions needed for a gauge study to separate repeatability, operator variation and bias.',
    },
  ],
} satisfies Week
