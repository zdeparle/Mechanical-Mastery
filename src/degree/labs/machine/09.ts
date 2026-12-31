import drawing from '../../figures/labs/machine/09'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'How much clutch work becomes heat?',
  question:'A transient clutch test records torque and both shaft speeds. Does integrating drive power alone give the heat deposited during engagement?',
  predict:'Both shafts turn together in the positive direction while drive torque passes through the clutch. Predict the signs of power entering from the input, power delivered to the output and the ideal rate of frictional heating.',
  context:[
      t('Two simulated drives prescribe nonnegative shaft speeds. The input turns at least as fast as the output. The clutch exerts torque +T on the output and −T on the input, including when the speeds match. Ignore energy storage within the clutch and other losses. Both speeds are measured in the same rotational sense.'),
      t('The difference between input and output power is frictional heating. Each recorded torque and speed is linear between rows, so their product can be quadratic. Integrate a quadratic power exactly using both endpoints and the actual interpolated midpoint.',String.raw`P_h=T(\omega_i-\omega_o),\qquad E_j=\frac{\Delta t_j}{6}\left(P_a+4P_{\rm mid}+P_b\right)`),
    ],
  record:{
    title:'Actively controlled engagement trace',
    method:'Synthetic records prescribe torque and both shaft speeds independently, with no unstated rotor inertia assumptions. Treat the knots and interpolation as exact. Use the entire event for the energy balance and the final locked interval as a separate check.',
    columns:['Time (s)', 'Input (rad/s)', 'Output (rad/s)', 'Torque (N·m)'],
    rows:[
      [0,120,0,0],
      [0.1,120,20,6],
      [0.2,110,40,12],
      [0.3,110,70,12],
      [0.5,100,90,8],
      [0.6,100,100,4],
      [0.8,100,100,4],
    ]
  },
  tasks:[
    num('How much heat appears from 0 to 0.10 s under the stated interpolation?',
      'Heat in the first interval','J',32,0.01,
      'Interpolate torque and relative speed separately before multiplying at 0.05 s.',[
      t('Endpoint slip powers are zero and 600 W. At the midpoint the torque is 3 N·m and relative speed is 110 rad/s, giving 330 W.'),
      t('The weighted integral gives 0.10 times the sum of 0, 1,320 and 600 divided by six, or 32 J.'),
    ],'Input work is 36 J over the same interval. The other 4 J passes to the output.',[
      [30,'An endpoint trapezoid omits the curvature of the power in this interval.'],
      [36,'This counts all input work even though the output accelerates.']
    ]),
    num('How much work reaches the output between 0.60 and 0.80 s?',
      'Locked transfer work','J',80,0.01,
      'Equal angular speeds suppress slip heating while allowing a finite transmitted torque.',[
      t('Both shafts turn at 100 rad/s with 4 N·m of transmitted torque.'),
      t('Output power is 400 W over 0.20 s, so 80 J reaches the output.'),
    ],'Input work is also 80 J. Their difference is zero during this locked interval.',[
      [0,'Zero relative speed makes the heat rate zero. The output shaft still rotates.']
    ]),
    num('What total frictional heat follows when all intervals use the specified linear torque and speed interpolation?',
      'Full-event heat','J',228.33333,0.01,
      'Integrate each interval separately. The fourth interval lasts twice as long as the third.',[
      t('The six interval heats are 32, 75, 66, 52, about 3.333 and 0 J.'),
      t('Adding them before rounding gives 228.333 J.'),
    ],'A separate integration gives 621.667 J of input and 393.333 J of output. The difference agrees when rounding is deferred.',[
      [228,'This is the endpoint trapezoid total for slip power. Interpolation was defined on torque and speed separately.'],
      [621.66667,'That is the full drive work, including energy passed to the output shaft.']
    ]),
    decide('A numerical test of this exact interpolation requires total heat at most 228.20 J. Which review is justified?',[
      ['Accept using endpoint trapezoids because the raw signals are linear.','The product of two linear functions can curve between their endpoints.'],
      ['Reject because integrating slip power gives more than 228.20 J.','The model gives 228.333 J, about 0.133 J over the numerical limit. A physical test would also need an uncertainty budget.'],
      ['Reject because total input work exceeds the heat limit.','Input work includes useful output and cannot be compared directly with a heat budget.']
    ],1,
      'The narrow criterion is for reproducing the synthetic model. Its interpretation depends on the stated interpolation.',[
      t('The interpolation rule resolves a difference that is small compared with total work but large enough to change the numerical decision.'),
      t('The record provides no physical calibration uncertainty or evidence for the between-sample waveform. A hardware conclusion would require both.'),
    ],'Doubling the logging rate on an actual clutch could reveal a very different slip event even with identical endpoint values.'),
  ],
  report:assignment('Estimate a single-event temperature rise',
    'Suppose 65 percent of the modeled clutch heat enters a 0.10 kg lining with specific heat 450 J per kilogram per kelvin. Assume uniform temperature and no heat loss during the event. A cycle repeats every 4 s.',
    ['Calculate the lining’s one-event mean temperature rise.', 'Compute average lining heat input over the repeated cycle.', 'Explain why those numbers do not establish either peak surface temperature or steady repeated temperature.'],[
      t('The lining absorbs about 148.417 J and has thermal capacity 45 J per kelvin. The modeled mean rise is about 3.298 K.'),
      t('Over four seconds the average lining heat input is about 37.10 W. The locked torque still transfers work without adding ideal slip heat.'),
      t('Local contact pressure and heat partition can vary across the surface. A repeated temperature prediction also needs heat-removal and thermal-storage measurements between events.'),
    ]),
  readings:[
    reading('MIT 2.72, clutches and brakes','https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec18/','Separate clutch torque capacity from energy dissipated during slip.'),
    reading('MIT 16.07, rigid-body work and energy','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/','Relate rotational work to torque and angular travel on each shaft.'),
  ]
} satisfies Investigation
