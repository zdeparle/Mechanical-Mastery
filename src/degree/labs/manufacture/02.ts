import drawing from '../../figures/labs/manufacture/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'A casting clock that starts too soon',
  question:'A cooling study times solidification from a shared trigger instead of local filling. Can a constant time offset account for both mold finishes?',
  predict:'Imagine doubling the geometric modulus of a region under a square-law cooling model. Predict how a constant positive offset changes the ratio of the two displayed times.',
  context:[
      t('In the exercise, the geometric modulus M is volume divided by the area that exchanges heat with the mold. Volume is in cm³ and effective area in cm². All regions use the same alloy. A common recorded trigger precedes local filling by an unknown constant b.'),
      t('Fit a local power law to finish 1 with coefficient B and exponent n. The first three regions double M at each step. Taking successive time differences cancels b and leaves a ratio that identifies n.',String.raw`t=b+BM^n,\qquad \frac{t(4M)-t(2M)}{t(2M)-t(M)}=2^n`),
      t('Finish 2 may change the heat transfer path. Check whether a new constant trigger offset alone would reconcile its record with the original physical model.'),
    ],
  record:{
    title:'Cooling records with two mold finishes',
    method:'Synthetic clock readings use specified volumes and cooling areas with a common additive time delay. Treat the printed quantities as exact for identification. Fit rows one through three. Use row four as a same-finish check and rows five through seven as transfer tests.',
    columns:['Finish ID', 'Volume (cm³)', 'Area (cm²)', 'Clock (s)'],
    rows:[
      [1,60,120,18],
      [1,100,100,48],
      [1,300,150,168],
      [1,180,120,98],
      [2,150,100,80],
      [2,250,100,208],
      [2,360,120,296],
    ]
  },
  tasks:[
    num('Infer n without assuming that the first displayed time starts at filling.',
      'Fitted exponent','',2,0.002,
      'Compute the ratios of volume to cooling area and then compare successive time increases.',[
      t('The first three moduli are 0.5, 1.0 and 2.0 cm. The two time increases are 30 and 120 s.'),
      t('The difference ratio is four. A factor of two in modulus raised to the second power gives four, so n is 2.'),
    ],'A raw time ratio of 48 divided by 18 is smaller than four because both times include the same delay.',[
      [4,'This is the ratio of successive time differences. It equals two raised to the desired exponent.']
    ]),
    num('Using the fitted exponent, estimate how far the common clock starts before local filling.',
      'Trigger offset','s',8,0.01,
      'Find the slope against squared modulus using two calibration points, then obtain the intercept.',[
      t('A 30 s increase over 0.75 cm² of squared modulus gives B of 40 seconds per square centimeter.'),
      t('The 1 cm region reads 48 s. Subtract its 40 s of modeled local freezing to obtain b of 8 s.'),
    ],'The fourth region has M of 1.5 cm. Its predicted clock time of 98 s matches the withheld same-finish record.',[
      [18,'The smallest region still takes a finite time to freeze after filling.']
    ]),
    num('Assuming the same lag and exponent, what common value of B describes the three finish-two regions?',
      'Finish-two coefficient','s/cm²',32,0.01,
      'Subtract the trigger offset from each clock time before dividing by squared modulus.',[
      t('The three new moduli are 1.5, 2.5 and 3 cm. Their post-fill times are 72, 200 and 288 s.'),
      t('Dividing by 2.25, 6.25 and 9 cm² respectively yields 32 seconds per square centimeter in every case.'),
    ],'The matched 1.5 cm pair has 72 versus 90 seconds of local freezing time, giving the same coefficient ratio of 0.80.',[
      [40,'The first finish’s coefficient overstates the later times by increasing amounts as modulus grows.']
    ]),
    decide('Could a different but constant trigger offset on finish two explain all discrepancies while keeping the original coefficient?',[
      ['No. The deviations grow with squared modulus.','A constant clock shift would add the same number of seconds to every affected observation.'],
      ['Yes. Subtract 18 seconds from every original prediction.','This matches the first finish-two point but leaves large residuals at 2.5 and 3 cm.'],
      ['Yes. Start the clock eight seconds later for all finishes.','A shared shift cancels when comparing the two finishes at the same geometry.']
    ],0,
      'Calculate observed time minus original prediction at more than one modulus.',[
      t('The original law predicts 98, 258 and 368 seconds. Finish two records 80, 208 and 296 seconds.'),
      t('The residuals are −18, −50 and −72 s, proportional to squared modulus. A separate effective coefficient fits this table.'),
    ],'The calculation cannot identify the heat-transfer mechanism. Incorrect effective areas could produce the same pattern.'),
  ],
  report:assignment('Audit a proposed time ranking',
    'A junction has modulus 2 cm in finish 1. Its feeder has modulus 2.2 cm in finish 2. Require the feeder to remain liquid at least 10 percent longer than the junction, measured from local filling. Use only the fitted synthetic model.',
    ['Check both post-fill times.', 'Compute the minimum feeder modulus for the stated timing rule.', 'Name two independent conditions still required for feeding.'],[
      t('The junction freezes in 160 s. The feeder estimate is 32 times 2.2 squared, or 154.88 s. It freezes earlier despite having greater modulus.'),
      t('The feeder needs at least 176 s. Its minimum modulus is √(176/32) ≈ 2.345208 cm. At four decimal places, 2.3452 cm gives only 175.99882 s. Use 2.3453 cm to reach 176.01383 s.'),
      t('Verify usable feed volume and the duration of an open connection to the last region. Neither condition is determined by the two reservoir times.'),
    ]),
  readings:[
    reading('MIT 2.008, solidification and cooling','https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec21a_pdf/','Relate cooling area and volume to a local solidification-time comparison.'),
    reading('MIT 2.008, metal casting','https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec21_pdf/','Distinguish the function of a feeder from the operation that initially fills the cavity.'),
  ]
} satisfies Investigation
