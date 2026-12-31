import drawing from '../../figures/labs/heat/12'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is the exchanger fouled or is cold flow bypassing the core?',
  question:'An exchanger appears to lose conductance when a bypass valve moves. Can the hot stream and two cold outlet measurements distinguish a change in the core from a change in mixing?',
  predict:'Predict how blending unheated bypass liquid into the cold outlet changes the apparent temperature difference at the hot inlet end. Would that difference still belong in the core calculation?',
  context:[
      t('Each run is steady. The hot stream has a heat capacity rate of 2.00 kW/K. The total cold stream has a capacity rate of 3.00 kW/K. A fraction b bypasses the counterflow core at the cold inlet temperature. Both cold branches then mix completely. Assume constant specific heats and no heat loss or work.'),
      t('The core outlet thermometer reads the heated branch just before mixing. Use the total cold capacity rate only with the mixed temperature. The hot stream passes entirely through the core.',String.raw`\dot Q=C_h(T_{h,i}-T_{h,o})=C_c(T_{\rm mix}-T_{c,i}),\qquad 1-b=\frac{T_{\rm mix}-T_{c,i}}{T_{\rm core}-T_{c,i}}`),
      t('Use the actual opposing temperatures at each end. Set D₁ to hot inlet minus cold core outlet and D₂ to hot outlet minus cold inlet. When the two positive differences coincide, their logarithmic mean equals that common difference.',String.raw`D_{\rm lm}=\frac{D_1-D_2}{\ln(D_1/D_2)},\qquad UA=\frac{\dot Q}{D_{\rm lm}}`),
    ],
  record:{
    title:'Two valve settings and a final isolation check',
    method:'Synthetic steady runs were generated with a counterflow energy balance and a separate cold bypass. Temperatures are rounded to 0.001 °C. Capacity rates are exact. Runs 1 through 3 share one setting, runs 4 and 5 a second. Reserve run 6 with the bypass isolated.',
    columns:['Run', 'Hot in (°C)', 'Hot out (°C)', 'Cold in (°C)', 'Core out (°C)', 'Mix (°C)'],
    rows:[
      [1,100,52,20,68,52],
      [2,110,62,30,78,62],
      [3,100,49,15,66,49],
      [4,95,57.104,25,75.528,50.264],
      [5,110,58.57,15,83.574,49.287],
      [6,100,47.154,20,55.231,55.231],
    ]
  },
  tasks:[
    num('Calculate the cold bypass fraction in each of the first three runs. Report their mean as a fraction.',
      'Mean bypass fraction','',0.33333333,0.0006,
      'First recover the fraction that passed through the core by comparing the mixed and unmixed temperature rises.',[
      t('In runs 1 and 2 the mixed outlet rises by 32 K while the heated branch rises by 48 K. The fraction through the core is 32/48.'),
      t('Run 3 gives 34/51, the same two thirds. The mean bypass fraction is therefore one third.'),
    ],'The heated branch carries 2.00 kW/K, equal to the hot capacity rate. Equal temperature changes across the core are consistent with the balance.',[
      [0.666667,'This is the fraction heated by the core. The remaining fraction bypassed it.'],
      [0,'Equal hot and mixed outlet temperatures do not imply that the cold liquid all followed one path.']
    ]),
    num('Using run 1, deliberately substitute the mixed outlet for the heated branch outlet. What apparent conductance would an analyst infer? Check run 2.',
      'Apparent conductance','kW/K',2.43279065,0.001,
      'Keep the correct duty. Change only the temperature used at the hot inlet end.',[
      t('The duty is 2 times (100 − 52) = 96 kW. With the mixed outlet, the apparent end differences are 48 K and 32 K.'),
      t('The logarithmic mean is 16 divided by the logarithm of 1.5, about 39.46 K. This implies about 2.433 kW/K. Run 2 has the same temperature differences and duty.'),
    ],'The true core differences are both 32 K, implying 3.00 kW/K. Downstream mixing can create an apparent conductance loss even when the energy ledger closes.',[
      [3,'This is the conductance using the true core outlets. The question asks for the misleading result from the mixed outlet.'],
      [2.4,'That uses the arithmetic average of the two differences. Use the logarithmic mean.']
    ]),
    num('Use the hot-side duties and the correct terminal temperatures in runs 4 and 5. What is their mean core conductance?',
      'Second-setting conductance','kW/K',3.00001236,0.002,
      'The heated branch and the hot stream now have different capacity rates. Compute each logarithmic mean separately.',[
      t('Run 4 gives 75.792 kW with end differences of 19.472 and 32.104 K. Run 5 gives 102.860 kW with differences of 26.426 and 43.570 K.'),
      t('Their logarithmic mean differences are about 25.264 and 34.287 K. Dividing each duty by its own mean gives about 3.000 kW/K in both cases.'),
    ],'The mixed rises are half the core rises in these runs. The valve has increased bypass from one third to one half.',[
      [1.99078,'That estimate again substitutes the mixed outlet for the heated branch outlet.'],
      [2.939033,'Averaging the terminal differences arithmetically overstates the driving temperature here. Use their logarithmic mean before dividing the duty.']
    ]),
    decide('Flag a core change if a setting differs by more than 3 percent from the isolated run’s core conductance. Reject a run first if hot and total cold duties differ by more than 0.01 kW. What does this screen show?',[
      ['Flag the second setting because its apparent conductance falls below 2 kW/K.','That estimate uses a temperature measured beyond the core. The terminal difference is incorrect.'],
      ['Reject the isolated record because the cold outlet is warmer than the hot outlet.','Those outlets lie at opposite ends of a counterflow unit. The two local end differences stay positive.'],
      ['Retain a common core conductance for the observed settings.','All duties balance to the stated tolerance and the three core estimates agree closely.']
    ],2,
      'Check the heat ledger separately from the conductance estimate. Use run 6 only after fitting both settings.',[
      t('Run 6 has hot duty 105.692 kW and cold duty 105.693 kW. Its terminal differences of 44.769 and 27.154 K give about 3.000 kW/K.'),
      t('All six duty discrepancies are at most 0.001 kW. The corrected conductances clear the 3 percent comparison.'),
    ],'The record is consistent with a bypass change. It cannot exclude additional effects that happen to leave the fitted conductance unchanged.'),
  ],
  report:assignment('Can the bypass close the duty gap?',
    'The process requires 102 kW of heat recovery at hot and cold inlets of 100 and 20 °C. Compare only runs with matching inlets and total capacity rates. Decide whether the isolated configuration meets the duty and what else should be measured.',
    ['Find the initial deficit.', 'Compute the gain and final margin with the bypass isolated.', 'Identify an additional operating constraint outside the thermal balance.'],[
      t('Run 1 delivers 96.000 kW, a 6.000 kW deficit. Other inlet pairs cannot be used as direct comparisons.'),
      t('Run 6 delivers 105.692 kW on the hot side. The gain is 9.692 kW and the resulting margin is 3.692 kW.'),
      t('The isolated core carries 3.00 kW/K of cold flow capacity instead of 2.00 kW/K. Verify the corresponding pressure drop and pump power before recommending the operating change.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 18.5 Heat Exchangers','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html','Pair temperatures at the same physical end of a counterflow exchanger and examine the logarithmic mean.'),
    reading('UC Santa Barbara · Heat exchanger theory','https://sites.chemengr.ucsb.edu/~ceweb/courses/che120b/pdf/sec13-heat-exch-theory.pdf','Compare the capacity rates in a two-stream energy balance with the conductance linking the streams.'),
  ]
} satisfies Investigation
