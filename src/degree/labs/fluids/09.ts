import drawing from '../../figures/labs/fluids/09'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does matching wave behavior also match drag?',
  question:'A family of geometrically similar floats is towed at matched Froude number. The smallest models give a different scaled force. Can changing viscosity separate a Reynolds-number effect from the size change?',
  predict:'Predict how speed and Reynolds number change if length quadruples while Froude number and liquid properties stay fixed.',
  context:[
      t('Use g = 9.81 m/s² and density 1000 kg/m³ for every synthetic liquid. The listed length L sets every geometric dimension, including immersion. All runs use the same relative roughness. Assume only gravity and viscosity affect the dimensionless resistance at fixed shape.'),
      t('For speed U and kinematic viscosity ν, use the following definitions. The chosen resistance coefficient omits a factor of one half. The numeric viscosity column is in mm²/s, so multiply it by one millionth for m²/s.',String.raw`Fr=\frac{U}{\sqrt{gL}},\qquad Re=\frac{UL}{\nu},\qquad C=\frac{F}{\rho U^2 L^2}`),
      t('The target float has L = 0.64 m, U = 0.80 m/s and ν = 1.00 mm²/s. Use the largest standard-liquid model to estimate resistance only if the last two standard-liquid coefficients differ by at most 2 percent of the larger model’s coefficient. This is an exercise screen for extrapolation.'),
    ],
  record:{
    title:'Resistance at matched Froude number',
    method:'Synthetic forces were generated from a specified coefficient trend with Reynolds number and rounded to 0.00001 N. Other inputs are exact. Establish the trend on runs 1 through 5. Reserve runs 6 and 7, with a more viscous liquid, to test the interpretation.',
    columns:['Run', 'L (m)', 'U (m/s)', 'ν (mm²/s)', 'F (N)'],
    rows:[
      [1,0.04,0.2,1,0.0512],
      [2,0.09,0.3,1,0.5103],
      [3,0.16,0.4,1,2.6624],
      [4,0.25,0.5,1,10],
      [5,0.36,0.6,1,29.62656],
      [6,0.16,0.4,8,3.2768],
      [7,0.36,0.6,8,32.6592],
    ]
  },
  tasks:[
    num('Find the Reynolds number in run 5 divided by that in run 1. Verify that their Froude numbers match.',
      'Reynolds number ratio','',27,0.01,
      'The length ratio is nine and the speed ratio is three. Decide how the ratios enter each group.',[
      t('Run 1 has Reynolds number 0.20 times 0.04 divided by 0.000001 = 8000. Run 5 gives 216000.'),
      t('Their ratio is 27. Both speeds divided by the square root of gL give approximately 0.3193.'),
    ],'At constant viscosity and fixed Froude number, Reynolds number grows as length to the three-halves power.',[
      [9,'This uses only the change in length. Matching gravity effects also changes speed.'],
      [3,'This is the speed ratio. Reynolds number includes length as well.']
    ]),
    num('At L = 0.16 m, how much larger is the coefficient in the more viscous liquid than in the standard liquid? Use the standard liquid as the percentage reference.',
      'Coefficient increase','%',23.076923,0.02,
      'Compare runs 3 and 6. The dynamic scales in their denominators are identical.',[
      t('For both runs the force scale is 1000 times 0.40 squared times 0.16 squared, or 4.096 N.'),
      t('The two coefficients are 0.65 and 0.80. The relative increase is 0.15/0.65 or about 23.08 percent.'),
    ],'Run 6 has Reynolds number 8000 and reproduces the 0.80 coefficient of run 1 at a different physical size. Run 7 similarly matches run 2 at Reynolds number 27000.',[
      [15,'That is the absolute coefficient increase multiplied by 100. Normalize by the original coefficient.'],
      [18.75,'That uses the new value as the reference. Divide the increase by the standard-liquid value.']
    ]),
    num('Use the final two standard-liquid runs to apply the stated screen. If it passes, estimate target force with the run 5 coefficient.',
      'Estimated target resistance','N',166.46144,0.02,
      'Normalize the two forces before comparing them. Restore the force dimensions using the target speed and size.',[
      t('The last two coefficients are 10/15.625 = 0.640 and 29.62656/46.656 = 0.635. Their difference is about 0.79 percent of the latter, within the screen.'),
      t('At the target, 0.635 times 1000 times 0.80 squared times 0.64 squared gives about 166.46 N.'),
    ],'The target Reynolds number is 512000. All standard-liquid tests lie below it. This remains an extrapolation.',[
      [167.77216,'That carries the run 4 coefficient into the extrapolation. Use the largest standard-liquid model after applying the screen.'],
      [209.7152,'This uses the lowest Reynolds number coefficient. The two largest standard-liquid models give smaller values.']
    ]),
    decide('A reviewer wants to report a guaranteed resistance error below 2 percent. Which statement fits the evidence?',[
      ['The screen supports a provisional estimate, with no demonstrated 2 percent error bound.','The repeated Reynolds numbers support the two-group model locally. The target still lies beyond the record.'],
      ['Matched Froude numbers guarantee identical coefficients.','Runs 3 and 6 hold geometry and Froude number fixed but have significantly different resistance coefficients.'],
      ['The trials establish a flat trend at larger scales.','They revisit low Reynolds numbers. They provide no data at the target Reynolds number.']
    ],0,
      'Decide what the two more viscous runs can test and which Reynolds numbers remain unobserved.',[
      t('Agreement between the two largest models only measures the last observed change. It does not constrain an unobserved regime.'),
      t('A more discriminating test would match both dimensionless groups at the target or measure the target directly.'),
    ],'Matching the two groups also depends on the assumed absence of other effects such as surface tension.'),
  ],
  report:assignment('Design a matched test',
    'Keep the largest available model and its Froude-matched speed. The hypothetical facility permits kinematic viscosity from 0.40 to 8.00 mm²/s at unchanged density. Choose a viscosity to match the target and define a 2 percent check relative to the predicted coefficient.',
    ['Find the required viscosity.', 'Convert the coefficient criterion into a force window at model scale.', 'Name a remaining similarity assumption.'],[
      t('At length 0.36 m and speed 0.60 m/s, divide 0.216 m²/s by 512000. The result is 0.421875 mm²/s, just inside the stated range.'),
      t('A coefficient of 0.635 corresponds to 29.62656 N at this size. A 2 percent window spans about 29.0340 to 30.2191 N.'),
      t('Verify matching immersion and surface condition. Even this new test would address only the stated similarity model and the instrument precision.'),
    ]),
  readings:[
    reading('Penn State ME 320, incomplete similarity and free surfaces','https://www.me.psu.edu/cimbala/me320/Lesson_Notes/Fluid_Mechanics_Lesson_07E.pdf#page=3','Examine why simultaneous Froude and Reynolds similarity places a demand on the working liquid.'),
    reading('University of Iowa, dimensional analysis and similitude','https://stern.lab.uiowa.edu/sites/stern.lab.uiowa.edu/files/2024-09/Chapter7.pdf#page=16','Trace how dimensional analysis selects the resistance scale before a model result is transferred.'),
  ]
} satisfies Investigation
