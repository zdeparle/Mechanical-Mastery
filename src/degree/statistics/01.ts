import figures from '../figures/statistics/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Variation, sampling and measurement error',

  question:
    'A report lists ten diameter readings. They came from only five pins, each measured twice. How much evidence does that give about variation across the production line?',
  goals: [
    'Identify the target population, sampling unit and repeated observations.',
    'Calculate and interpret measures of center and spread with an explicit convention.',
    'Separate process variation, repeatability and systematic error in an engineering claim.',
  ],
  needs: [
    'Compute an arithmetic mean and interpret deviations from a reference.',
    'Read a short list of numerical values in a program and keep measurement units consistent.',
  ],
  sections: [
    {
      title: 'Name what the sample represents',
      steps: [
        {
          text: 'A population is the set of items or outcomes about which a decision is needed. A parameter, such as μ for a population mean, describes that population. A statistic, such as the sample mean, is a function of observed data and changes across samples.',
        },
        {
          text: 'For a lot of bearings, the sampling unit might be one randomly selected bearing. Three repeat readings on its diameter can inform repeatability. They still describe the same bearing. If a whole furnace batch receives one treatment, the batch is the experimental unit for that treatment.',
        },
        {
          text: 'A simple random sample of fixed size gives each subset of that size the same chance. A stratified design draws separately from known groups such as shifts. To estimate a production-wide mean, weight the shift means by their production shares.',
        },
        {
          text: 'Selection and assignment answer different questions. Representative selection supports generalizing to a population. Random assignment of an intervention helps distinguish its effect from preexisting differences between units. A stable instrument cannot repair biased selection.',
        },
      ],
    },
    {
      title: 'Summarize location, scale and order',
      steps: [
        {
          text: 'For n observations with n at least two, the sample variance measures squared distances from their mean. The deviations sum to zero, leaving n − 1 free deviations. For independent identically distributed observations with finite variance, dividing by n − 1 makes this variance estimator unbiased.',
          math: String.raw`\bar x=\frac{1}{n}\sum_{i=1}^n x_i,\qquad s^2=\frac{\sum_{i=1}^n(x_i-\bar x)^2}{n-1}`,
        },
        {
          text: 'The sample standard deviation s is the nonnegative square root of s² and has the original units. It is zero when all observed values agree. The unbiasedness statement for s² does not automatically extend to s. Describe a fully enumerated finite population using its own variance convention when appropriate.',
        },
        {
          text: 'A mixed population can spread out even when each group has little scatter. Split each deviation from the overall mean μ into two pieces. One measures distance from the group mean μⱼ. The other is the shift of that group mean from μ. Within a group, the first deviations sum to zero, so the cross term disappears on averaging their squares.',
          math: String.raw`\mu=\sum_j w_j\mu_j,\qquad \sigma^2=\sum_jw_j\big[\sigma_j^2+(\mu_j-\mu)^2\big]`,
        },
        {
          text: 'Use the population share wⱼ and population variance σⱼ² of each group. Take all six buffer delays in a short record, grouped as (8, 12) and (17, 19, 19, 21) ms. Their group means are 10 and 19 ms, with variances 4 and 2 ms² using group sizes as divisors. The overall mean is 16 ms. The variance is (4 + 36)/3 + 2(2 + 9)/3 = 62/3 ms². Directly averaging the six squared deviations from 16 gives the same result.',
        },
        {
          text: 'Sort the values to find the median. For even n, average the middle two. For quartiles here use the medians of the lower and upper halves, excluding the overall median if n is odd. Their difference is the interquartile range. Different software conventions can yield different quartiles.',
        },
        {
          text: 'Predict which center is more sensitive to a large final reading. Check the handling of the middle index for an odd sample.',
          program: {
            source: `x = [10, 9, 11, 10, 40]
middle = sorted(x)[len(x)//2]
print(sum(x)/len(x), middle)`,
            output: '16.0 10',
            explain:
              'The isolated 40 pulls the mean to 16. The middle observation in sorted order stays at 10. Investigate the record and process before excluding any value.',
          },
        },
        {
          text: 'Return to run order after sorting. The same set of values could arise from alternating machines, a rising trend or random scatter. Summaries alone cannot distinguish those mechanisms.',
        },
      ],
    },
    {
      title: 'Locate the measurement contribution',
      steps: [
        {
          text: 'Model a reading on part i during repeat j as the true part dimension Xᵢ plus a fixed bias b and a repeat error εᵢⱼ. Assume the repeat errors are independent of the parts, mutually independent, zero mean and of common variance.',
          math: String.raw`Y_{ij}=X_i+b+\epsilon_{ij},\qquad \operatorname{Var}(Y_{ij})=\sigma_X^2+\sigma_\epsilon^2`,
        },
        {
          text: 'An average of m repeats on the same part retains the part and bias terms. Its repeat-error variance is σ²ε/m, so its total variance across sampled parts is σ²X + σ²ε/m. Doubling the repeats halves only the second term. The difference between two readings on one part eliminates both the part dimension and a constant bias, leaving a difference of errors.',
        },
        {
          text: 'A stable reference with a documented value helps estimate bias. Reposition the instrument between repeats if repositioning is part of normal use. Change operators and days deliberately if the intended measurement process includes those changes.',
        },
        {
          text: 'If one gauge always reads second, a difference can reflect the gauge, a change since the first reading or both. For an even number of parts, randomly assign half to each order. Record the actual order and any reset. A balanced count of orders alone cannot remove an effect that carries from one procedure to the next.',
        },
        {
          text: 'A common drift, warm-up or measurement-order effect violates the simple independent-error model. State which sources were varied, which were held fixed and which remain untested.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare two definitions of typical delay',
      prompt:
        'Cycle delays in ms are 4, 4, 5, 6, 6, 7 and 24. Report the mean, median and interquartile range using medians of the halves excluding the overall median.',
      steps: [
        { text: 'The sum is 56 ms across seven cycles. The mean is 8 ms. The middle observation is 6 ms.' },
        {
          text: 'The lower half is 4, 4, 5 and the upper half is 6, 7, 24. Their medians are 4 and 7 ms, giving an interquartile range of 3 ms.',
        },
        {
          text: 'The 24 ms delay matters to total lost time. The median describes a typical cycle in a way less sensitive to that one observation.',
        },
      ],
      check:
        'The mean times seven reproduces the total delay. The median does not attempt to reproduce that total.',
    },
    {
      title: 'Restore shift proportions',
      prompt:
        'A day shift makes 800 housings with a sampled mean mass of 102 g. A night shift makes 200 with sampled mean 112 g. Each sample had 20 randomly chosen housings. Estimate the mean mass over all 1000.',
      steps: [
        {
          text: 'Equal sample sizes give a raw pooled mean of (102 + 112)/2 = 107 g. The production mix differs from the sampling mix.',
        },
        { text: 'Weight by population shares. The estimate is 0.8·102 + 0.2·112 = 104 g.' },
      ],
      check:
        'The result is closer to 102 g because most production occurred on the day shift. Within-shift sampling uncertainty remains.',
    },
    {
      title: 'Separate offset from scatter',
      prompt:
        'A stable 50.000 mm reference gives readings 50.003, 50.005 and 50.007 mm. Estimate bias and repeatability standard deviation. Treat reference uncertainty as negligible here.',
      steps: [
        {
          text: 'The mean is 50.005 mm. Its difference from the reference gives an estimated bias of +0.005 mm, or +5 μm.',
        },
        {
          text: 'Centered readings in μm are −2, 0 and +2. The sample variance is (4 + 0 + 4)/2 = 4 μm². Its square root is 2 μm.',
        },
      ],
      check:
        'Subtracting a fixed 5 μm correction shifts every value equally and leaves the 2 μm scatter unchanged. Three trials cannot establish long-term stability.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Sample standard deviation',
      unit: 'N',
      value: 3,
      abs: 0.005,
      slips: [
        {
          value: Math.sqrt(6),
          feedback:
            'That divides by three. A sample variance estimated about the sample mean uses two degrees of freedom here.',
        },
      ],
      prompt:
        'Three independently selected springs require 9, 12 and 15 N at a specified deflection. Compute the sample standard deviation.',
      hint: 'Center each value on the sample mean before squaring.',
      solution: [
        {
          text: 'The mean is 12 N and the squared deviations sum to 18 N². Divide by 3 − 1 and take the square root to obtain 3 N.',
        },
      ],
      check: 'The variance is 9 N². Its square root returns to force units.',
    },
    {
      kind: 'choice',
      prompt:
        'A coating is assigned once to each of six independently randomized trays. Five coupons are measured on each tray. What is the unit of independent treatment assignment?',
      hint: 'Identify the smallest object that could receive a different randomized coating.',
      options: [
        {
          text: 'Each of the thirty coupons.',
          feedback: 'All coupons sharing a tray receive the same assignment and may share tray effects.',
        },
        {
          text: 'Each of the six trays.',
          feedback:
            'The treatment varies independently at tray level. Coupons provide information within trays.',
        },
        {
          text: 'The entire group of six trays.',
          feedback: 'A single group assignment would give all six trays the same treatment. Here each tray is assigned separately.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Use the tray as the experimental unit. Keep the coupon-level data to examine within-tray variation or fit an appropriate nested model.',
        },
      ],
      check:
        'Doubling the number of coupons on every tray would leave the number of independently assigned trays at six.',
    },
    {
      kind: 'number',
      label: 'Production-weighted mean',
      unit: 'g',
      value: 23,
      abs: 0.005,
      slips: [
        {
          value: 26,
          feedback:
            'Equal weighting would require equal production shares. Most output comes from the lighter stream.',
        },
      ],
      prompt:
        'Two lines supply 75% and 25% of production. Random samples give respective mean masses of 20 and 32 g. Estimate the combined production mean.',
      hint: 'Multiply each line mean by its share of production.',
      solution: [{ text: 'The estimate is 0.75·20 + 0.25·32 = 15 + 8 = 23 g.' }],
      check: 'A 3-to-1 mix of units at the two line means gives the same estimate.',
    },
    {
      kind: 'choice',
      prompt:
        'A probe produces nearly identical repeat readings, all high relative to a stable reference. Which concern does that comparison most directly raise?',
      hint: 'Compare the location of the readings with their spread.',
      options: [
        { text: 'Large short-term scatter.', feedback: 'The stated repeats have little spread.' },
        {
          text: 'Unusually large differences between production parts.',
          feedback: 'Only one reference was measured.',
        },
        {
          text: 'Systematic bias under the conditions tested.',
          feedback: 'A stable offset can persist even when repeats are very consistent.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Estimate the mean departure from the reference and evaluate the uncertainty of that comparison. Check other points in the operating range before applying one correction everywhere.',
        },
      ],
      check: 'Averaging additional repeats can reduce random error while leaving a fixed offset intact.',
    },
    {
      kind: 'number',
      label: 'Interquartile range',
      unit: 'ms',
      value: 5,
      abs: 0.005,
      slips: [{ value: 18, feedback: 'That is the full range. Use the medians of the halves.' }],
      prompt:
        'Delays in ms are 2, 3, 4, 5, 7, 8, 9, 20. Find the interquartile range using the medians of the two four-value halves.',
      hint: 'Average the two middle readings within each half.',
      solution: [
        { text: 'The lower median is 3.5 ms and the upper median is 8.5 ms. Their difference is 5 ms.' },
      ],
      check: 'Replacing the largest value by 200 would leave both middle pairs unchanged.',
    },
  ],
  assignment: {
    title: 'Audit a five-pin inspection record',
    brief:
      'Five pins were randomly selected from one lot. Each pin was measured twice, first by one procedure and then by a second. The signed diameter deviations from nominal, in μm, are A (−4, −2), B (0, 2), C (2, 4), D (6, 8) and E (−8, −6). Every pin had the same measurement order.',
    deliverables: [
      'Calculate the five pin means, their overall mean, median and sample variance. Name the independent sampling units.',
      'Compute the paired differences. Identify a confounding variable before attributing the result to a procedure.',
      'Propose a follow-up to separate procedure, order, part variation and bias. Explain exactly what was learned from the original lot.',
    ],
    review: [
      {
        text: 'The pin means are −3, 1, 3, 7 and −7 μm. Their mean is 0.2 μm and median is 1 μm. The sum of squared deviations is 116.8 μm², giving a sample variance of 29.2 μm² among five pin means.',
      },
      {
        text: 'The five pins are the sampled units. Taking second minus first gives +2 μm for every pair. A zero sample spread in those differences describes this record only. It does not establish perfect repeatability within either procedure. Procedure and measurement order change together. A repeatable warm-up effect could produce this pattern even if the two procedures agree under identical conditions.',
      },
      {
        text: 'Randomize and balance the two orders across additional randomly selected pins. Include independent repositioned repeats within each procedure and interleave a stable reference. The current data describe sampled pin averages under the fixed sequence. Their scatter can include measurement variation and the record alone cannot establish absolute bias.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Measures of location',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm',
      lookFor: 'Compare what the mean and median report when the observations have a long tail.',
    },
    {
      title: 'NIST · Measures of scale',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm',
      lookFor:
        'Identify how sample variance, standard deviation and interquartile range respond to extreme values.',
    },
    {
      title: 'NIST · Issues in gauge studies',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm',
      lookFor:
        'List the measurement conditions that must be varied to assess repeatability or reproducibility.',
    },
  ],
} satisfies Week
