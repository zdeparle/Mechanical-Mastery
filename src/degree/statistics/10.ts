import figures from '../figures/statistics/10'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Categorical data and goodness of fit',

  question:
    'One welding station accounts for more rejected joints than the others. Is its reject rate unusual after allowing for the number of joints that passed through each station?',
  goals: [
    'Construct expected counts for a specified category model and for independence in a contingency table.',
    'Calculate the Pearson chi-square statistic and justify the degrees of freedom.',
    'Interpret cell contributions, effect size and sparse-count alternatives without inferring an unsupported mechanism.',
  ],
  needs: [
    'Compute marginal and conditional proportions.',
    'Apply a hypothesis test using a supplied critical value and a predeclared significance level.',
  ],
  sections: [
    {
      title: 'Compare observed counts to a model',
      steps: [
        {
          text: 'For a goodness-of-fit test each independent unit must enter exactly one of k mutually exclusive and exhaustive categories. Suppose their probabilities pᵢ are fixed in advance, all positive and summing to one. With total n, the expected counts are Eᵢ = npᵢ.',
        },
        {
          text: 'The Pearson statistic measures discrepancies relative to the expected scale. A count missed by ten has a larger contribution when the expectation is twenty than when it is two thousand.',
          math: String.raw`X^2=\sum_{i=1}^k \frac{(O_i-E_i)^2}{E_i}`,
        },
        {
          text: 'The deviations sum to zero because the total is fixed. Under the usual large-sample conditions a fully specified multinomial model uses k − 1 degrees of freedom. If m independent parameters are efficiently fitted to those grouped counts under a regular model, subtract m additional degrees of freedom.',
        },
        {
          text: 'Use the upper tail. Both positive and negative deviations increase the statistic. A structural impossibility with expected count zero needs a model that respects that restriction. Dividing by zero or assigning a tiny invented expectation is unjustified.',
        },
      ],
    },
    {
      title: 'Recover the expected table under independence',
      steps: [
        {
          text: 'A contingency table cross-classifies the same units by two categorical variables. Under independence, the joint probability factors into two marginal probabilities. Estimate these margins from row totals Rᵢ and column totals Cⱼ.',
          math: String.raw`E_{ij}=n\frac{R_i}{n}\frac{C_j}{n}=\frac{R_i C_j}{n}`,
        },
        {
          text: 'A full r-by-c table has rc − 1 independent probabilities before imposing the model. The two marginal distributions require r − 1 and c − 1 parameters. Subtracting leaves (r − 1)(c − 1) degrees of freedom.',
        },
        {
          text: 'A homogeneity test instead starts with separate independent samples from several populations and asks whether their category proportions agree. The ordinary Pearson statistic and reference degrees of freedom match those of the corresponding independence table.',
        },
        {
          text: 'Predict the expected counts in a two-row inspection table. Notice how the same fitted reject fraction gives different expected counts when throughputs differ.',
          program: {
            source: `rows = [[6, 34], [4, 56]]
n = sum(sum(row) for row in rows)
rejects = sum(row[0] for row in rows)
expected = [sum(row)*rejects/n for row in rows]
print(expected, sum(expected))`,
            output: '[4.0, 6.0] 10.0',
            explain:
              'The total reject proportion is 0.10. Multiplying by throughputs of forty and sixty preserves the reject total of ten. A small expected cell here warrants caution about asymptotic inference.',
          },
        },
      ],
    },
    {
      title: 'Interpret discrepancies without overstating evidence',
      steps: [
        {
          text: 'A signed Pearson residual (O − E)/√E reveals the direction of a cell’s mismatch. Its square is the cell contribution. Residuals from fitted tables are dependent. Look for the largest absolute residual. Its square contributes most to the total, and its sign tells which way the cell missed. Selecting that cell after inspecting the table makes it a lead for further study.',
        },
        {
          text: 'Report conditional rates alongside the test. A dimensionless association measure for an ordinary table with both dimensions at least two is Cramér’s V. It has no sign, so use the actual rates to describe direction.',
          math: String.raw`V=\sqrt{\frac{X^2}{n\min(r-1,c-1)}}`,
        },
        {
          text: 'Classify each of 40 independent pieces per line as marked or clear. The rows are (12, 28) and (18, 22). The common-rate model expects (15, 25) in each row. The two marked cells differ by opposite signs but contribute equally to the statistic.',
          math: String.raw`X^2=2\!\left(\frac{9}{15}+\frac{9}{25}\right)=1.92,\qquad V=\sqrt{1.92/80}\approx0.155`,
        },
        {
          text: 'The first line has a lower observed rate, 0.30 compared with 0.45. The magnitude V stays the same if the line labels are exchanged. That is why the rates belong in the interpretation.',
        },
        {
          text: 'Check expected counts before using a chi-square reference. Having all expected cells at least five is a common conservative screening rule for these exercises. With sparse tables consider an exact conditional test for two-by-two data or a justified simulation under the design.',
        },
        {
          text: 'Under equal independent binomial rates, conditioning on both sample sizes and the total number of events gives a hypergeometric count in the first group. For a prespecified two-sided Fisher test one common convention sums probabilities of all tables no more likely than the observed table under that conditional law. In an asymmetric discrete distribution the two tails can contain different masses. State the convention when comparing software output.',
        },
        {
          text: 'Multiple defects can occur on one item. Counting every defect as an independent item can inflate evidence. Use one classification per independent unit or adopt a model explicitly designed for repeated or clustered counts.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Check a proposed mix of stoppages',
      prompt:
        'One hundred independent stoppages are classified once each as transport, thermal or other. A fixed model assigns probabilities 0.20, 0.30 and 0.50. Counts are 24, 31 and 45. Test at 5% using a two-degree-of-freedom cutoff of 5.991.',
      steps: [
        {
          text: 'The expected counts are 20, 30 and 50. The squared deviations divided by their expectations are 16/20, 1/30 and 25/50.',
        },
        {
          text: 'Their sum is approximately 1.333. The model was fully specified, leaving three minus one degrees of freedom. The statistic falls below 5.991, so the study does not reject the model.',
        },
      ],
      check:
        'The largest contribution comes from transport even though the absolute count difference is larger for the last category.',
    },
    {
      title: 'Separate volume from rate',
      prompt:
        'Line A produces 24 rejects among 120 independently sampled units. B produces 16 among 80 independently sampled units. Calculate the expected table under equal rates and the Pearson statistic.',
      steps: [
        {
          text: 'The combined rate is 40/200 = 0.20. The expected reject counts are 24 and 16. The expected nonreject counts are 96 and 64.',
        },
        {
          text: 'Every observed cell equals its expected count. The statistic is zero with one degree of freedom.',
        },
      ],
      check:
        'The larger line contributes more rejects because it contributes more sampled items. Observed rate equality alone does not prove equal population rates.',
    },
    {
      title: 'Compute an exact sparse probability',
      prompt:
        'Four of eight items were assigned uniformly to group A. Exactly two items would fail regardless of group under the sharp no-effect model. Both failures landed in A. For a predeclared excess-in-A alternative, calculate the exact upper-tail probability.',
      steps: [
        {
          text: 'Under the sharp null the two failed items stay fixed as assignment varies. Among the 70 equally likely four-item groups A, 15 include both failures because the two remaining positions can be filled from six items. This gives the same result as counting positions instead. There are 28 equally likely unordered pairs of failure positions among the eight positions, six of which place both failures in the four A positions.',
        },
        {
          text: 'Two is the largest possible count in A, so the upper tail consists of that event alone. Its probability is 6/28 ≈ 0.2143.',
        },
      ],
      check:
        'The expected count in A is only one. The exact randomization calculation avoids a large-sample approximation in this small table.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Expected count',
      unit: 'units',
      value: 15,
      abs: 0.005,
      slips: [
        { value: 0.25, feedback: 'That is the overall category proportion. Multiply by the row total.' },
      ],
      prompt:
        'A contingency table has 200 independent units. A row total is 60 and a column total is 50. Under fitted independence, what is the expected count at their intersection?',
      hint: 'Multiply the row total by the overall fraction in that column.',
      solution: [
        { text: 'The fitted column probability is 50/200 = 0.25. Of the 60 units in the row, the expected number in that column is 60 × 0.25 = 15 units.' },
      ],
      check: 'This count is below both marginal totals.',
    },
    {
      kind: 'choice',
      prompt:
        'An inspector records every scratch and dent separately. One part can appear many times. Why might an ordinary independent-unit contingency test be questionable?',
      hint: 'Ask which physical item contributes each count.',
      options: [
        {
          text: 'The table requires percentages instead of counts.',
          feedback: 'The test compares observed counts to expected counts. Converting to percentages can erase the sample size.',
        },
        {
          text: 'Defects on a shared part can be dependent.',
          feedback: 'A clustered defect process requires an appropriate unit-level definition or model.',
        },
        {
          text: 'Expected counts need to be whole numbers.',
          feedback: 'Expected counts are averages under the fitted model and can be nonintegers.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Define an item-level category such as no defect, scratch only, dent only or both, if that serves the question. Otherwise use an analysis that accounts for repeated defects on each part.',
        },
      ],
      check: 'Changing the reporting detail should not create fictitious independent parts.',
    },
    {
      kind: 'number',
      label: 'Pearson contribution',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: -1.41421356237,
          feedback: 'That is the signed residual. Square it for its contribution to the statistic.',
        },
      ],
      prompt:
        'A category has observed count 24 and expected count 32. Calculate its contribution to Pearson’s chi-square statistic.',
      hint: 'Square the difference before dividing by the expected count.',
      solution: [{ text: 'The difference is −8. The contribution is (−8)²/32 = 2.' }],
      check: 'A count eight above expectation would give the same contribution.',
    },
    {
      kind: 'choice',
      prompt:
        'Four positive-probability categories have fixed probabilities specified before collecting the data. Which degrees of freedom apply to an ordinary goodness-of-fit statistic under the large-sample model?',
      hint: 'The total number of observations is fixed and no model parameters are estimated.',
      options: [
        {
          text: 'Three, because the four deviations sum to zero.',
          feedback: 'One constraint remains after setting the overall count.',
        },
        {
          text: 'Four, one independent contribution per category.',
          feedback: 'Knowing three observed counts and the total determines the last count.',
        },
        {
          text: 'Two, because the test also fits a common mean.',
          feedback: 'This categorical model supplies all probabilities without fitting a mean.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'A multinomial count vector with four cells and a fixed total has three free counts. No further fitted parameters consume degrees of freedom.',
        },
      ],
      check: 'A fully specified two-category case would have only one free count.',
    },
    discrete({
      kind: 'number',
      label: 'Degrees of freedom',
      unit: '',
      value: 6,
      abs: 0.01,
      slips: [
        {
          value: 11,
          feedback:
            'Eleven counts the full model after fixing the total. The two marginal distributions also need fitted parameters.',
        },
      ],
      prompt:
        'A complete three-row, four-column contingency table has no structural zeros. How many degrees of freedom are used for the usual independence test?',
      hint: 'After choosing the top-left block, the fitted margins determine the final row and column.',
      solution: [{ text: 'The degrees of freedom equal (3 − 1)(4 − 1) = 6.' }],
      check:
        'The full distribution has eleven free probabilities and the two margins need two plus three, leaving six.',
    },{count:['degree of freedom','degrees of freedom','DOF','df']}),
  ],
  assignment: {
    title: 'Compare weld reject rates across stations',
    brief:
      'Three stations supply independent random samples of welds, one per assembly. Counts listed as (reject, pass) are A (6, 114), B (16, 64) and C (8, 92). Use the ordinary Pearson homogeneity test without continuity correction. The 5% cutoff at two degrees of freedom is 5.991. For two degrees of freedom the upper-tail probability is exp(−X²/2).',
    deliverables: [
      'Calculate each reject rate, the common fitted rate and all expected counts.',
      'Find the Pearson statistic, approximate p-value and Cramér’s V. Identify the cell with the largest contribution.',
      'Write a defensible interpretation and propose a follow-up that reduces one plausible confound.',
    ],
    review: [
      {
        text: 'Observed reject rates are 5%, 20% and 8%. The pooled rate is 30/300 = 10%. Expected pairs are (12, 108), (8, 72) and (10, 90).',
      },
      {
        text: 'Row contributions are about 3.333, 8.889 and 0.444. Their sum is 12.667 with two degrees of freedom. The p-value is about 0.00178, so reject equality. V = √(12.667/300) ≈ 0.205. Station B’s reject cell contributes (16 − 8)²/8 = 8 by itself. Its corresponding pass cell has an equally large absolute deviation but contributes only 8²/72 ≈ 0.889 because the expected count is much larger.',
      },
      {
        text: 'Station B has the highest observed rate. This result does not isolate a station effect if geometry or material differs by station. A follow-up could randomly distribute comparable assemblies to stations within material batches and blind the inspection to station identity.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Chi-square goodness-of-fit test',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm',
      lookFor:
        'Identify how fixed categories and estimated parameters affect a goodness-of-fit reference distribution.',
    },
    {
      title: 'NIST · Chi-square independence test',
      url: 'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/chistest.htm',
      lookFor:
        'Compare the fitted independence table with the observed table and inspect expected-count conditions.',
    },
    {
      title: 'NIST · Comparing two proportions',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section3/prc33.htm',
      lookFor: 'Consider when a sparse two-group table calls for an exact comparison.',
    },
  ],
} satisfies Week
