import figures from '../figures/measure/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Static calibration, hysteresis and drift',

  question:
    'An instrument gives a nearly perfect straight line when increasing and decreasing calibration sweeps are averaged. What error might a user still encounter on a single rising load?',
  goals: [
    'Estimate a forward calibration and invert it to convert an indication to an input quantity.',
    'Separate nonlinearity, hysteresis, repeatability and drift from the same calibration record.',
    'Use a separate check point to evaluate an intended operating direction and range.',
  ],
  needs: [
    'Calculate a least-squares slope and intercept from paired data.',
    'Identify the reference quantity, instrument response and signed indication error.',
  ],
  onPaper: {
    after:"Keep the direction and order of each observation",
    title:"Can a perfect pressure ramp hide a drifting zero?",
    ask:"A gauge records 200, 305 and 410 mV at 0, 1 and 2 min as reference pressure rises from 0 to 5 to 10 kPa. At 3 min it returns to zero pressure and reads 215 mV. Assume an affine response with constant sensitivity, linear zero drift and no hysteresis or noise. Why can the ramp alone miss the drift? Find the pressure for a 320 mV reading at 4 min.",
    steps:[
      {text:"Let y = a + bp + dt with p in kPa and t in minutes. During the ramp, p = rt with r = 5 kPa/min. A perfect straight line identifies a combined slope, leaving infinitely many sensitivity and drift pairs.",
        math:"y=200+(b+d/r)p,\\qquad b+d/r=21\\ \\mathrm{mV/kPa}"},
      {text:"The return to zero breaks the link between time and pressure. The change of 15 mV in 3 min sets d = +5 mV/min. Subtract that contribution from the ramp to obtain b = 20 mV/kPa."},
      {text:"The calibration zero at 4 min is now 220 mV. Remove that offset, then divide by the sensitivity.",
        math:"p=\\frac{320-220}{20}=5.00\\ \\mathrm{kPa}"},
    ],
    verify:"The same 5.00 kPa gave 305 mV at 1 min. Three more minutes of drift add the missing 15 mV. The uncorrected ramp would suggest about 5.71 kPa despite fitting every rising point.",
  },
  sections: [
    {
      title: 'Choose the calibration direction',
      steps: [
        {
          text: 'Suppose a reference supplies input x with negligible uncertainty relative to the response scatter. The instrument returns y. A linear forward calibration y = a + bx + ε models response variation at fixed x. The intercept a has output units and the sensitivity b has output units per input unit.',
        },
        {
          text: 'For independent errors with zero mean and equal variance, fit the response on the reference by ordinary least squares. Retain the residuals eᵢ = yᵢ − â − b̂xᵢ, the range and the conditions of calibration.',
          math: String.raw`\hat b=\frac{\sum (x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad \hat a=\bar y-\hat b\bar x`,
        },
        {
          text: 'Use a nonzero fitted sensitivity to convert a later response back to the estimated input. Refitting x on y minimizes residuals along the other axis. The two fitted slopes are reciprocals only for a perfect nonconstant straight-line relationship. With scatter, their product is the squared sample correlation.',
          math: String.raw`\hat x=\frac{y_{\rm new}-\hat a}{\hat b}`,
        },
        {
          text: 'For a nonlinear response, verify that the chosen calibration branch is monotone and has adequate local sensitivity. An indication shared by two input levels has no unique inverse unless additional information chooses a branch. Significant uncertainty on both axes warrants a suitable calibration model or uncertainty treatment.',
        },
      ],
    },
    {
      title: 'Keep the direction and order of each observation',
      steps: [
        {
          text: 'Hysteresis is a difference in response at the same input reached through different histories. Specify the approach direction, endpoints and waiting conditions. In a bidirectional sweep compare readings at matching reference values after equal settling times.',
        },
        {
          text: 'Report full separation or half separation explicitly. With a midpoint calibration and symmetric directional offsets, the two directions lie half the separation on either side of the midpoint. An error quoted as a fraction of full-scale span has a different denominator from a fraction of the current reading.',
        },
        {
          text: 'Predict how much information disappears if only the averaged readings are retained. The two response lists below are aligned by input level and are in mV.',
          program: {
            source: `up = [100, 295, 495, 700]
down = [100, 305, 505, 700]
mid = [(u+d)/2 for u,d in zip(up,down)]
gap = [abs(d-u) for u,d in zip(up,down)]
print(mid, max(gap))`,
            output: '[100.0, 300.0, 500.0, 700.0] 10',
            explain:
              'The means form a straight line across equal input increments. The largest directional separation is still 10 mV.',
          },
        },
        {
          text: 'Repeat passes in each direction after the same settling time to estimate within-direction scatter. Pooling both directions first would fold the history effect into the apparent repeatability. A systematic change over time at a fixed reference is drift. A continuously increasing time trend can look like hysteresis if all rising measurements precede all falling ones. Interleaved checks help separate mechanisms.',
        },
      ],
    },
    {
      title: 'Check the model against fresh evidence',
      steps: [
        {
          text: 'An endpoint line uses only the first and last calibration points. A least-squares line uses all selected points. Different conventions produce different residuals. State the chosen line when quoting maximum nonlinearity or percent of span.',
        },
        {
          text: 'Reserve a reference point or run not used to choose the curve. Freeze coefficients, units and acceptance rule before applying it. Compare the converted value with the independent reference and retain the signed error.',
        },
        {
          text: 'Recheck zero and a point near the upper range. Equal changes in output at both levels suggest an offset change under an affine model. Different changes suggest a sensitivity change or another input-dependent effect.',
        },
        {
          text: 'A passed check at one point does not certify all inputs, directions and dates. Track the calibration identifier used for each dataset. If a later check fails, preserve the original results and determine which records may be affected.',
        },
      ],
    },
    {title:'Which midpoint minimizes the worst force error?',steps:[
      {text:'A transducer reads 20 + 3.8F mV on loading and 30 + 3.2F mV on unloading, with force F from 2 to 15 N. A saved reading is 58 mV. Only the direction is missing. Can one reported force keep the absolute error within 0.65 N either way?'},
      {text:'Invert each branch at the observed reading. A value midway between the two possible forces makes the worst errors equal.',
        math:'F_\\uparrow=10.00\\ \\mathrm N,\\quad F_\\downarrow=8.75\\ \\mathrm N,\\quad F_{\\rm report}=9.375\\ \\mathrm N'},
      {text:'The maximum error is 0.625 N. Try averaging the two voltage laws first. Their midpoint line has a different inverse.',
        math:'F_{\\rm line}=\\frac{58-25}{3.5}\\approx9.429\\ \\mathrm N'},
      {text:'That estimate can miss by 0.679 N and fails this rule. Report both candidates and the uncertainty about direction. The 9.375 N estimate limits the error without recovering the actual force.'}
    ]},
  ],
  worked: [
    {
      title: 'Fit and invert a force indication',
      prompt:
        'Reference forces 0, 10, 20 and 30 N give 104, 298, 498 and 704 mV. Treat input uncertainty as negligible. Fit response on force and convert a later reading of 421 mV.',
      steps: [
        {
          text: 'The means are 15 N and 401 mV. The centered sum of squares is 500 N² and the cross-product sum is 10000 N·mV. Sensitivity is 20 mV/N and intercept is 101 mV.',
        },
        { text: 'The residuals are +3, −3, −3 and +3 mV. The converted force is (421 − 101)/20 = 16 N.' },
        {
          text: 'The residual sum of squares is 36 mV². The estimated response standard deviation is √[36/(4 − 2)] ≈ 4.243 mV under the linear error model.',
        },
      ],
      check:
        'The positive endpoint residuals suggest checking curvature with additional levels and repeats. A small residual spread alone cannot establish the inverse prediction uncertainty.',
    },
    {
      title: 'Convert a directional separation',
      prompt:
        'At 40 N a sensor gives 2.46 V on increasing force and 2.50 V on decreasing force. Its local sensitivity is 0.020 V/N. The rated input interval is 10 to 110 N. Express the full separation in input units and percent of span.',
      steps: [
        {
          text: 'The full output difference is 0.04 V. Dividing by 0.020 V/N gives an equivalent separation of 2 N.',
        },
        {
          text: 'The input span is 110 − 10 = 100 N. The full separation is 2% of span. Relative to a midpoint curve, each direction differs by 1 N under the linear local approximation.',
        },
      ],
      check:
        'Normalizing by the 40 N applied level would instead give 5% of reading. That percentage addresses a different denominator.',
    },
    {
      title: 'Separate two changes in calibration',
      prompt:
        'A prior calibration gave 0.2 V at 0 bar and 4.2 V at 8 bar. A subsequent check gives 0.3 and 4.5 V at those same inputs. Under an affine model, what changed?',
      steps: [
        {
          text: 'The zero shifted by +0.1 V. The old slope was 4.0/8 = 0.500 V/bar and the new slope is 4.2/8 = 0.525 V/bar.',
        },
        {
          text: 'The gain increased by (0.525 − 0.500)/0.500 = 5%. Subtracting only the new zero shift still leaves a 0.2 V discrepancy at 8 bar.',
        },
      ],
      check:
        'Two points identify a line, so this comparison cannot rule out additional nonlinear changes between the endpoints.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Estimated force',
      unit: 'N',
      value: 25,
      abs: 0.005,
      slips: [{ value: 30, feedback: 'Remove the zero offset before dividing by sensitivity.' }],
      prompt:
        'The active calibration is y = 0.20 + 0.040F, with y in V and F in N. A reading within range is 1.20 V. Estimate the force.',
      hint: 'Isolate the input in the forward calibration equation.',
      solution: [
        {
          text: 'Subtract 0.20 V to obtain 1.00 V of load-dependent signal. Divide by 0.040 V/N to get 25 N.',
        },
      ],
      check: 'Reinserting 25 N gives 0.20 + 1.00 = 1.20 V.',
    },
    {
      kind: 'choice',
      prompt:
        'At the same reference pressure a slow upward sweep gives a different indication from a slow downward sweep. What record should be kept before combining readings?',
      hint: 'Ask which factor distinguishes the two nominally identical reference levels.',
      options: [
        {
          text: 'Both values with direction, time and reference.',
          feedback: 'These records permit separate checks of directional history, settling and drift.',
        },
        {
          text: 'Average of rising and falling readings at each pressure.',
          feedback: 'The mean erases the separation between approaches.',
        },
        {
          text: 'The higher indication at each pressure.',
          feedback: 'Selecting maxima changes the calibration and hides the lower branch.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Preserve the paired reference levels, directions and time order. Repeat or interleave checks to distinguish a persistent history effect from drift.',
        },
      ],
      check: 'Two directions can have a linear midpoint response despite a large separation.',
    },
    {
      kind: 'number',
      label: 'Full separation',
      unit: '%',
      value: 1.5,
      abs: 0.005,
      slips: [
        {
          value: 0.75,
          feedback:
            'That is half the separation relative to a midpoint. Report the entire directional difference.',
        },
      ],
      prompt:
        'The full output span is 4 V. At one common input the rising and falling readings are 2.31 and 2.37 V. Express their full separation as a percentage of span.',
      hint: 'Divide the absolute output difference by the specified span before converting to percent.',
      solution: [{ text: 'The separation is 0.06 V. Divide by the 4 V span to get 0.06/4 = 0.015 = 1.5%.' }],
      check: 'A midpoint model would show offsets of opposite signs and half this magnitude.',
    },
    {
      kind: 'choice',
      prompt:
        'A calibration curve is symmetric about an interior maximum and an indicated value occurs on both sides. What is needed to infer a unique input?',
      hint: 'Consider how many roots the inverse equation has on the present range.',
      options: [
        {
          text: 'An additional display digit alone.',
          feedback: 'Exactly equal indications can still occur at distinct inputs.',
        },
        {
          text: 'Evidence for which monotone branch is in use.',
          feedback: 'The additional information selects which part of the response curve applies.',
        },
        {
          text: 'A constant zero correction to all readings.',
          feedback: 'Shifting the output does not make the two input values distinguishable.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Determine the active branch independently and verify it is one-to-one over the intended inputs before applying a numerical inverse.',
        },
      ],
      check: 'Even a unique inverse near a flat maximum can be sensitive to small measurement errors.',
    },
    {
      kind: 'number',
      label: 'Signed input error',
      unit: 'kPa',
      value: -0.5,
      abs: 0.005,
      slips: [
        { value: 0.5, feedback: 'Input error here is the converted value minus the independent reference.' },
      ],
      prompt:
        'A pressure calibration gives 20 mV/kPa and 100 mV intercept. An independent 30 kPa check produces 690 mV. Find the converted-minus-reference pressure error.',
      hint: 'Convert the voltage with the fitted intercept before comparing with 30 kPa.',
      solution: [
        { text: 'The indicated pressure is (690 − 100)/20 = 29.5 kPa. The error is 29.5 − 30 = −0.5 kPa.' },
      ],
      check: 'The check voltage is 10 mV below the model prediction of 700 mV.',
    },
  ],
  assignment: {
    title: 'Qualify a pressure channel for a rising sweep',
    brief:
      'At reference gauge pressures 0, 25, 50, 75 and 100 kPa, the rising indications are 500, 1490, 2480, 3490 and 4500 mV. The falling indications, aligned to those same levels, are 500, 1510, 2520, 3510 and 4500 mV. Use a straight line through the directional midpoints. A separate rising check at 60.4 kPa gives 2900 mV. The screening requirement is absolute input error ≤ 0.45 kPa at every listed rising point including the check. Ignore reference uncertainty for this preliminary screen.',
    deliverables: [
      'Fit the midpoint model and calculate the full maximum hysteresis as a percentage of the pressure span.',
      'Apply the locked model to each rising indication and the independent check. State whether the screening requirement is met.',
      'A later endpoint check gives 512 and 4520 mV. Separate the apparent zero and sensitivity changes and explain why an offset correction alone would be insufficient.',
    ],
    review: [
      {
        text: 'The midpoints are 500, 1500, 2500, 3500 and 4500 mV. The line is y = 500 + 40p with p in kPa. Maximum separation is 40 mV at 50 kPa, equivalent to 1 kPa or 1% of span.',
      },
      {
        text: 'Rising input errors are 0, −0.25, −0.50, −0.25 and 0 kPa. The independent check converts to 60.0 kPa and has error −0.40 kPa. The check alone passes, while the 50 kPa rising error exceeds 0.45 kPa. The complete screen fails. The independent check tests a new input, but its pass cannot override the error at 50 kPa. Keep the two results separate because the directional midpoints at the original levels helped define the line.',
      },
      {
        text: 'The later intercept is 12 mV higher. The new endpoint slope is 4008/100 = 40.08 mV/kPa, up 0.2%. A zero-only correction leaves 8 mV at the upper endpoint, equivalent to 0.20 kPa at the original slope. Recheck the directional response across the range.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Models for instrument calibration',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc361.htm',
      lookFor:
        'Compare linear and nonlinear calibration models and identify which variable is treated as the reference input.',
    },
    {
      title: 'NIST · Uncertainties of calibrated values',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc367.htm',
      lookFor:
        'Identify uncertainty contributions that remain after a response is converted through a calibration curve.',
    },
    {
      title: 'NIST · Analysis of bias',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc45.htm',
      lookFor: 'Inspect the checks for changes with range and differences between approach directions.',
    },
  ],
} satisfies Week
