import figures from '../figures/statistics/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Linear regression and prediction',

  question:
    'A fitted load calibration explains more than 99% of the recorded signal variation. Can it predict one future reading within the required voltage band?',
  goals: [
    'Derive the least-squares slope and intercept from paired data.',
    'Use residual variation to estimate slope uncertainty and check the linear model.',
    'Distinguish a confidence interval for a mean response from a prediction interval for an individual reading.',
  ],
  needs: [
    'Calculate centered sums, sample variances and correlations.',
    'Interpret a t interval and differentiate a quadratic objective.',
  ],
  onPaper: {
    after: 'Estimate what the line leaves unexplained',
    title: 'Repeated readings at three settings',
    ask: 'Does repeat variation explain most of the scatter around this fitted line? Apply three centered input levels in randomized order, with independent repeats at each. In order of input level −1, 0, +1, the response pairs are (2.9, 3.1), (1.9, 2.1) and (2.9, 3.1) mV. Fit a straight line with a free intercept.',
    steps: [
      {
        text: 'The endpoint means are equal and the design is symmetric. The fitted slope is zero and the line is at the overall mean of 8/3 mV.',
      },
      {
        text: 'First measure scatter within each pair. Every observation lies 0.1 mV from its own pair mean.',
        math: 'SS_{\\rm repeat}=6(0.1)^2=0.06\\ \\mathrm{mV^2}',
      },
      {
        text: 'Now compare the three pair means with the fitted line. Each mean represents two observations. Deviations of the three means from the line account for most of the observed scatter.',
        math: '\\begin{aligned}SS_{\\rm lack\\ of\\ fit}&=2\\left[\\left(\\tfrac13\\right)^2+\\left(-\\tfrac23\\right)^2+\\left(\\tfrac13\\right)^2\\right]\\\\&=\\tfrac43\\ \\mathrm{mV^2}\\end{aligned}',
      },
    ],
    verify:
      'Squaring the six individual residuals and adding gives about 1.3933 mV², the sum of the two parts. A fresh randomized run could test whether the dip at the middle setting repeats. These data alone do not select a new curve.',
  },
  sections: [
    {
      title: 'Fit the conditional mean response',
      steps: [
        {
          text: 'A simple linear model describes the response Y at a specified input x as β₀ + β₁x plus an error ε with conditional mean zero. For the usual small-sample interval formulas here assume independent normal errors of common variance σ², and treat each x as known accurately.',
        },
        {
          text: 'For trial intercept a and slope b, minimize the sum of squared vertical residuals eᵢ = yᵢ − a − bxᵢ. Setting the derivative with respect to a to zero forces residuals to sum to zero, so the line passes through the two sample means.',
        },
        {
          text: 'Substitute a = ȳ − bx̄ and differentiate with respect to b. Define the centered sums below. The centered loss is Σ[(yᵢ − ȳ) − b(xᵢ − x̄)]². Its derivative with respect to b is 2bSₓₓ − 2Sₓᵧ. For Sₓₓ > 0 the second derivative is positive, so the fitted slope Sₓᵧ/Sₓₓ minimizes the loss. If all inputs coincide, the data cannot separate an intercept and slope. The slope carries response units per input unit.',
          math: String.raw`S_{xx}=\sum_i(x_i-\bar x)^2,\quad S_{xy}=\sum_i(x_i-\bar x)(y_i-\bar y)`,
        },
        {
          text: 'Predict the effect of shifting every input by the same amount. Centered differences remain unchanged, while the intercept depends on the chosen input origin.',
          program: {
            source: `from statistics import mean
def fit(x, y):
    dx = [v-mean(x) for v in x]
    b = sum(d*v for d,v in zip(dx,y))/sum(d*d for d in dx)
    return mean(y)-b*mean(x), b
print(fit([0,1,2], [1,4,7]), fit([2,3,4], [1,4,7]))`,
            output: '(1.0, 3.0) (-5.0, 3.0)',
            explain:
              'Each input increased by two, so the intercept falls by two times the slope. The predicted responses on the same physical observations stay fixed.',
          },
        },
      ],
    },
    {
      title: 'Estimate what the line leaves unexplained',
      steps: [
        {
          text: 'With an intercept and slope fitted from n > 2 observations, the residual variance estimate uses n − 2 degrees of freedom. The slope becomes more precise when residual scatter is small and the input levels span a wider range.',
          math: String.raw`s^2=\frac{\sum e_i^2}{n-2},\qquad \mathrm{SE}(b)=\frac{s}{\sqrt{S_{xx}}}`,
        },
        {
          text: 'A two-sided confidence interval for β₁ is b ± t·SE(b) with the cumulative critical value at 1 − α/2 and n − 2 degrees of freedom. A test of β₁ = 0 concerns linear dependence in the specified model.',
        },
        {
          text: 'For a nonconstant response and an intercept, the coefficient of determination is R² = 1 − Σeᵢ²/Σ(yᵢ − ȳ)². It describes the training sample. Examine signed residuals versus the input and run order. Curvature, drift and widening spread can remain despite a large R².',
        },
        {
          text: 'An accurately known x matters. If both axes have substantial measurement uncertainty, simple vertical least squares can bias the slope. Inverting a fitted calibration for an unknown input requires its own uncertainty analysis.',
        },
      ],
    },
    {
      title: 'Choose the right interval for the question',
      steps: [
        {
          text: 'At a chosen x₀, the predicted response is ŷ₀ = a + bx₀. Its fitted mean uncertainty depends on the distance from the sample center. Write the prediction as ȳ + b(x₀ − x̄). The mean error and slope error are uncorrelated because Σ(xᵢ − x̄) = 0. Their variance contributions are σ²/n and σ²(x₀ − x̄)²/Sₓₓ. Their sum is σ² times the dimensionless factor h₀ below.',
          math: String.raw`h_0=\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}`,
        },
        {
          text: 'For a confidence interval on the conditional mean use ŷ₀ ± ts√h₀. A future independent response contains its own residual as well as uncertainty in the fitted mean. Add one residual variance before taking the square root.',
          math: String.raw`Y_{\rm new}\text{ prediction interval}:\quad \hat y_0\pm ts\sqrt{1+h_0}`,
        },
        {
          text: 'Suppose a normal calibration fit uses ten observations, with mean input 12 mm, centered input sum of squares 40 mm² and residual standard deviation 0.6 N. At 14 mm the extra leverage term equals the contribution from the mean itself.',
          math: String.raw`h_0=\frac1{10}+\frac{(14-12)^2}{40}=0.20`,
        },
        {
          text: 'The standard error of the fitted mean is 0.6√0.20 ≈ 0.268 N. For a new independent reading it is 0.6√1.20 ≈ 0.657 N. Multiplying either by the planned t critical value with eight degrees of freedom gives the corresponding margin. Decide which future quantity the requirement describes before choosing a margin.',
        },
        {
          text: 'These are pointwise intervals for one specified input under the stated model. The width is smallest at x̄. Increasing sample size can narrow the mean interval while the individual prediction interval retains the physical process spread.',
        },
        {
          text: 'Beyond the observed input range the algebra still returns a number, but the assumed response law can fail. Use additional data at relevant operating points before making an extrapolated performance claim.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Fit a line from five paired observations',
      prompt:
        'At numerical inputs x = 1, 2, 3, 4, 5 mm the measured loads are y = 4, 5, 9, 9, 13 N. Fit load against displacement and tabulate the residuals.',
      steps: [
        {
          text: 'The means are 3 mm and 8 N. The centered input sum of squares is 10 mm² and the cross-product sum is 22 N·mm.',
        },
        { text: 'The slope is 22/10 = 2.2 N/mm. The intercept is 8 − 2.2·3 = 1.4 N.' },
        {
          text: 'The fitted values are 3.6, 5.8, 8.0, 10.2 and 12.4 N. The signed residuals are 0.4, −0.8, 1.0, −1.2 and 0.6 N.',
        },
      ],
      check:
        'The residuals sum to zero and their dot product with the input column is zero up to rounding, as required by the two least-squares equations.',
    },
    {
      title: 'Estimate uncertainty in a fitted rate',
      prompt:
        'A five-reading normal linear fit gives slope 2.2 N/mm, residual sum of squares 3.6 N² and Sₓₓ = 10 mm². Find a 95% slope interval using t = 3.182 for three degrees of freedom.',
      steps: [
        {
          text: 'The residual variance estimate is 3.6/(5 − 2) = 1.2 N². The slope standard error is √(1.2/10) ≈ 0.3464 N/mm.',
        },
        { text: 'The margin is 3.182√0.12 ≈ 1.102 N/mm. The interval is about [1.098, 3.302] N/mm.' },
      ],
      check:
        'The slope interval excludes zero. Its substantial width still matters for a design requiring a tightly specified rate.',
    },
    {
      title: 'Compare two requests at the same input',
      prompt:
        'A normal linear fit with five measurements predicts 8 N at the input mean. The residual variance estimate is 1.2 N². Use t = 3.182 to compare 95% intervals for the conditional mean and one future independent load.',
      steps: [
        { text: 'At the mean input h₀ = 1/5. The mean interval half-width is 3.182√(1.2/5) ≈ 1.559 N.' },
        {
          text: 'For an individual reading include its own residual variance. The half-width is 3.182√[1.2(1 + 1/5)] ≈ 3.818 N.',
        },
      ],
      check:
        'Both intervals have the same predicted center. Only the individual interval includes scatter in the new load.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Slope',
      unit: 'N/mm',
      value: 1.5,
      abs: 0.0005,
      slips: [
        {
          value: 2 / 3,
          feedback: 'The response is load. Divide the cross-product by the input sum of squares.',
        },
      ],
      prompt:
        'A fit of load in N against displacement in mm gives Sₓₓ = 18 mm² and Sₓᵧ = 27 N·mm. Calculate the least-squares slope with an intercept.',
      hint: 'Use the centered normal equation bSₓₓ = Sₓᵧ.',
      solution: [{ text: 'The slope is 27/18 = 1.5 N/mm.' }],
      check: 'Substitution gives 1.5·18 = 27 N·mm.',
    },
    {
      kind: 'choice',
      prompt:
        'A straight-line calibration has independent errors of constant positive variance. At a fixed input inside the measured range, what should a prediction interval for one new, independent reading account for?',
      hint: 'The future observation has an error independent of the fitted line.',
      options: [
        {
          text: 'Fitted-mean uncertainty plus new scatter.',
          feedback: 'The independent new residual contributes one additional variance term.',
        },
        {
          text: 'Fitted-mean uncertainty alone.',
          feedback: 'That interval is for an average response, not an individual observation.',
        },
        {
          text: 'Uncertainty of the fitted intercept alone.',
          feedback:
            'The slope and its covariance with the intercept affect the fitted mean away from the origin.',
        },
      ],
      correct: 0,
      solution: [
        { text: 'Let h₀ be the leverage at the prediction input and s the residual standard deviation. The fitted mean contributes variance s²h₀. An independent new reading adds s², giving prediction standard error s√(1 + h₀).' },
      ],
      check:
        'With many calibration points the individual prediction band still reflects one measurement’s scatter.',
    },
    {
      kind: 'number',
      label: 'Residual standard deviation',
      unit: 'V',
      value: 0.2,
      abs: 0.0005,
      slips: [{ value: 0.04, feedback: 'That is the estimated variance in V². Take the square root.' }],
      prompt:
        'A line with intercept and slope is fitted to 12 independent observations. Its residual sum of squares is 0.40 V². Find the residual standard deviation estimate.',
      hint: 'Two fitted parameters consume two degrees of freedom.',
      solution: [{ text: 'Use s = √[0.40/(12 − 2)] = √0.04 = 0.20 V.' }],
      check: 'Multiplying the estimated variance by ten reproduces the residual sum of squares.',
    },
    {
      kind: 'choice',
      prompt:
        'A calibration has R² = 0.999. Its residuals are positive at both ends and negative near the center. What is the most defensible next step?',
      hint: 'Ask which features a single sum of squares can hide.',
      options: [
        {
          text: 'Accept the line on the strength of R².',
          feedback: 'The patterned signed errors suggest missing structure.',
        },
        {
          text: 'Test a curved fit on independent readings.',
          feedback:
            'A repeated bend in the residuals can reveal systematic error even with high explained variation.',
        },
        {
          text: 'Exclude negative residuals and fit again.',
          feedback: 'Choosing data by residual sign would bias the fit.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Check the physical response law and measurement order. Collect replicated independent data at the ends and center to assess systematic departures.',
        },
      ],
      check: 'A fit can explain most overall variation while still missing a narrow accuracy requirement.',
    },
    {
      kind: 'number',
      label: 'Mean-response factor h₀',
      unit: '',
      value: 0.25,
      abs: 0.0005,
      slips: [
        {
          value: 1.25,
          feedback: 'The extra one belongs to the variance of a future observation. Report h₀ alone.',
        },
      ],
      prompt:
        'A fitted line uses n = 8 observations with x̄ = 4 mm and Sₓₓ = 32 mm². Calculate h₀ for the fitted mean at x₀ = 6 mm.',
      hint: 'Add 1/n to the squared input offset divided by Sₓₓ.',
      solution: [{ text: 'The factor is 1/8 + (6 − 4)²/32 = 0.125 + 0.125 = 0.25.' }],
      check: 'This exceeds the minimum factor of 1/8 at the sample center.',
    },
  ],
  assignment: {
    title: 'Check the voltage band for a load calibration',
    brief:
      'Known loads 0, 10, 20, 30, 40 and 50 N produce signals 0.13, 0.28, 0.49, 0.69, 0.88 and 1.13 V. Fit signal against load with an intercept. Provisionally assume independent normal errors of constant variance. Use t = 2.776 at four degrees of freedom for two-sided 95% intervals.',
    deliverables: [
      'Report the slope, intercept, residuals, residual standard deviation and R².',
      'At 25 N compare the mean and single-reading interval half-widths with a ±0.050 V requirement for one future reading.',
      'Decide whether to endorse the model. Specify a follow-up measurement plan to investigate the residual pattern.',
    ],
    review: [
      {
        text: 'The centered sums are Sₓₓ = 1750 N² and Sₓᵧ = 35 N·V. The fitted signal is 0.100 + 0.020x in V with x in N. Residuals are +0.03, −0.02, −0.01, −0.01, −0.02 and +0.03 V. Their squared sum is 0.0028 V², giving s ≈ 0.02646 V and R² ≈ 0.9960.',
      },
      {
        text: 'At 25 N the prediction is 0.600 V and h₀ = 1/6. The mean half-width is about 0.02998 V while the individual half-width is about 0.07933 V. The implied interval for one future reading is about [0.5207, 0.6793] V. The required band about the prediction is [0.550, 0.650] V. The individual interval exceeds the requirement even under the provisional assumptions.',
      },
      {
        text: 'The high R² does not justify release. Both endpoints have positive residuals and interior points have negative residuals. Randomize repeated load levels, check drift and hysteresis, then test any revised model on fresh readings.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Least squares',
      url: 'https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm',
      lookFor:
        'Identify how minimizing the sum of squared vertical residuals determines the fitted coefficients.',
    },
    {
      title: 'NIST · Prediction of a single response',
      url: 'https://www.itl.nist.gov/div898/handbook/pmd/section5/pmd512.htm',
      lookFor: 'Separate uncertainty in the fitted mean from variation of a future observation.',
    },
    {
      title: 'NIST · Model fit and residuals',
      url: 'https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm',
      lookFor:
        'Check which residual patterns can reveal a model problem even when the overall fit appears strong.',
    },
  ],
} satisfies Week
