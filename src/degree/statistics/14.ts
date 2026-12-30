import figures from '../figures/statistics/14'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Randomized experiments, blocking and interactions',

  question:
    'Changing feed rate roughens a surface on one spindle setting and barely matters on another. How should a trial separate that interaction from differences between material lots?',
  goals: [
    'Specify treatment factors, blocks, independent experimental units and a randomized run plan.',
    'Estimate main effects and interactions in a replicated two-level factorial experiment.',
    'Use residual variation to quantify uncertainty and design an independent confirmation run.',
  ],
  needs: [
    'Interpret a coded regression with product terms.',
    'Partition a sum of squares and use a supplied t multiplier.',
  ],
  sections: [
    {
      title: 'Design the comparison before selecting settings',
      steps: [
        {
          text: 'Write the decision, response definition and practically important difference. A factor is a variable deliberately studied at specified levels. A treatment is one combination of levels. An experimental unit is the smallest unit independently assigned to a treatment.',
        },
        {
          text: 'Randomize treatment allocation and run order within the restrictions of the process. Genuine replication applies a treatment to independent experimental units. Multiple traces from one machined surface can reduce measurement error but do not replicate the cutting operation.',
        },
        {
          text: 'If material lot is a known source of variation, use each lot as a block and assign every treatment within each lot. A complete block permits treatment comparisons within similar material. Plan a fresh, independent random order for each block.',
        },
        {
          text: 'Hard-to-change settings can force restricted randomization. If temperature is assigned to an entire oven load while coatings vary by coupon, oven loads supply the replication for temperature. Such split-plot structures require a model with the correct error terms for each assignment level.',
        },
      ],
    },
    {
      title: 'Extract effects from all four combinations',
      steps: [
        {
          text: 'For two factors A and B, code low as −1 and high as +1. Use all four combinations. In a balanced design, each main effect is the mean at high minus the mean at low, averaging equally over the other factor.',
        },
        {
          text: 'Define the AB effect as the mean where the product of signs is positive minus the mean where it is negative. This equals half the difference between the two conditional A effects. State this convention because a full difference of differences is twice as large.',
          math: String.raw`E_{AB}=\frac{(\bar y_{++}-\bar y_{-+})-(\bar y_{+-}-\bar y_{--})}{2}`,
        },
        {
          text: 'For a fitted model b₀ + bₐA + bᵦB + bₐᵦAB, each coded slope coefficient equals half its corresponding factorial effect. With r complete replicates and N = 4r runs, a single orthogonal effect contributes N times its squared coefficient to the treatment sum of squares. Each effect compares two half-sample means with weights +2/N or −2/N on all the runs. Squaring and adding those weights gives 4/N. With independent equal-variance errors this factor multiplies the error variance.',
          math: String.raw`SS_A=N\left(\frac{E_A}{2}\right)^2,\quad \operatorname{SE}(\widehat E_A)=2\sqrt{\frac{MS_{\rm error}}N}`,
        },
        {
          text: 'Predict the main effects and interaction from four cell means ordered low-low, high-low, low-high, high-high. The code uses the product column to compute the interaction.',
          program: {
            source: `a = [-1, 1, -1, 1]
b = [-1, -1, 1, 1]
y = [4, 8, 6, 6]
def effect(signs):
    return sum(s*v for s,v in zip(signs,y))/2
ab = [u*v for u,v in zip(a,b)]
print(effect(a), effect(b), effect(ab))`,
            output: '2.0 0.0 -2.0',
            explain:
              'The A change is +4 at low B and zero at high B. The B main effect averages to zero despite an important interaction.',
          },
        },
      ],
    },
    {
      title: 'Account for blocks and confirm the decision',
      steps: [
        {
          text: 'For one observation at each of four treatments in each of r complete blocks, fit treatment means plus an additive block shift. With balanced data the fitted value is the treatment mean plus the block mean minus the grand mean.',
        },
        {
          text: 'Subtract these fitted values from the observations. Residual degrees of freedom are 4r − 1 − 3 − (r − 1) = 3(r − 1). The ordinary interval formulas assume independent normal errors with common variance and additive block effects. Without within-cell replication, block-by-treatment interaction cannot be separated from residual scatter.',
        },
        {
          text: 'In a two-block study with all four treatments in each block, suppose the fitted additive residuals in seconds are (1, −1, 0, 0) and (−1, 1, 0, 0), in matching treatment order. Each block sum and each treatment sum is zero. The residual sum of squares is 4 s², leaving three residual degrees of freedom.',
          math: String.raw`MS_{\rm error}=\frac43\ \mathrm s^2,\qquad \widehat{\mathrm{SE}}(\widehat E_{AB})=2\sqrt{\frac{4/3}{8}}=\sqrt{\frac23}\ \mathrm s`,
        },
        {
          text: 'The product-sign column has equal positive and negative counts within each block. An additive block shift therefore cancels in this contrast. For a prespecified interval, use the multiplier for three residual degrees of freedom under the assumed normal model.',
        },
        {
          text: 'Two levels identify a linear contrast between endpoints. No pure quadratic term can be distinguished from an intercept when a coded factor takes only ±1. Center runs can compare the common center with the average at the corners. One center setting alone cannot identify separate quadratic effects of A and B. Add settings that vary their squared values independently to separate them.',
        },
        {
          text: 'A fractional factorial deliberately omits combinations. For example, running only C = AB in a three-factor study makes the C and AB columns identical. Their effects are aliased. Plan additional runs before attributing an observed contrast to either one.',
        },
        {
          text: 'An equal-weight treatment contrast describes a balanced comparison. To forecast a particular schedule, return to the cell means and weight them by the intended use frequencies. If usage differs across settings, the resulting comparison includes the change of mix. State whether the decision concerns that joint policy or a change of one factor at a common mix.',
        },
        {
          text: 'Choose a setting using the actual objective and constraints. Specify an acceptance criterion for a fresh confirmation batch in advance. Report uncertainty and unexpected outcomes even when they conflict with the favored configuration.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Read a reversal in the simple effects',
      prompt:
        'Mean vibration in mm/s at the four coded settings (−,−), (+,−), (−,+), (+,+) is 2, 6, 7 and 3. Find the average A effect and the AB effect.',
      steps: [
        {
          text: 'At low B the high-minus-low A contrast is 6 − 2 = +4 mm/s. At high B it is 3 − 7 = −4 mm/s.',
        },
        {
          text: 'The A main effect is their mean, zero. The AB effect under the half-difference convention is (−4 − 4)/2 = −4 mm/s.',
        },
      ],
      check:
        'An average of zero hides a reversal. Choosing A requires knowing B and the preferred vibration response.',
    },
    {
      title: 'Remove a material block shift',
      prompt:
        'In a balanced complete-block study, a treatment’s overall mean is 12 N, one block’s mean is 14 N and the grand mean is 11 N. An observation for that combination is 16 N. Compute its additive fitted value and residual.',
      steps: [
        { text: 'The block shift is 14 − 11 = +3 N. Add it to the treatment mean to obtain 15 N.' },
        { text: 'The residual is observed minus fitted, or 16 − 15 = +1 N.' },
      ],
      check:
        'Using the treatment mean alone would leave a 4 N discrepancy that includes a block-wide offset.',
    },
    {
      title: 'Plan independent replication',
      prompt:
        'Four treatment combinations are run once each in five complete blocks, with one independent coupon per run. Three traces are averaged on every coupon. Under the additive block model, how many experimental units and residual degrees of freedom are available?',
      steps: [
        {
          text: 'The twenty coupons are the experimental units. Sixty traces supply repeated measurement information. The treatment analysis uses twenty coupon means.',
        },
        {
          text: 'The fitted model has one grand mean, three treatment contrasts and four independent block contrasts. The residual degrees of freedom are 20 − 8 = 12.',
        },
      ],
      check:
        'The equivalent expression 3(5 − 1) also gives twelve. Treating sixty traces as sixty randomized cuts would overstate precision.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'A main effect',
      unit: 'N',
      value: 5,
      abs: 0.005,
      slips: [
        { value: 2.5, feedback: 'That is the coded slope. A high-minus-low effect covers two coded units.' },
      ],
      prompt:
        'For a balanced two-level factorial, mean forces at (A,B) = (−,−), (+,−), (−,+), (+,+) are 10, 14, 12 and 18 N. Calculate the A high-minus-low main effect.',
      hint: 'Average both high-A means and subtract the average of the two low-A means.',
      solution: [
        {
          text: 'The high-A mean is (14 + 18)/2 = 16 N. The low-A mean is (10 + 12)/2 = 11 N. Their difference is +5 N.',
        },
      ],
      check: 'The within-B differences are +4 and +6 N. Their average is +5 N.',
    },
    {
      kind: 'choice',
      prompt:
        'An experiment runs all low-temperature treatments on Monday and all high-temperature treatments on Tuesday. A day effect is plausible. Which design change helps separate temperature from day?',
      hint: 'Look for within-day temperature comparisons.',
      options: [
        {
          text: 'Take more repeat measurements of the same Monday coupons.',
          feedback: 'Extra readings do not introduce any high-temperature Monday runs.',
        },
        {
          text: 'Randomize both levels within each day on fresh runs.',
          feedback: 'With both levels present, day can be treated as a block under a suitable model.',
        },
        {
          text: 'Pool the observations without recording test day.',
          feedback: 'Removing the labels leaves the exact confounding in the physical design.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Represent both temperature levels on each day and randomize independent runs within each day. Preserve run-order data for checking drift.',
        },
      ],
      check: 'Under the original design the temperature and day indicator columns are identical.',
    },
    {
      kind: 'number',
      label: 'AB factorial effect',
      unit: 'μm',
      value: -3,
      abs: 0.005,
      slips: [
        {
          value: -6,
          feedback:
            'That is the full difference of differences. The specified factorial effect is half this value.',
        },
      ],
      prompt:
        'The effect of increasing A is +8 μm at low B and +2 μm at high B. Calculate the AB effect defined as half of the high-B A contrast minus half of the low-B A contrast.',
      hint: 'Subtract in the order high B minus low B and divide by two.',
      solution: [{ text: 'The interaction effect is (2 − 8)/2 = −3 μm.' }],
      check: 'A negative interaction means the A contrast becomes smaller at high B.',
    },
    {
      kind: 'choice',
      prompt:
        'A two-level design uses all four settings of A and B, coded ±1, with C = AB. Which effects have identical columns in these runs?',
      hint: 'Consider whether the C and AB regression columns differ on any observed run.',
      options: [
        {
          text: 'The intercept and each main effect separately.',
          feedback: 'The intercept is constant while the coded factor columns change sign.',
        },
        {
          text: 'The main effects of A and B.',
          feedback:
            'All four combinations of A and B occur. Their individual columns differ on the two settings with opposite signs.',
        },
        {
          text: 'The C main effect and the AB interaction.',
          feedback: 'Their design columns are identical on the selected fraction.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Only the sum of coefficients attached to identical columns is identified. Additional settings with the opposite relation can break the alias.',
        },
      ],
      check:
        'Adding a constant to one coefficient and subtracting it from the other leaves every fitted value unchanged on this fraction.',
    },
    discrete({
      kind: 'number',
      label: 'Residual degrees of freedom',
      unit: '',
      value: 9,
      abs: 0.01,
      slips: [
        {
          value: 12,
          feedback:
            'Twelve remains after fitting four treatment means alone. The four blocks also require three contrasts.',
        },
      ],
      prompt:
        'A two-factor, two-level experiment runs all four treatments once in each of four complete blocks. Fit all treatment means and additive block effects. Find the residual degrees of freedom.',
      hint: 'Count independent treatment and block parameters including a single intercept.',
      solution: [
        {
          text: 'There are 16 observations. The model uses one intercept, three treatment contrasts and three block contrasts. The residual has 16 − 1 − 3 − 3 = 9 degrees of freedom.',
        },
      ],
      check: 'The formula (4 − 1)(4 − 1) gives the same result.',
    },{count:['degree of freedom','degrees of freedom','DOF','df']}),
  ],
  assignment: {
    title: 'Recommend a surface finish trial for confirmation',
    brief:
      'The four combinations of coded feed A and spindle speed B were run in a separately randomized order within each of three material lots, with one fresh coupon per combination per lot. Surface roughness in μm, smaller preferred, is listed in order (−,−), (+,−), (−,+), (+,+). Lot 1 gives 2.55, 5.85, 3.15, 3.25. Lot 2 gives 2.75, 6.55, 3.15, 3.95. Lot 3 gives 2.95, 6.35, 3.45, 4.05. Assume additive lot shifts and independent normal errors with common variance. The AB contrast was prespecified. Use t = 2.447 for six degrees of freedom.',
    deliverables: [
      'Calculate treatment means, the two main effects and AB using the half-difference convention.',
      'Fit the additive lot adjustments, estimate residual mean square and construct a 95% interval for the AB effect.',
      'Recommend one of the measured settings for a fresh trial. State a concrete comparison, an acceptance criterion and one limitation of the current experiment.',
    ],
    review: [
      {
        text: 'Cell means are 2.75, 6.25, 3.25 and 3.75 μm. A raises roughness by 3.50 at low B and 0.50 at high B. Effects are A = +2.00, B = −1.00 and AB = −1.50 μm.',
      },
      {
        text: 'The grand mean is 4.00 μm. Lot shifts are −0.30, +0.10 and +0.20 μm. Residual SS = 0.22 μm² on six degrees of freedom. The AB standard error is 2√[(0.22/6)/12] ≈ 0.11055 μm. The 95% interval is about [−1.771, −1.229] μm.',
      },
      {
        text: 'The low-feed, low-speed combination has the smallest measured mean. One confirmation plan compares it with low-feed, high-speed on fresh lots, using an independently randomized order within each lot. Within each new lot define reduction as high-speed roughness minus low-speed roughness, both at low feed. Require a prespecified one-sided 95% lower confidence bound on that mean paired reduction to exceed 0.20 μm. Size that study before collecting data.',
      },
      {
        text: 'Only the tested settings are ranked here. Intermediate levels, throughput, tool life and lot-specific treatment changes need further investigation.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Randomized block designs',
      url: 'https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm',
      lookFor: 'Identify how complete blocking separates treatment comparisons from a known nuisance source.',
    },
    {
      title: 'NIST · Full factorial designs',
      url: 'https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm',
      lookFor: 'Compare the coded sign columns of a full factorial design and their products.',
    },
    {
      title: 'NIST · Modeling designed experiments',
      url: 'https://www.itl.nist.gov/div898/handbook/pri/section4/pri43.htm',
      lookFor: 'Relate estimated main effects and interactions to a fitted model and its residual checks.',
    },
  ],
} satisfies Week
