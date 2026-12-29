import figures from '../figures/measure/12'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Repeatability, reproducibility and control records',

  question:
    'Two inspectors repeat their own readings closely but disagree by different amounts across parts. Would averaging additional readings resolve the disagreement?',
  goals: [
    'Separate within-condition variation from changes associated with operator, part and their interaction.',
    'Estimate variance components in a balanced crossed study and state the limits of the estimates.',
    'Interpret a reference check using fixed historical control limits without confusing them with product tolerances.',
  ],
  needs: [
    'Compute sample means and sums of squared deviations.',
    'Recognize a random effect as variation over a population of conditions and distinguish variance from standard deviation.',
  ],
  sections: [
    {
      title: 'Design repeats that answer the right question',
      steps: [
        {
          text: 'Repeatability describes precision under specified repeat conditions over a short interval. Reproducibility concerns precision under specified changed conditions. In a shop study those changes might include operators, fixtures, locations or days. State explicitly which changes the study includes.',
        },
        {
          text: 'Select parts representing the intended range. If the extremes are deliberately overrepresented, the resulting part variance can exceed the variance in routine production. A small ratio of measurement spread to that study spread may then be misleading. In a crossed design every operator measures every part with independently repeated setups. Randomize order where feasible, hide earlier results and separate repeats enough to prevent simple recall. Consecutive display samples from one mounting miss repositioning variation.',
        },
        {
          text: 'If each operator sees a different batch of parts, operator differences are entangled with batch differences. Destructive testing may require a nested design or matched material specimens. The crossed formulas here require the same stable parts and equal replication.',
        },
        {
          text: 'A study of precision alone cannot establish accuracy. Compare with suitable reference values in a separate bias study and check whether the references represent the actual geometry and range.',
        },
      ],
    },
    {
      title: 'Partition a balanced measurement record',
      steps: [
        {
          text: 'Let p parts and o operators each have r readings per cell. In a crossed random-effects model each reading contains a mean, a part effect, an operator effect, a part-by-operator interaction and a repeat error. Assume independent zero-mean random effects across these sources with constant source-specific variances.',
          math: String.raw`y_{ijk}=\mu+P_i+O_j+I_{ij}+e_{ijk}`,
        },
        {
          text: 'Within each cell subtract its mean and sum squared residuals. Divide the total by po(r − 1) to get MSₑ. For each cell form its interaction contrast, cell mean minus part mean minus operator mean plus grand mean. Multiply the sum of squared contrasts by r and divide by (p − 1)(o − 1) to get MSᵢ.',
        },
        {
          text: 'For MSₒ take each operator mean’s deviation from the grand mean, square and sum, then multiply by pr/(o − 1). For MSₚ do the same with part means and multiply by or/(p − 1). Each mean square has squared measurement units.',
        },
        {
          text: 'The expected interaction mean square includes repeat variance plus r times interaction variance. Operator and part mean squares each include these terms and an additional component scaled by observations per level. Subtracting the matching mean squares gives method-of-moments estimates.',
          math: String.raw`\begin{aligned}\hat\sigma_e^2&=MS_e,&\hat\sigma_I^2&=(MS_I-MS_e)/r\\ \hat\sigma_O^2&=(MS_O-MS_I)/(pr),&\hat\sigma_P^2&=(MS_P-MS_I)/(or)\end{aligned}`,
        },
        {
          text: 'For a single reading in this model the measurement variance is the sum of repeat, operator and interaction components. Part variance describes the objects. Negative estimated components can arise from sampling variation. Flag them, examine the design and document a justified constrained fit or alternative model.',
        },
        {
          text: 'Predict which portion of the variance falls when a single operator repeats a measurement on the same part and reports a mean. The inputs are variances in μm².',
          program: {
            source: `repeat = 9
operator = 4
interaction = 3
print([repeat/r + operator + interaction for r in (1, 3, 9)])`,
            output: '[16.0, 10.0, 8.0]',
            explain:
              'Independent repeat errors average down. The same operator and part retain the same effects through the repeats. Across new operator and part pairings, these shared effects contribute to uncertainty in the reported mean even when the three readings on any one pairing agree closely. Even unlimited repeats leave a variance contribution of 7 μm² under this model.',
          },
        },
      ],
    },
    {title:'How do cell means become an interaction estimate?',steps:[
      {text:'Two parts each have measurements from operators A, B and C. The cell means in μm are (10, 10, 16) and (18, 22, 26). Each mean comes from two independent setups at one micrometer below and above it. Use the balanced random-effects model.'},
      {text:'Part means are 12 and 22. Operator means are 14, 16 and 21. The grand mean is 17. Subtract the additive prediction in each cell. For part 1 with A the residual is 10 − 12 − 14 + 17 = 1.',
        math:'I_{\\rm residual}=\\begin{bmatrix}1&-1&0\\\\-1&1&0\\end{bmatrix}\\ \\mathrm{\\mu m}'},
      {text:'Each contrast represents two observations. The twelve within-cell deviations each contribute one squared micrometer.',
        math:'MS_I=\\frac{2(4)}{2}=4,\\quad MS_e=\\frac{12}{6}=2,\\quad MS_O=\\frac{4(9+1+16)}{2}=52\\quad(\\mathrm{\\mu m^2})'},
      {text:'The interaction and operator variances are (4 − 2)/2 = 1 and (52 − 4)/4 = 12 μm². For the same part, averaging four fresh readings by one operator gives measurement variance 12 + 1 + 2/4 = 13.5 μm². Only the repeat term shrinks.'},
      {text:'Split the four setups equally between two independently chosen operators instead. The operator and interaction contributions now halve too, giving 12/2 + 1/2 + 2/4 = 7 μm².'}
    ]},
    {
      title: 'Track stability over time',
      steps: [
        {
          text: 'Use a stable check artifact under a repeatable protocol. From an independently established in-control history take the check mean μ₀ and single-reading standard deviation σ₀. A new subgroup mean of n independent readings has standard deviation σ₀/√n under this baseline.',
        },
        {
          text: 'For this course use fixed reference limits three standard errors from the center. A point outside signals a need to investigate. These limits depend on measurement behavior, while a product tolerance comes from functional or contractual requirements.',
          math: String.raw`L=\mu_0-3\sigma_0/\sqrt n,\qquad U=\mu_0+3\sigma_0/\sqrt n`,
        },
        {
          text: 'Preserve the triggering observation. Check reference condition, timing, operator, environment and calibration history before revising limits. If the historical variation already describes subgroup means, dividing again by √n would make the limits too narrow.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Pool repeat errors without mixing cell means',
      prompt:
        'Two independent setup pairs in μm are (10, 12) for one condition and (18, 22) for another. Assume equal repeat variance. Estimate the pooled repeat standard deviation.',
      steps: [
        {
          text: 'The pair means are 11 and 20. The within-condition residuals are −1, +1 and −2, +2 μm. Their squared sum is 10 μm².',
        },
        {
          text: 'Each pair consumes one degree of freedom for its mean. Divide by two residual degrees of freedom to get 5 μm². The pooled standard deviation is √5 ≈ 2.236 μm.',
        },
      ],
      check:
        'The nine-micrometer difference between pair means does not enter the within-condition estimate.',
    },
    {
      title: 'Estimate the interaction contribution',
      prompt:
        'A balanced crossed study has five parts, three operators and two repeats per cell. Its mean squares in μm² are MSₑ = 4, MSᵢ = 10 and MSₒ = 30. Find the single-reading measurement standard deviation.',
      steps: [
        {
          text: 'Repeat variance is 4. Interaction variance is (10 − 4)/2 = 3. Operator variance is (30 − 10)/(5·2) = 2, all in μm².',
        },
        { text: 'The sum is 9 μm², so the standard deviation is 3 μm.' },
      ],
      check:
        'Adding the three standard deviations directly would exceed the result for independent components.',
    },
    {
      title: 'Read a check-standard signal',
      prompt:
        'Historical check readings have mean 50 μm and single-reading standard deviation 1.2 μm. Four independent new readings average 52.1 μm. Apply the specified three-standard-error rule.',
      steps: [
        { text: 'The standard error is 1.2/√4 = 0.6 μm. Limits are 50 ± 1.8 μm, giving 48.2 to 51.8 μm.' },
        {
          text: 'The subgroup mean exceeds the upper limit by 0.3 μm. Preserve the record and examine possible assignable changes.',
        },
      ],
      check:
        'The signal alone neither identifies an operator error nor determines the conformance of previously measured product.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Residual degrees of freedom',
      unit: '',
      value: 36,
      abs: 0.001,
      slips: [
        { value: 54, feedback: 'That is the total number of readings. One mean is fitted in each cell.' },
      ],
      prompt:
        'A balanced crossed study has six parts, three operators and three repetitions per cell. Find the degrees of freedom for within-cell repeat error.',
      hint: 'Every cell of r observations supplies r − 1 independent residuals.',
      solution: [
        { text: 'There are 6·3 = 18 cells and two residual degrees of freedom apiece. The total is 36.' },
      ],
      check: 'The 54 observations minus 18 fitted cell means give the same count.',
    },{count:['degree of freedom','degrees of freedom','DOF','df']}),
    {
      kind: 'choice',
      prompt:
        'Operators A and B measure the same parts. B averages 8 μm above A on narrow parts and 6 μm below A on wide parts. Repeats are tightly grouped. Which effect should the study investigate first?',
      hint: 'Does one constant shift align the operators across all parts?',
      options: [
        {
          text: 'Part-by-operator interaction.',
          feedback: 'The operator difference changes sign with part geometry.',
        },
        {
          text: 'A fixed operator offset.',
          feedback: 'One offset cannot reproduce opposite differences on different parts.',
        },
        {
          text: 'Variation in true part widths.',
          feedback:
            'Both operators measured the same parts, so a shared part effect cancels in their difference.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Examine the paired differences by geometry and review contact placement and fixture response. The pattern suggests an interaction without uniquely identifying its cause.',
        },
      ],
      check: 'Repeating both operators on additional parts of both types tests whether the pattern persists.',
    },
    {
      kind: 'number',
      label: 'Interaction variance',
      unit: 'μm²',
      value: 4,
      abs: 0.0005,
      slips: [{ value: 12, feedback: 'The mean-square difference contains the replication multiplier.' }],
      prompt:
        'In a balanced crossed random-effects study with three repeats per cell, the interaction mean square is 18 μm² and the within-cell mean square is 6 μm². Find the method-of-moments interaction variance in μm².',
      hint: 'Subtract the repeat contribution before dividing by replication.',
      solution: [{ text: 'The estimate is (18 − 6)/3 = 4 μm².' }],
      check: 'Adding 6 + 3·4 reconstructs the interaction mean square.',
    },
    {
      kind: 'choice',
      prompt:
        'A check artifact remains within its historical control limits. All measurements use a reference later found to have a constant calibration offset. What does the stable chart establish?',
      hint: 'Can an unchanging bias move the whole history and all new readings together?',
      options: [
        {
          text: 'All individual readings are accurate.',
          feedback: 'Stable behavior can coexist with systematic bias.',
        },
        {
          text: 'The instrument has zero offset.',
          feedback: 'A constant offset can be built into the center line.',
        },
        {
          text: 'No chart signal under the stated rule.',
          feedback: 'The reference offset still needs an independent correction and impact review.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'A chart compares current behavior with a baseline. Both may share the same error. A reference with known uncertainty is needed to assess the absolute scale.',
        },
      ],
      check: 'Recompute affected results using a documented correction while preserving the original record.',
    },
    {
      kind: 'number',
      label: 'Upper limit',
      unit: 'μm',
      value: 23,
      abs: 0.005,
      slips: [
        {
          value: 29,
          feedback:
            'That limit uses the single-reading spread. Each plotted point averages nine independent readings.',
        },
      ],
      prompt:
        'A historical mean is 20 μm with known individual standard deviation 3 μm. What is the upper three-standard-error limit for means of nine independent readings?',
      hint: 'First divide the single-reading standard deviation by the square root of subgroup size.',
      solution: [{ text: 'The standard error is 3/3 = 1 μm and the upper limit is 20 + 3·1 = 23 μm.' }],
      check: 'The lower limit is symmetrically placed at 17 μm.',
    },
  ],
  assignment: {
    title: 'Separate contact variation from long-term drift',
    brief:
      'Synthetic deviation readings in μm are grouped by stable part. Part 1 has A (4, 6) and B (14, 16). Part 2 has A (26, 28) and B (32, 34). Part 3 has A (48, 50) and B (50, 52). Assume randomized independent setups and the full crossed random-effects model. Separately, a reference check has historical mean 10 μm and single-reading standard deviation 2 μm. A new independent subgroup of four averages 13.5 μm.',
    deliverables: [
      'Compute cell, part and operator means and all four mean squares. Check by reconstructing total corrected sum of squares.',
      'Estimate variance components and the single-reading measurement standard deviation. Compare a six-standard-deviation spread with a 100 μm tolerance width without assigning an automatic pass.',
      'Apply the historical three-standard-error rule to the separate check. Propose the next observations and state limits on generalizing from two operators.',
    ],
    review: [
      {
        text: 'Cell means are (5, 15), (27, 33) and (49, 51). Part means are 10, 30 and 50. Operator means are 27 and 33. The grand mean is 30. For part 1 with A, the interaction contrast is 5 − 10 − 27 + 30 = −2 μm. The six contrasts are (−2, 2), (0, 0) and (2, −2) μm. Twice their squared sum gives 32 μm² over two degrees of freedom. Repeat, interaction, operator and part mean squares are 2, 16, 108 and 1600 μm². With degrees of freedom 6, 2, 1 and 2 they reconstruct 3352 μm².',
      },
      {
        text: 'The four variance components in that order are 2, 7, 15.333 and 396 μm². Measurement standard deviation is about 4.933 μm and its sixfold spread uses about 29.60% of the tolerance width. A use decision needs a specified criterion and estimates of uncertainty and bias.',
      },
      {
        text: 'The separate reference limits are 7 and 13 μm. The new mean exceeds the upper limit by 0.5 μm. This signals a possible change under the rule, even though chance excursions are possible. Preserve its history and check reference condition, operator and environment. Two operators provide only one degree of freedom for their main effect. More representative operators and days would test transfer to routine work.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Gauge repeatability and reproducibility studies',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc4.htm',
      lookFor: 'Identify the roles of artifacts, operators and configurations in a gauge study.',
    },
    {
      title: 'Purdue STAT 514 · Random effects models',
      url: 'https://www.stat.purdue.edu/~zhanghao/STAT514/Lecture_Notes/LectureNotes18-Random-Effects-.html',
      lookFor:
        'Trace the expected mean squares of a two-factor random-effects model including the interaction.',
    },
    {
      title: 'Minitab · Crossed gage study calculations',
      url: 'https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/methods-and-formulas/method-of-analysis/',
      lookFor:
        'Compare a full crossed study with a reduced model and examine how negative estimates are handled.',
    },
    {
      title: 'NIST · Shewhart control chart',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc221.htm',
      lookFor:
        'Check how a fixed reference history defines the center and limits for a new check observation.',
    },
  ],
} satisfies Week
