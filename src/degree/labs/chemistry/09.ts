import drawing from '../../figures/labs/chemistry/09'
import {withWords} from '../../unitWords'
import {reported} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Does the same half-time fit a weaker tracer signal?',
  question:
    'Two candidate rate laws fit the first and last optical readings in a reference run. Which law can predict a second run that starts with half the tracer concentration?',
  predict:
    'For exponential decay, what happens to the time needed to halve a concentration if the starting concentration is halved? Compare that with a process whose disappearance rate depends on concentration squared.',
  context: [
    t(
      'A fictional tracer disappears at fixed temperature and volume. The optical signal S in mV contains a steady blank of 20 mV. The calibrated concentration in mmol/L is (S − 20)/80. Only the tracer contributes above the blank.',
    ),
    t(
      'Test two models of disappearance. Use C in mol/L in the integrated equations and time in seconds. Estimate each rate constant from the 0 and 100 s endpoints in run 1. Check intermediate data without refitting.',
      String.raw`C_{\rm first}=C_0e^{-k_1t},\qquad \frac{1}{C_{\rm second}}=\frac1{C_0}+k_2 t`,
    ),
    t(
      'Use the initial reading of run 2 to set its starting concentration. Keep the two rate constants fixed. Require agreement within 0.005 mmol/L at every later time in that run. Consider only these two hypotheses over the observed interval.',
    ),
  ],
  record: {
    title: 'Optical readings from two initial tracer amounts',
    method:
      'Synthetic decay curves passed through a linear sensor response with an additive blank. Times are exact, signals are rounded to 0.001 mV. Use run 1 to fit and check the two curves. Reserve all of run 2 for the transfer test.',
    columns: ['Run', 'Time (s)', 'Signal (mV)'],
    rows: [
      [1, 0, 100],
      [1, 25, 84],
      [1, 50, 73.333],
      [1, 100, 60],
      [2, 0, 60],
      [2, 100, 46.667],
      [2, 200, 40],
      [2, 300, 36],
    ],
  },
  tasks: [
    withWords(reported(num(
      'Using the corrected run 1 endpoints, estimate the first-order constant in reciprocal seconds.',
      'First-order constant',
      's⁻¹',
      Math.log(2) / 100,
      0.00000055,
      'The logarithm uses the ratio of the signals remaining after blank subtraction.',
      [
        t(
          'The starting and final concentrations are 1.000 and 0.500 mmol/L. The first-order model halves in 100 s.',
        ),
        t('Divide ln(1.000/0.500) by 100 s to obtain 0.00693147 s⁻¹.'),
      ],
      'The logarithm requires a dimensionless ratio. Both concentrations may use the same units here.',
      [
        [
          Math.log(100 / 60) / 100,
          'A signal blank survives even when no tracer remains. Subtract 20 mV before evaluating the ratio.',
        ],
      ],
    ),'nonperiodic rate')),
    num(
      'Fit the second-order constant to the same endpoints, using mol/L in the reciprocal law.',
      'Second-order constant',
      'L/(mol·s)',
      10,
      0.0005,
      'Convert both concentrations to mol/L before taking their reciprocals.',
      [
        t('The inverse concentrations rise from 1000 L/mol to 2000 L/mol over 100 s.'),
        t(
          'The slope is 10 L/(mol·s). The same law predicts 0.8 mmol/L at 25 s, consistent with the observed 84 mV.',
        ),
      ],
      'Both models reproduce 60 mV at 100 s because both were fitted to that endpoint.',
      [[0.01, 'That coefficient uses millimoles as its amount unit. Convert to litres per mole per second.']],
    ),
    num(
      'At 200 s in run 2, what is the signed concentration residual for the first-order model, observed minus predicted?',
      'First-order residual',
      'mmol/L',
      0.125,
      0.00005,
      'Begin with run 2’s own initial concentration. The fitted first-order curve goes through two half-times.',
      [
        t('Run 2 begins at 0.500 mmol/L. Two halvings predict 0.125 mmol/L.'),
        t(
          'The 40 mV reading gives (40 − 20)/80 = 0.250 mmol/L. Subtracting the prediction gives +0.125 mmol/L.',
        ),
      ],
      'A positive residual means that more tracer remains than the first-order transfer predicted.',
      [
        [
          0,
          'The observed result matches the reciprocal model here. Compare it with exponential decay from the run 2 starting value.',
        ],
      ],
    ),
    decide(
      'Which conclusion is warranted by the reserved readings?',
      [
        [
          'Both models predict the reserved readings equally well.',
          'The second starting concentration tests a prediction the calibration endpoints could not distinguish.',
        ],
        [
          'The reciprocal model alone passes the new concentration check.',
          'Its three later concentrations agree inside the stated gate, while the exponential predictions do not.',
        ],
        [
          'The data identify a single two-molecule collision step.',
          'An empirical order alone does not determine the sequence of molecular steps.',
        ],
      ],
      1,
      'Convert the starting signal of run 2 to mol/L. Advance its reciprocal using the slope you fitted from run 1.',
      [
        t('The predicted values at 100, 200 and 300 s are 0.33333, 0.250 and 0.200 mmol/L.'),
        t(
          'The measured values are 0.3333375, 0.250 and 0.200 mmol/L. The first-order model already misses the 100 s reading by more than 0.08 mmol/L.',
        ),
      ],
      'A blank that varied with time would complicate the concentration conversion.',
    ),
  ],
  report: assignment(
    'Review the tracer model',
    'Reproduce the run 1 intermediate comparison at 50 s. Using the model that transfers, predict the half-time and the signal at that time in a new run starting at 0.250 mmol/L. State the extrapolation involved.',
    [
      'Compare the two predicted intermediate signals to the logged signal.',
      'Calculate the new half-time and predicted optical signal.',
      'Distinguish agreement on the record from a validated operating range.',
    ],
    [
      t(
        'At 50 s the exponential model gives 20 + 80/√2 = 76.569 mV. The reciprocal model gives 20 + 80/1.5 = 73.333 mV, matching the logged value to its resolution.',
      ),
      t(
        'For the reciprocal law the half-time is 1/(k₂C₀). Inserting 0.000250 mol/L gives 400 s. The predicted concentration then is 0.125 mmol/L, giving 30 mV.',
      ),
      t(
        'The new check runs longer than either record and reaches a lower concentration. Recheck the blank and sensor calibration at the weaker signal before relying on that extrapolation.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Chemistry 2e · Integrated rate laws',
      'https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws',
      'Compare how first- and second-order half-times depend on initial concentration.',
    ),
    reading(
      'OpenStax Chemistry 2e · Rate laws',
      'https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws',
      'Distinguish a measured concentration dependence from a proposed reaction mechanism.',
    ),
  ],
} satisfies Investigation
