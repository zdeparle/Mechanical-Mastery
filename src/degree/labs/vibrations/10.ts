import drawing from '../../figures/labs/vibrations/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a quiet center sensor rule out vibration?',
  question:'A three-station carriage has one displacement sensor at its center. A proposed acceptance test uses this sensor to check two oscillation modes. Is that test observable?',
  predict:'Imagine the two outer masses moving by equal amounts in opposite directions. Predict the center reading and the response of a sensor that reports the difference between the two ends.',
  context:[
      t('Three equal point masses of 0.50 kg move along parallel axes. Retain two independently identified undamped modes. Their displacement vectors from left to right are (1, 1, 1) at 5 Hz and (1, 0, −1) at 10 Hz. The coordinates q and p multiply those vectors respectively.'),
      t('Use the end sensors to reconstruct both modal coordinates. The center reading is independent evidence for the assumed two-mode description.',String.raw`x_L=q+p,\quad x_C=q,\quad x_R=q-p,\quad q=(x_L+x_R)/2,\quad p=(x_L-x_R)/2`),
      t('For a mode shape φ with diagonal physical mass matrix M, its generalized mass is the sum of the physical masses times the squared shape components. At a modal turning point energy is one half of generalized mass times angular frequency squared times modal amplitude squared.'),
    ],
  record:{
    title:'Synchronized station displacements',
    method:'Synthetic free motion was sampled at 60 Hz and rounded to 0.001 mm. The two modal coordinates reach simultaneous extrema at sample 3. Use samples 0 through 6 for the mode reconstruction. Reserve center readings at 7 and 8 for model checks. Treat the printed positions as exact for the tolerance comparison.',
    columns:['Sample ID', 'Left (mm)', 'Center (mm)', 'Right (mm)'],
    rows:[
      [0,2,0,-2],
      [1,3,2,1],
      [2,2.464,3.464,4.464],
      [3,2,4,6],
      [4,2.464,3.464,4.464],
      [5,3,2,1],
      [6,2,0,-2],
      [7,-1,-2,-3],
      [8,-4.464,-3.164,-2.464],
    ]
  },
  tasks:[
    num('From the two end readings at sample zero, determine signed p and compare with the center observation.',
      'Antisymmetric coordinate','mm',2,0.001,
      'Take left minus right before dividing by two.',[
      t('The end difference is positive 4 mm while their sum is zero.'),
      t('Dividing by two gives p of +2 mm and q of zero. The center sees only q and reads zero at this instant.'),
    ],'A center-only test cannot distinguish this configuration from a carriage at rest by displacement alone.',[
      [4,'The full end difference contains two copies of this modal coordinate.']
    ]),
    num('At sample 3 calculate the 10 Hz mode’s energy using the given turning-point condition.',
      'Antisymmetric modal energy','mJ',7.89568,0.01,
      'The generalized mass includes both moving ends, each with a unit-magnitude component.',[
      t('The coordinate p is half of 2 minus 6, or −2 mm. Its velocity vanishes by the specified extremum condition.'),
      t('The generalized mass is 1.00 kg. With angular frequency 20π rad/s and amplitude 0.002 m, energy is about 0.007896 J, or 7.896 mJ.'),
    ],'The center mass contributes zero to this generalized mass because the shape component there is zero.',[
      [3.94784,'This counts one moving end and omits the other.']
    ]),
    num('Using only the end readings at samples 7 and 8, predict the center and find the larger absolute discrepancy.',
      'Largest withheld center discrepancy','mm',0.3,0.002,
      'Take the two end means separately for each held-out time.',[
      t('The end mean is −2 mm at sample 7, exactly matching the center reading.'),
      t('At sample 8 it is −3.464 mm. The actual center reads −3.164 mm, giving a +0.300 mm discrepancy.'),
    ],'Nearest-micrometer rounding could change a center-minus-mean comparison by at most 0.001 mm.',[
      [0.15,'This averages the two residual magnitudes. Acceptance uses the larger one.']
    ]),
    decide('The maximum permitted withheld discrepancy is 0.050 mm. Which conclusion is supported?',[
      ['Ignore the last discrepancy because the antisymmetric mode is invisible at the center.','The end mean cancels that mode too. Its presence cannot explain the discrepancy.'],
      ['Withhold the fit on the last center discrepancy.','One withheld residual exceeds the criterion. The cause is not uniquely identified.'],
      ['Increase the inferred 10 Hz amplitude until the center matches.','No amplitude of a zero center component contributes to the center prediction.']
    ],1,
      'Separate a mode that the center sensor cannot see from a failure of the relation between all three sensors.',[
      t('The two-mode geometry imposes an exact relation at every instant, independent of phase or amplitude.'),
      t('The last residual exceeds the limit by 0.250 mm. Check synchronization and sensor calibration before assigning a third deformation mode.'),
    ],'Even perfect agreement of all three readings would still leave a single center sensor blind to the antisymmetric motion.'),
  ],
  report:assignment('Choose a two-channel monitoring pair',
    'Compare retaining both end sensors with retaining the center and one end. Assume either sensor can carry an independent absolute error of 0.010 mm. Use the two-mode geometry for the design comparison only.',
    ['Recover q and p from each proposed pair.', 'Bound the worst-case error in p for each.', 'Calculate the energy fraction missed by observing only the symmetric mode at sample 3.'],[
      t('Both ends give p as half their difference with a worst-case error of 0.010 mm. Center and left give q from center and p from left minus center with error up to 0.020 mm.'),
      t('At sample 3 the symmetric coordinate is 4 mm. Its generalized mass is 1.5 kg and its energy is about 11.844 mJ. The antisymmetric share is 7.896 divided by 19.740, or 40 percent.'),
      t('Both end channels give the tighter bound for p. Keeping the center as a third channel during validation supplies the consistency check that detected the final discrepancy.'),
    ]),
  readings:[
    reading('Duke CEE 541, real vibration modes','https://people.duke.edu/~hpgavin/StructuralDynamics/RealModes.pdf','Check how mode-shape normalization changes generalized mass and coordinate amplitude.'),
    reading('MIT 2.003SC, vibration analysis by mode superposition','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-analysis-by-mode-superposition/','Relate a sensor location to the modal contributions in a displacement history.'),
  ]
} satisfies Investigation
