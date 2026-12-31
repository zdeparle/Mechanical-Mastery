import drawing from '../../figures/labs/dynamics/09'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can one offset drive explain both accelerometers?',
  question:'A free planar carrier is claimed to receive all transverse force through a single attachment. Two separated acceleration records can test the force line without measuring drive current.',
  predict:'Imagine opposite points on a rotating bar. Predict which acceleration contributions cancel when the two readings are averaged and which remain in their difference.',
  context:[
      t('A rigid plate of mass 4 kg and centroidal inertia 0.200 kg·m² moves in a horizontal plane. At each observation its body axes coincide with inertial x and y. Sensor A lies 0.200 m left of the mass center and B lies 0.200 m right, both along x. Positive rotation is counterclockwise. Use inertial acceleration components.'),
      t('For planar motion the two rotational terms are tangential acceleration and centripetal acceleration. Subtracting the sensors cancels translation. The x difference cannot determine the sign of angular velocity.',String.raw`\mathbf a_G=(\mathbf a_A+\mathbf a_B)/2,\quad a_{By}-a_{Ay}=0.400\alpha,\quad a_{Bx}-a_{Ax}=-0.400\omega^2`),
      t('Assume any net x force acts through the mass center. The candidate model puts the entire y force at a fixed signed offset e along x without an additional couple. Test it using centroidal Newton–Euler equations.',String.raw`F_y=m a_{Gy},\qquad I_G\alpha=eF_y`),
    ],
  record:{
    title:'Paired accelerations from independent passes',
    method:'Synthetic acceleration pairs were generated from rigid-body kinematics at six separate instants in independent passes. Use exact values. Identify the force line with passes one through four and reserve the final two for checking.',
    columns:['Pass ID', 'Ax (m/s²)', 'Ay (m/s²)', 'Bx (m/s²)', 'By (m/s²)'],
    rows:[
      [1,1.8,0.6,0.2,1.4],
      [2,2.8,1.2,-0.8,2.8],
      [3,4.2,-0.6,-2.2,-1.4],
      [4,6,-1.2,-4,-2.8],
      [5,8.2,1.8,-6.2,4.2],
      [6,10.8,1,-8.8,3],
    ]
  },
  tasks:[
    num('Use both x readings on pass three to infer angular speed magnitude.',
      'Angular speed magnitude','rad/s',4,0.002,
      'The acceleration difference gives angular speed squared after division by the baseline.',[
      t('Subtracting Bx from Ax gives 4.2 minus negative 2.2, or 6.4 m/s².'),
      t('Dividing by 0.400 m gives 16 per second squared. The speed magnitude is 4 rad/s.'),
    ],'Both opposite spin directions would give the same x difference at this instant.',[
      [16,'This is the squared speed in reciprocal seconds squared.']
    ]),
    num('Use the y readings on passes two and four to identify a common signed lever arm in millimeters.',
      'Inferred signed offset','mm',100,0.05,
      'First compute each resultant transverse force and centroidal moment separately.',[
      t('Pass two gives mean y acceleration 2 m/s² and angular acceleration 4 rad/s². The resultant is 8 N and the moment 0.80 N·m.'),
      t('Their ratio is +0.100 m. Pass four reverses both signs and returns the same positive arm of 100 mm.'),
    ],'Passes one and three have half the magnitudes and the same ratio, which supports one fixed force line.',[
      [200,'The sensor lever arm belongs to the acceleration reconstruction. The force line must be inferred dynamically.']
    ]),
    num('Using that arm, calculate required centroidal torque minus predicted force moment on pass six.',
      'Pass-six moment residual','N·m',0.2,0.002,
      'Check whether a mean acceleration equal to an earlier pass also implies the same difference between sensors.',[
      t('The readings give a mean y acceleration of 2 m/s² and a difference of 2 m/s². Angular acceleration is therefore 5 rad/s².'),
      t('The inferred total torque is 1.00 N·m while the modeled arm supplies 0.80 N·m. The residual is +0.20 N·m.'),
    ],'Pass two had the same transverse resultant but 1 rad/s² less angular acceleration.',[
      [1,'This is the total required moment before subtracting the transverse drive contribution.']
    ]),
    decide('The arm model must match each withheld pass within 0.05 N·m. Which diagnosis is supported?',[
      ['The carrier reversed spin on pass six.','The centripetal signal lacks spin direction, and reversing spin alone would not change the transverse moment balance.'],
      ['The last pass fails without identifying a unique fault.','An extra couple or a change in force line could supply the excess moment.'],
      ['The vertical readings prove that the carrier is flexible.','A rigid body with an additional applied couple also fits both sensors.']
    ],1,
      'Evaluate the model’s residual before assigning any physical cause.',[
      t('Pass five has transverse force 12 N and angular acceleration 6 rad/s². Its predicted and inferred moments both equal 1.20 N·m.'),
      t('The final pass misses the tolerance by 0.15 N·m. The inconsistency alone cannot distinguish arm motion from another moment source.'),
    ],'An independent drive-force and attachment-position record would test the fixed-arm premise directly.'),
  ],
  report:assignment('Design a second load case',
    'For pass six compare a constant extra couple with a shifted force line. For a follow-up simulation hold each competing change fixed while reversing the transverse force to −8 N.',
    ['Calculate the alternative arm needed without an added couple.', 'Predict angular acceleration after force reversal under both hypotheses.', 'Specify the next measurement and state which sign ambiguity remains in the original pair.'],[
      t('A single 8 N force producing 1.00 N·m would act 125 mm to the right of the center.'),
      t('Under a reversed force the shifted arm predicts −1.00 N·m and −5 rad/s². A fixed 100 mm arm with a constant positive 0.20 N·m couple predicts −0.60 N·m and −3 rad/s².'),
      t('Measure the signed transverse acceleration difference in a controlled reversal. A separate angle history or rate sensor is needed to establish the sign of spin itself.'),
    ]),
  readings:[
    reading('MIT 2.003SC, equations for rigid-body rotation','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/finding-equations-of-motion-for-rigid-body-rotation/','Separate mass-center translation from the moment equation about that center.'),
    reading('MIT 16.07, planar rigid-body dynamics','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec21/','Check the tangential and centripetal terms for points fixed to a planar rigid body.'),
  ]
} satisfies Investigation
