import drawing from '../../figures/labs/dynamics/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a force pulse account for the rebound speed?',
  question:'A falling puck rebounds from a horizontal pad. A force sensor and an independent motion track disagree when the raw pulse is integrated. Does that imply a missing contact force?',
  predict:'Take upward as positive. Integrate the raw pad reading over contact. What signed corrections turn that impulse into the change in momentum if the gauge reads high and gravity acts throughout? At fixed contact time, which correction depends on puck mass?',
  context:[
      t('Treat the 0.500 kg puck as a translating particle. Positive velocity and contact force point upward. Contact begins at time zero and ends at 6 ms. The initial velocity is −2.400 m/s. Take gravity as 9.80 m/s² with negligible air drag.'),
      t('The sensor reports upward contact force plus a constant baseline b. Off-contact samples contain baseline only. Use piecewise-linear interpolation from 0 through 6 ms. During this same interval the puck also experiences its weight.',String.raw`m(v^+-v^-)=\int_0^{6\,\mathrm{ms}}(F_{\rm read}-b)\,dt-mg\Delta t`),
    ],
  record:{
    title:'Load-cell pulse before and after contact',
    method:'Synthetic readings combine a piecewise-linear contact pulse with a constant electrical zero. Use the outer two samples to estimate baseline, treating displayed values as exact. Reserve an independent synthetic exit speed of +0.742 m/s for validation, with an allowed absolute prediction error of 0.010 m/s.',
    columns:['Time (ms)', 'Raw force (N)'],
    rows:[
      [-1,8],
      [0,8],
      [1,128],
      [2,328],
      [3,528],
      [4,448],
      [5,208],
      [6,8],
      [7,8],
    ]
  },
  tasks:[
    num('Correct the baseline and integrate only the force exerted by the pad.',
      'Upward contact impulse','N·s',1.6,0.001,
      'The pulse endpoints at 0 and 6 ms return to the same reading as both off-contact samples.',[
      t('Off-contact readings give an 8 N baseline. Corrected forces are 0, 120, 320, 520, 440, 200 and 0 N.'),
      t('Both endpoints vanish. The sum of the five interior forces times 0.001 s gives 1.600 N·s.'),
    ],'The average pad force is about 266.7 N over the contact window, below the peak of 520 N.',[
      [1.648,'This includes the positive baseline over all six contact milliseconds.'],
      [1.5706,'This would be the net impulse after adding gravity. The first calculation isolates the pad.']
    ]),
    num('Apply the full momentum balance to predict exit velocity before using the motion track.',
      'Predicted exit velocity','m/s',0.7412,0.0005,
      'Weight acts downward for the same six milliseconds.',[
      t('The downward impulse is 0.500 times 9.80 times 0.006, or 0.0294 N·s. Net upward impulse is 1.5706 N·s.'),
      t('The velocity increase is 3.1412 m/s. Adding the initial −2.400 m/s gives +0.7412 m/s.'),
    ],'The upward speed is smaller than the incoming speed magnitude even though the signed speed change is larger than either magnitude.',[
      [0.8,'This ignores the downward weight impulse.'],
      [0.8372,'The uncorrected baseline still contributes an artificial upward impulse.']
    ]),
    num('Use the independent exit record to calculate its implied net impulse minus the force-based net impulse.',
      'Track-minus-model impulse','N·s',0.0004,0.00005,
      'Multiply the signed velocity residual by mass.',[
      t('The track implies 0.500 times 3.142, or 1.5710 N·s.'),
      t('Subtracting 1.5706 N·s leaves positive 0.0004 N·s.'),
    ],'The allowed velocity discrepancy corresponds to 0.005 N·s, so the residual fits comfortably within the validation band.',[
      [0.0008,'This is a speed difference in m/s before applying the mass.']
    ]),
    decide('Which calibration conclusion survives the independent velocity check?',[
      ['Remove the pad zero offset and include the impulse of gravity.','Each omitted term individually produces a speed error larger than the permitted 0.010 m/s.'],
      ['Drop gravity because the pulse is brief.','Weight changes the velocity by 0.0588 m/s, large compared with this check.'],
      ['Integrate the raw pulse because the pad force is large.','The positive zero adds an apparent velocity change of 0.096 m/s.']
    ],0,
      'Test both proposed simplifications quantitatively against the track tolerance.',[
      t('With the corrected contact impulse but no weight, predicted exit speed is 0.800 m/s. Keeping weight but omitting baseline correction gives 0.8372 m/s.'),
      t('With both terms the error falls below 0.001 m/s. This supports the accounting over the stated interval.'),
    ],'One integrated agreement cannot establish the detailed time history of force. Different pulse shapes can have identical area.'),
  ],
  report:assignment('Set the baseline requirement for another pulse',
    'Assume a future pulse has the same mass and duration. Allocate at most half of the 0.010 m/s error allowance to residual constant baseline uncertainty.',
    ['Find the maximum allowable baseline error.', 'Estimate the coefficient of restitution against the stationary pad using the independent track.', 'Propose a test sensitive to pulse-shape errors missed by impulse closure.'],[
      t('A constant baseline error adds speed error equal to its force magnitude times 0.006 s divided by 0.500 kg. The 0.005 m/s allocation permits (0.005 × 0.500)/0.006 = 5/12 N. If the bound is specified to four decimal places, 0.4166 N fits and 0.4167 N exceeds it.'),
      t('For a stationary surface the ratio of separating speed to approach speed is 0.742 divided by 2.400, about 0.3092.'),
      t('A synchronized velocity observation inside the contact interval can check a partial impulse. Verify timing and bandwidth before assigning a mismatch to the pad model.'),
    ]),
  readings:[
    reading('MIT 16.07, linear impulse and collisions','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec09/','Follow the signed momentum change over a finite force pulse.'),
    reading('MIT 16.07, conservation laws for particle systems','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec11/','Identify which forces are external to the puck during contact.'),
  ]
} satisfies Investigation
