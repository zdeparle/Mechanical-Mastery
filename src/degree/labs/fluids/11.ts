import drawing from '../../figures/labs/fluids/11'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'How much pressure loss belongs to the fitting?',
  question:'Pressure taps on either side of a pipe fitting give different loss estimates depending on which pair is used. Can a straight-pipe correction explain the difference well enough to predict the next flow?',
  predict:'Predict how the apparent loss between two distant taps changes as the taps move farther from a fixed fitting. What can a no-flow reading remove?',
  context:[
      t('Water of density 1000 kg/m³ flows in the positive station direction through a constant 40 mm bore. The fitting is at station zero. Each tap has a fixed elevation and possible fixed sensor offset. Subtract that tap’s no-flow pressure from its flowing pressure to remove both effects up to a common constant.'),
      t('Assume equal mean speed and kinetic energy correction at fully developed stations. Use only the straight spans from −3 to −1 m and +1 to +3 m to fit corrected pressure gradients. Allow disturbed static pressure within one meter of the fitting. Extend both fitted lines to station zero.'),
      t('The positive loss per unit length G comes from the negative of each fitted slope. The local pressure loss is the upstream intercept minus the downstream intercept. Use Darcy friction factor f and fitting coefficient K on the same pipe speed U.',String.raw`G=f\frac{\rho U^2}{2D},\qquad \Delta p_{\rm local}=K\frac{\rho U^2}{2}`),
    ],
  record:{
    title:'Pressure along a single flow path',
    method:'Synthetic tap readings combine static head and fixed offsets with two linear far-field loss profiles, local jumps and near-field disturbances. Coordinates and speeds are exact. Use the tabulated pressures to 0.0001 kPa. Fit at 2 m/s first and reserve 3 m/s for transfer.',
    columns:['Station (m)', 'Still (kPa)', '2 m/s (kPa)', '3 m/s (kPa)'],
    rows:[
      [-3,80,93.6,100.75],
      [-2,82,94.4,100.5],
      [-1,79,90.2,95.25],
      [-0.25,81.5,91.2,94.8625],
      [0.25,83,86.1,81.2875],
      [1,78,81.6,77.6],
      [2,75,77.4,72.35],
      [3,77,78.2,72.1],
    ]
  },
  tasks:[
    num('At 2 m/s, find the Darcy factor implied by the corrected gradients on the two straight spans.',
      'Darcy factor','',0.024,0.0001,
      'Form one pressure difference per tap before taking a spatial slope. Use consistent pressure units for the gradient and dynamic pressure.',[
      t('Corrected upstream pressures are 13.6, 12.4 and 11.2 kPa. Downstream they are 3.6, 2.4 and 1.2 kPa.'),
      t('Both gradients give a positive loss of 1.2 kPa per meter. Multiply by 0.040 m and divide by 2.0 kPa to obtain f = 0.024.'),
    ],'The separate slopes agree despite nonmonotonic raw readings. The hydrostatic and offset contributions matter at this scale.',[
      [0.006,'This is one quarter of the requested factor. The exercise uses the Darcy convention.'],
      [0.012,'The dynamic pressure includes the factor one half. At 2 m/s it is 2 kPa.']
    ]),
    num('At 2 m/s, what fitting coefficient follows from the two fitted intercepts?',
      'Local coefficient','',2.6,0.005,
      'Extrapolate each straight span toward station zero, keeping the slope negative on both sides.',[
      t('At station zero the upstream continuation gives 10.0 kPa and the downstream continuation gives 4.8 kPa.'),
      t('The inferred jump is 5.2 kPa. Dividing by the 2.0 kPa dynamic pressure gives K = 2.60.'),
    ],'The corrected pressure drop from −3 to +3 m is 12.4 kPa. Subtracting six meters of straight loss leaves the same 5.2 kPa.',[
      [3.8,'The taps at −1 and +1 m include two meters of straight-pipe loss in addition to the fitting.'],
      [3.3,'The nearest two corrected taps are inside the disturbed region. Their difference is not the extrapolated jump.']
    ]),
    num('What is the actual corrected loss in the reserved 3 m/s column from −3 to +3 m? Compare it to the forecast obtained by keeping both fitted coefficients fixed.',
      'High-speed loss','kPa',25.65,0.005,
      'The two endpoint elevations have different static readings. Remove their difference before testing the speed scaling.',[
      t('The two corrected endpoint values are 100.75 − 80 = 20.75 kPa and 72.1 − 77 = −4.90 kPa. The loss is 25.65 kPa.'),
      t('Fixed coefficients would scale the 12.4 kPa drop by (3/2) squared, predicting 27.90 kPa.'),
    ],'The negative downstream corrected value is a change from a still-water reading. It does not imply negative absolute pressure.',[
      [28.65,'This is the raw endpoint difference. It includes 3 kPa of static and offset difference.'],
      [27.9,'This is the fixed-coefficient prediction. Inspect the high-speed data independently.']
    ]),
    decide('A 26 kPa pressure budget applies to the full span at 3 m/s. A transferred prediction must also be within 1 kPa of the reserved loss. How should the analyst proceed?',[
      ['Reject the operating point because the measured loss is 28.65 kPa.','This retains the static pressure difference. The corrected loss is below the budget.'],
      ['Accept the measured point and reject the transferred model.','The 0.35 kPa pressure margin is small, while the fixed-coefficient prediction misses by 2.25 kPa.'],
      ['Accept both fitted coefficients because both speed columns contain straight pressure profiles.','Two straight gradients can have different dimensionless friction factors.']
    ],1,
      'Apply the pressure budget to the corrected data and the model tolerance to the absolute prediction error.',[
      t('The higher-speed straight loss is 2.25 kPa per meter. With dynamic pressure 4.50 kPa this implies a Darcy factor of 0.020.'),
      t('The fitted intercepts are 14.00 and 1.85 kPa. The local coefficient is 12.15/4.50 = 2.70. Both fitted coefficients changed.'),
    ],'A rise in the local coefficient can occur alongside a decrease in total scaled loss. Total pressure difference alone would not reveal both contributions.'),
  ],
  report:assignment('Allocate the prediction discrepancy',
    'At 3 m/s separate the error from retaining each low-speed coefficient. Compute the maximum acceptable fitting coefficient if the higher-speed straight-pipe gradient is retained.',
    ['Report predicted minus observed straight and local losses separately.', 'Recover the total forecast error.', 'Convert the 26 kPa budget to a fitting coefficient allowance.'],[
      t('The low-speed Darcy factor predicts 0.024 times 6/0.040 times 4.50 = 16.20 kPa. The actual straight loss is 13.50 kPa, an overprediction of 2.70 kPa.'),
      t('The retained fitting coefficient predicts 2.60 times 4.50 = 11.70 kPa. The fitted jump is 12.15 kPa, so this term contributes −0.45 kPa of error. Together the errors give +2.25 kPa.'),
      t('After 13.50 kPa of straight loss the remaining budget is 12.50 kPa. The coefficient must satisfy K ≤ 12.50/4.50 = 25/9. At three decimal places, 2.777 fits. Rounding up to 2.778 gives 26.001 kPa and exceeds the budget. Verify this margin over additional flow rates before using it outside the recorded point.'),
    ]),
  readings:[
    reading('Purdue ME 309 · Pipe Flows · Major and Minor Head Losses, The Moody Plot, and Shaft Head','https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf','Review how distributed friction and a local loss share a velocity basis in the mechanical energy balance.'),
  ]
} satisfies Investigation
