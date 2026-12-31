import drawing from '../../figures/labs/physics1/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can pulse timing separate tension from line density?',
  question:'A pulse crosses a stretched line with an unknown trigger lag. A second record adds a known mass per unit length. Can the pair identify both original line density and tension?',
  predict:'Predict which feature of a time-versus-distance record changes with trigger lag and which changes when the line becomes heavier at the same tension.',
  context:[
      t('Model a small transverse disturbance on a uniform flexible line. Use a direct first arrival before any reflections. The same trigger lag b and tension T apply in both runs. A hypothetical uniform coating adds 5.00 g per meter to the original density μ without adding bending stiffness.'),
      t('Arrival time at distance x is the trigger lag plus travel time. The slope s of arrival time versus distance is reciprocal speed. Convert milliseconds to seconds before using SI units.',String.raw`t=b+sx,\qquad s=\frac{1}{v}=\sqrt{\mu/T}`),
      t('Square the slopes before subtracting to eliminate the unknown original density. The second run adds a known term in the numerator.',String.raw`s_{\rm coated}^2-s_{\rm bare}^2=\frac{\Delta\mu}{T}`),
    ],
  record:{
    title:'Arrival times on two line configurations',
    method:'The two synthetic timing records include a shared trigger offset. Use the first four stations to estimate a linear travel law for each line. Treat distances and coating density as exact. Times are printed to 0.1 ms. Reserve the 4.5 m station for independent validation.',
    columns:['Distance (m)', 'Bare (ms)', 'Coated (ms)'],
    rows:[
      [1,24,34],
      [2,44,64],
      [3,64,94],
      [4,84,124],
      [4.5,94,140.5],
    ]
  },
  tasks:[
    num('Estimate the bare-line wave speed using the change between the 1 m and 4 m stations.',
      'Bare wave speed','m/s',50,0.05,
      'Subtract two arrival times to eliminate the unknown trigger origin.',[
      t('The pulse takes 60 ms to travel the additional 3.0 m. The slope is 20 ms per meter.'),
      t('The reciprocal of 0.020 s per meter is 50 m/s.'),
    ],'Subtracting 20 ms from the first bare arrival gives a 4 ms lag, also consistent with the next three stations.',[
      [41.6667,'This uses the first time as pure travel and includes the trigger lag.']
    ]),
    num('Combine the two fitted slopes with the added line density. Find the shared tension.',
      'Inferred tension','N',10,0.02,
      'One gram per meter is one thousandth of a kilogram per meter.',[
      t('The coated slope is 30 ms per meter. The difference between 0.030 squared and 0.020 squared is 0.00050 s² per square meter.'),
      t('Divide 0.005 kg per meter by this difference to obtain 10 N.'),
    ],'The coating adds mass, so the larger fitted slope corresponds to the slower disturbance.',[
      [50,'Square each slope before taking their difference.']
    ]),
    num('What original mass per meter follows from the inferred tension and the bare speed? Give the answer in grams per meter.',
      'Original line density','g/m',4,0.005,
      'Rearrange the wave relation and convert kilograms to grams.',[
      t('Original density is 10 N divided by 50 squared, or 0.004 kg per meter.'),
      t('This is 4.00 g per meter. The coated density is 9.00 g per meter.'),
    ],'The speed ratio of 1.5 equals the square root of the coated-to-bare density ratio.',[
      [9,'This uses the coated speed, which includes the added mass.']
    ]),
    decide('The validation rule permits 0.5 ms absolute arrival residual at each withheld observation using the printed fit. Which record needs investigation?',[
      ['Neither trace requires investigation.','The held-out station tests growth of delay outside the fitting interval.'],
      ['Both traces require investigation.','A constant lag is a parameter of this model and is included in each prediction.'],
      ['Investigate the coated line alone.','The fitted slope predicts 139.0 ms there, 1.5 ms earlier than the observation.']
    ],2,
      'Use the common 4 ms offset in both predictions.',[
      t('The bare prediction is 4 plus 20 times 4.5, or 94.0 ms. The coated prediction is 4 plus 30 times 4.5, or 139.0 ms.'),
      t('Only the coated result misses the allowed interval. Check the last segment and the timing channel before attributing the discrepancy to material density.'),
    ],'A delay shared by both records at every location would alter the intercept and leave the fitted speeds unchanged.'),
  ],
  report:assignment('Write a follow-up timing test',
    'Determine whether the coating model can be used over the full 4.5 m. Compare a late detector event with a slower last half-meter of coated line.',
    ['Use only the final two coated stations to estimate apparent local wave speed.', 'Test whether rounding to 0.1 ms can explain the held-out discrepancy.', 'Propose a new observation capable of separating local propagation from detector delay.'],[
      t('The last 0.5 m takes 16.5 ms in the coated record, indicating about 30.30 m/s locally if timing is unbiased. The fitted speed was 33.33 m/s.'),
      t('An extrapolation from 1 and 4 m predicts the final time using weights −1 over 6 and 7 over 6. At 0.05 ms rounding per reading, prediction plus final reading can shift the residual by at most 0.117 ms.'),
      t('The 1.5 ms residual persists beyond rounding and exceeds the review limit. Withhold full-span approval.'),
      t('Swap the final timing channel with a verified channel and repeat with another station between 4 and 4.5 m. A delay following the channel would weaken a local-density explanation.'),
    ]),
  readings:[
    reading('OpenStax University Physics I, 16.3 Wave Speed on a Stretched String','https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string','Identify the force and linear-density assumptions in the transverse wave speed.'),
    reading('OpenStax University Physics I, 16.2 Mathematics of Waves','https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves','Separate the propagation of a feature on the wave from the motion of an individual line element.'),
  ]
} satisfies Investigation
