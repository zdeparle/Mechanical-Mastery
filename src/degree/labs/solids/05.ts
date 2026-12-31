import drawing from '../../figures/labs/solids/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Where does the extra twist enter a split shaft?',
  question:'A shaft and its coupling rotate more than expected at high torque. Does the extra compliance lie in the metal spans, at the coupling or in the support?',
  predict:'Predict the angular record along a uniform circular shaft under constant internal torque. Sketch how a concentrated compliant coupling would change that record.',
  context:[
      t('Two uniform circular spans share a polar second moment J of 10,000 mm⁴. A coupling of negligible length joins them at x of 0.40 m. Each torque is positive and constant along both spans. The angular readings are absolute, so the support reading at zero can change with load.'),
      t('For an elastic span, twist per length is T divided by torsional rigidity GJ. Across a linear coupling of stiffness K the jump would be T divided by K. Subtract readings on the two sides of the same location to isolate the jump.',String.raw`\theta_b-\theta_a=\frac{T(x_b-x_a)}{GJ},\qquad \Delta\theta_c=\theta_{0.40^+}-\theta_{0.40^-}`),
    ],
  record:{
    title:'Rotational survey of the two spans',
    method:'Synthetic angles combine support rotation, shaft twist and a concentrated coupling rotation. Values are in milliradians. Use exact printed values for the fit. Side code −1 precedes the joint and +1 follows it. Fit 20 and 40 N·m only. Reserve 60 N·m for testing.',
    columns:['x (m)', 'Side code', '20 N·m (mrad)', '40 N·m (mrad)', '60 N·m (mrad)'],
    rows:[
      [0,0,2,4,6],
      [0.2,0,7,14,21],
      [0.4,-1,12,24,36],
      [0.4,1,16,32,52],
      [0.6,0,21,42,67],
      [0.8,0,26,52,82],
    ]
  },
  tasks:[
    num('Infer G using only the 40 N·m survey from the support to the near face of the coupling.',
      'Shear modulus','GPa',80,0.05,
      'Subtract support rotation, convert milliradians to radians and express the polar moment in fourth powers of meters.',[
      t('The near face reads 24 mrad while the support reads 4 mrad. The span therefore twists by 0.020 rad.'),
      t('Torsional rigidity is 40 times 0.40 divided by 0.020, or 800 N·m². Dividing by 10⁻⁸ m⁴ gives 80 GPa.'),
    ],'The second span changes by another 20 mrad across the same length, supporting the fitted rigidity.',[
      [66.66667,'Treating the first joint reading as pure shaft twist includes the support rotation.']
    ]),
    num('From the change between 20 and 40 N·m, estimate the slope of coupling torque versus relative rotation.',
      'Low-load coupling stiffness','N·m/rad',5000,0.5,
      'Use the difference across the two faces at each torque. Shaft twist on either side is outside this relative reading.',[
      t('The 20 N·m jump is 16 minus 12, or 4 mrad. At 40 N·m it is 32 minus 24, or 8 mrad.'),
      t('An additional 20 N·m produces 0.004 rad of relative rotation, implying 5,000 N·m per radian.'),
    ],'Either low-load pair gives the same stiffness when referenced to a zero-torque jump of zero.',[
      [2500,'An 8 mrad jump belongs to the full 40 N·m load. Use the change of jump for a torque increment.']
    ]),
    num('At the withheld 60 N·m load, find measured coupling rotation minus the low-load prediction. Assume zero coupling rotation at zero torque.',
      'Extra joint rotation','mrad',4,0.01,
      'Use only the two readings at x equal to 0.40 m for the observed rotation.',[
      t('The measured high-load jump is 52 minus 36, or 16 mrad. The fitted coupling predicts 60 divided by 5,000 rad, or 12 mrad.'),
      t('The positive residual is 4 mrad.'),
    ],'Both shaft spans still rotate 30 mrad over their own lengths. The excess is concentrated between the two joint readings.',[
      [16,'The observed jump still contains the rotation predicted by the linear coupling.']
    ]),
    decide('At high load the joint rotation must agree with the model within 1 mrad. What follows?',[
      ['Reduce the fitted shaft modulus to explain the entire endpoint angle.','A lower modulus would increase the twist gradient on both spans, contrary to the record.'],
      ['Withhold acceptance pending a test of the joint rotation.','The high-load jump exceeds prediction while the span gradients and support reading remain consistent.'],
      ['Subtract the support rotation from the jump once more.','A common support rotation has already canceled between the two joint readings.']
    ],1,
      'Compare the distributed angle gradients with the localized jump before assigning a cause.',[
      t('The residual exceeds the permitted value by 3 mrad. The shaft gradient continues to scale directly with torque.'),
      t('A nonlinear joint, incipient slip or a reference artifact at one joint sensor could all produce an apparent extra step.'),
    ],'Without an unloading record the data cannot identify permanent slip.'),
  ],
  report:assignment('Specify a repeat survey',
    'A relative angle channel at either coupling face could have an independent error bounded by 0.25 mrad in the final run. Treat the calibrated low-load model as fixed.',
    ['Predict the free-end angle using the measured support rotation at high load.', 'Bound the true joint residual using the stated two reading errors.', 'Propose a test for slip versus reversible compliance.'],[
      t('The measured support contributes 6 mrad, the two shafts contribute 60 mrad together and the model joint adds 12 mrad. Prediction is 78 mrad versus 82 observed.'),
      t('The joint residual interval runs from 3.50 to 4.50 mrad. Every value exceeds the 1 mrad allowance.'),
      t('Repeat at increasing and decreasing torque with independent witness references on both coupling halves. A persistent zero-load change would challenge a purely reversible model.'),
    ]),
  readings:[
    reading('MIT 2.001, torsion','https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec22/','Locate how internal torque and span rigidity determine relative end rotation.'),
    reading('University of Illinois, shear stress and strain in torsion','https://mechref.engr.illinois.edu/sol/torsion.html','Connect angular change over a known gauge length to the local torsional strain field.'),
  ]
} satisfies Investigation
