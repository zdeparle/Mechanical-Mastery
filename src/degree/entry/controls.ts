import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Combine a sensor offset with a signed reference',
    repair: {
      title: 'Put the signals in the same units at the subtractor',
      why: 'A feedback error is formed from two signals. The bridge measurements in Circuits show how a reference voltage and an offset can change what zero error means.',
      url: '/courses/circuits/12',
      steps: [
        text('A sensor gives 0.5 V at zero travel and rises by 0.2 V/mm. A 10 mm command should therefore correspond to a 2.5 V reference.'),
        text('At 9 mm the sensor produces 2.3 V. Reference minus measurement gives +0.2 V, equivalent to +1 mm.'),
        text('A reference of 2.0 V would give zero error at 7.5 mm. High sensitivity alone cannot repair a mismatched reference.')
      ]
    },
    checks: [
      decide('A sensor output increases with position. An actuator increases position for positive input. The input is a positive gain times a voltage difference. With a fixed reference, which difference makes a small positive position disturbance reduce the input?',
        [['Reference minus sensor', 'A rising sensor signal lowers the difference.'],
         ['Sensor minus reference', 'The disturbance would enlarge the command in the same direction.'],
         ['Reference minus a fixed zero', 'This input would ignore the measurement entirely.']],
        0, 'Follow one positive position change through the sensor while leaving the reference fixed.',
        [text('The position increase raises the sensor voltage.'),text('With a positive gain, subtracting that sensor voltage from the reference lowers the actuator input.')],
        'This local sign check alone cannot guarantee dynamic stability. Delays and inertia also matter.'),
      numerical('A position sensor reports 0.25 V at zero and adds 0.50 V per millimeter of travel. At what position does the error 3.00 V minus sensor output equal zero?',
        'Position', 'mm', 5.5, 0.001, 'Match the full sensor output to the reference, including the zero offset.',
        [text('The travel-dependent part must provide 3.00 − 0.25 = 2.75 V.'),text('Dividing by 0.50 V/mm gives 5.50 mm.')],
        'Substitution gives 0.25 + 0.50 × 5.50 = 3.00 V. The feedback error then vanishes.',
        [[6, 'A sensor with zero offset would reach 3 V at 6 mm.'], [6.5, 'A positive offset already contributes voltage, reducing the required travel.']])
    ]
  },
  {
    skill: 'Find the initial acceleration after a load change',
    repair: {
      title: 'Retain the forces present just before the change',
      why: 'A dynamic model uses the force balance at the operating point to predict the first response to a disturbance. The rigid-body equations in Dynamics separate force from moment.',
      url: '/courses/dynamics/09',
      steps: [
        text('A 2 kg table moves at constant velocity under a 7 N drive opposed by 7 N of resistance. A new 3 N opposing force appears while the other forces stay fixed.'),
        text('The original forces cancel. The remaining net force is −3 N along the positive drive axis, giving −1.5 m/s².'),
        text('With finite forces the velocity stays continuous at the instant of the change, even though acceleration changes immediately.')
      ]
    },
    checks: [
      numerical('A rotor has fixed-axis inertia 0.25 kg·m². A 3 N·m motor torque initially balances the load at steady speed. The opposing torque increases to 4.5 N·m while motor torque stays fixed. Find the immediate angular acceleration with drive positive.',
        'Angular acceleration', 'rad/s²', -6, 0.001, 'Use the signed sum of the two torques after the load changes.',
        [text('Net torque is 3 − 4.5 = −1.5 N·m.'),text('Dividing by 0.25 kg·m² gives −6 rad/s².')],
        'Over 0.1 s at this acceleration, the signed angular velocity would change by −0.6 rad/s.',
        [[-18, 'The opposing torque alone would produce −18 rad/s². The motor still acts.'], [6, 'With drive positive, a larger opposing torque gives negative acceleration.']]),
      decide('A cart of fixed positive mass is moving along a line. A finite extra force is switched on abruptly with no impulse. Which quantity can have a jump at that instant?',
        [['Position', 'A position jump would need unbounded velocity over a vanishing time.'],
         ['Acceleration', 'The net force can jump, so acceleration can jump with it.'],
         ['Velocity', 'A velocity jump requires a finite impulse over a vanishing interval.']],
        1, 'Integrate the force across an interval shrinking to the switching instant.',
        [text('A bounded force has vanishing impulse in the shrinking interval, so momentum and velocity remain continuous.'),
         text('Acceleration depends directly on force at each side of the switch and can take different limiting values.')],
        'A force step changes the slope of the velocity trace. The two sides still meet at the switching time.')
    ]
  },
  {
    skill: 'Solve simultaneous gain and error equations',
    repair: {
      title: 'Substitute the measured output back into the input',
      why: 'The first closed-loop calculation is a pair of simultaneous equations. Linear Algebra gives a test for whether those equations determine a unique output.',
      url: '/courses/linear/01',
      steps: [
        text('For dimensionless signals suppose y = 2u and u = 9 − y. Substitution gives y = 18 − 2y.'),
        text('Collect the terms in y. The result is 3y = 18, so y = 6 and u = 3.'),
        text('Check both original equations. Solving y = 2 × 9 alone would have omitted the return of the output signal.')
      ]
    },
    checks: [
      numerical('Dimensionless signals obey u = 4(5 − y) and y = 3u. What simultaneous value of y satisfies both equations?',
        'Output y', '', 60/13, 0.001, 'Replace u in the second equation with its expression in y.',
        [text('The output must satisfy y = 12(5 − y) = 60 − 12y.'),text('Consequently 13y = 60 and y = 60/13 ≈ 4.615.')],
        'The error is 5/13 and u is 20/13. Multiplying u by three returns 60/13.',
        [[60, '60 would result from multiplying the full reference by both gains before subtracting the output.'], [5, 'At y = 5 the first equation forces u to zero, contradicting y = 3u.']]),
      decide('Two algebraic equations are y = 2u and u = 3 + y/2. How many real pairs (u, y) satisfy both?',
        [['Exactly one', 'The equations imply two different values for the same difference u − y/2.'],
         ['Infinitely many', 'The repeated coefficient pattern would allow many solutions only with consistent constants.'],
         ['None', 'Substituting y = 2u gives u = 3 + u, a contradiction.']],
        2, 'Move the unknowns to the same side in both equations.',
        [text('The first equation gives u − y/2 = 0. The second requires u − y/2 = 3.'),
         text('A single pair cannot meet both requirements. The algebraic model has no solution.')],
        'If the constant 3 were replaced by zero, the two equations would coincide and every u could be paired with y = 2u.')
    ]
  }
] satisfies Entry[]
