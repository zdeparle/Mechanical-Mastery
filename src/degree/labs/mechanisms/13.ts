import drawing from '../../figures/labs/mechanisms/13'
import {reported} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does reversing the shaft cancel bearing duty?',
  question:'A transfer axis rotates forward, dwells under load and returns. Its signed turn counter suggests little net motion. Does the proposed bearing meet a 2,000-hour rating-life screen?',
  predict:'Predict which quantities reverse sign with the shaft and which count rolling exposure regardless of direction. Decide how a loaded dwell should enter a revolution-based calculation.',
  context:[
      t('Consider a ball bearing with a basic dynamic load rating C of 12 kN. The supplied positive equivalent loads already include the specified radial and axial load factors. Use the conventional exponent of three and an ideal cumulative rolling-exposure model.'),
      t('Treat rotating intervals as long runs of complete revolutions in either direction. For segment duration t in minutes and signed rotation rate n in rpm, count revolutions by magnitude. Distinguish total elapsed cycle time from total rolling revolutions.',String.raw`N_j=|n_j|t_j,\quad S=\sum_jN_j P_j^3,\quad P_{\rm eq}=(S/\sum N_j)^{1/3},\quad D_{\rm cycle}=\frac{S}{10^6C^3}`),
      t('A stationary segment contributes zero rolling revolutions. A separate static-load and dwell assessment is required. The supplied law omits lubrication, surface damage, short oscillation effects and transient reversals.'),
    ],
  record:{
    title:'Repeated transfer cycle',
    method:'Synthetic duty blocks use constant equivalent load and speed within each row. Assume transitions occupy negligible time and contribute no additional load for this screen. Treat the printed values as exact. Compare one alternative in the report without changing speed or time.',
    columns:['Time (min)', 'Speed (rpm)', 'Load (kN)'],
    rows:[
      [2,900,2],
      [0.5,600,5],
      [1,0,8],
      [1,-1200,2.5],
      [0.5,-600,5],
      [1,300,1.5],
    ]
  },
  tasks:[
    reported(num('How many revolutions contribute to rolling exposure during one full cycle?',
      'Rolling travel per cycle','rev',3900,0.1,
      'Multiply each speed magnitude by its own duration, including the return.',[
      t('The six contributions are 1,800, 300, 0, 1,200, 300 and 300 revolutions.'),
      t('They sum to 3,900 revolutions in six elapsed minutes.'),
    ],'The 8 kN dwell contributes time but has no revolutions in this model.',[
      [900,'The signed total describes position change. Rolling contact also occurs during the reverse segments.']
    ]),'revolutions'),
    num('What constant load over the same rolling revolutions gives the same cumulative rating-life exposure?',
      'Equivalent dynamic load','kN',3.036241,0.002,
      'Weight each cubed load by revolutions, then take the cube root of the weighted mean.',[
      t('The nonzero contributions to S are 14,400, 37,500, 18,750, 37,500 and 1,012.5 in revolution times kN cubed.'),
      t('Their sum is 109,162.5. Divide by 3,900 and take the cube root to get about 3.036 kN.'),
    ],'The two 5 kN intervals together account for about 68.7 percent of S despite only 600 rolling revolutions.',[
      [5,'The two 5 kN runs dominate exposure, but a lower load applies for most revolutions.']
    ]),
    num('How many elapsed operating hours correspond to cumulative model exposure of one? Include the dwell in elapsed time.',
      'Predicted elapsed rating life','h',1582.961,0.2,
      'Calculate the number of repeating cycles first and then multiply by the duration of a cycle in hours.',[
      t('Each cycle uses about 0.00006317 of the modeled basic rating life. Its reciprocal gives approximately 15,829.6 cycles before rounding.'),
      t('A six-minute cycle lasts 0.10 h, giving about 1,582.96 h.'),
    ],'A mean absolute rate of 650 rpm over the whole cycle gives the same time when used with the equivalent load.',[
      [1319.134,'This charges only five minutes per cycle and omits the time spent stationary.']
    ]),
    decide('A proposed fix extends the existing loaded dwell by two minutes without changing any rolling interval. Would a larger rating life in elapsed hours establish improved endurance per transfer?',[
      ['Yes. Extra elapsed hours imply more transfers.','The cycle itself is longer and contains exactly the same rolling exposure.'],
      ['No. The transfer count to rated life stays fixed.','The added stationary time changes the clock and may introduce separate dwell concerns.'],
      ['No. The extra minutes should be counted as reverse revolutions.','There is no relative rotation in the dwell under the stated model.']
    ],1,
      'Use one complete transfer as the unit of service.',[
      t('The rolling sum S and number of cycles to cumulative exposure of one remain unchanged.'),
      t('Eight minutes per transfer would increase the reported elapsed estimate to about 2,110.6 h. The throughput simultaneously falls from ten to 7.5 transfers per hour.'),
    ],'A requirement expressed in transfers operates differently from one expressed in elapsed hours. Check both before revising a production target.'),
  ],
  report:assignment('Compare a load change with a longer dwell',
    'Restore the original six-minute timing. A revised fixture reduces both 5 kN rolling loads to 4 kN. For the stationary state alone, use a separate supplied static equivalent load of 8 kN and static rating of 14 kN. The exercise requires a static rating ratio of at least 2.',
    ['Recalculate the weighted exposure and elapsed rating life.', 'Check the stationary criterion independently.', 'State which design decisions the two simplified models can support.'],[
      t('The two modified intervals contribute 600 times 4 cubed, or 38,400. The revised total is 72,562.5 and predicted rating life is about 2,381.4 h. This clears the stated rolling screen at unchanged throughput.'),
      t('The static rating ratio is 14 divided by 8, or 1.75. The stationary screen fails and would require at least 16 kN static rating at that load under the specified exercise rule.'),
      t('The revised fixture improves the modeled transfer count. It cannot resolve the independent stationary shortfall. Obtain actual dwell, lubrication and transition evidence before any real selection.'),
    ]),
  readings:[
    reading('SKF, bearing size selection based on rating life','https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life','Identify the rating-life exponent and the distinction between revolutions and hours.'),
    reading('SKF, bearing life and load ratings, pages 5–6','https://cdn.skfmediahub.skf.com/api/public/0941f795342272f4/pdf_preview_medium/Engineering_info_pdf_preview_medium.pdf#page=5','Compare the roles of static and dynamic load ratings in bearing selection.'),
  ]
} satisfies Investigation
