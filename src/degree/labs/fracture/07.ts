import drawing from '../../figures/labs/fracture/07'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a constant-range law survive an overload?',
  question:'A crack-growth fit works on coupons cycled at a fixed intensity range. Can the same fit predict a sequence that returns to that range immediately after a single overload?',
  predict:'Predict how the advance per cycle should compare across successive recovery blocks if growth depends only on the present intensity range.',
  context:[
      t('Use the increase in crack length along one edge. A controller continuously adjusts the applied stresses as the crack advances to maintain the listed intensity range in MPa·√m and stress ratio of 0.10. Assume identical material, environment, temperature and cycling frequency.'),
      t('The candidate law is local in the cycle count N. Under a constant range it predicts constant advance per cycle, even as the crack grows. Use the same length units for all fitted rates.',String.raw`v=\frac{\Delta a}{\Delta N}=C(\Delta K)^m,\qquad m=\frac{\ln(v_2/v_1)}{\ln(\Delta K_2/\Delta K_1)}`),
      t('Coupons 1 through 3 establish the fit. Coupon 4 begins immediately after one higher peak. Its three consecutive rows exclude growth during that peak. Coupon 5 provides a separate constant-range check without the peak.'),
    ],
  record:{
    title:'Advance across unequal cycle blocks',
    method:'Synthetic advances were calculated from a cubic rate law with imposed history effects on one coupon. Advance is rounded independently to the nearest micrometer per block. Counts and intensity ranges are exact exercise inputs. Fit the first three coupons and reserve 4 and 5.',
    columns:['Coupon', 'Block', 'ΔK (MPa·√m)', 'Cycles', 'Advance (µm)'],
    rows:[
      [1,1,10,40000,80],
      [2,1,15,20000,135],
      [3,1,20,10000,160],
      [4,1,15,5000,15],
      [4,2,15,15000,72],
      [4,3,15,10000,66],
      [5,1,15,30000,203],
    ]
  },
  tasks:[
    num('Infer the exponent from coupons 1 and 3, then check the intermediate coupon.',
      'Growth exponent','',3,0.005,
      'Normalize each advance by its own cycle count before taking a ratio.',[
      t('The end rates are 2 and 16 nm per cycle. Doubling the range increases rate eightfold, giving an exponent of 3.'),
      t('At range 15 the predicted rate is 2 times 1.5 cubed, or 6.75 nm per cycle. Coupon 2 advances 135 µm over 20,000 cycles, in agreement.'),
    ],'A different crack-length unit would change the fitted coefficient while leaving this slope unchanged.',[
      [1,'The raw advances differ by a factor of two, but the high-range coupon ran for one quarter as many cycles.'],
      [8,'Eight is the ratio of the two rates. What exponent converts the intensity ratio into that rate ratio?']
    ]),
    num('Using the calibration alone, predict the total advance in the three recorded blocks on coupon 4.',
      'Predicted advance','µm',202.5,0.1,
      'At fixed range, add the cycles first and use the matching calibration rate.',[
      t('The recorded blocks run for 5,000, 15,000 and 10,000 cycles, totaling 30,000 cycles.'),
      t('Multiply by 6.75 nm per cycle and divide by 1,000 to obtain 202.5 µm.'),
    ],'Coupon 5 gives 203 µm, only 0.5 µm above the predicted advance.',[
      [67.5,'This accounts for 10,000 cycles. The three blocks have different lengths.'],
      [0.2025,'That magnitude is in millimeters. The requested advance is in micrometers.']
    ]),
    num('For coupon 4, report the observed total minus the model total as a percentage of the model total.',
      'Relative error','%',-24.44444,0.03,
      'Sum the advances over the full record, then form one signed percentage.',[
      t('The recorded advance is 15 + 72 + 66 = 153 µm.'),
      t('The shortfall of 49.5 µm divided by 202.5 µm gives −24.44 percent.'),
    ],'The three rates are 3.0, 4.8 and 6.6 nm per cycle. Averaging these equally would give the shortest block too much influence.',[
      [24.4444,'The recorded crack advance falls short of the constant-range forecast.'],
      [-32.3529,'The reference specified in this comparison is the model forecast.']
    ]),
    decide('A screening rule requires both total growth and the last block rate to agree within 5 percent of their nominal forecasts. Which conclusion fits coupon 4?',[
      ['The model passes because the last block rate has recovered.','Near agreement late in the sequence cannot undo an earlier deficit.'],
      ['Replace the fitted exponent with zero for all coupons.','The calibration has a strong range dependence and the holdout sequence varies at fixed range.'],
      ['Reject the sequence because accumulated growth fails the test.','A history-dependent discrepancy survives in the total advance.']
    ],2,
      'Test a rate and a cumulative quantity separately.',[
      t('The final block gives 6.6 nm per cycle, about 2.22 percent below the nominal 6.75. The complete record misses by over 24 percent.'),
      t('A range-only fit cannot explain the evolving rate. Crack closure is one candidate mechanism. The table does not distinguish it from other history effects.'),
    ],'The lower observed growth here gives no general assurance about other overloads or the peak fracture condition.'),
  ],
  report:assignment('Separate rounding from a sequence effect',
    'Use the direct coupon 2 calibration at range 15. Bound the total discrepancy on coupon 4 using only the stated rounding errors. Propose a repeat that separates coupon variation from the effect of load history.',
    ['Bound the nominal prediction from coupon 2.', 'Compare it with a worst-case interval for the observed advance.', 'Specify one control and one additional measurement for a repeat.'],[
      t('Coupon 2 gives 134.5 to 135.5 µm over 20,000 cycles. At 30,000 cycles the forecast spans 201.75 to 203.25 µm.'),
      t('Three independent block rounding limits allow 151.5 to 154.5 µm. Even the smallest forecast exceeds the largest observation by 47.25 µm. Rounding cannot close the gap.'),
      t('Randomize replicate coupons to single-peak and matched constant-range histories. Track crack opening during each subsequent cycle block and check that the peak itself stays within the experiment’s intended regime.'),
    ]),
  readings:[
    reading('MIT 3.35, fatigue crack growth','https://ocw.mit.edu/courses/3-35-fracture-and-fatigue-fall-2003/resources/fatigue_crack_growth/','Review the role of crack closure and the range of validity of a growth-rate fit.'),
    reading('MIT 2.002, defect-tolerant fatigue and maintenance','https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec20_notes/','Trace where a life calculation assumes the fitted rate remains applicable to later cycles.'),
  ]
} satisfies Investigation
