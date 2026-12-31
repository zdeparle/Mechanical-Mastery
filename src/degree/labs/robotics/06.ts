import drawing from '../../figures/labs/robotics/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'How fast can the tool move across its easy direction?',
  question:'A planar arm moves quickly during single-joint checks but misses a short lateral command. Is the local motion map singular, or is the command outside the joint speed limits?',
  predict:'Predict what happens to lateral speed if both joints move the tip almost along the same line. Would doubling either joint rate necessarily double useful lateral speed?',
  context:[
      t('All tests sample the same pose. The two planar tip velocity channels contain an unknown constant bias b in mm/s. At this instant the local map J is linear in the two measured joint rates. Subtract reverse tests to eliminate the bias.',String.raw`v_{\rm log}=b+J\dot q,\qquad v=J\dot q`),
      t('Resolve the unbiased velocity into two perpendicular unit directions. The easy direction e is (−0.6, 0.8) and the requested direction n is (0.8, 0.6). A pure lateral command requires a zero e component. Ignore acceleration and torque limits for this instantaneous study.'),
      t('Joint 1 allows either sign up to 1.5 rad/s and joint 2 up to 2.0 rad/s. The requested velocity is 18 mm/s along positive n.'),
    ],
  record:{
    title:'Single-joint reversals and combined commands',
    method:'Synthetic logged velocities were generated from a fixed local map and constant sensor bias. Joint rates are exact. Logged components are rounded to 0.1 mm/s. Use the first four rows for identification and the last two as combined-command checks.',
    columns:['Rate 1 (rad/s)', 'Rate 2 (rad/s)', 'Logged x (mm/s)', 'Logged y (mm/s)'],
    rows:[
      [0.5,0,-88.8,119.2],
      [-0.5,0,91.2,-120.8],
      [0,0.5,-28.8,44.2],
      [0,-0.5,31.2,-45.8],
      [0.8,-1.5,-52.8,56.2],
      [0.1,0.2,-28.8,41.2],
    ]
  },
  tasks:[
    num('Using the displayed data, estimate the projection of the second column of J onto n.',
      'Second column lateral gain','mm/rad',6,0.01,
      'Reverse the second joint alone. Divide the velocity change by the signed change in rate, then take a dot product.',[
      t('The second-joint difference gives (−60, 90) mm/s per rad/s. The projection onto n is 0.8 times −60 plus 0.6 times 90, or 6 mm per radian.'),
      t('The first-joint difference gives (−180, 240) mm per radian and has zero projection onto n.'),
    ],'The two pairs both average to a velocity bias of (1.2, −0.8) mm/s. Their agreement supports the constant-offset correction.',[
      [108,'This is the projection onto e. The lateral axis has positive x and y components.'],
      [3,'The rate change between the second-joint trials is 1 rad/s. A single half-rate response carries only half the gain.']
    ]),
    num('With joint 2 at its positive rate limit, what joint 1 rate cancels all motion along e?',
      'Joint 1 rate','rad/s',-0.72,0.0005,
      'Project both columns onto e. Their contributions must have opposite signs.',[
      t('The projections onto e are 300 and 108 mm per radian. A second-joint rate of 2 rad/s supplies 216 mm/s along e.'),
      t('Joint 1 must supply −216 mm/s, so its rate is −216/300 = −0.72 rad/s.'),
    ],'The required cancellation rate lies inside the first joint’s ±1.5 rad/s limit.',[
      [0.72,'Both columns project positively onto e. A positive second-joint rate requires negative first-joint motion.'],
      [-0.36,'That cancellation ratio applies per radian per second of the second joint, which is running at 2 rad/s.']
    ]),
    num('Using the fitted map, find the greatest positive speed along n with no e motion. Check the combined tests before using the fit.',
      'Maximum lateral speed','mm/s',12,0.01,
      'Only one column contributes to n. Verify that the other joint can cancel the e component at the limiting rate.',[
      t('At rates (0.8, −1.5) the fitted tip velocity is (−54, 57) mm/s. At (0.1, 0.2) it is (−30, 42) mm/s. Adding the bias reproduces both withheld rows.'),
      t('The maximum n speed is 6 times 2, or 12 mm/s. The first joint can cancel the unwanted component at this rate.'),
    ],'The Cartesian tip velocity at the limit is (9.6, 7.2) mm/s. Its length is 12 mm/s and its dot product with e vanishes.',[
      [18,'That is the requested speed. Determine which joint must supply it.'],
      [216,'The large velocity along e is canceled to enforce the path direction.']
    ]),
    decide('Which change addresses the missed 18 mm/s command at this pose under the fitted model?',[
      ['Increase only the first joint’s speed limit.','That joint supplies no lateral speed in the fitted map.'],
      ['Reduce lateral demand to the attainable value.','The requested rate of joint 2 is 3 rad/s, above its available speed.'],
      ['Declare that all lateral motion is impossible.','The two independent columns give a finite lateral gain. The problem is directional capacity at this speed.']
    ],1,
      'Find the joint rates that the requested velocity would need before imposing the speed limits.',[
      t('An unrestricted solution uses joint rates (−1.08, 3) rad/s. The first rate is feasible and the second is excessive.'),
      t('The measured columns span the plane, even though their directions are nearly aligned. Full rank alone does not establish that a finite speed request is feasible.'),
    ],'A reconfigured arm needs new geometric, collision and dynamic checks. The local map gives no path-wide guarantee.'),
  ],
  report:assignment('Bound the effect of sensor resolution',
    'Give an upper bound for lateral speed over all joint rates within the limits, allowing each fitted velocity reading its full rounding interval. You may relax the zero e constraint to obtain a conservative upper bound.',
    ['Bound each fitted component error.', 'Project onto n and combine the two joint limits.', 'Revisit the 18 mm/s request and name one unmodeled error.'],[
      t('The two opposite rounded readings differ from their true difference by at most 0.1 mm/s per component. The rate span is one radian per second, so each identified column component can err by 0.1 mm per radian.'),
      t('The n projection error is bounded by (0.8 + 0.6) times 0.1 = 0.14 mm per radian. An optimistic speed bound is 1.5 times 0.14 plus 2 times 6.14, or 12.49 mm/s.'),
      t('Even this relaxed bound is below 18 mm/s. A changing sensor bias or a different pose during the reversal would require revisiting the estimate.'),
    ]),
  readings:[
    reading('Northwestern, Modern Robotics, velocity kinematics and statics','https://modernrobotics.northwestern.edu/nu-gm-book-resource/velocity-kinematics-and-statics/','Check how each geometric column maps a single-joint test into a tip velocity.'),
    reading('Northwestern, Modern Robotics, singularities','https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/','Contrast a lost instantaneous direction with degraded capability close to a singularity.'),
  ]
} satisfies Investigation
