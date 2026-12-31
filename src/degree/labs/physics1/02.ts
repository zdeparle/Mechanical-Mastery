import drawing from '../../figures/labs/physics1/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is the bead slowing down?',
  question:'A camera tracks a bead in flight. Could the camera’s own acceleration explain the apparent change in the bead’s horizontal speed?',
  predict:'Sketch the separation between the bead and a stationary wall mark if the bead has constant horizontal velocity but the camera accelerates to the right.',
  context:[
      t('The synthetic camera translates horizontally with no rotation or change of scale. Positive x points right and positive y points up. A vertical stripe is fixed at ground coordinate 1.500 m. The camera reports both horizontal coordinates relative to its moving origin.'),
      t('Subtract the stripe reading from the bead reading before adding the fixed ground coordinate. A common translation cancels even when the camera accelerates.',String.raw`x_{\rm ground}=1.500+x_{\rm bead}-x_{\rm stripe}`),
      t('For three equally spaced observations, a second difference divided by the squared time interval estimates acceleration. It is exact for a quadratic coordinate. Compare the vertical estimate with a gravity-only model using 9.80 m/s².',String.raw`a(t)\approx\frac{q(t+h)-2q(t)+q(t-h)}{h^2}`),
    ],
  record:{
    title:'Bead and wall in the translating frame',
    method:'Synthetic positions were generated from smooth motion and a shared horizontal camera displacement, then rounded to 0.001 m. Treat time as exact. Fit through 0.4 s only. Reserve the final two frames for prediction. The vertical origin stays fixed.',
    columns:['Time (s)', 'Bead x (m)', 'Stripe x (m)', 'Bead y (m)'],
    rows:[
      [0,0.2,1.5,0.85],
      [0.1,0.346,1.496,1.046],
      [0.2,0.484,1.484,1.144],
      [0.3,0.614,1.464,1.144],
      [0.4,0.736,1.436,1.046],
      [0.5,0.85,1.4,0.85],
      [0.6,0.956,1.356,0.556],
    ]
  },
  tasks:[
    num('Using the displayed bead readings at 0.1, 0.2 and 0.3 s, find horizontal acceleration in the camera coordinates.',
      'Apparent horizontal acceleration','m/s²',-0.8,0.005,
      'Use the second difference of the bead column alone for this first calculation.',[
      t('Bead coordinates are 0.346, 0.484 and 0.614 m. Successive displacements fall from 0.138 to 0.130 m.'),
      t('The change of −0.008 m divided by 0.010 s² gives −0.80 m/s².'),
    ],'The stripe has the same second difference despite being fixed in the ground frame.',[
      [0.8,'A decreasing sequence of equal-time displacements calls for negative acceleration along the stated axis.']
    ]),
    num('Use the first and last fitting frames to estimate mean horizontal velocity relative to the ground.',
      'Ground-frame horizontal velocity','m/s',1.5,0.002,
      'Two differences cancel the moving camera origin.',[
      t('The initial ground coordinate is 0.200 m. At 0.4 s it is 1.500 plus 0.736 minus 1.436, or 0.800 m.'),
      t('The ground displacement of 0.600 m over 0.400 s gives 1.50 m/s.'),
    ],'Each intermediate corrected position advances by 0.150 m per frame.',[
      [1.34,'That is the velocity relative to the translating camera over the fit interval.']
    ]),
    num('Infer the initial upward velocity from the first two y readings using the gravity-only model. Predict y at 0.6 s before comparing with the withheld frame.',
      'Predicted vertical coordinate','m',0.556,0.0006,
      'The first tenth-second displacement already includes a gravity term.',[
      t('The first interval rises 0.196 m. Add back 0.049 m of gravitational displacement and divide by 0.1 s to obtain 2.45 m/s.'),
      t('The predicted coordinate is 0.850 plus 2.45 times 0.6 minus 4.90 times 0.6 squared, giving 0.556 m.'),
    ],'The withheld reading agrees to the displayed millimeter. The model also predicts a return to initial height at 0.5 s.',[
      [0.262,'The average upward velocity in the first interval is lower than the initial velocity.']
    ]),
    decide('Which interpretation of the horizontal second difference is supported by these records?',[
      ['It shows a horizontal drag force on the bead.','The camera coordinates include motion of the reference frame as well as motion of the bead.'],
      ['Camera motion explains it within resolution.','Correcting against the fixed stripe accounts for the curvature in the bead record.'],
      ['It implies the camera travels at constant velocity.','A fixed stripe in a uniformly translating camera would have a linear coordinate history.']
    ],1,
      'A horizontal force on the bead cannot move the wall stripe.',[
      t('Ground-frame predictions at 0.5 and 0.6 s are 0.950 and 1.100 m. Correcting the withheld readings gives those same positions.'),
      t('The test supports the translation explanation over this interval. Smaller forces or optical distortions could remain hidden by resolution.'),
    ],'A second independent stripe would help test whether the camera scale stayed constant.'),
  ],
  report:assignment('Write a calibration note for the tracking software',
    'Approve the translation correction for this record only if both withheld ground coordinates differ by at most 2 mm from the constant-velocity prediction using the printed fit values. Separately assess the precision of the apparent acceleration estimate.',
    ['Show the two holdout residuals.', 'Bound the effect of nearest-millimeter rounding on a single three-frame second difference.', 'Specify a test for a camera that also rotates.'],[
      t('Each withheld corrected coordinate equals its prediction, giving two zero displayed residuals and passing the record check.'),
      t('Each rounded coordinate can err by 0.5 mm. The second difference has absolute weights 1, 2 and 1. Its error can reach 2 mm, corresponding to 0.20 m/s² at 0.1 s spacing.'),
      t('If both x channels are differenced, a worst-case bound can double. The displayed cancellation cannot prove exactly zero ground acceleration.'),
      t('Track a second fixed marker at another height and compare the vector between markers in successive frames. Rotation changes that vector even when a pure translation model predicts no change.'),
    ]),
  readings:[
    reading('OpenStax University Physics I, 4.3 Projectile Motion','https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion','Compare the horizontal and vertical motion laws under gravity.'),
    reading('OpenStax University Physics I, 4.5 Relative Motion in One and Two Dimensions','https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions','Identify which velocities must be referred to the same observer before subtraction.'),
  ]
} satisfies Investigation
