import drawing from '../../figures/labs/manufacture/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did the corner thin or did the inspection grid skew?',
  question:'A thermoformed tray carries a printed square grid. Can the measured lengths of two adjacent edges alone recover local sheet thickness after the grid becomes skewed?',
  predict:'Imagine sliding one edge of a rectangle sideways while keeping its base and perpendicular height fixed. Predict the changes in the sloping edge length, enclosed area and inferred thickness.',
  context:[
      t('The six marked patches each begin as a 10 mm square of 1.80 mm uniform sheet. Assume no material crosses a marked boundary, density stays constant and each patch deforms into a flat parallelogram of uniform thickness.'),
      t('The final edges a and b are expressed in an orthonormal frame tangent to each patch. Use the area of their parallelogram. Each original patch represents 180 mm³ of material.',String.raw`A_f=|a_x b_y-a_y b_x|,\qquad t_f=180/A_f`),
      t('Using the product of edge lengths would assume the edges are perpendicular. Distinguish a predicted thickness from the independent averaged gauge reading supplied for each patch.'),
    ],
  record:{
    title:'Deformed material grid',
    method:'Synthetic edge vectors have exact millimeter components. The independent synthetic gauge values are reported to 0.01 mm. Assume total deviation of at most ±0.01 mm from actual mean thickness in the comparison. Check the first five patches before examining the corner in row six.',
    columns:['Patch ID', 'ax (mm)', 'ay (mm)', 'bx (mm)', 'by (mm)', 'Gauge (mm)'],
    rows:[
      [1,12,0,0,12,1.25],
      [2,15,0,3,10,1.2],
      [3,14,2,-2,12,1.05],
      [4,18,6,6,12,1],
      [5,20,0,4,12,0.75],
      [6,20,5,4,16,0.66],
    ]
  },
  tasks:[
    num('What is the actual developed area of patch four under the stated local geometry?',
      'Fourth patch area','mm²',180,0.1,
      'Subtract the two cross products of vector components before taking the magnitude.',[
      t('The first product is 18 times 12, or 216 mm². The second is 6 times 6, or 36 mm².'),
      t('Their difference gives 180 mm². The predicted thickness is 1.00 mm, agreeing with the fourth reading.'),
    ],'Using the edge-length product would imply about 0.707 mm, a false thickness loss caused by the angle assumption.',[
      [216,'This uses only the horizontal component of one edge and the vertical component of the other.'],
      [254.55844,'The product of edge lengths ignores the included angle.']
    ]),
    num('What mean thickness does volume conservation predict over the total deformed area of all six patches?',
      'Area-weighted mean thickness','mm',0.910624,0.001,
      'Add volumes and divide by the sum of the actual final patch areas.',[
      t('The six final areas are 144, 150, 172, 180, 240 and 300 mm². Their sum is 1,186 mm².'),
      t('The six initial volumes sum to 1,080 mm³. The quotient gives about 0.911 mm.'),
    ],'The larger, thinner patches influence the area-weighted result more strongly than the same number of smaller patches.',[
      [0.975,'An unweighted mean of predicted patch thicknesses gives equal importance to unequal final areas.']
    ]),
    num('For patch six calculate indicated mean thickness minus the local volume prediction.',
      'Corner discrepancy','mm',0.06,0.001,
      'The sixth area includes a cross term from both nonzero transverse components.',[
      t('The final area is 20 times 16 minus 5 times 4, or 300 mm². The retained volume predicts 0.600 mm.'),
      t('The indicated 0.660 mm is 0.060 mm greater. The permitted gauge error alone cannot reconcile the difference.'),
    ],'The first five predictions are 1.250, 1.200, 1.047, 1.000 and 0.750 mm to three decimals. Each agrees with its reading to within 0.01 mm.',[
      [-0.06,'The indicated thickness exceeds the predicted value.']
    ]),
    decide('A drawing requires every marked patch to have mean thickness at least 0.70 mm. Which review follows?',[
      ['Accept because the area-weighted mean exceeds 0.70 mm.','An overall material balance cannot impose a local lower bound.'],
      ['Accept because a positive corner discrepancy makes the prediction conservative.','Even the upper endpoint of the gauge interval is below the required value.'],
      ['Reject because the corner misses even with gauge error included.','The maximum gauge-consistent value is 0.67 mm, while the simple local model predicts only 0.60 mm.']
    ],2,
      'Check the smallest observed patch independently of the overall area-weighted result.',[
      t('The fourth patch illustrates a purely geometric calculation error that vanishes when skew is included.'),
      t('The sixth discrepancy survives the corrected area calculation. Verify that the gauge samples the same patch and that the assumed flat, uniform mapping is credible.'),
    ],'A local model can fail while two independent checks still support the same disposition.'),
  ],
  report:assignment('Audit the corner patch registration',
    'Suppose the sixth gauge reading is trusted as the patch mean. Determine whether uncertainty in the mapped area or in the starting patch assignment could account for the mismatch.',
    ['Calculate the starting volume implied by the measured mean and recorded area.', 'Find the alternative final area that conserves the original volume.', 'Specify an independent registration or thickness check.'],[
      t('Multiplying 0.66 mm by 300 mm² gives 198 mm³, 18 mm³ or 10 percent above the recorded starting volume. Even 0.65 mm implies 195 mm³.'),
      t('At 180 mm³ the same mean requires an area of about 272.73 mm², roughly 9.1% below the mapped 300 mm². Neither adjustment is available under the exact starting assumptions. Recheck the marked boundary and its three-dimensional shape.'),
      t('A thickness map registered to the original corner marks can test whether a few point readings were mistaken for a true area mean. Also verify the original gauge in that patch.'),
    ]),
  readings:[
    reading('MIT 2.008, thermoforming','https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec04_pdf/','Trace how a heated sheet stretches into walls and corners and identify where local thickness differs from an overall estimate.'),
  ]
} satisfies Investigation
