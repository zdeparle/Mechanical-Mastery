import drawing from '../../figures/labs/physics1/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Where does the rotor give up energy and get it back?',
  question:'A drive reaches exactly the predicted final speed. Does its energy balance also close over each sector of one indexed move?',
  predict:'Define the residual as the observed change in rotor kinetic energy minus the net work predicted by the model. A spring missing from the model stores energy in one sector and returns it in the next. Predict the sign of each residual.',
  context:[
      t('The simulated rotor turns positively about a fixed axis. Its only modeled resisting torque has constant magnitude 0.080 N·m. The drive column gives mean applied torque with respect to angle over each sector. Speeds are positive at all boundaries.'),
      t('First identify rotor inertia from the first two sectors, which have no other loads. Then freeze that value. For each later sector compare the observed change of rotational kinetic energy with the modeled angular work.',String.raw`W_j=(\bar\tau_j-0.080)(\theta_b-\theta_a),\quad R_j=\tfrac12 I(\omega_b^2-\omega_a^2)-W_j`),
      t('A positive residual represents extra energy supplied to the rotor or an equivalent error in the model. Use sector indices starting at one.'),
    ],
  record:{
    title:'Drive log divided by angle',
    method:'Synthetic energy increments were assigned to six contiguous sectors and converted to endpoint speeds for a rigid rotor. The drive channel excludes any additional load. Treat displayed values as exact in this diagnostic exercise. Reserve sectors three through six for testing.',
    columns:['Start (rad)', 'End (rad)', 'Drive (N·m)', 'Start (rad/s)', 'End (rad/s)'],
    rows:[
      [0,0.5,0.8,4,5],
      [0.5,1.5,0.52,5,6],
      [1.5,2,0.08,6,5],
      [2,3.5,0.08,5,6],
      [3.5,4.5,0.6,6,7],
      [4.5,5,1.28,7,8],
    ]
  },
  tasks:[
    num('Combine the first two sectors to infer the rotor inertia from total modeled work and the change in squared speed.',
      'Identified rotor inertia','kg·m²',0.08,0.0002,
      'Each torque acts through its own angular interval. Charge the constant resistance over both.',[
      t('The first net work is 0.720 times 0.5, or 0.360 J. The second is 0.440 times 1.0, or 0.440 J.'),
      t('The squared-speed change is 36 minus 16. Twice the work of 0.800 J divided by 20 gives 0.080 kg·m².'),
    ],'Each fitting sector separately returns that same inertia.',[
      [0.092,'This uses the drive work before subtracting resistance over 1.5 radians.']
    ]),
    num('Find observed energy change minus modeled net work in sector three.',
      'Third-sector residual','J',-0.44,0.002,
      'A drive torque equal to the resisting torque leaves zero modeled work.',[
      t('The modeled drive and drag cancel. Observed speed falls from 6 to 5 rad/s.'),
      t('The kinetic energy change is 0.040 times the difference between 25 and 36, giving a residual of −0.440 J.'),
    ],'This sector must account for lost rotor energy even though its logged drive balances ordinary resistance.',[
      [0.44,'The rotor slows, so its kinetic energy falls.']
    ]),
    num('What constant additional signed torque would account for the sector-four energy residual by itself?',
      'Fourth-sector extra mean torque','N·m',0.293333,0.002,
      'Divide the residual by the actual angular width of that sector.',[
      t('The speed recovers from 5 to 6 rad/s with zero modeled net work. The residual is positive 0.440 J.'),
      t('Spreading that extra work over 1.5 rad gives about +0.293 N·m.'),
    ],'It takes less mean torque to return the same energy across the longer sector than to absorb it across the shorter one.',[
      [0.44,'This is the returned energy in joules. The sector spans more than one radian.']
    ]),
    decide('Can the endpoint agreement alone clear a requirement that every test sector have absolute residual at most 0.050 J?',[
      ['No. Two large sector errors cancel in the total.','The sector test detects local energy exchange hidden by final speed.'],
      ['Yes. Energy balance for the move implies sector balance.','An intermediate store can take and return energy within the observed run.'],
      ['Yes. Raising constant drag slightly clears both residuals.','Extra constant drag shifts all modeled work in the same direction and cannot explain this sign change.']
    ],0,
      'Compare the sum of signed errors with the maximum absolute error.',[
      t('Sectors three and four have equal and opposite 0.440 J residuals. Both exceed the allowed magnitude.'),
      t('The final two sectors close individually. The combined move still ends at the predicted speed.'),
    ],'A passive drag-only addition cannot perform positive work on the moving rotor during the return sector.'),
  ],
  report:assignment('Decide what the drive model can predict',
    'Retain the model for endpoint energy only if total net work agrees within 0.050 J. Decide separately whether to use it for sector speed predictions.',
    ['Reconcile full-move energy.', 'Predict speed at 2.0 rad using only the model and compare with the record.', 'Design a check for a reversible follower versus a biased torque channel.'],[
      t('Summed net work is 0.360 plus 0.440 plus zero plus zero plus 0.520 plus 0.600, or 1.920 J. The kinetic change from 4 to 8 rad/s matches it.'),
      t('The model carries 6 rad/s unchanged through sector three. The record gives 5 rad/s at 2.0 rad. Endpoint agreement cannot justify this intermediate prediction.'),
      t('A reversible follower could temporarily store 0.440 J, but a torque-channel error tied to angle could also leave this pattern. Compare follower displacement and an independently referenced torque record over synchronized sectors.'),
    ]),
  readings:[
    reading('OpenStax University Physics I, 10.8 Work and Power for Rotational Motion','https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion','Identify the variable of integration in rotational work and its relation to kinetic energy.'),
    reading('OpenStax University Physics I, 10.6 Torque','https://openstax.org/books/university-physics-volume-1/pages/10-6-torque','Relate the direction of an additional moment to the sign of the energy residual.'),
  ]
} satisfies Investigation
