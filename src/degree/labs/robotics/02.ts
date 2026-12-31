import drawing from '../../figures/labs/robotics/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which offset turns with the flange?',
  question:'A camera measures the difference between a tool mark and its intended location at several wrist angles. Can a fixed base offset and a single tool offset explain both directions of approach?',
  predict:'Predict which part of a measured error reverses at a half turn and which part survives averaging two opposite orientations.',
  context:[
      t('Use a right-handed planar base frame. Residual means measured minus intended position, resolved in base axes. Positive yaw is counterclockwise. Approach +1 means arriving with increasing yaw and −1 means arriving with decreasing yaw. Read all positions after motion stops.'),
      t('The proposed model adds a base-fixed translation b to a rotating error u expressed in flange axes. At zero yaw the axes align. Approach direction has no place in this model.',String.raw`e(\theta)=b+R(\theta)u,\qquad R=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}`),
      t('Assume the settled yaw angles are exact and the camera scale is known. Ignore projective effects. This fit separates two error patterns. It cannot identify which component of the installation produced either pattern.'),
    ],
  record:{
    title:'Settled mark errors in the base frame',
    method:'Synthetic vector residuals were formed from a fixed translation and a rotating translation, with one imposed approach-dependent change. Coordinates are rounded independently to 0.01 mm. Fit only the first four rows, then test the last three without refitting.',
    columns:['Yaw (°)', 'Approach', 'Error x (mm)', 'Error y (mm)'],
    rows:[
      [0,1,1.2,-0.2],
      [90,1,-0.4,3],
      [180,1,-3.6,1.4],
      [270,1,-2,-1.8],
      [45,1,1.06,1.73],
      [315,1,-0.07,-1.66],
      [45,-1,1.54,2.09],
    ]
  },
  tasks:[
    num('Average the two opposite-angle pair centers. What is the x component of the fitted base translation?',
      'Base offset x','mm',-1.2,0.003,
      'Adding two half-turn partners cancels their rotating terms. Form a midpoint before combining the two pairs.',[
      t('At 0° and 180°, the midpoint of the two error vectors is (−1.20, 0.60) mm.'),
      t('The 90° and 270° pair gives the same center. The average base translation has x component −1.20 mm.'),
    ],'A fixed camera translation would survive this averaging even if the tool were perfectly centered.',[
      [1.2,'This sign would apply to a compensating translation. Fit the original error first.'],
      [2.4,'The half-difference at 0° and 180° retains the rotating error. Use the half-sum for the base term.']
    ]),
    num('Remove the base translation from the zero-yaw row. What is the length of the flange offset? Use another yaw to check the orientation.',
      'Flange offset magnitude','mm',2.529822,0.003,
      'At zero yaw the rotation is the identity. A quarter turn sends a vector (x, y) to (−y, x).',[
      t('Subtracting the fitted center at zero yaw gives u = (2.40, −0.80) mm.'),
      t('Its length is the square root of 2.40 squared plus 0.80 squared, or about 2.530 mm.'),
    ],'A positive quarter turn gives (0.80, 2.40) mm. Adding the base term predicts (−0.40, 3.00) mm, as recorded.',[
      [2.4,'The flange also has a nonzero y component. Use the length of the vector.'],
      [5.059644,'Opposite marks are separated by a diameter. The offset is a radius.']
    ]),
    num('For the three withheld rows, find the largest Euclidean distance from the fitted prediction. Retain unrounded trigonometric values.',
      'Worst withheld error','mm',0.596984,0.004,
      'At 45° the two predictions must coincide. Use each measured row separately.',[
      t('The model predicts approximately (1.0627, 1.7314) mm at 45° and (−0.0686, −1.6627) mm at 315°.'),
      t('The two increasing-yaw residual lengths are about 0.0031 mm. The decreasing-yaw 45° row misses by about 0.5970 mm.'),
    ],'The discrepancy is much larger than the rounding of either coordinate.',[
      [0.48,'That is the x separation between the two 45° observations. Include both axes and compare with the predicted point.'],
      [0.003065,'The increasing-yaw observations fit closely. Include the other approach direction.']
    ]),
    decide('Can any correction that depends only on settled yaw place both recorded 45° marks within a radius of 0.20 mm of their target?',[
      ['Yes, move the common prediction to the midpoint.','The midpoint is the best common center, but it is still 0.30 mm from each mark.'],
      ['Yes, allow a nonlinear correction with more yaw terms.','A function of yaw alone still gives the same value at the repeated yaw.'],
      ['No, keep approach direction in the investigation.','The two marks are 0.60 mm apart. A 0.40 mm diameter cannot contain both.']
    ],2,
      'Two points inside one tolerance disk can be at most one diameter apart.',[
      t('The difference between the two vectors is (0.48, 0.36) mm, of length 0.60 mm.'),
      t('Subtracting any common correction leaves that separation unchanged. The direction change deserves controlled repeats.'),
    ],'One pair cannot distinguish backlash from a transient, a reporting delay or a change in where the camera located the mark.'),
  ],
  report:assignment('Set a lower bound before refitting',
    'Allow the stated rounding errors on both 45° marks. Derive a conservative lower bound on the best attainable worst error of any yaw-only correction. State whether to keep the 0.20 mm model and propose a repeat.',
    ['Bound the possible reduction in mark separation.', 'Translate that separation into a worst-error bound.', 'Specify a randomized repeat and one independent reference.'],[
      t('Each mark can move by at most the square root of two times 0.005 mm. The pair can move together by at most about 0.01415 mm.'),
      t('Half of 0.60 minus half of that reduction exceeds 0.2929 mm. Reject the yaw-only correction for the stated tolerance even with favorable rounding.'),
      t('Repeat approaches in randomized order at several yaws. Record the settled flange orientation independently of the tool camera to distinguish a positioning discrepancy from a change in image processing.'),
    ]),
  readings:[
    reading('Northwestern, Modern Robotics, rotation matrices','https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-2-1-rotation-matrices-part-1-of-2/','Check the image of the two unit axes under a positive quarter turn.'),
    reading('Northwestern, Modern Robotics, homogeneous transformations','https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/','Locate the fixed and rotated translations when composing two rigid transformations.'),
  ]
} satisfies Investigation
