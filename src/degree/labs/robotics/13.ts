import drawing from '../../figures/labs/robotics/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is the wheel spacing wrong or is one wheel slipping?',
  question:'A mobile base turns slightly during straight commands and over-rotates on spins. Can fixed wheel scale factors and a single effective track width account for both faults and predict the next turn?',
  predict:'Command equal and opposite nominal wheel travel. Which combination of wheel scales and track width can the measured yaw identify? What would measuring the travel of the axle midpoint during an equal forward command add?',
  context:[
      t('Use a differential drive with positive wheel distance for forward motion and positive yaw counterclockwise. The encoder distances L and R use nominal wheel radii. True rolling distances in the candidate model are kₗL and kᵣR. The effective track width b is positive.'),
      t('A separate tracker supplies signed distance s along the axle midpoint path and signed, unwrapped yaw change. Assume planar rolling with negligible lateral skid for the model. Use path distance even on curved segments.',String.raw`s=\frac{k_L L+k_R R}{2},\qquad \Delta\theta=\frac{k_R R-k_L L}{b}`),
      t('Treat each row as a new segment from rest. Trials 1 through 4 use one reference surface. Trial 5 uses that surface and trial 6 crosses a new floor patch. The records contain no direct wheel-ground contact information.'),
    ],
  record:{
    title:'Encoder distances and independent motion estimates',
    method:'Synthetic values combine fixed wheel scale factors and an effective width, with a deliberate discrepancy on one surface. Treat encoder distances as exact. Tracker distance and yaw are rounded to 0.0001 m and 0.0001 rad. Identify from the first four rows and predict both turns afterward.',
    columns:['Trial', 'L (m)', 'R (m)', 'Path s (m)', 'Yaw (rad)'],
    rows:[
      [1,1,1,1.005,0.025],
      [2,-1,-1,-1.005,-0.025],
      [3,-0.5,0.5,0.0038,1.675],
      [4,0.5,-0.5,-0.0038,-1.675],
      [5,0.4,0.8,0.6045,0.685],
      [6,0.8,0.4,0.5895,-0.695],
    ]
  },
  tasks:[
    num('Use the opposing straight commands in trials 1 and 2. What is the average of the two wheel distance scales?',
      'Mean distance scale','',1.005,0.0002,
      'For equal nominal wheel distances the midpoint path gives the average scale times the common distance.',[
      t('The tracker paths differ by 2.010 m for a common command change of 2.000 m.'),
      t('Their ratio gives the average wheel scale of 1.005 and hence a scale sum of 2.010.'),
    ],'The yaw reverses between these trials. A persistent difference in scale could create this effect in either travel direction.',[
      [2.01,'This is the sum of the two scales. The midpoint is an average.'],
      [0,'The raw signed distances cancel. Take the ratio of their difference to the corresponding command difference.']
    ]),
    num('Use the two opposing spin trials and the fitted mean scale to determine b.',
      'Effective track width','m',0.6,0.0002,
      'For a spin with equal and opposite nominal wheel distances the yaw numerator contains the sum of the scale factors.',[
      t('Trial 3 has yaw numerator 0.5 times 2.010, or 1.005 m. Trial 4 has the negative of this value.'),
      t('Divide their difference 2.010 m by the yaw difference 3.350 rad to obtain b = 0.600 m.'),
    ],'The mean scale came from a separate distance measurement. Spin angles alone would leave their common scale and width confounded.',[
      [0.597015,'That calculation keeps both nominal scales equal to one. Include the fitted average.'],
      [0.3,'When differencing opposite spins, the numerator changes sign along with yaw.']
    ]),
    num('Infer the two individual scales using the straight-command yaw. Predict turns 5 and 6. Give observed minus predicted yaw in trial 6.',
      'New patch yaw residual','rad',-0.04,0.0003,
      'For the positive straight command, multiply the yaw by b to get the difference between the two rolling distances.',[
      t('The straight trials imply a scale difference of 0.015. Combined with their sum, this gives left scale 0.9975 and right scale 1.0125.'),
      t('Trial 5 predicts (0.810 − 0.399)/0.600 = 0.685 rad. Trial 6 predicts (0.405 − 0.798)/0.600 = −0.655 rad. Observed minus predicted in trial 6 is −0.040 rad.'),
    ],'The spin midpoint paths should be ±0.00375 m. Their small but nonzero magnitudes independently check the unequal scales.',[
      [0.04,'The new patch produces a more negative turn than predicted. Use observation minus forecast.'],
      [-0.028333,'The nominal radii imply a different prediction. Use the individual fitted scales, including their left-right order.']
    ]),
    decide('A fixed calibration can transfer only if both reserved yaw errors are at most 0.010 rad in magnitude. Which follow-up is defensible?',[
      ['Change b until trial 6 agrees exactly and use it everywhere.','One changed width would also change both spin predictions and trial 5.'],
      ['Withhold transfer and repeat the same turn on both surfaces.','The first reserved yaw agrees but the second misses the tolerance. The turn directions also differ, so surface and direction are confounded.'],
      ['Declare right-wheel slip proven by the negative yaw discrepancy.','An effective width change, a tracking error or altered contact on either side could also shift the yaw.']
    ],1,
      'Separate the independent reference-floor turn from the turn on the new patch.',[
      t('The reserved errors are zero and −0.040 rad. Only the reference-floor turn meets the rule.'),
      t('Repeat clockwise and counterclockwise turns on both surfaces and alternate their order. Use an independent heading reference to test the tracker.'),
    ],'A model can fit the calibration maneuvers and still fail at a different operating condition.'),
  ],
  report:assignment('Use the second tracker channel',
    'For trial 6, assume the fitted width remains exact and interpret path and yaw together as effective wheel travel. Identify which side departs most from the encoder prediction. Explain the limit on that diagnosis.',
    ['Reconstruct the two effective distances.', 'Compare them to calibrated encoder distances with signed residuals.', 'Give another mechanism that could mimic this result.'],[
      t('The left and right travel implied by the tracker are s minus and plus half of b times yaw. At s of 0.5895 m and yaw of −0.695 rad these are 0.798 and 0.381 m.'),
      t('The expected distances are 0.798 and 0.405 m. Under the fixed-width assumptions the left discrepancy is zero and the right is −0.024 m.'),
      t('Right-side undertravel is a useful hypothesis. Yaw tracking error combined with a path scale error, or departure from rolling constraints, could disturb the same reconstruction. Check contact motion independently.'),
    ]),
  readings:[
    reading('Northwestern, Modern Robotics, nonholonomic wheeled mobile robots','https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-3-1-modeling-of-nonholonomic-wheeled-mobile-robots/','Check how the no-side-slip constraint restricts the axle midpoint velocity.'),
    reading('Northwestern, Modern Robotics, odometry','https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/','Trace the difference between wheel increments and a planar displacement estimate.'),
  ]
} satisfies Investigation
