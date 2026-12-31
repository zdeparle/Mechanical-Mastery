import drawing from '../../figures/labs/vibrations/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Do equal first losses imply the same damper?',
  question:'Two carriages start with identical turning points and lose the same amplitude during their first half-cycle. Can one linear viscous law predict both later records?',
  predict:'Imagine two candidate rules for successive turning amplitudes. One removes the same fraction each half-cycle. The other removes the same distance. Predict when their separation should become easiest to detect.',
  context:[
      t('The synthetic records give successive alternating extrema of two spring-supported carriages. A separate calibration puts the zero-spring-force position at a reading of +1.500 mm for each. Let A be the absolute distance from that reading. The time between rows is a half-period.'),
      t('For free underdamped motion with linear viscous damping, magnitudes at successive extrema have a fixed ratio q. For pure sliding resistance F of constant magnitude, the loss of spring energy between opposite extrema equals friction force times distance traveled.',String.raw`A_{j+1}=q A_j,\qquad \tfrac12 k(A_j^2-A_{j+1}^2)=F(A_j+A_{j+1})`),
      t('The sliding relation requires that the carriage reaches the opposite side. Near rest it can stick, which ends this sequence of alternating turning points.'),
    ],
  record:{
    title:'Two independent ring-down records',
    method:'Synthetic extrema use two candidate loss mechanisms with the same observed half-period and the same calibrated origin. Times are exact and readings are rounded to 0.001 mm. Fit the first three rows, then compare later amplitudes without refitting. Both spring rates are 1,200 N/m.',
    columns:['Time (s)', 'Carriage A (mm)', 'Carriage B (mm)'],
    rows:[
      [0,11.5,11.5],
      [0.1,-7.5,-7.5],
      [0.2,9.6,9.5],
      [0.3,-5.79,-5.5],
      [0.4,8.061,7.5],
      [0.5,-4.405,-3.5],
      [0.6,6.814,5.5],
      [0.7,-3.283,-1.5],
    ]
  },
  tasks:[
    num('Using the first and third extrema for carriage A, find the logarithmic decrement per full cycle.',
      'Full-cycle logarithmic decrement','',0.210721,0.0001,
      'Remove the calibrated origin before forming the ratio of two same-side peaks.',[
      t('The corrected first and third amplitudes are 10.000 and 8.100 mm. The two extrema are separated by a full cycle.'),
      t('Their ratio gives a natural logarithm of about 0.21072. The implied half-cycle ratio is 0.90.'),
    ],'The first intermediate extremum lies 9.000 mm below the reference. Its magnitude agrees with the fitted half-cycle ratio.',[
      [0.10536,'This is the decrement over one half-cycle.']
    ]),
    num('Use the first three corrected amplitudes of carriage B and the constant sliding-resistance hypothesis to recover F.',
      'Candidate sliding resistance','N',0.6,0.002,
      'Factor the difference of squares in the energy balance and cancel the positive travel distance.',[
      t('The B amplitudes are 10, 9 and 8 mm. The loss is 1 mm each half-cycle.'),
      t('Canceling the amplitude sum gives F equal to half the product of stiffness and amplitude loss. With 0.001 m and 1,200 N/m this is 0.60 N.'),
    ],'During the first half-cycle the spring loses 0.0114 J, equal to 0.60 N times 0.019 m.',[
      [1.2,'The change in spring energy includes a factor of one half.']
    ]),
    num('Apply carriage A’s half-cycle ratio to carriage B from its initial amplitude. At 0.7 s find predicted magnitude minus observed magnitude for B.',
      'Final amplitude prediction error','mm',1.782969,0.002,
      'Count seven half-cycle intervals and compare distances from the calibrated reference.',[
      t('A ratio of 0.90 over seven intervals predicts 10 times 0.90 to the seventh power, or about 4.783 mm.'),
      t('The last B reading is −1.500 mm, which lies 3.000 mm below the reference. The magnitude prediction exceeds it by about 1.783 mm.'),
    ],'The arithmetic loss model predicts exactly 3 mm at that instant.',[
      [3.28297,'The negative terminal reading still includes the +1.5 mm origin offset.']
    ]),
    decide('A shared model must predict every withheld amplitude to within 0.020 mm. Which conclusion follows?',[
      ['Use the same viscous decay because the periods match.','The recorded final magnitudes differ by far more than the error allowance.'],
      ['Use the same constant loss because the first decrement matches.','The arithmetic rule predicts only 3 mm for A where about 4.783 mm remains.'],
      ['Test a new amplitude because the two decay histories differ.','The synthetic records distinguish proportional and constant losses over the withheld range.']
    ],2,
      'Compare both late trends, taking account of the calibrated zero.',[
      t('The ratio law predicts A to the displayed precision while the arithmetic law follows B. Either common law misses at least one final point.'),
      t('A second release amplitude could test whether the loss is truly proportional or constant over a wider range.'),
    ],'Agreement with one idealized mechanism does not rule out a combination of friction and damping in a real carriage.'),
  ],
  report:assignment('Design a discriminating release',
    'Compare the two fitted laws after a hypothetical initial amplitude of 6.00 mm, maintaining the same period and stiffness. Use the first two complete cycles only.',
    ['Calculate both predicted amplitudes after two cycles.', 'Obtain the damping ratio for the viscous candidate from its full-cycle decrement.', 'Identify the limit of the arithmetic extrapolation.'],[
      t('Four half-cycles at ratio 0.9 leave 3.9366 mm. The arithmetic model leaves 2.000 mm. A 1.9366 mm separation should be resolvable at the stated display precision.'),
      t('For viscous decay, divide the full-cycle decrement by the square root of four π squared plus the decrement squared. The result is about 0.03352.'),
      t('When the remaining spring force cannot overcome static resistance, sliding stops. Stop extrapolating the equal decrement before it implies a negative amplitude and request a separate breakaway estimate.'),
    ]),
  readings:[
    reading('MIT 2.003SC, mechanical vibration and logarithmic decrement','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/mechanical-vibration/','Distinguish opposite turning points from peaks separated by a complete oscillation.'),
    reading('Duke CEE 541, linear oscillators','https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf','Relate exponential amplitude decay to the damped period and damping ratio.'),
  ]
} satisfies Investigation
