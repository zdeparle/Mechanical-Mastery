import drawing from '../../figures/labs/physics1/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'How much work comes back from a compliant stop?',
  question:'A proposed stop is modeled as a lossless spring in a repeating mechanism. Can that model account for both directions of the force record?',
  predict:'Imagine a closed force-displacement cycle. Predict the sign of net external work if the force needed to compress the stop exceeds the force it returns at the same displacement.',
  context:[
      t('Use positive x for compression. Both columns give signed external force along positive x. The uncertainty model allows either sign near zero. The return motion goes toward smaller x, so the external work during return is negative. Assume negligible kinetic energy change between the ends of each stroke.'),
      t('Treat each branch as linear between observations. The area under the return branch evaluated in order of increasing x is the positive energy recovered. At repeated steady operation assume the loop work becomes heat in the stop.',String.raw`W_{\rm in}=\int_0^X F_L\,dx,\quad W_{\rm out}=\int_0^X F_R\,dx,\quad Q=W_{\rm in}-W_{\rm out}`),
    ],
  record:{
    title:'Forces during a compression and return',
    method:'Synthetic data pair two piecewise-linear force laws at exact common positions. The return branch was traversed from the last row to the first. Use displayed values for point estimates. For the review allow an independent hard error of ±0.5 N at every branch reading. No other error terms are assumed.',
    columns:['x (mm)', 'Compress (N)', 'Return (N)'],
    rows:[
      [0,0,0],
      [10,8,4],
      [25,19,10],
      [45,37,24],
      [60,59,43],
      [80,94,94],
    ]
  },
  tasks:[
    num('How much work does the external mechanism put into the stop during compression?',
      'Input work','J',3.0525,0.0006,
      'Find the area of each trapezoid using its actual width. The sample spacing varies.',[
      t('The first 10 mm contribute 0.040 J. The next 15 mm contribute 0.2025 J. Use the mean endpoint force on each interval.'),
      t('The last three contributions are 0.560, 0.720 and 1.530 J. Total input is 3.0525 J.'),
    ],'Mean compression force is about 38.16 N, below the 94 N endpoint.',[
      [7.52,'This assumes the maximum force acts for the entire stroke.']
    ]),
    num('For the full cycle, how much positive work remains in the stop before heat leaves?',
      'Net work on the stop','J',0.715,0.001,
      'Subtract the force columns at each displacement and integrate the gap directly.',[
      t('The force differences are 0, 4, 9, 13, 16 and 0 N. Their trapezoid areas in joules are 0.020, 0.0975, 0.220, 0.2175 and 0.160.'),
      t('Together they give 0.715 J. The recovered energy is therefore 2.3375 J.'),
    ],'A lossless spring at the same starting and ending position would leave zero loop area.',[
      [5.39,'Adding branch areas treats return as a second compression.'],
      [2.3375,'That is the energy recovered during unloading.']
    ]),
    num('A complete cycle takes 0.40 s including dwell. What mean heat generation follows from the displayed loop if it repeats unchanged?',
      'Mean heat rate','W',1.7875,0.002,
      'Charge only the unrecovered work once per complete cycle.',[
      t('One complete cycle contributes 0.715 J. The repetition rate is 2.5 cycles per second.'),
      t('The resulting heat generation is 1.7875 W.'),
    ],'Running the same loop once a second would generate 0.715 W under the rate-independent assumption.',[
      [7.63125,'This assumes none of the input energy is returned.']
    ]),
    decide('The design review limits mean heating to 1.90 W and requires a guarantee for all stated force errors. Which conclusion is supported?',[
      ['Accept on the nominal power estimate alone.','Opposing branch biases can increase the inferred loop area.'],
      ['Reject because the whole range is above the limit.','Even the nominal estimate is below the specified ceiling.'],
      ['Defer because the range straddles the limit.','The two branches can contribute opposing errors of 0.040 J each.']
    ],2,
      'A force error bounded uniformly along a branch changes work by at most that bound times total travel.',[
      t('Each branch can change by up to 0.5 N times 0.080 m, or 0.040 J. Combining the bounds leaves net work from 0.635 to 0.795 J.'),
      t('Dividing by 0.40 s yields 1.5875 to 1.9875 W. The point estimate passes while an unconditional claim fails.'),
    ],'Even if the zero-force endpoints are fixed at zero, a high-loss combination on the interior readings still exceeds the limit.'),
  ],
  report:assignment('Specify one change to the heat test',
    'Keep the 1.90 W ceiling. Compare improving force measurement with lengthening the cycle without changing the force paths. Explain the different effect of a shared zero offset.',
    ['Find the maximum independent per-branch force error compatible with the current timing.', 'Find the shortest allowed cycle under the original ±0.5 N bounds.', 'Name one assumption to verify before relying on a slower cycle.'],[
      t('The current heat budget is 1.90 times 0.40, or 0.760 J per cycle. The 0.045 J reserve permits at most 0.045 divided by 0.160, or 0.28125 N of independent error per branch.'),
      t('The shortest modeled cycle lasts 0.795/1.90 s ≈ 0.41842105 s. At five decimal places, 0.41842 s falls just short and 0.41843 s clears the bound. A 0.420 s cycle also meets the requirement.'),
      t('A common constant force offset cancels from the closed-loop difference if it remains identical on both branches. Direction-dependent offsets survive.'),
      t('Repeat the force loop at the revised speed and temperature. A viscoelastic stop can change its hysteresis with both, invalidating simple time scaling.'),
    ]),
  readings:[
    reading('OpenStax University Physics I, 7.1 Work','https://openstax.org/books/university-physics-volume-1/pages/7-1-work','Check the sign of work along a reverse displacement.'),
    reading('OpenStax University Physics I, 7.4 Power','https://openstax.org/books/university-physics-volume-1/pages/7-4-power','Relate the net energy per cycle to a time-averaged rate.'),
  ]
} satisfies Investigation
