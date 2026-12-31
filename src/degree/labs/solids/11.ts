import drawing from '../../figures/labs/solids/11'
import {reported} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can four directional readings come from one strain tensor?',
  question:'A four-grid rosette adds a second diagonal as a check on a three-grid calculation. When should its principal-strain output be withheld?',
  predict:'Rotate two perpendicular material lines together. Predict whether the sum of their normal strains should depend on their common orientation in a uniform strain field.',
  context:[
      t('The idealized grids share one point and measure small normal strain at 0, 45, 90 and 135 degrees counterclockwise from x. Assume a uniform in-plane field. Use engineering shear strain γ, equal to twice the off-diagonal tensor component.'),
      t('For a consistent record the perpendicular pairs must have equal sums. The diagonal difference gives signed engineering shear. Compute the maximum principal strain from the mean normal strain and the radius of the transformation circle.',String.raw`e_0+e_{90}=e_{45}+e_{135},\quad \gamma=e_{45}-e_{135},\quad e_1=\frac{e_0+e_{90}+\sqrt{(e_0-e_{90})^2+\gamma^2}}{2}`),
    ],
  record:{
    title:'Redundant rosette on a loaded panel',
    method:'Synthetic readings in microstrain follow proportional loading at the first five levels. Two withheld higher-load records test consistency and may contain a channel discrepancy. Use displayed values as centers. In the final decision allow independent hard errors of ±2 με per reading.',
    columns:['Load (kN)', '0° (με)', '45° (με)', '90° (με)', '135° (με)'],
    rows:[
      [0,0,0,0,0],
      [1,40,45,-10,-15],
      [2,80,90,-20,-30],
      [3,120,135,-30,-45],
      [4,160,180,-40,-60],
      [5,200,245,-50,-75],
      [6,240,294,-60,-90],
    ]
  },
  tasks:[
    reported(num('Use the two diagonal readings at 4 kN to estimate signed engineering shear and verify closure against the axial grids.',
      'Engineering shear at 4 kN','με',240,0.1,
      'Subtract the 135 degree result from the 45 degree result, keeping the negative sign on a contraction.',[
      t('The two diagonal readings sum to 120 με, equal to the sum of the 0 and 90 degree readings.'),
      t('Their difference is 180 minus negative 60, giving +240 με.'),
    ],'The alternative expression twice the 45 degree reading minus the two axial readings also gives 240 με.',[
      [120,'Half the diagonal difference is the tensor shear component. The exercise asks for engineering shear.']
    ]),'length ratio'),
    reported(num('Calculate the larger in-plane principal strain at 4 kN.',
      'Maximum principal strain','με',216.205,0.02,
      'Use half of the engineering shear as the shear coordinate of the strain circle.',[
      t('The normal-strain average is 60 με. The half difference is 100 με and the tensor shear is 120 με.'),
      t('The radius is about 156.205 με. Adding the center gives 216.205 με.'),
    ],'The smaller principal strain is about −96.205 με. The two sum to the invariant 120 με.',[
      [156.205,'This is the strain-circle radius before adding the average normal strain.']
    ]),'length ratio'),
    reported(num('For both withheld rows compute the diagonal sum minus the axial sum. What is the larger signed result?',
      'Largest diagonal excess','με',24,0.1,
      'Evaluate both sums without a prior correction to any grid.',[
      t('The 5 kN row gives 245 minus 75 minus 200 plus 50, or 20 με.'),
      t('At 6 kN the diagonal sum is 204 με and the axial sum is 180 με. The larger excess is 24 με.'),
    ],'For the five calibration rows the same residual is exactly zero at displayed precision.',[
      [20,'That is the discrepancy at 5 kN. Include the last row.']
    ]),'length ratio'),
    decide('Do the two high-load records admit a common strain tensor at each load under the stated per-grid error limits?',[
      ['No, both loads exceed the closure allowance.','The complete 8 με allowance cannot explain either 20 or 24 με.'],
      ['Yes, four readings suffice for three unknowns.','A redundant equation adds an independent check and can be inconsistent with the other three.'],
      ['No, both readings identify a fault in the 45° grid.','A local gradient, a misaligned grid or another channel error could also violate closure.']
    ],0,
      'The closure residual contains four signed terms, each with unit magnitude coefficient.',[
      t('The largest healthy closure residual due solely to the four reading errors is 4 times 2 με, or 8 με.'),
      t('Both withheld rows violate that bound. Suppress an unconditional principal-strain claim for those rows until the cause is resolved.'),
    ],'A proportional extrapolation can identify an unusual channel under an extra assumption. Closure by itself cannot identify which reading to change.'),
  ],
  report:assignment('Prepare a redundant-channel diagnostic',
    'Assume proportional behavior through 4 kN for a provisional extrapolation. Compare predictions at both higher levels and specify a test for the apparent channel discrepancy.',
    ['Give the predicted 45 degree readings at 5 and 6 kN and their residuals.', 'Recover shear twice at 6 kN, using each diagonal with the two axes separately.', 'State what independent evidence could distinguish a measurement fault from strain variation across the grid area.'],[
      t('The low-load 45 degree slope is 45 με per kN. Predictions are 225 and 270 με. Recorded differences are +20 and +24 με. The other three channels continue their original proportional slopes.'),
      t('At 6 kN the 45 degree reconstruction gives 2 times 294 minus 180, or 408 με. The 135 degree reconstruction gives 180 minus twice negative 90, or 360 με.'),
      t('The 48 με split equals twice the closure residual. Compare independent nearby strain measurements with an electrical channel substitution in a controlled test. Retain both high-load records as failed model checks.'),
    ]),
  readings:[
    reading('MIT 2.001, stress and strain transformations','https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec16/','Compare tensor shear with engineering shear in the strain transformation.'),
    reading('UC Davis ENG 104, stress and strain formulas','https://sokocalo.engr.ucdavis.edu/~jeremic/Classes/ENG104/Key_formulas_stress_and_strain.pdf','Follow the invariance of the normal-strain sum under rotation.'),
  ]
} satisfies Investigation
