import drawing from '../../figures/labs/dynamics/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which turn actually sets the planar force limit?',
  question:'A carriage path includes a tight slow bend and a wider fast bend. Is a force check at each segment midpoint sufficient?',
  predict:'Predict whether the highest curvature, largest speed or strongest braking alone will identify the largest total in-plane force. Consider what changes along one constant-curvature segment.',
  context:[
      t('A 12 kg carriage follows a horizontal guide. Ignore drag. The drive supplies tangential force, and the guide supplies the perpendicular component. Positive tangential points forward. Positive lateral points left of travel. Positive heading change denotes a left turn.'),
      t('Each synthetic segment has constant signed curvature and constant tangential acceleration. From the length L and endpoint speeds u and v, recover curvature and acceleration. At distance s along the segment, combine the orthogonal force components.',String.raw`\kappa=\Delta\psi/L,\quad a_t=(v^2-u^2)/(2L),\quad F_n=12\kappa(u^2+2a_t s),\quad F_t=12a_t`),
      t('Allow one-sided force limits at a junction. Treat the drive and guide as one assembly for the resultant force screen and exclude weight from that planar screen.'),
    ],
  record:{
    title:'Piecewise path record',
    method:'Synthetic segments are listed in travel order with exact endpoint speeds shared across boundaries. All six obey the stated constant-acceleration interpolation. Use the first three to establish your method, then test the braking sections. The model omits transition rounding.',
    columns:['Length (m)', 'Turn (rad)', 'Entry (m/s)', 'Exit (m/s)'],
    rows:[
      [0.5,0,1,1.4],
      [0.4,0.15,1.4,1.8],
      [0.6,0.3,1.8,2.2],
      [0.5,-0.35,2.2,1.6],
      [0.3,-0.24,1.6,1],
      [0.5,0,1,0.6],
    ]
  },
  tasks:[
    num('Find the drive force on segment four.',
      'Signed tangential force','N',-27.36,0.02,
      'Use the change of squared speed, then divide by twice the segment length.',[
      t('The speed falls from 2.2 to 1.6 m/s over 0.50 m. Tangential acceleration is therefore −2.28 m/s².'),
      t('Multiplying by 12 kg gives −27.36 N.'),
    ],'Its work of −13.68 J equals the change of kinetic energy on this segment. An ideal lateral constraint does no work.',[
      [27.36,'The speed is falling. The tangential force opposes the forward velocity.']
    ]),
    num('Find the signed lateral force halfway along segment four by distance.',
      'Midpoint lateral force','N',-31.08,0.02,
      'At half the distance the squared speed is the average of the squared endpoint speeds.',[
      t('Curvature is −0.35 divided by 0.50, or −0.70 per meter. Midpoint squared speed is 3.70 m² per second squared.'),
      t('The lateral force is 12 times −0.70 times 3.70, giving −31.08 N.'),
    ],'The entry magnitude is larger because entry speed is higher and curvature remains unchanged.',[
      [31.08,'A negative heading change means a right turn under the declared convention.'],
      [-30.324,'Averaging the speeds directly gives the speed at half the travel time under constant acceleration.']
    ]),
    num('Across all six segments, what maximum in-plane resultant follows from the continuous model?',
      'Largest planar force','N',49.004897,0.02,
      'Within each segment the tangential term is constant while the lateral magnitude increases with squared speed. Check the faster end of each.',[
      t('Maximum resultants by segment are about 11.52, 24.11, 33.16, 49.00, 39.72 and 7.68 N.'),
      t('At the start of segment four, lateral force is −40.656 N. Combining it in quadrature with −27.36 N gives 49.005 N.'),
    ],'Segment five has greater curvature magnitude and stronger braking. Its lower entry speed still leaves a smaller resultant.',[
      [41.40696,'This is the fourth segment’s midpoint resultant, which misses the entry load.'],
      [40.656,'The largest lateral magnitude appears here, but the assembly also carries drive force.']
    ]),
    decide('All six midpoint resultants lie below a 45 N limit. Which decision is justified?',[
      ['Approve because the sampled midpoints all pass.','The peak occurs at a speed extreme within a segment.'],
      ['Change only segment five because its radius is smallest.','The fourth segment already exceeds the limit before the tighter turn begins.'],
      ['Examine segment four at its shared boundary speed.','The outgoing curvature at the third-to-fourth boundary creates the controlling combination.']
    ],2,
      'The requirement applies along the path, including the one-sided values at transitions.',[
      t('The fourth midpoint combines to about 41.41 N while its entry reaches about 49.00 N.'),
      t('Reducing the shared speed can affect both adjacent tangential accelerations. Repeat all endpoint calculations after a change.'),
    ],'A sharp change in curvature also calls for a separate dynamic check if a physical guide must smooth the transition.'),
  ],
  report:assignment('Propose a uniform rescaling',
    'Keep path geometry fixed and multiply all seven boundary speeds by one positive factor. Find the largest factor compatible with 45 N under the model.',
    ['Explain how each acceleration scales.', 'Calculate the allowed factor and test a factor of 0.95.', 'Describe one missing physical effect that could alter the peak.'],[
      t('Both tangential acceleration and lateral acceleration scale with the square of the speed factor. The force magnitudes scale by that same square.'),
      t('If F is the original peak in newtons, the largest speed factor is √(45/F). At four decimals, 0.9582 clears the limit and 0.9583 exceeds it. Scaling by 0.95 gives about 44.23 N.'),
      t('A real transition can exchange load through guide compliance or excite a flexible mode. Confirm one-sided force predictions with a resolved transition model before generalizing this screen.'),
    ]),
  readings:[
    reading('MIT 16.07, intrinsic coordinates','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec06/','Derive normal acceleration from the rate of change of tangent direction.'),
    reading('MIT 2.003SC, free bodies and fictitious forces','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/free-body-diagrams-and-fictitious-forces/','Identify which interactions supply the two force components in an inertial frame.'),
  ]
} satisfies Investigation
