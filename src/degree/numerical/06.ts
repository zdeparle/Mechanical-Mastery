import figures from '../figures/numerical/06'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Least squares and data fitting',

  question:
    'A calibration line passes close to every stored reading but misses the next reference. Should you change the solver, adjust the weights or rethink the physical response curve?',
  goals: [
    'Form a design matrix and identify what an unweighted or weighted residual actually minimizes.',
    'Use a centered basis and QR to avoid needless amplification in a linear fit.',
    'Construct a Gauss–Newton correction and evaluate a proposed model using held-out data.',
  ],
  needs: [
    'Resolve a projection onto independent columns.',
    'Solve an upper triangular system and recognize rank loss.',
    'Differentiate model outputs with respect to fitted parameters.',
  ],
  sections: [
    {
      title: 'Declare the measured variable and the fitting loss',
      steps: [
        {
          text: 'Write the model predictions Aβ, observations b and residual r = b − Aβ. A straight-line calibration with intercept uses columns of ones and known reference values. The ordinary least-squares objective minimizes squared errors in the response direction.',
        },
        {
          text: 'For independent response errors with known positive standard deviations σᵢ, a common loss sums squared residuals in units of those deviations. Divide each equation, including its right side, by its own σᵢ before solving.',
          math: String.raw`\min_\beta\sum_i\left(\frac{b_i-a_i^T\beta}{\sigma_i}\right)^2`,
        },
        {
          text: 'Each row then contributes weight 1/σᵢ² in the squared loss. Correlations require extra information. A shared reference offset does not disappear merely because independent readings were repeated.',
        },
        {
          text: 'If the loss already supplies weights, take their square roots when scaling the rows. For corrections d that must match 2d ≈ 3 and d ≈ 4, put weight nine on the second squared residual and one on the first. The scaled second equation is 3d ≈ 12.',
          math: String.raw`S(d)=(3-2d)^2+(12-3d)^2,\qquad 13d=42`,
        },
        {
          text: 'Multiplying the second equation by nine would give it weight 81 in the loss. After any change of scale, check the minimized quantity in the original units.',
        },
        {
          text: 'A transformed fit changes the loss. For positive data, least squares on log y penalizes log differences, which approximate relative differences when residuals are small. It need not produce the same model as fitting y directly.',
        },
      ],
    },
    {
      title: 'Protect the data geometry',
      steps: [
        {
          text: 'For an unweighted fit the loss is rᵀr. Changing coefficient j by a small amount t changes r to r − t times column j. At the minimum the derivative of that squared norm vanishes in every column direction, so Aᵀr = 0. The resulting normal equations are useful for analysis, but forming AᵀA squares the two-norm condition number of a full-column-rank A.',
        },
        {
          text: 'A reduced QR factorization A = QR with orthonormal Q and nonsingular upper triangular R gives the same least-squares coefficients from a triangular solve. For weighted data, factor the matrix after dividing each row by its standard deviation and use the correspondingly scaled observation vector in the projection. The unscaled residual need not be orthogonal to the original columns.',
          math: String.raw`R\hat\beta=Q^Tb,\qquad \hat b=QQ^Tb`,
        },
        {
          text: 'Center a large input value about a nearby reference and scale its deviations. With an intercept, choosing the sample mean makes the input column orthogonal to the constant column in an equal-weight line fit. Repeated identical inputs still leave slope unidentified.',
        },
        {
          text: 'Predict the slope and center response for a line fitted to exact data. Notice how small the centered inputs are relative to the original coordinates.',
          program: {
            source: `x = [998, 1000, 1002]
y = [4, 7, 10]
z = [a - 1000 for a in x]
gain = sum(a*b for a, b in zip(z, y)) / sum(a*a for a in z)
print(gain, sum(y)/len(y))`,
            output: '1.5 7.0',
            explain:
              'The centered column sums to zero. Its projection coefficient is 12/8 and the constant column fits the response mean. The second number is the prediction at x = 1000.',
          },
        },
        {
          text: 'A singular value decomposition can expose directions the data barely constrain. Regularizing a weak parameter introduces an additional preference, such as small parameter size. Explain the scale and the bias that preference can introduce.',
        },
      ],
    },
    {
      title: 'Fit a nonlinear prediction without reversing the sign',
      steps: [
        {
          text: 'For observations b and predictions h(β), keep r = b − h. Linearize the predictions, using J for their derivative with respect to the parameters. The next residual is approximately r − Jδ.',
        },
        {
          text: 'Gauss–Newton solves one least-squares problem for the correction. Evaluate the true nonlinear residual at a trial step and damp the correction if the required reduction fails.',
          math: String.raw`\delta\in\arg\min_d\|Jd-r\|_2,\qquad \beta_{\rm next}=\beta+\alpha\delta,\quad 0<\alpha\le1`,
        },
        {
          text: 'Before reusing a correction formula, test what one positive parameter increment does to the recorded residual. If the routine returns the residual itself and its derivative D, the local model is r + Dδ. Minimize its norm. Negating both r and D preserves the proposed move. Negating only one reverses the linear correction.',
        },
        {
          text: 'If J loses rank, different parameter changes may have nearly the same effect. Check the experimental inputs and parameter scales before blaming a failed iteration. A local minimum also need not be the globally best fit.',
        },
        {
          text: 'Inspect residuals against the physical input and measurement order. A pattern can indicate curvature, drift or an omitted state. Reserve independent reference readings to test predictions before adopting a calibration curve.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'The more precise observation should count more',
      prompt:
        'Two independent measurements of a constant offset are 10 and 14 μm with known standard deviations 1 and 2 μm. Find the inverse-variance weighted estimate.',
      steps: [
        {
          text: 'Use squared-error weights 1 and 1/4. The objective in numerical micrometer units is (10 − a)² + (14 − a)²/4.',
        },
        { text: 'Setting its derivative to zero gives a = (10 + 14/4)/(1 + 1/4) = 10.8 μm.' },
      ],
      check:
        'The estimate lies between the two readings and closer to the more precise one. The weighted residual sum −0.8 + 3.2/4 is zero.',
    },
    {
      title: 'A centered basis makes the fitted quantity visible',
      prompt:
        'Fit y = a + b(x − 50) to the three pairs (49, 7), (50, 10) and (51, 10) with equal weights. What does a mean?',
      steps: [
        {
          text: 'The centered input column is (−1, 0, 1), perpendicular to the constant column. The response mean is 9, which fixes a.',
        },
        {
          text: 'Project onto the centered column. The slope is (−7 + 10)/2 = 1.5. The fitted response at x = 50 is 9 even though that single observed response was 10.',
        },
        {
          text: 'The residual vector is (−0.5, 1, −0.5). The negative signs at both ends could indicate curvature or simply noise.',
        },
      ],
      check:
        'Both the residual sum and its dot product with the centered input vanish. In raw coordinates the intercept is 9 − 75 = −66, an extrapolation far from these inputs.',
    },
    {
      title: 'One correction for a nonlinear scale factor',
      prompt:
        'A normalized response obeys hᵢ(a) = a²xᵢ with a > 0. Inputs are (1, 2), observations are (4, 8) and the initial estimate is a = 1. Compute one full Gauss–Newton step.',
      steps: [
        {
          text: 'The initial prediction is (1, 2). Observations minus prediction give r = (3, 6). The Jacobian column is (2, 4).',
        },
        {
          text: 'The least-squares correction is Jᵀr/(JᵀJ) = 30/20 = 1.5. The full trial is a = 2.5, with prediction (6.25, 12.5).',
        },
        {
          text: 'The new residual (−2.25, −4.5) has squared norm 25.3125, down from 45. The step overshot the exact positive parameter 2. A trial multiplier of 2/3 would reach it exactly in this example, but the full step already improves the loss.',
        },
      ],
      check:
        'At a = 0 the Jacobian would vanish. Starting there would provide no first-order information about the direction of improvement.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Combined reading',
      unit: 'mm',
      value: 1.2,
      abs: 0.0005,
      slips: [
        {
          value: 1.5,
          feedback: 'An ordinary average gives equal weight despite unequal standard deviations.',
        },
      ],
      prompt:
        'Two independent length readings are 1 and 2 mm with standard deviations 0.1 and 0.2 mm. Find the inverse-variance weighted estimate of one constant length.',
      hint: 'The weight ratio is the inverse of the variance ratio.',
      solution: [
        {
          text: 'The first measurement has four times the weight. The weighted mean is (4·1 + 2)/5 = 1.2 mm.',
        },
      ],
      check: 'The weighted residuals 4(1 − 1.2) and 2 − 1.2 sum to zero.',
    },
    {
      kind: 'choice',
      prompt:
        'A force probe is tested fifty times at one known nonzero load. Can these data identify separate intercept and slope in a free straight-line model?',
      hint: 'Compare the two columns of the design matrix.',
      options: [
        {
          text: 'Yes, because fifty measurements exceed two unknowns.',
          feedback: 'Repeating one design row does not create an additional independent direction.',
        },
        {
          text: 'Yes, if the solver uses a tighter tolerance.',
          feedback: 'The rank deficiency is exact and comes from the test design.',
        },
        {
          text: 'No, because the load column repeats a scaled constant.',
          feedback: 'Only one combination of slope and intercept is observed.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The two-column matrix has rank one. A second distinct known input would distinguish the parameters in an ideal linear model.',
        },
      ],
      check:
        'Additional repetitions can characterize scatter at the tested load while leaving the slope unresolved.',
    },
    {
      kind: 'number',
      label: 'Normal-matrix condition number',
      unit: '',
      value: 10000,
      abs: 0.05,
      slips: [
        { value: 100, feedback: 'That describes the original matrix. Its normal matrix squares the ratio.' },
      ],
      prompt:
        'A full-column-rank design has largest singular value 20 and smallest 0.2. Find the two-norm condition number of AᵀA.',
      hint: 'Eigenvalues of AᵀA are the squared singular values of A.',
      solution: [{ text: 'The ratio is 20²/0.2² = 400/0.04 = 10000.' }],
      check: 'The design matrix alone has condition number 100.',
    },
    {
      kind: 'choice',
      prompt:
        'A Gauss–Newton implementation defines r = measured − predicted and J as the derivative of the prediction. Which correction is consistent with those definitions?',
      hint: 'Expand the predicted quantity h(β + d) to first order and subtract it from the observation.',
      options: [
        {
          text: 'Minimize ‖Jd − r‖ and add the result to the parameter.',
          feedback: 'The updated residual is approximately r − Jd.',
        },
        {
          text: 'Minimize ‖Jd + r‖ and add the result to the parameter.',
          feedback: 'That sign would correspond to differentiating the residual rather than the prediction.',
        },
        {
          text: 'Set d equal to the observation vector.',
          feedback: 'The observation and parameter spaces may have different dimensions and units.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'To first order, the prediction changes by Jd. The new residual is approximately r − Jd. Choose the correction d that minimizes the norm of this expression, then add d to the current parameters.',
        },
      ],
      check:
        'In the one-dimensional case h(β) = β, adding measured − predicted reaches the exact observation.',
    },
    {
      kind: 'number',
      label: 'Response residual',
      unit: 'mV',
      value: -0.15,
      abs: 0.0005,
      slips: [
        { value: 0.15, feedback: 'The convention in this model subtracts prediction from measurement.' },
      ],
      prompt:
        'A fitted calibration gives response 2.0 + 0.5(x − 10) mV at numerical setting x. At x = 11 the observation is 2.35 mV. Report measured minus predicted response.',
      hint: 'Evaluate the centered formula before taking the difference.',
      solution: [{ text: 'At 11 the prediction is 2.5 mV. The residual is 2.35 − 2.5 = −0.15 mV.' }],
      check: 'The negative sign indicates an overprediction of the measured output.',
    },
  ],
  assignment: {
    title: 'Review a pressure sensor calibration',
    brief:
      'Known pressures of 98, 99, 100, 101 and 102 kPa produced 3.80, 4.10, 4.30, 4.55 and 4.70 mV. Fit an equal-weight line centered at 100 kPa. An independent check at 103 kPa produced 5.10 mV. The stated prediction rule allows an absolute check error of 0.10 mV.',
    deliverables: [
      'Find the center response and gain. Give the sum of squared training residuals and test both normal-equation conditions.',
      'Compare the held-out reading against the fitted prediction. Apply the rule.',
      'Give a specific experiment to investigate the residual pattern before accepting a higher-order model.',
    ],
    review: [
      {
        text: 'The centered pressure column sums to zero. The average response is 4.29 mV and its gain is 2.25/10 = 0.225 mV/kPa. The five measured-minus-predicted residuals are −0.040, 0.035, 0.010, 0.035 and −0.040 mV.',
      },
      {
        text: 'Their sum and their dot product with centered pressure are both zero. Their squared sum is 0.00575 mV². The held-out 103 kPa lies beyond the largest training value, 102 kPa. The line predicts 4.965 mV there. The discrepancy of +0.135 mV fails the 0.10 mV rule. This tests an extrapolation, while a separate check between measured settings would test interpolation.',
      },
      {
        text: 'The two ends of the training interval have negative residuals. Repeat measurements at the endpoints and interior in randomized order, with a fresh external check. This helps distinguish reproducible curvature from time drift or a noisy small sample.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · The QR factorization',
      url: 'https://fncbook.com/python/qr/',
      lookFor: 'Check how the triangular QR solve avoids explicitly multiplying by the transpose.',
    },
    {
      title: 'Driscoll & Braun · The normal equations',
      url: 'https://fncbook.com/python/normaleqns/',
      lookFor: 'Compare normal-equation conditioning with the conditioning of the design matrix.',
    },
    {
      title: 'Driscoll & Braun · Nonlinear least squares',
      url: 'https://fncbook.com/python/nlsq/',
      lookFor: 'Identify where the Jacobian and choice of sign enter a nonlinear least-squares update.',
    },
  ],
} satisfies Week
