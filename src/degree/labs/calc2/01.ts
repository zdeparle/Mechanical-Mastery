import drawing from '../../figures/labs/calc2/01'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How much energy is in one pulse?',
  question:
    'A heater has a power meter and an energy counter. Do they agree to within 0.20 J over a pulse?',
  predict:
    'Two readings one second apart both show 20 W. Could the power have changed in between? Sketch what the energy curve would do as power falls.',
  context: [
    t(
      'Let x = t/τ with τ = 1 s. The candidate pulse shape is x times an exponential with k = ln 2. Its unknown amplitude H is in watts. Assume the power column is exact for this exercise and the energy counter starts at zero.',
    ),
    t(
      'Fit H from the two nonzero readings at 1 and 2 s by averaging the two inferred amplitudes. Verify the shape independently at 3 s before checking the cumulative channel.',
      String.raw`P(t)=Hxe^{-kx},\qquad E(t)=H\tau\int_0^{t/\tau}x e^{-kx}\,dx`,
    ),
    t(
      'Use integration by parts with u = x. Keep both boundary values and the seconds factor τ. Define the signed residual as the energy indication minus integrated model energy. At each time reserved for checking the model, the residual must be within ±0.20 J.',
    ),
  ],
  record: {
    title: 'One pulse on a common time base',
    method:
      'The simulated power follows the pulse model. The counter includes small deviations and rounds to 0.01 J. Treat time as exact. Fit and check the power through 3 s, then test the energy predictions at 4, 5 and 6 s.',
    columns: ['Time (s)', 'Power (W)', 'Counter (J)'],
    rows: [
      [0, 0, 0],
      [1, 20, 12.77],
      [2, 20, 33.59],
      [3, 15, 51.21],
      [4, 10, 63.64],
      [5, 6.25, 72.04],
      [6, 3.75, 77.19],
    ],
  },
  tasks: [
    num(
      'Estimate H from the two designated power samples.',
      'Pulse amplitude',
      'W',
      40,
      0.005,
      'Divide each power by its dimensionless shape factor before averaging.',
      [
        t('At x = 1 the shape is 1/2. At x = 2 the shape is 2/4, also 1/2.'),
        t('Both inferred amplitudes are 20/(1/2) = 40 W. Their mean is 40 W.'),
      ],
      'The resulting 3 s prediction is 40·3/8 = 15 W.',
      [[20, 'The observed power is the amplitude times a shape factor. Divide out that factor first.']],
    ),
    num(
      'Integrate the fitted model through 4 s. Report cumulative energy to three decimals.',
      'Integrated pulse energy',
      'J',
      63.62438637882066,
      0.00055,
      'The boundary term from x times the exponential is nonzero at the upper limit.',
      [
        t(
          'The primitive of the exponential is −exp(−kx)/k. Applying the product rule in reverse gives the definite energy.',
          String.raw`E(t)=\frac{H\tau}{k^2}\left[1-(1+kx)e^{-kx}\right]`,
        ),
        t('At 4 s the exponential is 1/16. Substituting the inferred amplitude gives 63.624 J.'),
      ],
      'Energy continues increasing after 4 s because the modeled power remains positive.',
      [[78.0513367877, 'The integrated exponential alone misses the upper product term −x exp(−kx)/k.']],
    ),
    num(
      'At the final sample, calculate the signed energy residual in joules to three decimals. Use unrounded model values.',
      'Counter minus model',
      'J',
      0.64620277623787,
      0.00055,
      'Evaluate the same definite integral through the final timestamp.',
      [
        t('At 6 s the exponential is 1/64. The model has accumulated about 76.543797 J.'),
        t('Subtract that result from 77.19 J. The counter exceeds the calculation by about 0.646 J.'),
      ],
      'The sign is consistent with an overcount relative to this model.',
      [[-0.646202776, 'The requested difference starts with the indicated energy.']],
    ),
    decide(
      'How should you respond to the final three counter readings?',
      [
        [
          'Approve the powers and accept the counter.',
          'The cumulative channel has a separate acceptance requirement.',
        ],
        [
          'Flag the mismatch and retain the two records.',
          'The two later residuals exceed the allowance even after rounding.',
        ],
        [
          'Blame the counter clock and reject its trace.',
          'Several timing, integration or model errors could produce a cumulative mismatch.',
        ],
      ],
      1,
      'Evaluate every reserved residual. A correct instantaneous shape alone does not establish an energy total.',
      [
        t('At 4, 5 and 6 s the residuals are approximately +0.016, +0.404 and +0.646 J.'),
        t(
          'The last two exceed 0.20 J. This fails the agreement test but does not identify a unique physical cause.',
        ),
      ],
      'A nearest-centijoule display can shift a reading by at most 0.005 J, too little to reverse either failing comparison.',
    ),
  ],
  report: assignment(
    'Write an energy-channel discrepancy note',
    'Accept the paired record only if every reserved error meets the 0.20 J rule. Also check whether a fixed initial counter offset could explain the change between 4 and 6 s.',
    [
      'List fitted and withheld quantities and their units.',
      'Compare the energy added from 4 through 6 s in both records. Bound differential rounding.',
      'State a disposition and an independent check that could distinguish a counter defect from an inadequate pulse model.',
    ],
    [
      t(
        'The two power estimates agree at 40 W and the third sample fits. Only the first of the three reserved energy readings meets the rule.',
      ),
      t(
        'The model adds about 12.919 J. The counter adds 77.19 − 63.64 = 13.55 J. The difference is about 0.631 J, while two display roundings contribute at most 0.010 J.',
      ),
      t(
        'A fixed zero offset cancels from the interval difference and cannot explain this change. Withhold approval. Compare both channels against a separate time-resolved power reference before assigning a cause.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 2, 3.1 · Integration by Parts',
      'https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts',
      'Trace how the two boundary values enter the definite integration-by-parts formula.',
    ),
    reading(
      'MIT 18.01SC, Session 76 · Integration by Parts',
      'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/unit-4-techniques-of-integration/part-b-partial-fractions-integration-by-parts-arc-length-and-surface-area/session-76-integration-by-parts/',
      'Check the choice of the polynomial as the differentiated factor in an exponential product.',
    ),
  ],
} satisfies Investigation
