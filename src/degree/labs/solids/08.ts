import drawing from '../../figures/labs/solids/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can the lowest point move when only the supports settle?',
  question:'A rail carries a centered vertical load. The support elevations differ after installation. Is the largest sag relative to the support chord also the largest displacement relative to the housing?',
  predict:'Sketch a symmetric sag curve, then add a straight line sloping downward to the right. Predict the sign of the slope at midspan and the direction in which the lowest point moves.',
  context:[
      t('A 1.20 m simply supported beam carries 600 N downward at its center. Assume uniform flexural rigidity EI, small slopes and freely rotating supports. Measured v is positive upward from a horizontal housing reference. Support elevations define the chord c.'),
      t('Relative to that chord, integration of bending moment gives the symmetric downward deflection w. Let z be distance to the nearer support. Use meters and newtons in this expression.',String.raw`c=v(0)+\frac{x}{L}[v(L)-v(0)],\quad w=\frac{Pz(3L^2-4z^2)}{48EI},\quad v=c-w`),
    ],
  record:{
    title:'Absolute rail profile and local slope',
    method:'This synthetic survey adds a tilted chord to a centered-load bending solution. Displacement is printed to 0.0001 mm and slope to 0.001 mrad. Treat the printed endpoint and center displacements as exact for fitting. Use all slope readings and other displacement readings only to check the reconstruction.',
    columns:['x (m)', 'Height v (mm)', 'Slope (mrad)'],
    rows:[
      [0,0.3,-5],
      [0.2,-0.6667,-4.5],
      [0.4,-1.4333,-3],
      [0.6,-1.8,-0.5],
      [0.8,-1.6333,2],
      [1,-1.0667,3.5],
      [1.2,-0.3,4],
    ]
  },
  tasks:[
    num('Find the signed angle of the line joining the support elevations. Use the small-angle approximation and report the angle in milliradians.',
      'Chord slope','mrad',-0.5,0.001,
      'Use the elevation difference across the entire 1.20 m span.',[
      t('Elevation changes by −0.600 mm over 1.20 m.'),
      t('The resulting slope is −0.500 mm per meter, or −0.500 mrad.'),
    ],'The independent center slope equals this value because the symmetric part of the sag has zero derivative at the center.',[
      [0.5,'The support on the right lies lower, giving a negative change with x.']
    ]),
    num('Use center deflection relative to the chord to estimate EI.',
      'Rigidity','N·m²',12000,1,
      'The chord at the center is the average of the two support readings.',[
      t('At midspan the chord height is zero. The downward sag relative to it is 0.0018 m.'),
      t('The centered-load expression gives EI equal to 600 times 1.20 cubed divided by 48 times 0.0018, or 12,000 N·m².'),
    ],'At x of 0.4 m the reconstructed absolute displacement is about −1.4333 mm, in agreement with the held-out row.',[
      [14400,'This uses the center level relative to only the right-hand support.']
    ]),
    num('Find the lowest housing-referenced point from the continuous fitted profile. Report x from the left end.',
      'Position of lowest point','m',0.63431458,0.0001,
      'On the right half the distance z to the nearer support decreases as x increases.',[
      t('On the right half the absolute slope in milliradians is 4 minus 12.5 times z squared with z in meters.'),
      t('Setting this equal to zero gives z about 0.565685 m. Subtract from 1.20 m to obtain x about 0.634315 m.'),
    ],'The recorded slope changes sign between 0.6 and 0.8 m. The calculated location lies within that bracket.',[
      [0.6,'The center slope is still negative because the chord tilts.'],
      [0.565685,'This is the distance from the right end. The requested coordinate starts at the left end.']
    ]),
    decide('A housing permits downward displacement of at most 1.805 mm at every x. What follows under the stated continuous model?',[
      ['Pass because every displayed station clears the limit.','The sampled positions omit the true minimum of the continuous profile.'],
      ['Pass because the chord-relative deflection peaks at 1.800 mm.','The housing reference stays horizontal and the support chord does not.'],
      ['Fail because the clearance limit is crossed between stations.','The predicted downward displacement reaches approximately 1.8085 mm near x of 0.6343 m.']
    ],2,
      'Evaluate the fitted height at the zero-slope location and at the listed stations. Use the same housing reference throughout.',[
      t('The chord height at the minimum is approximately −0.01716 mm and the local bending sag is about 1.79134 mm.'),
      t('Together they give −1.80849 mm. The model exceeds the allowed magnitude by about 3.49 μm.'),
    ],'This small modeled excess calls for independent resolution and model-error checks before a physical conclusion.'),
  ],
  report:assignment('Specify the confirmation survey',
    'Recommend one additional probe location and show how to test whether a discrepancy comes from chord tilt or a change in stiffness.',
    ['Compare the held-out slopes at x of 0.4 and 0.8 m.', 'Give the chord-relative sags at those stations.', 'Specify the new probe and state how a common height bias would affect the housing check.'],[
      t('The two slopes are −3 and +2 mrad. Their mean is −0.5 mrad, equal to the chord tilt. The bending contribution on the right is half the signed difference, (2 − (−3))/2 = 2.5 mrad. A change in chord tilt shifts both slopes equally and leaves that difference unchanged.'),
      t('The chord heights at 0.4 and 0.8 m are +0.1 and −0.1 mm. Subtracting measured heights gives 1.5333 mm of sag on either side.'),
      t('Place the additional probe near 0.6343 m and reference it independently to the housing. A common offset cancels in the fitted relative sag but moves every absolute clearance by that offset.'),
    ]),
  readings:[
    reading('MIT 2.001, moment and curvature','https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec19/','Relate curvature to the symmetric bending contribution and the two integration constants.'),
    reading('MIT 3.11, beam displacements','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bdisp/','Distinguish a prescribed support displacement from a slope set by bending.'),
  ]
} satisfies Investigation
