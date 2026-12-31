import drawing from '../../figures/labs/mechanisms/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can one speed offset explain a planetary gear log?',
  question:'A three-channel speed log appears to violate the planetary gear constraint. Can one constant offset on the carrier channel explain every operating point?',
  predict:'Predict how the carrier responds to a change in sun speed while ring speed stays fixed. Then predict what happens if all three physical speeds increase by the same amount.',
  context:[
      t('Use a simple planetary train with an external sun, identical planets and an internal ring. All signed speeds share the same positive rotation sense. The sun has 24 teeth. Define ρ as ring teeth divided by sun teeth. In the carrier frame the sun and ring turn oppositely.'),
      t('Sun and ring channels are trusted. The proposed carrier reading y adds a constant signed bias b to true carrier speed. A change between rows sharing the same ring speed isolates a slope independent of that bias.',String.raw`n_s-n_c=-\rho(n_r-n_c),\qquad y=b+\frac{n_s+\rho n_r}{1+\rho}`),
    ],
  record:{
    title:'Synchronized speed snapshots',
    method:'This synthetic log contains four calibration states with a common carrier offset and three withheld states for testing the model. Treat speeds as exact for the inference. Each row is a distinct steady operating point. No torque or efficiency measurements are supplied.',
    columns:['Sun (rpm)', 'Ring (rpm)', 'Carrier log (rpm)'],
    rows:[
      [240,0,75],
      [720,0,195],
      [0,160,135],
      [-240,160,75],
      [300,300,315],
      [360,-120,15],
      [-360,-120,-177],
    ]
  },
  tasks:[
    num('Use the first two states to determine the positive tooth ratio ρ.',
      'Ring-to-sun tooth ratio','',3,0.001,
      'The common ring speed and additive offset disappear when subtracting the two carrier readings.',[
      t('The sun rises by 480 rpm and the carrier reading rises by 120 rpm. The slope is one quarter.'),
      t('The denominator of the sun-speed contribution is therefore 4, giving a ring-to-sun ratio of 3.'),
    ],'A 24-tooth sun then requires a 72-tooth ring. A same-module simple planet would have 24 teeth from the radial geometry.',[
      [4,'The reciprocal slope equals one plus the tooth ratio.']
    ]),
    num('Estimate b as measured minus ideal speed from all four calibration points.',
      'Carrier bias','rpm',15,0.01,
      'Compute the ideal carrier speed from the tooth-weighted mean of the two trusted channels.',[
      t('The first four ideal carrier speeds are 60, 180, 120 and 60 rpm.'),
      t('Subtracting these from the corresponding readings returns +15 rpm each time. Their mean is +15 rpm.'),
    ],'A true zero carrier would still display 15 rpm under this model.',[
      [-15,'This is the correction to apply to the readout. The requested bias has the opposite sign.']
    ]),
    num('Apply the calibrated model to the final three rows. Find the largest absolute carrier reading residual.',
      'Largest absolute residual','rpm',12,0.01,
      'Preserve the negative ring speeds when calculating carrier motion.',[
      t('In the first withheld state the two trusted speeds match, so the whole train should rotate together. The predicted reading is 315 rpm.'),
      t('The last two ideal carrier speeds are zero and −180 rpm. Predicted readings are 15 and −165 rpm. Only the final state differs, by 12 rpm in magnitude.'),
    ],'A common bias adjustment to remove the final discrepancy would spoil all preceding matches.',[
      [3,'This compares the final reading directly with true carrier speed before applying the fitted offset.']
    ]),
    decide('With an allowed residual magnitude of 2 rpm in every withheld state, what conclusion survives?',[
      ['The residual proves a 12 percent gear efficiency loss.','Speed compatibility supplies no measured torque or power balance.'],
      ['The last check rules out a single offset.','An operating-point-dependent channel error or a wrong speed state remains possible. Repeat the negative-speed cases with an independent carrier reference.'],
      ['Use a different tooth ratio in reverse.','A fixed simple planetary set retains the same tooth counts under reversal.']
    ],1,
      'Separate a kinematic mismatch from a statement about power loss.',[
      t('The first two withheld residuals vanish. The final one exceeds the threshold by 10 rpm.'),
      t('A fresh measurement can distinguish a channel problem from an incorrectly identified operating condition. Include synchronization checks when direction changes.'),
    ],'Mechanical losses can alter the torques required at the shafts without changing ideal tooth engagement geometry.'),
  ],
  report:assignment('Plan an independent reversal test',
    'Preserve the 24-tooth sun and fitted ring. Predict a run with the ring fixed at zero and sun speeds of +480 and −480 rpm. Compare a constant bias with an extra −12 rpm reading error whenever the true carrier speed is negative.',
    ['List both predictions in each direction.', 'Construct a sum of the paired readings that cancels the ideal change in speed.', 'State what a failed pair would and would not reveal.'],[
      t('The true speeds are +120 and −120 rpm. Under a common +15 rpm bias the readings would be 135 and −105 rpm. The final test residual is −177 − (−165) = −12 rpm. Adding it only in reverse changes the second reading to −117 rpm.'),
      t('The paired sum is 30 rpm in the constant-bias model and 18 rpm under the second hypothesis. Compare with a separate speed reference.'),
      t('A failed sum challenges the constant-bias description but does not prove that speed direction alone is causal. Repeat at several magnitudes and verify the actual ring constraint.'),
    ]),
  readings:[
    reading('Carnegie Mellon, mechanisms, ordinary gear trains','https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html','Follow relative motion of gears with respect to the moving arm.'),
    reading('Ohio University ME 301, kinematics and dynamics of machines','https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf','Examine how the sign of an internal mesh differs from an external mesh in a gear train.'),
  ]
} satisfies Investigation
