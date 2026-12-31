import drawing from '../../figures/labs/graphics/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is the side view mirrored or is one center misplaced?',
  question:'Three view exports of a locating plate came from different drafting templates. Can a single change of the side view’s horizontal origin and direction reconcile all feature centers?',
  predict:'Sketch how two centers separated along positive depth would appear in a side view with its horizontal axis reversed. Predict a quantity that would then stay constant for all centers.',
  context:[
      t('Front coordinates are x and z. Top coordinates are x and y, with positive y into the part. The side view reports u and z. All three exports share unit scale, and each row refers to the same feature across views. The side template may have reversed depth and added a constant translation b.'),
      t('Test the two possibilities with the first four rows. A shared direction implies constant u minus y. A reversal implies constant u plus y. Use front and top coordinates to reconstruct true three-dimensional distances independently.',String.raw`u=s y+b,\quad s\in\{-1,1\},\qquad d^2=(\Delta x)^2+(\Delta y)^2+(\Delta z)^2`),
    ],
  record:{
    title:'Feature-center export by view',
    method:'Synthetic center coordinates in millimeters were projected from six points with one possible transcription error in the side export. Treat the table as exact dimensioned coordinates. Use rows one through four to determine the template and rows five and six to test it.',
    columns:['Front x (mm)', 'Front z (mm)', 'Top x (mm)', 'Top y (mm)', 'Side u (mm)', 'Side z (mm)'],
    rows:[
      [12,4,12,6,54,4],
      [24,10,24,14,46,10],
      [38,18,38,19,41,18],
      [42,26,42,33,27,26],
      [55,26,55,31,29,26],
      [66,12,66,9,48,12],
    ]
  },
  tasks:[
    num('Which translation b fits the first four side coordinates when the correct sign is used?',
      'Side translation','mm',60,0.01,
      'Compute both the sum and the difference of u and y across the fitting rows.',[
      t('From row one to row two depth increases by 8 mm while side u falls by 8 mm. The consistent direction sign is negative.'),
      t('Adding side u to top y gives 60 mm on all four calibration rows. This is the required translation.'),
    ],'A center at depth zero would be drawn at side coordinate 60 mm under this template.',[
      [48,'This difference fits the first row alone. Test the same quantity on the next three.']
    ]),
    num('What is the true three-dimensional center distance from row two to row four using front and top coordinates?',
      'True center spacing','mm',30.675723,0.01,
      'Use x once even though it appears in two views.',[
      t('From row two to four the changes in x, y and z are 18, 19 and 16 mm.'),
      t('The sum of their squares is 941 mm². Its square root gives 30.676 mm.'),
    ],'The side view independently shows a 19 mm horizontal change with inverted sign and a 16 mm rise.',[
      [24.083189,'This is the distance projected on the front view. The depth also changes.'],
      [26.172505,'This is the top-view separation, which omits the rise.']
    ]),
    num('Using the fitted template, compute observed side u minus predicted u for the sixth feature.',
      'Last-row side residual','mm',-3,0.01,
      'Check the fifth row first to establish the sign of the predicted coordinate.',[
      t('At y of 31 mm, the predicted fifth u equals 29 mm and matches. At y of 9 mm the prediction is 51 mm.'),
      t('The sixth side value is 48 mm. Observed minus predicted equals −3 mm.'),
    ],'The sixth front and side elevations both equal 12 mm, isolating the inconsistency to the horizontal depth comparison.',[
      [3,'This is the correction to add to the displayed side value. The residual uses the opposite subtraction.']
    ]),
    decide('A release check requires all corresponding coordinates to agree within 0.25 mm after one shared template transformation. What disposition fits this evidence?',[
      ['Change the side translation to 57 mm and release.','The final row would agree while five previously consistent rows would miss by 3 mm.'],
      ['Flag the sixth point for a feature check.','One local inconsistency remains after the global coordinate mapping.'],
      ['Reverse the sign of the vertical axis as well.','All reported elevations already agree. This would create additional discrepancies.']
    ],1,
      'Changing the origin moves every center at once.',[
      t('The fitted map explains five rows exactly. No single translation with that direction can fit the sixth within the required band while preserving the other five.'),
      t('Obtain the source center or a revision history. The coordinates alone identify an inconsistency, while its origin could be a transcription or a feature mismatch.'),
    ],'A wrong feature pairing can mimic a misplaced center, so avoid silently editing a controlled dimension.'),
  ],
  report:assignment('Return a view reconciliation note',
    'Prepare a short audit of the two possible side-coordinate maps before release. Decide whether any global translation can meet the 0.25 mm limit.',
    ['Report shared-axis residuals and the calibration identity.', 'Bound the best possible worst residual after a common translation.', 'Describe a source check and a controlled correction if the top coordinates are authoritative.'],[
      t('Front and top x agree in all six rows, as do front and side z. The u plus y values are 60 mm five times and 57 mm once.'),
      t('The best worst-case translation for the reversed map is their midrange of 58.5 mm. It still gives a 1.5 mm maximum error. For the positive map, u minus y ranges from −6 to 48 mm, requiring at least 27 mm maximum error.'),
      t('Neither global fit meets 0.25 mm. If row identity and top depth are confirmed, reissue side u as 51 mm for the sixth center under the original 60 mm map and rerun all correspondences.'),
    ]),
  readings:[
    reading('MIT OpenCourseWare · Drawing and sketching','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/','Follow a common feature from a front projection to a side or top projection.'),
    reading('Engineering Technology · Orthographic projection','https://engineeringtechnology.org/engineering-graphics/graphical-projection-systems/parallel-projection/orthographic-projection/','Determine which two views share each of the three spatial coordinates.'),
  ]
} satisfies Investigation
