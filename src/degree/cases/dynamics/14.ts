import drawings from '../../figures/cases/dynamics/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Two cords on the same indexing drum',
  weeks:['06','09','11','14'],
  setup:'A drum lifts one mass and lowers another. Which forces affect motor torque and which affect the bearing?',
  main:{
    brief:'A stepped drum turns about a fixed horizontal axle. Viewed along the axis, positive rotation is counterclockwise. A vertical cord on the right leaves at radius 0.160 m and supports mass A of 4.80 kg. A separate cord on the left leaves at radius 0.100 m and supports mass B of 7.00 kg. Positive rotation raises A and lowers B. Both cords initially stay taut, are massless and inextensible, and do not slip. Drum mass is 8.00 kg, centre of mass on the axle, axial mass moment of inertia 0.102 kg·m². A motor applies a pure couple. Neglect bearing friction. At the instant of interest angular speed is +3.40 rad/s and angular acceleration is +12.0 rad/s². Take g = 9.81 m/s². Treat the bearing as a single resultant reaction at the axle.',
    tasks:[
      num('Find the signed motor torque required for this instantaneous motion.','Motor torque','N·m',4.20564,.004,
        'Use upward positive for both hanging masses. Their accelerations have opposite signs. Draw the force of each cord on the drum separately.',
        [t('A accelerates upward at 1.92 m/s² and B downward at 1.20 m/s². The tensions are 56.304 and 60.270 N respectively.',String.raw`T_A=m_A(g+r_A\alpha),\qquad T_B=m_B(g-r_B\alpha)`),
         t('Both cords pull down on the drum, giving clockwise torque on the right and counterclockwise on the left.',String.raw`M=I\alpha+r_AT_A-r_BT_B=4.20564\ \mathrm{N\,m}`)],
        'Gravity resists the positive rotation because the lighter mass acts through a sufficiently larger radius. The accelerating torque must add to this resistance.',
        [[2.98164,'This balances the two cord torques but omits angular acceleration of the drum.'],[1.89108,'The drum accelerates and so do the hanging masses. Their tensions differ from their weights.']]),
      num('What upward bearing force acts on the drum?','Bearing force','N',195.054,.04,
        'The drum centre is fixed. Sum the vertical forces on the isolated drum, including its own weight.',
        [t('Both cord forces and drum weight act downward. The motor contributes no net force.',String.raw`R_y=T_A+T_B+m_Dg=56.304+60.270+78.480=195.054\ \mathrm{N}`)],
        'Checking the entire assembly gives the sum of all three weights plus the signed vertical momentum rate of the two hanging masses.',
        [[116.574,'The drum weight has no moment about the axle but it contributes to the bearing load.']]),
      decide('A second calculation treats the drum and masses as one system. Which power balance should reproduce the motor demand?',[
        ['Use the rate of change of gravitational energy alone.','All three bodies also gain kinetic energy at this instant.'],
        ['Use the rate of change of total mechanical energy.','Each taut cord transfers power internally and the fixed bearing does no work.'],
        ['Add both tension powers to the mechanical energy rate.','That counts internal transfers twice when the drum and both masses are inside the boundary.']
      ],1,'Pair the power a cord delivers to its mass with the power it removes from the drum. Their endpoint speeds agree while taut.',
        [t('The effective inertia is 0.102 + 4.80 × 0.160² + 7.00 × 0.100² = 0.29488 kg·m². Kinetic power is 12.031 W. Potential energy rises at 2.268 W, giving motor power 14.299 W.')],
        'Dividing the resulting power by the nonzero angular speed should return the signed torque.')
    ],
    defend:'Why do the cord forces add in the bearing calculation yet subtract in the moment balance? Show how a second choice of system boundary checks one result.',
    review:[
      t('Both hanging cords pull the drum toward the floor. The signed lever arms relative to the axle point to opposite sides, so the corresponding moments oppose one another.'),
      t('Around the full assembly the unknown tensions cancel. The external upward force less total weight must equal 4.80 × 1.92 − 7.00 × 1.20 = 0.816 N.'),
      t('Adding that momentum rate to total weight recovers 195.054 N. Treating the bearing as carrying only static weight would miss the moving masses even though its own centre remains fixed.')
    ]
  },
  transfer:{
    brief:'From the stated speed, impose a fresh constant acceleration of −80.0 rad/s² for 40.0 ms. At the start both cords are taut with the velocities set by the drum. They can pull but cannot push. If a cord goes slack, assume its mass moves freely under gravity, with no collision, while the motor continues to impose the specified drum motion.',
    tasks:[
      decide('Which constraint is admissible immediately after the new command begins?',[
        ['Both cords stay taut because the angular speed remains positive.','Positive speed determines the velocity directions. The accelerations determine the needed tensions.'],
        ['B goes slack because it is moving downward.','The new command slows the descent of B. It requires extra upward tension.'],
        ['A alone releases because it would need negative tension.','A would need to accelerate downward faster than gravity. A cord from above cannot supply that force.']
      ],2,'Compare the downward acceleration the drum requests at A with free fall. Test the sign of the other tension too.',
        [t('The taut equations demand −14.352 N at A and +124.67 N at B. Replace the inadmissible negative tension by zero and release the A constraint.')],
        'Both mass velocities are continuous at the command change because no impulse is applied.'),
      num('What signed motor torque sustains the new command once the admissible constraints are imposed?','Revised torque','N·m',-20.627,.015,
        'Retain the bare drum inertia in its moment equation. Include only the tensions actually transmitted to it.',
        [t('Cord B accelerates its mass upward at 8 m/s². With A slack, the motor must overcome the positive torque from B and decelerate the drum.',String.raw`M=0.102(-80)-0.100(124.67)=-20.627\ \mathrm{N\,m}`)],
        'The drum is still turning in the positive direction. A negative motor torque means it extracts mechanical power.',
        [[-22.92332,'Keeping both cords taut gives this torque. Check the sign of the required tension at A before including that mass in the driven inertia.']])
    ],
    defend:'How can you verify that the released cord stays slack through the specified interval? Use the relative motion and state when this model would need revision.',
    review:[
      t('A starts upward at 0.544 m/s. A taut cord would require 12.8 m/s² downward, but gravity gives only 9.81 m/s². After 40 ms A is still rising at 0.152 m/s. The difference in accelerations makes the excess cord length grow quadratically.'),
      t('After 40 ms the excess is ½(12.8 − 9.81)(0.040)² = 2.392 mm. Recheck contact if the command changes. Retensioning at nonzero relative speed would require a model for the pickup event.')
    ]
  },
  rubric:[
    'Did I assign both moment signs from the actual cord locations and include drum weight in the bearing reaction?',
    'Did I check the motor or bearing result with a boundary enclosing all three moving bodies?',
    'Did I release a cord on a negative trial tension and check how long that release remains consistent with the motion?'
  ]
} satisfies StudyCase
