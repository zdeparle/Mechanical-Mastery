import drawing from '../../figures/labs/heat/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did clamping improve the pad or its interfaces?',
  question:'A thermal pad shows a smaller temperature drop under a tighter clamp. Does the evidence support changing its bulk conductivity in the design model?',
  predict:'Predict how a thickness sweep could separate a resistance that grows with material thickness from a pair of contact resistances that remain approximately fixed.',
  context:[
      t('A flat pad spans 0.0025 m² between two metal blocks. Use its measured compressed thickness L. The positive temperature drop is measured between the facing metal surfaces, so both pad contacts are inside the measured path. Assume steady one-dimensional conduction and uniform surface temperatures.'),
      t('The heater supplies power P. An independent guard records power B escaping without crossing the pad. Subtract that bypass before calculating the thermal resistance. At a fixed clamp condition, assume the sum of the two contact resistances remains independent of thickness.',String.raw`R_{\rm path}=\frac{\Delta T}{P-B}=R_{\rm contacts}+\frac{L}{kA}`),
      t('Treat the conductivity k as constant within each thickness sweep. Estimate it separately for the two clamp conditions before deciding whether to share one value.'),
    ],
  record:{
    title:'Thickness sweeps with a guarded heater',
    method:'Synthetic temperature drops were calculated from series resistances and varied bypass loads. Heat rates and thicknesses are exact inputs. Drops are rounded to 0.01 K. Use the 1 and 4 mm specimens to fit each line. Reserve the 2 mm specimens and final 3 mm specimen.',
    columns:['Clamp', 'L (mm)', 'Heater (W)', 'Bypass (W)', 'Drop (K)'],
    rows:[
      [1,1,4.5,0.5,4],
      [1,2,5.3,0.3,6],
      [1,4,6.6,0.6,9.6],
      [2,1,6.4,0.4,3.6],
      [2,2,5.8,0.8,4],
      [2,4,4.5,0.5,4.8],
      [2,3,8.6,0.6,8],
    ]
  },
  tasks:[
    num('From the 1 and 4 mm specimens at clamp 1, estimate the bulk conductivity.',
      'Bulk conductivity','W/(m·K)',2,0.005,
      'Compute two resistances before taking a slope. Use the thickness difference in meters.',[
      t('At 1 mm the corrected heat rate is 4 W and the drop is 4 K, giving 1.00 K/W. At 4 mm the corresponding ratio is 9.6/6 = 1.60 K/W.'),
      t('The resistance change is 0.60 K/W over 0.003 m. The conductivity is 0.003 divided by (0.0025 times 0.60), or 2.00 W/(m·K).'),
    ],'Extrapolating to zero pad thickness leaves 0.80 K/W in the two interfaces together.',[
      [5,'This inverts the resistance slope in K/W per millimeter. Include the thickness conversion and test area.'],
      [1,'This assigns the entire 4 mm path resistance to the pad material. The interfaces also contribute.']
    ]),
    num('Repeat the analysis for clamp 2. How much did the combined contact resistance fall?',
      'Reduction in combined contact resistance','K/W',0.4,0.002,
      'The two fitted intercepts represent everything that persists when the thickness term is extrapolated to zero.',[
      t('At clamp 2 the 1 and 4 mm resistances are 3.6/6 = 0.60 K/W and 4.8/4 = 1.20 K/W.'),
      t('The slope remains 0.20 K/W per millimeter. The new intercept is 0.40 K/W, giving a reduction of 0.40 K/W from clamp 1.'),
    ],'The withheld 2 mm resistances are 6/5 = 1.20 K/W and 4/5 = 0.80 K/W. Both lie on the fitted lines.',[
      [0.2,'This halves the combined change. Equal sharing between faces has not been established.'],
      [0.6,'That is the path resistance of the thinnest specimen at clamp 2. Its bulk term is still present.']
    ]),
    num('Without fitting the final specimen, predict its temperature drop at the reported heater and bypass powers.',
      'Predicted metal-to-metal drop','ΔK',8,0.01,
      'Use the tighter clamp’s intercept and the measured 3 mm thickness. Multiply the resulting resistance by only the heat crossing the pad.',[
      t('At clamp 2 the total resistance is 0.40 + 3 times 0.20 = 1.00 K/W.'),
      t('The 8.60 W heater sends 8.00 W through the pad, giving a predicted drop of 8.00 K.'),
    ],'The recorded value agrees. The bulk accounts for 4.80 K and the two interfaces together account for 3.20 K.',[
      [8.6,'This sends all electrical power through the pad. The guard records a separate bypass.'],
      [4.8,'This gives the drop inside the material. The metal surfaces also enclose both contacts.']
    ]),
    decide('Retain one conductivity if both slopes agree within 2 percent and each withheld drop agrees within 0.10 K. Which conclusion can these measurements establish under that rule?',[
      ['A common conductivity fits with a different total contact resistance at each clamp setting.','The slopes agree and all three predictions match at displayed precision.'],
      ['The second clamp increases bulk conductivity at unchanged total contact resistance.','The resistance decrease persists across thicknesses instead of growing in proportion to thickness.'],
      ['The full resistance decrease occurs at the hot interface alone.','Only the sum of the two interface drops was observed. Their individual changes remain undetermined.']
    ],0,
      'A common slope permits different intercepts. Check whether changing just the slope would reproduce the data.',[
      t('The decrease in path resistance is 0.40 K/W at each shared thickness. This supports a change in the thickness-independent contribution.'),
      t('The experiment does not prove that each interface improved. Measuring a pad-side surface temperature would help distinguish them.'),
    ],'The fitted lines are local to these clamp states, thicknesses and thermal conditions.'),
  ],
  report:assignment('Choose a thickness with an adverse contact change',
    'For clamp 2, allow the combined interface resistance to rise by 0.10 K/W during assembly. The pad carries 6.50 W and the total allowed drop is 7.30 K. Choose the thickest of 2, 3 and 4 mm that meets the limit.',
    ['Find the continuous maximum thickness.', 'Check the selected and next thicker stock sizes.', 'State one reason the contact allowance needs independent evidence.'],[
      t('The allowed path resistance is 7.30/6.50 = 1.1231 K/W. After reserving 0.50 K/W for the two contacts, the bulk may use about 0.6231 K/W or 3.115 mm.'),
      t('At 3 mm the adverse drop is 6.50 times 1.10 = 7.15 K. At 4 mm it is 8.45 K. Choose 3 mm for this model.'),
      t('The sweep contains no repeated assembly data. Check clamp load, surface finish and contact repeatability before treating the added 0.10 K/W as a physical bound.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 16.4 Thermal Resistance Circuits','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node118.html','Follow the addition of temperature drops along a common heat-flow path.'),
    reading('MIT Unified Engineering · 16.5 Quasi-One-Dimensional Heat Flow','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node119.html','Examine the conditions for using a single through-thickness heat rate across a section.'),
  ]
} satisfies Investigation
