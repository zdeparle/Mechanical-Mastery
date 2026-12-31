import drawing from '../../figures/labs/dynamics/12'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'What survives when both rotor and steering directions reverse?',
  question:'A torque sensor reports asymmetric values in a rotor steering test. Can direction reversals separate the gyroscopic term from a constant bias and two direction-dependent parasitic terms?',
  predict:'Write the signs of a product of two signed rates for the four possible direction combinations. Predict which averages cancel a contribution that depends on only one sign.',
  context:[
      t('A symmetric rotor spins at signed rate ω about x while its axis is steered at constant signed rate Ω about z. At the observation instant the axes are perpendicular. Take the measured moment as applied to the rotor about positive y. In the ideal steady model the spin angular momentum is Jω along x.'),
      t('The cross product of steering rate with spin momentum points along y for two positive rates. In one complete set of four reversals allow a constant moment b, a contribution a changing with spin sign s and a contribution c changing with steering sign t.',String.raw`M_{st}=b+as+ct+Jst|\omega\Omega|,\qquad s,t\in\{-1,+1\}`),
      t('Multiplying each observation by the product st before averaging isolates the term odd in each rate separately. Other mechanisms with that same reversal pattern would also survive this test.'),
    ],
  record:{
    title:'Signed moments in two reversal blocks',
    method:'Synthetic steady moments combine four sign patterns, with a possible amplitude discrepancy in the second block. Treat rates and reported moments as exact for the fit. Use the first four observations for identification and reserve the last four for checking.',
    columns:['Spin (rad/s)', 'Steer (rad/s)', 'My (N·m)'],
    rows:[
      [100,2,2.04],
      [100,-2,-1.4],
      [-100,2,-1.32],
      [-100,-2,1.64],
      [150,1.5,2.42],
      [150,-1.5,-1.78],
      [-150,1.5,-1.7],
      [-150,-1.5,2.02],
    ]
  },
  tasks:[
    num('Find the direction-independent contribution in the first reversal block.',
      'Constant bias','N·m',0.24,0.001,
      'Every sign pattern other than the constant has as many positive as negative entries.',[
      t('The four moments sum to 2.04 minus 1.40 minus 1.32 plus 1.64, or 0.96 N·m.'),
      t('The average is positive 0.24 N·m. Both single-sign terms and the product term cancel.'),
    ],'Averaging the second complete block also gives 0.24 N·m even though the signal magnitudes change.',[
      [1.84,'Averaging only the two same-sign rate combinations leaves the product term intact.']
    ]),
    num('Estimate J from the product-weighted mean in the first block.',
      'Polar inertia','kg·m²',0.008,0.00001,
      'Keep moments from equal direction signs and subtract moments from opposite signs, then average over all four.',[
      t('The product-weighted sum is 2.04 plus 1.40 plus 1.32 plus 1.64, or 6.40 N·m.'),
      t('The mean is 1.60 N·m. Dividing by the rate product magnitude of 200 per second squared gives 0.008 kg·m².'),
    ],'A test with either rate equal to zero would remove this signal and could not identify inertia by this ratio.',[
      [0.0102,'One positive reading includes all three parasitic terms.']
    ]),
    num('Calculate the product-weighted mean in the second block minus the first model’s prediction for the new rate magnitudes.',
      'Withheld product-term residual','N·m',0.18,0.002,
      'The second block changes both rates. Use their new product before subtracting.',[
      t('The second weighted mean is 7.92 divided by four, or 1.98 N·m.'),
      t('The fitted inertia predicts 0.008 times 225, or 1.80 N·m. The residual is +0.18 N·m.'),
    ],'Treating this block alone as an inertia measurement would return 0.0088 kg·m², 10 percent larger.',[
      [0.38,'The raw change includes the expected effect of increasing the rate product from 200 to 225.']
    ]),
    decide('A validation rule limits the product-term residual to 0.05 N·m. Which conclusion is justified?',[
      ['Adjust only the constant sensor zero.','A common zero cancels from the weighted mean in either block.'],
      ['Conclude that a rigid rotor’s true inertia increased by 10 percent.','A rate calibration error or another term with the same symmetry could alter the apparent inertia.'],
      ['The second condition fails the constant-coefficient check.','The residual exceeds the limit even after single-sign and constant terms cancel.']
    ],2,
      'Consider which errors survive multiplication by the two direction signs.',[
      t('Both rate magnitudes changed together. A discrepancy at one new product cannot tell which input or omitted effect changed.'),
      t('Run matched blocks with only one magnitude changed and independently time each rotation. Recheck phase and torque polarity.'),
    ],'Even perfect reversal tests would not distinguish two moments proportional to exactly the same rate product without extra evidence.'),
  ],
  report:assignment('Test the nuisance model',
    'For each block recover the terms that change only with spin and only with steering. Then estimate what true steering magnitude would explain the second weighted mean if the spin and first inertia estimate were exact.',
    ['Report both single-sign amplitudes in each block.', 'Calculate the required steering rate and its discrepancy from the displayed value.', 'Describe a discriminating experiment that varies one rate at a time.'],[
      t('Average each moment multiplied by spin sign alone to get 0.08 N·m in both blocks. Steering sign alone gives 0.12 N·m in both.'),
      t('The required steering magnitude is 1.98 divided by the product of 0.008 and 150, or 1.65 rad/s. That exceeds the reported 1.50 rad/s by 10 percent.'),
      t('Compare an independent angular time record at fixed spin while sweeping steering rate, then reverse the roles. A calibration error in one channel should appear in the corresponding independent record.'),
    ]),
  readings:[
    reading('MIT 16.07, tops and gyroscopes','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec30/','Determine how precession changes the direction of spin angular momentum.'),
    reading('MIT 16.07, Euler equations','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec28/','Check the sign and axis of the cross product in the rotating-frame moment balance.'),
  ]
} satisfies Investigation
