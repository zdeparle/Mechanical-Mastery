import drawing from '../../figures/labs/statics/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a bending record identify a missing couple?',
  question:'A beam inventory lists two downward point loads and no applied couples. Do the reported bending moments support that inventory?',
  predict:'Predict how a point force changes the slope of bending moment and how an applied couple changes the moment itself at a single section.',
  context:[
      t('Take a weightless simply supported beam of length 3 m. Position increases rightward and positive bending is sagging. On the free body to the left of a cut, positive internal moment acts counterclockwise. Define shear V as the slope of M on every open interval.'),
      t('Only the supports load the endpoints. All other loads are vertical point forces and in-plane couples at the indicated interior stations. Recover their net effects at each station. A downward force P produces a shear decrease. A positive counterclockwise applied couple C makes the internal moment decrease across its point of application.',String.raw`V=\frac{\Delta M}{\Delta x},\quad P=V_- -V_+,\quad C=M_- - M_+`),
    ],
  record:{
    title:'Moment values and one-sided limits',
    method:'Synthetic exact moments were generated from concentrated loads on a straight span. A side code of −1 or +1 indicates the limit just left or right of a station. Zero denotes a single continuous moment reading. Compare the recovered forces with the independent inventory of 100 N at 1 m and 20 N at 2 m after the reconstruction.',
    columns:['x (m)', 'Side code', 'Moment (N·m)'],
    rows:[
      [0,0,0],
      [0.5,0,40],
      [1,-1,80],
      [1,1,60],
      [1.5,0,50],
      [2,0,40],
      [2.5,0,20],
      [3,0,0],
    ]
  },
  tasks:[
    num('Using slopes of the continuous segments adjacent to 1 m, find the magnitude of the downward force there.',
      'Force at one meter','N',100,0.01,
      'Take the two one-sided moments separately. The zero-width jump cannot be divided by a length.',[
      t('To the left, bending rises by 40 N·m over 0.5 m, giving +80 N shear.'),
      t('To the right, bending falls by 10 N·m over 0.5 m, giving −20 N. The downward load is 80 minus negative 20, or 100 N.'),
    ],'Using the next half-meter interval on either continuous line gives the same slopes.',[
      [80,'This is the entering shear. The outgoing shear also contributes to the jump.'],
      [60,'The moment just to the right is given in N·m. It is not a force reading.']
    ]),
    num('What signed applied couple is required at 1 m with counterclockwise positive?',
      'Applied couple','N·m',20,0.01,
      'Compare the one-sided moments at exactly the same coordinate.',[
      t('Before the station the internal moment is 80 N·m. After it the internal moment is 60 N·m.'),
      t('A positive external couple of 20 N·m balances this decrease on the left free body.'),
    ],'A point force located exactly at the cut has vanishing moment arm as the interval shrinks.',[
      [-20,'This is the signed internal moment jump. The applied couple balances that jump.']
    ]),
    num('Infer the upward right support reaction from the last two continuous intervals without using the load inventory.',
      'Right reaction','N',40,0.01,
      'At the far end the support must return the internal shear to zero outside the beam.',[
      t('Each of the last two half-meter intervals loses 20 N·m in bending moment. Their slope is −40 N.'),
      t('A positive 40 N reaction closes that final shear jump at 3 m.'),
    ],'Together the left and right reactions provide 120 N, matching the two downward forces.',[
      [20,'The shear just before the 2 m station differs from the final shear.']
    ]),
    decide('The point-load inventory has the correct forces. What would happen if the missing couple were omitted while the inferred reactions were retained?',[
      ['Both force and moment balance would close.','The force jumps alone cannot account for a finite moment step.'],
      ['Force balances but a clockwise moment remains.','The inferred reactions and two point loads leave a clockwise residual.'],
      ['Only the right reaction would disappear.','A nonzero terminal shear still requires the right reaction.']
    ],1,
      'Test total force and total moment about the left support separately.',[
      t('The second load follows from shear changing from −20 to −40 N at 2 m.'),
      t('Using the inferred reactions, the moment sum without the couple is 40 times 3 minus 100 times 1 minus 20 times 2. The residual is −20 N·m.'),
    ],'Adding the inferred counterclockwise couple closes the balance without changing net force.'),
  ],
  report:assignment('Correct the load inventory',
    'Compare the recovered configuration with a model that deliberately removes the couple and recalculates the reactions. Use the same forces and locations for both.',
    ['Give the piecewise shears and one-sided moment values at the jump.', 'Compute the right reaction and moment at 1 m for the force-only model.', 'Explain how a coarse sensor array might miss the error.'],[
      t('The measured segments imply shears of +80, −20 and −40 N. The one-sided moments are 80 and 60 N·m.'),
      t('Without a couple, the right reaction must be 140 divided by 3, or 46.667 N. The left becomes 73.333 N and the continuous bending moment at 1 m is 73.333 N·m.'),
      t('A single averaged moment near the junction could conceal the jump. Resolve both sides or extrapolate neighboring linear segments independently and verify the support reactions.'),
    ]),
  readings:[
    reading('Engineering Statics, 8.5, Relations between Loading, Shear and Moment','https://engineeringstatics.org/VM_relations.html','Distinguish which internal quantity jumps at a force and which jumps at a couple.'),
    reading('Engineering Statics, 8.8, Integration Method','https://engineeringstatics.org/integration_method.html','Integrate each continuous interval while retaining separate boundary constants at a jump.'),
  ]
} satisfies Investigation
