import figures from '../figures/measure/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Uncertainty budgets and decision rules',

  question:
    'A calculated pressure rise sits just inside an upper limit. Two channels share the same reference error. How much uncertainty remains in their difference, and does the result justify acceptance?',
  goals: [
    'Translate repeat data, calibration certificates and bounded effects into standard uncertainties.',
    'Propagate sensitivities and covariance through a stated measurement model.',
    'Apply an explicit decision rule using unrounded values and distinguish an inconclusive result from proven nonconformance.',
  ],
  needs: [
    'Calculate a sample standard deviation and the uncertainty of a mean.',
    'Differentiate a measurement equation and retain covariance terms for correlated inputs.',
  ],
  sections: [
    {
      title: 'Describe each source in a common form',
      steps: [
        {
          text: 'A correction estimates a systematic effect and changes the reported value. Measurement uncertainty describes the dispersion attributed to the quantity on the available information. After applying a correction, uncertainty in the correction remains.',
        },
        {
          text: 'Type A evaluation uses statistical analysis of observations. For an average of n independent repeats under stable conditions, a common standard uncertainty estimate is s/√n. For a single future observation the repeatability contribution is closer to the individual spread s.',
        },
        {
          text: 'Type B evaluation uses other evidence such as a calibration certificate, a stated limit or prior technical information. A certificate reporting U = ku supplies u = U/k for the specified contribution. The A/B label describes the evaluation method, not whether an effect is systematic or random.',
        },
        {
          text: 'If the available evidence supports a uniform error over [−a,a], integration gives standard uncertainty a/√3. Rounding to a step q corresponds to half-width q/2 under a uniform rounding model. Use q/√12 only when the underlying assumptions are justified.',
          math: String.raw`u^2=\int_{-a}^a \frac{x^2}{2a}\,dx=\frac{a^2}{3}`,
        },
        {
          text: 'Avoid counting the same scatter twice. For example, if digitization variability already appears in the repeated readings, determine whether any additional unresolved rounding component remains before adding a separate term.',
        },
      ],
    },
    {
      title: 'Propagate through the signed measurement equation',
      steps: [
        {
          text: 'For an output Y = f(X₁,…,Xₚ), evaluate each sensitivity cᵢ = ∂f/∂Xᵢ at the estimated inputs. The product cᵢuᵢ carries the output units. Under a first-order approximation the combined variance includes all distinct covariance pairs.',
          math: String.raw`u_c^2=\sum_i c_i^2 u_i^2+2\sum_{i<j}c_i c_j\operatorname{Cov}(X_i,X_j)`,
        },
        {
          text: 'For a linear equation the variance relation is exact. For strong curvature or a near-zero denominator, compare with direct propagation of the specified input distributions. A numerical result is meaningful only if the distributions and correlations reflect the measurement process.',
        },
        {
          text: 'Represent a common cause once whenever possible. If two channels contain exactly the same additive error, their difference cancels it algebraically. A common multiplicative scale error generally remains proportional to the measured difference.',
        },
        {
          text: 'Predict the change in combined uncertainty when two correlated readings are subtracted rather than added. All terms are standard uncertainties in the same unit.',
          program: {
            source: `from math import sqrt
a, b, rho = 3, 4, .5
var = a*a+b*b
cross = 2*rho*a*b
print(round(sqrt(var-cross), 4), round(sqrt(var+cross), 4))`,
            output: '3.6056 6.0828',
            explain:
              'The covariance term has a negative sign for a difference and a positive sign for a sum. The uncorrelated result would be five.',
          },
        },
      ],
    },
    {
      title: 'Declare how uncertainty enters the decision',
      steps: [
        {
          text: 'Report the estimate with combined standard uncertainty u_c, or provide the expanded uncertainty U = k u_c with k and the intended coverage basis. Using k = 2 often gives approximately 95% coverage for a near-normal output with adequate information. It is not a universal probability guarantee.',
        },
        {
          text: 'An upper specification limit L defines a requirement on the measurand. A decision rule defines what to do with an uncertain measurement. One possible conservative rule accepts only when the entire expanded interval lies at or below L.',
          math: String.raw`\text{accept when }\hat y+U\le L`,
        },
        {
          text: 'If the upper endpoint is exactly L, this inclusive rule accepts. If the interval extends above L while its lower endpoint is at or below L, it withholds acceptance. A separate rule might classify a result as nonconforming only when the entire interval is above L. Specify the unresolved region and follow-up before seeing the data.',
        },
        {
          text: 'Compare with full internal precision. Round uncertainties and reported values together for communication, retaining enough digits to explain a close decision. A guard band reflects a chosen risk policy. Actual contracts or standards may specify a different rule.',
        },
      ],
    },
    {title:'How many repeats can a shared uncertainty justify?',steps:[
      {text:'A temperature rise is the difference of two channel means, each from n independent repeats. Use repeat standard deviations of 0.60 and 0.80 K, independent across channels. One shared calibration error with standard uncertainty 0.50 K enters the first channel with coefficient 1 and the second with 0.70. It is independent of the repeats.'},
      {text:'Subtract the sensitivities before squaring. Only the independent repeat terms shrink with sample count.',
        math:'u_c^2=\\frac{0.60^2+0.80^2}{n}+(1-0.70)^2(0.50)^2=\\frac1n+0.0225\\quad(\\mathrm{K^2})'},
      {text:'The planning requirement is expanded uncertainty no greater than 0.50 K at k = 2. Remove the fixed variance first.',
        math:'\\frac1n\\le(0.50/2)^2-0.0225=0.0400,\\qquad n\\ge25'},
      {text:'Using 24 repeats per channel gives 0.5066 K. With 25 the limit is met exactly. Even unlimited repeats could only approach 0.30 K, so a tighter target than that would need a better calibration model or reference.'}
    ]},
  ],
  worked: [
    {
      title: 'Build a small force budget',
      prompt:
        'A corrected mean force is 100 N. Independent contributions are repeat scatter s = 0.60 N over nine independent observations, a calibration contribution U = 0.40 N with k = 2, and an uncorrected zero-centered rectangular effect bounded by ±0.30 N. Estimate combined and expanded uncertainty at k = 2.',
      steps: [
        { text: 'The standard contributions are 0.60/3 = 0.20 N, 0.40/2 = 0.20 N and 0.30/√3 ≈ 0.1732 N.' },
        {
          text: 'The combined variance is 0.04 + 0.04 + 0.03 = 0.11 N². Hence u_c ≈ 0.3317 N and U ≈ 0.6633 N.',
        },
      ],
      check:
        'The calibrator contribution does not shrink when more repeat readings are taken on the same calibration.',
    },
    {
      title: 'Propagate a measured ratio',
      prompt:
        'A steady force is 200 N with standard uncertainty 2 N. Area is 50 mm² with standard uncertainty 1 mm². Treat them as independent. Estimate the pressure and first-order standard uncertainty in MPa.',
      steps: [
        {
          text: 'The pressure is 200/50 = 4 N/mm² = 4 MPa. The sensitivities are 1/50 for force and −200/50² for area in compatible units.',
        },
        {
          text: 'The signed output contributions are +0.04 and −0.08 MPa. Combine by root sum of squares to obtain √0.008 ≈ 0.08944 MPa.',
        },
      ],
      check:
        'The area contributes four times as much variance as the force. Halving only the force uncertainty would leave most of the budget unchanged.',
    },
    {
      title: 'Explain a guarded decision',
      prompt:
        'A reported deviation is 9.8 μm with expanded uncertainty 0.4 μm. The upper allowable deviation is 10.0 μm. The declared rule accepts if the entire interval lies at or below the upper limit. It classifies the result as high only if the entire interval exceeds that limit.',
      steps: [
        {
          text: 'The expanded interval is [9.4, 10.2] μm. Its upper end exceeds 10.0 μm and its lower end is below that limit.',
        },
        {
          text: 'Withhold acceptance and classify the result as unresolved under this rule. A lower-uncertainty remeasurement could clarify it.',
        },
      ],
      check:
        'The point estimate alone is below the limit. The decision depends on the declared rule and available uncertainty.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Standard uncertainty',
      unit: 'mm',
      value: 0.06 / Math.sqrt(3),
      abs: 0.0000055,
      slips: [
        {
          value: 0.06,
          feedback:
            'The half-width is the bound. Convert the stated uniform distribution to its standard deviation.',
        },
      ],
      prompt:
        'An additive alignment contribution is modeled as uniform between −0.060 and +0.060 mm. Find its standard uncertainty in mm to five decimal places.',
      hint: 'The half-width of the distribution is 0.060 mm.',
      solution: [{ text: 'Use 0.060/√3 ≈ 0.03464 mm.' }],
      check: 'For this bounded distribution the standard deviation is below its half-width.',
    },
    {
      kind: 'choice',
      prompt:
        'Every reading uses the same additive calibration correction. The sample size grows by a factor of four. What happens to the standard uncertainty contribution of that correction to the mean?',
      hint: 'Write the same additive reference term inside each observation.',
      options: [
        {
          text: 'It stays the same.',
          feedback:
            'The same reference contribution appears once after averaging. More readings reduce only the independent repeat component.',
        },
        {
          text: 'It falls by half.',
          feedback:
            'That reduction applies to independently varying errors under the same sampling conditions.',
        },
        {
          text: 'It vanishes if repeats agree.',
          feedback: 'Agreement within a set does not establish the accuracy of its shared reference.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The average of n values each containing the same reference offset retains that offset with coefficient one. Its standard uncertainty therefore remains.',
        },
      ],
      check: 'A separate calibration or independent reference could change this part of the evidence.',
    },
    {
      kind: 'number',
      label: 'Combined standard uncertainty',
      unit: 'N',
      value: 0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.7,
          feedback:
            'The linear sum is a different bound. Combine the stated independent standard uncertainties in quadrature.',
        },
      ],
      prompt:
        'Two independent additive force corrections have standard uncertainties 0.30 and 0.40 N. Both have unit sensitivity. Compute their combined standard uncertainty.',
      hint: 'Add the variances and take the positive square root.',
      solution: [{ text: 'The combined variance is 0.09 + 0.16 = 0.25 N². The square root is 0.50 N.' }],
      check: 'The combined value exceeds either contribution alone but remains below their linear sum.',
    },
    {
      kind: 'choice',
      prompt:
        'Two pressure measurements use the same additive reference offset and are subtracted to estimate a pressure rise. Under exactly equal offset sensitivities, how should that shared term be handled?',
      hint: 'Write both readings explicitly as a true pressure plus the same offset b.',
      options: [
        {
          text: 'Treat both offsets as independent terms.',
          feedback: 'That would discard the known shared origin of the term.',
        },
        {
          text: 'Remove the common offset in the difference.',
          feedback: 'Its coefficient in the difference is 1 − 1 = 0.',
        },
        {
          text: 'Remove all other uncertainty terms as well.',
          feedback: 'Independent repeat errors, scale changes and unequal sensitivities may remain.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Subtracting (P₂ + b) − (P₁ + b) leaves P₂ − P₁. The exact cancellation requires the same offset at both uses.',
        },
      ],
      check: 'A time-dependent offset or an unequal scale factor would require a different model.',
    },
    {
      kind: 'number',
      label: 'Largest accepted point estimate',
      unit: 'kPa',
      value: 79.4,
      abs: 0, context: 'specified limit',
      limitFeedback:{
        below:"Your estimate would pass with room to spare. Raise it until the upper end of its expanded interval just touches 80 kPa.",
        above:"Add the expanded uncertainty to your estimate. The upper endpoint exceeds the specification. Check where the coverage factor enters the allowance."
      },
      slips: [
        {
          value: 80.6,
          feedback:
            'The full upper endpoint must remain at or below the limit. Subtract the expanded allowance.',
        },
      ],
      prompt:
        'An upper specification is 80 kPa. The acceptance rule is estimate plus expanded uncertainty ≤ 80 kPa. Combined standard uncertainty is fixed at 0.30 kPa and k = 2. Find the largest accepted point estimate.',
      hint: 'First convert standard to expanded uncertainty.',
      solution: [
        { text: 'Expanded uncertainty is 0.60 kPa. The largest accepted estimate is 80 − 0.60 = 79.40 kPa.' },
      ],
      check: 'At this value the upper expanded endpoint equals the stated limit exactly.',
    },
  ],
  assignment: {
    title: 'Make a decision near a pressure limit',
    brief:
      'A pressure rise is the outlet minus inlet mean. Corrected readings average 151.8 and 49.7 kPa respectively. Each channel has four independent repeats, with sample standard deviations 0.30 and 0.40 kPa. Treat repeat errors on different channels as mutually independent as well. Both share exactly the same additive reference offset of standard uncertainty 0.60 kPa. Each channel mean is then separately rounded to 0.1 kPa in export. Treat these rounding errors as independent uniform contributions separate from the repeat data. Accept only if estimate + 2u_c ≤ 102.6 kPa.',
    deliverables: [
      'Write the difference model and show what happens to the shared offset. Build the standard uncertainty budget.',
      'Apply the rule with unrounded arithmetic. Explain the risk of rounding the expanded uncertainty to one decimal place first.',
      'For planning only, assume the same means and sample spreads with nine repeats per channel. Evaluate the revised budget and identify a further check on the common-offset assumption.',
    ],
    review: [
      {
        text: 'The pressure rise is 102.1 kPa. Let b be the common reference term and r the rounding error on each exported mean. The difference is (outlet + b + rout) − (inlet + b + rin). The two b terms cancel exactly, but the two distinct rounding terms remain. The variance estimate in kPa² is 0.30²/4 + 0.40²/4 + 2·0.1²/12 = 0.0641667. Thus u_c ≈ 0.25331 kPa.',
      },
      {
        text: 'The expanded allowance is about 0.50662 kPa and the upper result is 102.60662 kPa. Withhold acceptance. Rounding the allowance to 0.5 before comparison would incorrectly place the result exactly on the accepted boundary.',
      },
      {
        text: 'Nine repeats per channel give u_c ≈ 0.17159 kPa and an upper result near 102.44319 kPa, meeting the rule if the assumed data recur. Confirm that both reference uses share the same correction at the same effective time and scale. A changed reference between channels would alter the covariance budget.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Type A evaluation',
      url: 'https://physics.nist.gov/cuu/Uncertainty/typea.html',
      lookFor: 'Compare the standard deviation of observations with the uncertainty of an estimated mean.',
    },
    {
      title: 'NIST · Type B evaluation',
      url: 'https://physics.nist.gov/cuu/Uncertainty/typeb.html',
      lookFor:
        'Convert certificate and bounded information into standard uncertainties under explicitly stated assumptions.',
    },
    {
      title: 'NIST · Combining uncertainty components',
      url: 'https://physics.nist.gov/cuu/Uncertainty/combination.html',
      lookFor: 'Use signed sensitivity coefficients and covariance terms in the combined uncertainty.',
    },
    {
      title: 'JCGM 106 · Measurement uncertainty in conformity assessment',
      url: 'https://www.bipm.org/en/doi/10.59161/JCGM106-2012',
      lookFor:
        'Compare the specification interval with the acceptance interval and identify how a guard band changes the decision.',
    },
  ],
} satisfies Week
