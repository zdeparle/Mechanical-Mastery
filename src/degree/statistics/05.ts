import figures from '../figures/statistics/05'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Joint distributions and propagation of uncertainty',

  question:
    'Two machined dimensions vary together as the shop warms. Is that shared variation harmful to the gap between them, or does it partly cancel?',
  goals: [
    'Obtain marginal and conditional distributions from discrete and continuous joint models.',
    'Calculate covariance and correlation and interpret their limitations.',
    'Propagate uncertainty through linear combinations and a local approximation to a nonlinear function.',
  ],
  needs: [
    'Integrate one-variable densities and compute expected values.',
    'Use conditional probability and differentiate a function with respect to one variable while holding the others fixed.',
  ],
  sections: [
    {
      title: 'Keep each pair together',
      steps: [
        {
          text: 'A joint mass p(x,y) records probabilities for paired discrete outcomes. Sum over y to get the marginal distribution of X. For a value x with positive marginal probability, divide its row by the row sum to obtain the conditional distribution of Y given X = x.',
          math: String.raw`p_X(x)=\sum_y p(x,y),\qquad p_{Y\mid X}(y\mid x)=\frac{p(x,y)}{p_X(x)}`,
        },
        {
          text: 'Independence requires p(x,y) = pₓ(x)pᵧ(y) for every pair of marginal values. A missing pair whose individual values both have positive probability already disproves independence. Knowing the marginals alone does not determine which pairs occurred. Sorting each measurement column separately destroys the physical pairing.',
        },
        {
          text: 'For a continuous pair, integrate the joint density over the region of interest. Hold x fixed, integrate over allowed y, then integrate the resulting one-variable function over x. The inner limits may depend on x.',
          math: String.raw`f_X(x)=\int f(x,y)\,dy,\qquad f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)}\quad(f_X(x)>0)`,
        },
        {
          text: 'The conditional density is obtained by normalizing a slice of the joint density. It applies even though the event X = x has probability zero for a continuous variable.',
        },
      ],
    },
    {
      title: 'Measure how two quantities move together',
      steps: [
        {
          text: 'Covariance averages the product of paired deviations. Positive covariance favors deviations in the same direction. Dividing by positive standard deviations yields a correlation between −1 and 1.',
          math: String.raw`\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y],\quad \rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}`,
        },
        {
          text: 'Sample covariance divides the sum of centered cross-products by n − 1. Sample correlation divides this covariance by the two sample standard deviations. Covariance carries the product of the units. Correlation is dimensionless and undefined if either variable is constant.',
        },
        {
          text: 'Independence with finite second moments implies zero covariance. The converse can fail for nonlinear dependence. Predict the covariance in this equally likely three-outcome model before checking the deterministic relation.',
          program: {
            source: `x = [-1, 0, 1]
y = [v*v for v in x]
exy = sum(a*b for a,b in zip(x,y))/len(x)
cov = exy - sum(x)/len(x)*sum(y)/len(y)
print(y, cov)`,
            output: '[1, 0, 1] 0.0',
            explain:
              'The cross-products cancel by symmetry. Knowing X still determines Y exactly, so a zero covariance cannot establish independence.',
          },
        },
        {
          text: 'A joint normal model is a special case in which zero covariance implies independence. Normal marginal distributions alone do not establish joint normality.',
        },
      ],
    },
    {
      title: 'Carry the cross term through a calculation',
      steps: [
        {
          text: 'Expand the centered square of aX + bY. Its expectation gives an exact variance formula for a linear output, including correlated inputs.',
          math: String.raw`\operatorname{Var}(aX+bY)=a^2\sigma_X^2+b^2\sigma_Y^2+2ab\rho\sigma_X\sigma_Y`,
        },
        {
          text: 'For a difference, one coefficient is negative. Positive correlation reduces the variance of a difference and increases the variance of a sum when the coefficient magnitudes are fixed. A deterministic offset changes the mean only.',
        },
        {
          text: 'Every fixed linear combination of a jointly normal pair is normal, possibly with zero variance. This is stronger than knowing just the means, variances and correlation. With positive output variance, standardize its threshold using the resulting mean and standard deviation. If the variance vanishes, compare the constant output directly with the threshold.',
        },
        {
          text: 'For a smooth nonlinear output Z = g(X,Y), approximate g near the input means with a tangent plane. The slopes gₓ and gᵧ are partial derivatives evaluated there. Use them in the linear variance formula.',
          math: String.raw`Z\approx g(\mu_X,\mu_Y)+g_x(X-\mu_X)+g_y(Y-\mu_Y)`,
        },
        {
          text: 'Choose units for the derivative before propagating an angular error. A constant force of 80 N has projected component 80 cos θ. At 60° the sensitivity to an angle entered in radians is −40√3 N/rad. A standard deviation of 0.01 rad therefore contributes about 0.693 N by itself.',
          math: String.raw`\frac{d(80\cos\theta)}{d\theta}=-80\sin\theta,\qquad 60^\circ=\frac{\pi}{3}\ \mathrm{rad}`,
        },
        {
          text: 'If the angle is recorded in degrees, first convert its standard deviation to radians or include π/180 in a derivative per degree. Applying both conversions would count the scale factor twice.',
        },
        {
          text: 'This is first-order uncertainty propagation. Strong curvature, large variation, discontinuities or a denominator near zero warrant a distribution-based calculation. Standard deviations describe random dispersion. A guaranteed worst-case bound needs assumptions on the full input range.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Reconstruct a joint inspection table',
      prompt:
        'A classification model assigns probabilities 0.50, 0.10, 0.20 and 0.20 to the pairs (0,0), (0,1), (1,0) and (1,1) of two binary flags X and Y. Find P(Y = 1 | X = 1) and their covariance.',
      steps: [
        {
          text: 'The marginal probabilities of a one are 0.40 for X and 0.30 for Y. Within X = 1, the fraction also having Y = 1 is 0.20/0.40 = 0.50.',
        },
        {
          text: 'The product XY equals one only for the last pair. Its expectation is 0.20. The covariance is 0.20 − 0.40·0.30 = 0.08.',
        },
      ],
      check:
        'The conditional chance 0.50 exceeds the marginal 0.30. Positive covariance is consistent with that association.',
    },
    {
      title: 'Integrate a triangular support',
      prompt:
        'A joint density is 2 on 0 < y < x < 1 and zero elsewhere. Find the marginal of X, the conditional distribution of Y given X = x and P(Y < 0.25 | X = 0.5).',
      steps: [
        { text: 'Integrate over y from 0 to x to get fₓ(x) = 2x for 0 < x < 1. Its integral over x is one.' },
        {
          text: 'Divide the joint value 2 by 2x to obtain 1/x over 0 < y < x. Given x = 0.5 this is a uniform density of 2 on (0,0.5).',
        },
        {
          text: 'The requested interval occupies half of that support. Its conditional probability is 0.25·2 = 0.50.',
        },
      ],
      check:
        'The shrinking range of Y at smaller X shows why a constant joint density on a triangle does not imply independence.',
    },
    {
      title: 'Estimate uncertainty in mechanical power',
      prompt:
        'At mean force 50 N and mean speed 2 m/s, the standard deviations are 1 N and 0.10 m/s with correlation 0.4. Estimate the standard deviation of P = Fv by first-order propagation.',
      steps: [
        {
          text: 'The force sensitivity is 2 m/s and the speed sensitivity is 50 N. Their separate standard-deviation contributions to power are 2 W and 5 W.',
        },
        {
          text: 'The approximate variance is 2² + 5² + 2·0.4·2·5 = 37 W². The standard deviation is √37 ≈ 6.08 W.',
        },
        {
          text: 'In the expansion of Fv the discarded term is (F − 50)(v − 2), using N and m/s. Its mean is the covariance. Hence the first-order variance is approximate while the expected product can be obtained exactly. Here E[Fv] = 50·2 + 0.4·1·0.10 = 100.04 W.',
        },
      ],
      check:
        'A positively correlated pair increases the first-order variance above the independent estimate of 29 W².',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Conditional probability',
      unit: '',
      value: 0.75,
      abs: 0.0005,
      slips: [
        {
          value: 0.15,
          feedback: 'That is the joint probability. Normalize by the chance of the conditioning event.',
        },
      ],
      prompt: 'An inspection model gives P(A and B) = 0.15 and P(A) = 0.20. Find P(B | A).',
      hint: 'Use the mass associated with A as the denominator.',
      solution: [{ text: 'Within A, the fraction assigned to both is 0.15/0.20 = 0.75.' }],
      check: 'Multiplying 0.75 by 0.20 returns the joint probability 0.15.',
    },
    {
      kind: 'choice',
      prompt:
        'A technician sorts two columns of readings separately before calculating sample covariance. What information can this change?',
      hint: 'Identify what enters each centered cross-product.',
      options: [
        {
          text: 'The pairing and hence the covariance.',
          feedback:
            'Independent sorting can put large values together even if they were never observed together.',
        },
        {
          text: 'Both means with covariance unchanged.',
          feedback: 'Reordering a list leaves its mean unchanged.',
        },
        {
          text: 'Only the physical units.',
          feedback: 'Units remain fixed while the paired products can change.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Keep each physical observation as one row. The individual means and spreads are unchanged by separate sorting, while covariance depends on pair identity.',
        },
      ],
      check:
        'Pairing (1,2) with (2,1) gives negative association. Pairing both sorted columns gives positive association.',
    },
    {
      kind: 'number',
      label: 'Gap standard deviation',
      unit: 'μm',
      value: Math.sqrt(13),
      abs: 0.00055,
      slips: [
        {
          value: 5,
          feedback:
            'Five micrometers is the independent result. A positively correlated difference has a negative cross term.',
        },
      ],
      prompt:
        'X and Y have standard deviations 3 and 4 μm and correlation 0.5. Find the standard deviation of X − Y to three decimal places.',
      hint: 'Use coefficients +1 and −1 in the variance formula.',
      solution: [{ text: 'The variance is 9 + 16 − 2·0.5·3·4 = 13 μm². Its square root is about 3.606 μm.' }],
      check: 'This is between the limits 1 and 7 μm for correlations +1 and −1.',
    },
    {
      kind: 'choice',
      prompt:
        'A smooth nonlinear sensor output has nearly zero first derivative at the operating point. Does a first-order propagated standard deviation near zero establish that the actual output scarcely varies?',
      hint: 'Consider a squared input fluctuating around zero.',
      options: [
        {
          text: 'Yes. A flat tangent implies locally constant output.',
          feedback: 'A function can have a zero slope at one point and substantial curvature nearby.',
        },
        {
          text: 'Yes. Finite input variance is sufficient.',
          feedback: 'Finite variance does not eliminate higher-order contributions.',
        },
        {
          text: 'No. Curvature can make higher-order terms important.',
          feedback: 'Evaluate the output distribution or a higher-order model over the actual input range.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'For g(x) = x² near zero the linearized output is constant. If the input magnitude varies, the actual squared output varies as well.',
        },
      ],
      check: 'The outputs for x = 0 and x = 1 differ even though g′(0) = 0.',
    },
    {
      kind: 'number',
      label: 'Covariance',
      unit: 'N·m',
      value: -0.6,
      abs: 0.0005,
      slips: [
        {
          value: -0.3,
          feedback: 'That is the correlation. Recover covariance by multiplying by both standard deviations.',
        },
      ],
      prompt:
        'A force and displacement have standard deviations 10 N and 0.20 m, with correlation −0.30. Find their covariance in N·m.',
      hint: 'Use the definition of correlation with both positive scale factors.',
      solution: [{ text: 'Multiply −0.30·10·0.20 to get −0.60 N·m.' }],
      check: 'The covariance magnitude is less than the product 2 N·m of the standard deviations.',
    },
  ],
  assignment: {
    title: 'Assess a correlated clearance stack',
    brief:
      'A bore B and mating shaft S have a joint normal model in mm. Their means are 12.00 and 11.95, standard deviations 0.020 and 0.015, and correlation +0.60. Define clearance C = B − S. Use Φ(−3.0715) ≈ 0.001065, Φ(−2) ≈ 0.022750 and Φ(−1.5931) ≈ 0.05557 for the standard normal cumulative distribution.',
    deliverables: [
      'Calculate the mean and standard deviation of clearance, then estimate P(C < 0).',
      'Repeat for zero correlation and for correlation −0.60 with unchanged marginal distributions.',
      'Explain why matched production records and the actual assembly pairing rule are needed before estimating interference.',
    ],
    review: [
      {
        text: 'The mean clearance is 0.050 mm. At correlation +0.60 the variance is 0.020² + 0.015² − 2·0.60·0.020·0.015 = 0.000265 mm². The standard deviation is 0.016279 mm. Standardizing zero gives about −3.0715 and an interference probability near 0.001065.',
      },
      {
        text: 'At zero correlation the standard deviation is 0.025 mm and the probability is about 0.022750. At −0.60 the variance is 0.000985 mm², giving a standard deviation of 0.031385 mm and a standardized limit of −1.5931. The probability rises to about 0.05557. The mean gap is unchanged in all three cases.',
      },
      {
        text: 'Positive pairing makes large bore dimensions tend to accompany large shaft dimensions, partly canceling in a difference. Random mixing or selective matching can alter that dependence. Separate bore and shaft lists do not identify the required joint model.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 414 · Distributions of Two Continuous Random Variables',
      url: 'https://online.stat.psu.edu/stat414/Lesson20',
      lookFor:
        'Read the inner integration limits directly from the joint support when obtaining a marginal density.',
    },
    {
      title: 'Penn State STAT 414 · Conditional Distributions',
      url: 'https://online.stat.psu.edu/stat414/Lesson19',
      lookFor: 'Compare normalization of a discrete row with normalization of a continuous slice.',
    },
    {
      title: 'NIST · Propagation of error',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm',
      lookFor:
        'Identify the sensitivity coefficients and the covariance contributions in a propagated uncertainty.',
    },
  ],
} satisfies Week
