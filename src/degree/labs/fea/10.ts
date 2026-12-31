import drawing from '../../figures/labs/fea/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did the mesh converge or did the display run out of digits?',
  question:'A report claims zero discretization error because three mesh levels display the same displacement. Can a more precise export support that conclusion?',
  predict:'Predict how rounding three successive results affects a ratio of their differences. Which mesh levels are most vulnerable if each refinement reduces the true change?',
  context:[
      t('The response is displacement at one fixed physical point under unchanged loading. Mesh spacing h halves between runs. Assume a leading error term proportional to a positive power p of h in an asymptotic range. For three successive results a, b and c in coarse-to-fine order, estimate p and extrapolate the limiting value.'),
      t('Use the unrounded algebra on the selected displayed numbers. If either difference vanishes or their ratio is nonpositive, the real logarithmic estimate is unavailable. A ratio of one gives p = 0 and no finite correction from this formula. Only p > 0 supports the assumed convergence model.',String.raw`p=\frac{\ln[(b-a)/(c-b)]}{\ln 2},\qquad u_\infty\approx c+\frac{c-b}{2^p-1}`),
      t('For the uncertainty check, treat each fine export as a rounded observation of a hidden solver value. A numerical trend tells us about this model and discretization. Independent physical validation requires another source of evidence.'),
    ],
  record:{
    title:'The same solver outputs at two display precisions',
    method:'Synthetic outputs use a monotone refinement law printed independently to 0.1 μm and 0.001 μm. The finer column bounds each hidden value within ±0.0005 μm. Use the first four rows to identify an order, then challenge the estimate on the last two rows.',
    columns:['h (mm)', 'Panel (μm)', 'Export (μm)'],
    rows:[
      [2,98.7,98.72],
      [1,99.7,99.68],
      [0.5,99.9,99.92],
      [0.25,100,99.98],
      [0.125,100,99.995],
      [0.0625,100,99.999],
    ]
  },
  tasks:[
    num('Using the fine export on the coarsest three meshes, estimate the convergence order.',
      'Order from the first triple','',2,0.002,
      'The mesh ratio is two. Use the ratio of successive increments in displacement.',[
      t('The export changes by 0.960 μm and then 0.240 μm. Their ratio equals four.'),
      t('Two raised to the observed order must equal four, so p is 2.'),
    ],'The next change of 0.060 μm repeats the fourfold reduction, supporting the same provisional order.',[
      [4,'This is the ratio of changes before taking a logarithm to base two.']
    ]),
    num('Now estimate order from the three finest export rows using their printed centers.',
      'Apparent order from the finest triple','',1.906891,0.002,
      'Read the last two nonzero changes in the fine column. Their precision matters.',[
      t('The final increments are 0.015 and 0.004 μm. Their ratio is 3.75.'),
      t('The logarithm of 3.75 divided by the logarithm of two gives about 1.907.'),
    ],'The coarser display has two zero increments at these same levels. A zero-over-zero ratio cannot establish any order.',[
      [2,'That is the earlier estimate. The last printed difference has been rounded at a comparable scale.']
    ]),
    num('Retain p equal to two from the first four rows and use the final two fine exports. What limiting displacement does the fixed-order formula estimate?',
      'Fixed-order extrapolation','μm',100.00033333,0.000005,
      'The denominator for the correction is four minus one. Keep more digits for this arithmetic comparison than the export resolves.',[
      t('The final displayed value is 99.999 μm. The last difference is positive 0.004 μm.'),
      t('Add one third of that difference to obtain 100.000333 μm. The requested arithmetic precision is not a physical accuracy claim.'),
    ],'The earlier triple extrapolates to 100.000 μm. Their small difference is comparable to the printed resolution.',[
      [99.999,'This leaves out the estimated remaining correction on the finest level.']
    ]),
    decide('Can the apparent order change from 2 to about 1.907 establish that the element lost its expected order?',[
      ['Yes, because every displayed export is strictly increasing.','Monotonicity does not rule out quantization of the differences.'],
      ['Yes, because the coarse display stopped changing altogether.','A coarse display can hide changes that are small compared with a display step.'],
      ['No. A sequence of order two is compatible with the rounded values.','The suggested last value both restores a ratio of four and rounds to the listed result.']
    ],2,
      'Try a true last value of 99.99875 μm while keeping the preceding two at their printed centers.',[
      t('The proposed final increment becomes 0.00375 μm. The preceding increment is 0.015 μm, exactly four times as large.'),
      t('The record therefore supports further inspection of numerical precision before changing the element formulation.'),
    ],'An apparent plateau can also reflect solver tolerances or other errors. Rounding is one viable explanation among several.'),
  ],
  report:assignment('Bound the last order estimate',
    'Treat the three finest exported readings as independently rounded with the stated hard bounds. Keep the middle value consistent in both differences. Also check a conditional 0.002 μm remaining discretization allowance if the leading second-order law were exact.',
    ['Calculate the minimum and maximum possible ratio of differences.', 'Convert that interval into an order range.', 'Bound the fixed-order correction and state what to retain in the next export.'],[
      t('The ratio grows with the middle value and falls with either outside value. Its minimum is 0.014 divided by 0.005, or 2.8. Its maximum is 0.016 divided by 0.003, or about 5.333.'),
      t('The resulting apparent order range is about 1.485 to 2.415. Both extremes use one consistent middle reading in their numerator and denominator.'),
      t('With exact second-order behavior the last correction is no larger than 0.005 divided by three, or 0.001667 μm, clearing the conditional allowance. It does not bound all model errors.'),
      t('Retain additional digits, the solver residual and the same output location across grids. Test the leading-error assumption over another resolved refinement interval.'),
    ]),
  readings:[
    reading('NASA Glenn Research Center, spatial convergence','https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html','Examine the assumptions behind an observed order, asymptotic range and extrapolated limit.'),
  ]
} satisfies Investigation
