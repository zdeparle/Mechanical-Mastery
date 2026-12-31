import drawing from '../../figures/labs/diffeq/02'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Predict when a strip roll reaches its core',
  question:
    'An unwinding roll loses radius faster late in a run. Does a constant strip speed explain the change, and can the model support the scheduled operating interval?',
  predict:
    'For a tightly wound roll, compare the thickness of the annular area removed in one second near the outside and near the core. Predict which of radius or squared radius should vary linearly with time.',
  context: [
    t(
      'Assume uniform effective strip thickness h, constant strip speed v = 400 mm/s, fixed width, no voids and a rigid core of radius 20 mm. Per unit width, the cross-sectional area of strip remaining is π(R² − 20²) in mm².',
    ),
    t(
      'As material leaves, area decreases at hv. The resulting equation is separable on the physical domain R ≥ 20 mm. Denote by K the positive rate at which R² decreases.',
      String.raw`2\pi R\frac{dR}{dt}=-hv,\qquad K=\frac{hv}{\pi}`,
    ),
    t(
      'Fit the rate from the first and last calibration rows. Require an absolute radius discrepancy at most 0.05 mm for every reserved row. The production request is for 52 s of operation with at least 1 s of modeled time still available before reaching the core.',
    ),
  ],
  record: {
    title: 'Outer radius during a constant-speed draw',
    method:
      'Synthetic radii were constructed from a smooth area history with small independent check deviations. Calibration values, speed, times and core size are exact for this exercise. Reserved radii are rounded to 0.01 mm. Use Check = 0 for the model and Check = 1 for validation.',
    columns: ['Elapsed (s)', 'Radius (mm)', 'Check'],
    rows: [
      [0, 50, 0],
      [9.6, 46, 0],
      [18.4, 42, 0],
      [26.4, 38, 0],
      [33.6, 34, 0],
      [40, 30.02, 1],
      [45.6, 25.98, 1],
      [50.4, 22.03, 1],
    ],
  },
  tasks: [
    num(
      'Use the endpoints of the calibration segment to determine K in square millimeters per second.',
      'Area-coordinate rate',
      'mm²/s',
      40,
      0.005,
      'Subtract the squared radii and divide by the elapsed time. Report the positive loss rate.',
      [
        t(
          'The separated equation gives R² = R₀² − Kt. From 0 to 33.6 s the squared radius falls by 2500 − 1156 = 1344 mm².',
        ),
        t('Dividing by 33.6 s gives K = 40 mm²/s.'),
      ],
      'At 18.4 s the predicted radius is √(2500 − 736) = 42 mm.',
      [
        [
          -40,
          'The fitted slope of squared radius is negative. K is defined as the positive magnitude of the decrease.',
        ],
      ],
    ),
    num(
      'Infer the effective strip thickness consistent with the rate and feed speed. Report millimeters to four decimals.',
      'Strip thickness',
      'mm',
      Math.PI / 10,
      0.000055,
      'The physical area includes π times the squared-radius difference.',
      [
        t('The removed area per second is πK. This equals hv, so h = πK/v.'),
        t('With K = 40 and v = 400 the thickness is π/10 ≈ 0.3142 mm.'),
      ],
      'Multiplying this thickness by the speed gives about 125.66 mm²/s of removed area.',
      [[0.1, 'K is the loss rate of squared radius. Multiply by π for the actual annular area rate.']],
    ),
    num(
      'Use only the fitted equation and core size to predict elapsed time when the strip is exhausted.',
      'Core time',
      's',
      52.5,
      0.005,
      'Set the terminal radius equal to the core radius, even though the ideal equation can continue numerically.',
      [
        t('The usable squared-radius change is 50² − 20² = 2100 mm².'),
        t('At 40 mm²/s the core is reached at 52.5 s.'),
      ],
      'The model ceases to describe this roll at that event.',
      [[62.5, 'This extrapolates the radius to zero and includes the area inside the rigid core.']],
    ),
    decide(
      'How should the time request be handled?',
      [
        [
          'Decline the request because it leaves too little reserve.',
          'The late errors are small, while only half a second remains after a 52 s run.',
        ],
        [
          'Approve because 52 s is less than the time to the core.',
          'The request includes one additional second of modeled reserve.',
        ],
        [
          'Reject the model because radius changes faster near the core.',
          'The fitted equation itself predicts a growing magnitude of radial speed.',
        ],
      ],
      0,
      'Compare each reserved radius with the square-root prediction. Apply the timing requirement separately.',
      [
        t(
          'Predictions at 40, 45.6 and 50.4 s are 30, 26 and 22 mm. Absolute errors are 0.02, 0.02 and 0.03 mm.',
        ),
        t(
          'These pass the 0.05 mm test. The permitted operating duration is at most 52.5 − 1 = 51.5 s in this model.',
        ),
      ],
      'A smaller maximum test error cannot compensate for a missed time requirement.',
    ),
  ],
  report: assignment(
    'Issue a roll-length estimate',
    'Use a second material-balance calculation to check the duration, then compare with a constant radial-speed extrapolation from calibration endpoints.',
    [
      'Report usable strip length and the amount required for operation plus reserve.',
      'Calculate the deadline predicted by the constant radial-speed alternative.',
      'Explain the discrepancy and identify a physical uncertainty excluded from the model.',
    ],
    [
      t(
        'The initial usable annular area divided by thickness gives π·2100/(π/10) = 21000 mm of strip. At 400 mm/s, 53 s requires 21200 mm. The shortage is 200 mm.',
      ),
      t(
        'A straight line in radius loses 16 mm in 33.6 s. Extrapolating the 30 mm total loss gives 63 s, which overstates the available time by 10.5 s.',
      ),
      t(
        'Outer turns contain more material per millimeter of radius. The area model captures that effect. Variable winding density, stretch or uncertain core dimensions would require independent checks before using the prediction.',
      ),
    ],
  ),
  readings: [
    reading(
      'Jiří Lebl, Notes on Diffy Qs 1.3 · Separable equations',
      'https://www.jirka.org/diffyqs/html/separable_section.html',
      'Separate a positive-radius autonomous equation and recover its integration constant from the opening condition.',
    ),
    reading(
      'Jiří Lebl, Notes on Diffy Qs 1.6 · Autonomous equations',
      'https://www.jirka.org/diffyqs/html/auteq_section.html',
      'Consider the domain on which the differential equation describes the physical state.',
    ),
  ],
} satisfies Investigation
