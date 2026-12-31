import drawing from '../../figures/labs/mechanisms/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a slider trace recover a hidden rod length?',
  question:'A supplier reports crank angle and slider position but omits the position sensor’s zero. Can the geometry be inferred without assuming that zero is the shaft center?',
  predict:'Predict how a fixed reading offset affects total stroke and midpoint position. Decide whether a sinusoidal slider approximation could identify the connecting-rod length.',
  context:[
      t('Model a planar, in-line slider crank. Angle θ starts when the crank points along positive slider travel. The crank radius is a, rod length L exceeds a, and the slider lies on the positive extension branch. The signed sensor offset b is constant.'),
      t('The crank pin contributes a cosine projection and the rod contributes the positive square root from its fixed length. The midpoint of the two dead-center readings equals b plus L. The difference between that midpoint and the reading at 90 degrees removes b.',String.raw`x=b+a\cos\theta+\sqrt{L^2-a^2\sin^2\theta},\qquad d=L-\sqrt{L^2-a^2}`),
    ],
  record:{
    title:'Angle and travel in one revolution',
    method:'Synthetic readings follow closure of a rigid linkage through the first half of the cycle. The return half may contain a discrepancy. Angles are exact and positions are rounded to 0.001 mm. Fit the displayed positions from 0 through 180 degrees only. Withhold the last three rows.',
    columns:['Crank (°)', 'Slider (mm)'],
    rows:[
      [0,168],
      [60,151.015],
      [90,136],
      [120,123.015],
      [180,112],
      [240,123.015],
      [270,136],
      [300,151.415],
    ]
  },
  tasks:[
    num('What crank radius follows from the two dead-center readings?',
      'Crank radius','mm',28,0.001,
      'At the two endpoints the rod is parallel to the slider and has the same projection.',[
      t('The maximum and minimum readings are 168 and 112 mm. Their difference of 56 mm cancels both the offset and rod length.'),
      t('Halving gives a crank radius of 28 mm.'),
    ],'At 60 and 120 degrees the shared rod projection also cancels, leaving a reading difference of 28 mm.',[
      [56,'This is the entire slider stroke, twice the crank radius.']
    ]),
    num('Use the dead-center average and the 90 degree reading to find L from the exact geometric model.',
      'Connecting-rod length','mm',100,0.02,
      'Rearrange the expression for d so the radical is alone, then square both sides.',[
      t('The midpoint is 140 mm. The perpendicular-crank reading is 136 mm, so d equals 4 mm.'),
      t('Squaring L minus d equal to the radical gives 2Ld equal to a squared plus d squared. The ratio 800 divided by 8 gives L of 100 mm.'),
    ],'The rod projection at 90 degrees is 96 mm. Adding the implied offset of 40 mm returns 136 mm.',[
      [140,'The dead-center midpoint includes the unknown sensor offset.']
    ]),
    num('Find the largest absolute difference between corresponding first-half and return-half readings predicted to agree by symmetry.',
      'Largest return discrepancy','mm',0.4,0.001,
      'Pair θ with 360 degrees minus θ. Both cosine and squared sine agree.',[
      t('The 120 and 240 degree readings match. Both quarter-turn readings are 136 mm.'),
      t('At 60 and 300 degrees the indicated values differ by 151.415 minus 151.015, or 0.400 mm.'),
    ],'Nearest-micrometer rounding in each reading can account for at most 0.001 mm of pair discrepancy.',[
      [0,'Two of the three symmetry pairs match, but one pair differs.']
    ]),
    decide('The linkage model is accepted only if each return pair agrees within 0.050 mm. What follows from the withheld observations?',[
      ['Increase the fitted rod length until the 300 degree reading fits.','This would alter the matched 60 degree prediction by the same amount.'],
      ['Shift the fitted origin by 0.400 mm.','The difference within each pair is invariant to common translation.'],
      ['Withhold acceptance and repeat the 60° and 300° readings.','A single calibration constant cannot remove an asymmetric residual.']
    ],2,
      'A change of constant length or common sensor zero preserves the ideal reflection symmetry.',[
      t('The maximum pair error exceeds the threshold by 0.350 mm. Ideal rigid geometry predicts equality in all three pairs.'),
      t('Repeat near the suspect angle with synchronized angular indexing. Inspect direction-dependent contact and sensor behavior before claiming wear.'),
    ],'An observed discrepancy can also come from an isolated timing error. The trace alone cannot establish a damaged joint.'),
  ],
  report:assignment('Check whether the inverse fit is well conditioned',
    'Use the fitted crank radius of 28 mm as exact. A different measurement method could change the inferred d by up to 0.10 mm. Evaluate the resulting range of possible L and the effect on the symmetry test.',
    ['Report the fitted sensor offset and predicted position at 60 degrees.', 'Evaluate rod length at d of 3.90 and 4.10 mm.', 'Explain why the fit uncertainty does or does not remove the return discrepancy.'],[
      t('The sensor offset is 140 minus 100, or 40 mm. At 60 degrees the rod projection is the square root of 9,412 mm², giving a total reading near 151.015 mm.'),
      t('Using L equal to 392 divided by d plus d divided by two gives about 102.463 mm at 3.90 and 97.660 mm at 4.10. A small change in d can move the inferred length appreciably.'),
      t('Every admissible rod length still gives identical predictions at 60 and 300 degrees under the stated branch and angle convention. Fit sensitivity cannot reconcile the unequal pair.'),
    ]),
  readings:[
    reading('Carnegie Mellon, mechanisms, slider-crank geometry','https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt5.html','Follow the closure of a slider-crank loop and identify the rod projection.'),
    reading('Ohio University ME 301, kinematics and dynamics of machines','https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf','Compare an exact position relation with an approximation that neglects finite rod length.'),
  ]
} satisfies Investigation
