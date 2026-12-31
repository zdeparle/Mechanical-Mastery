import drawing from '../../figures/labs/robotics/09'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can two joint torque channels share one mass matrix?',
  question:'An arm identification routine returns different coupling terms when the two acceleration tests are exchanged. Does the discrepancy support a proposed correction to the second torque channel?',
  predict:'Predict which entries of a two-joint mass matrix must agree, even when the joints carry very different loads. What would a constant gain error do to one row?',
  context:[
      t('Each trial passes through the same joint positions and nonzero velocities with a different joint acceleration. Motion is planar. In these coordinates a rigid arm has a symmetric positive definite mass matrix M. Gravity, velocity-dependent terms and repeatable friction combine into a common vector c at this state.',String.raw`\tau=M\ddot q+c,\qquad M_{12}=M_{21}`),
      t('Both torque channels report torque at the joints. Channel 1 has a verified scale. The candidate explanation is that channel 2 reports a positive constant gain g times its true torque. Assume no additive sensor offset and no changes in external force.'),
      t('Use opposite accelerations to remove c. A fit that restores reciprocity must also predict both mixed tests, and the software must be independently calibrated before use.'),
    ],
  record:{
    title:'Matched-state torque log',
    method:'Synthetic joint torques were computed with a coupled rigid-body model. A scale factor was applied to one channel, then torques were rounded to 0.001 N·m. Accelerations are exact inputs. Identify the model from rows 1 through 4 and reserve rows 5 and 6.',
    columns:['α₁ (rad/s²)', 'α₂ (rad/s²)', 'Log 1 (N·m)', 'Log 2 (N·m)'],
    rows:[
      [2,0,8.4,2.08],
      [-2,0,3.6,1.12],
      [0,2,6.6,2],
      [0,-2,5.4,1.2],
      [1.2,-4,6.24,1.088],
      [-3,1.5,2.85,1.18],
    ]
  },
  tasks:[
    num('Use channel 1 to estimate the torque it needs per unit acceleration of joint 2.',
      'Coupling from channel 1','kg·m²',0.3,0.0005,
      'Choose the pair where only joint 2 accelerates. The torque slope has units of rotational inertia.',[
      t('As joint 2 acceleration goes from −2 to +2 rad/s², channel 1 rises from 5.4 to 6.6 N·m.'),
      t('The slope is 1.2/4 = 0.30 kg·m². This is the first row and second column of M.'),
    ],'The midpoint is 6.0 N·m, also the midpoint of the first two channel 1 readings.',[
      [0.24,'This is the converse slope as seen through channel 2. Channel 1 has the verified scale.'],
      [0.6,'The change in acceleration is 4 rad/s² between −2 and +2. Use the full span with the full torque difference.']
    ]),
    num('What gain g would reconcile the reciprocal slopes if the assumed model holds?',
      'Channel 2 gain','',0.8,0.0007,
      'Compute channel 2 response to joint 1 acceleration. The indicated slope is g times the true coupling.',[
      t('The second channel changes from 1.12 to 2.08 N·m across the first-joint acceleration span of 4 rad/s². Its indicated cross coefficient is 0.24 kg·m².'),
      t('Reciprocity gives 0.24 = g times 0.30, so g is 0.80.'),
    ],'The second diagonal indicated slope is 0.20 kg·m². Dividing by 0.80 gives a physical diagonal of 0.25 kg·m².',[
      [1.25,'The reciprocal is the multiplier used to correct the displayed reading. The requested gain maps true torque to displayed torque.'],
      [0.2,'The slope in joint 2’s own acceleration channel mixes gain and its diagonal inertia. Use the cross response.']
    ]),
    num('Predict both withheld joint 2 torques in physical units. Which has the larger magnitude? Give that magnitude.',
      'Largest corrected torque on joint 2','N·m',1.475,0.001,
      'Use rows 1 through 4 to correct the midpoint and both acceleration slopes. Apply them to the last two acceleration pairs before opening their torque readings.',[
      t('The channel 2 midpoint is 1.60 N·m, so the corrected offset c₂ is 2.00 N·m. The prediction is 2 + 0.30α₁ + 0.25α₂ in N·m.'),
      t('The two physical torques are 1.360 and 1.475 N·m. Multiplying by 0.80 reproduces the withheld channel 2 readings.'),
    ],'Channel 1 uses 6 + 1.20α₁ + 0.30α₂ and gives 6.24 and 2.85 N·m. The two mixed tests agree in both channels.',[
      [1.18,'This is the larger indicated reading. The proposed calibration acts on the entire channel.'],
      [1.36,'This is the first mixed trial. Evaluate the sign of both acceleration contributions on the second trial.']
    ]),
    decide('Consider the arm trials alone, before the separate reference calibration. Require every mixed-trial torque prediction to agree with its log within 0.005 N·m and M to be symmetric positive definite. What do these arm trials establish?',[
      ['The corrected gain passes internally pending calibration.','The predicted readings agree and the corrected matrix is positive definite. Other modeling errors could still explain the discrepancy.'],
      ['Symmetry alone proves the torque sensor is correctly calibrated.','An unmodeled acceleration scale or configuration mismatch could also distort reciprocal slopes.'],
      ['Reject any model with nonzero coupling.','A coupled arm normally has cross terms. Positive kinetic energy permits nonzero coupling.']
    ],0,
      'For a real symmetric two-by-two matrix, check the first diagonal and determinant for positivity.',[
      t('The leading diagonal is 1.20 kg·m² and the determinant is 1.20 times 0.25 minus 0.30 squared, or 0.21 in squared inertia units.'),
      t('Both positivity tests pass. The mixed-trial torques agree to their displayed precision. The arm data establish internal consistency only. Use the separate reference pair to decide whether the same gain works at known applied torques.'),
    ],'If the true coupling vanished at this pose, a ratio of cross coefficients could not identify gain at all.'),
  ],
  report:assignment('Check a reference torque pair',
    'A separate synthetic channel check applies known torques of −3 and +3 N·m. Their indicated readings are −2.37 and +2.43 N·m. Treat reference inputs as exact and readings as rounded to 0.01 N·m. Retain a pure gain only if both residuals are at most 0.01 N·m.',
    ['Estimate gain and intercept from the pair.', 'Test the original gain-only correction.', 'Explain why the arm trials did or did not expose the issue.'],[
      t('The signed output difference is 4.80 N·m over a 6 N·m input span. The gain estimate is again 0.80. The midpoint gives an intercept of 0.030 N·m.'),
      t('The pure gain predicts −2.40 and +2.40 N·m. Both readings sit 0.030 N·m above prediction. Even 0.005 N·m of rounding cannot explain that miss.'),
      t('A constant sensor offset would disappear in the acceleration differences and enter the fitted midpoint. Check zero and several additional signed reference levels before adopting an affine calibration.'),
    ]),
  readings:[
    reading('Northwestern, Modern Robotics, understanding the mass matrix','https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-1-3-understanding-the-mass-matrix/','Review the kinetic-energy interpretation of a mass matrix and its directional coupling.'),
    reading('Northwestern, Modern Robotics, Lagrangian dynamics','https://modernrobotics.northwestern.edu/nu-gm-book-resource/chapter-8-1-lagrangian-formulation-of-dynamics-part-1-of-2/','Locate terms that remain fixed when configuration and velocity are matched across acceleration trials.'),
  ]
} satisfies Investigation
