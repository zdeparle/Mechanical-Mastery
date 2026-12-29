import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Check whether a pair of links can close',
    repair: {
      title: 'Compare joint distance with the extreme reaches',
      why: 'The position constraints from Dynamics apply before any velocity calculation. A linkage must first fit between its fixed pivots.',
      url: '/courses/dynamics/01',
      steps: [
        text('Two rigid links of 70 and 40 mm meet at a free pin. Their remote ends can be 110 mm apart when extended and 30 mm apart when folded back.'),
        text('A spacing strictly between those extremes allows two mirror positions of the free pin in a plane if there are no stops or interference.'),
        text('At either extreme the pin lies on the pivot line. A change that lengthens one link can also increase the minimum reach.')
      ]
    },
    checks: [
      decide('A planar chain has two rigid links 55 and 35 mm long and one free pin between them. With freely rotating joints and no interference, which fixed-pivot spacing gives exactly one possible location of the free pin?',
        [['20 mm', 'The links are fully folded and the two circles touch internally.'],
         ['60 mm', 'Two distinct mirror positions satisfy the length constraints.'],
         ['95 mm', 'The fully extended links reach only 90 mm.']],
        0, 'The two circles centered at the fixed pivots can cross, touch or miss one another.',
        [text('The extreme spacings are 55 − 35 = 20 mm and 55 + 35 = 90 mm.'),text('Only 20 mm among the candidates is an extreme. The free pin is then collinear with the pivots.')],
        'At 20 mm separation, the distance along the pivot line from the first pivot to the free pin is 55 mm, leaving 35 mm to the second pivot.'),
      numerical('A 95 mm link and a 62 mm link join two adjustable mounting pivots through one free pin. The pivots are initially 40 mm apart. Ignoring interference, how much farther can the pivots move toward each other before the links become fully folded?',
        'Available approach', 'mm', 7, 0.001, 'Compute the smallest permitted separation, then compare it with the current one.',
        [text('The folded spacing is the difference of the lengths, 95 − 62 = 33 mm.'),text('The remaining approach is 40 − 33 = 7 mm.')],
        'Another 1 mm of approach beyond that would require the 95 mm link to span more than 62 + 32 mm.',
        [[33, '33 mm is the final separation. The requested value is the change in separation.'], [117, '117 mm is the motion available toward full extension.']])
    ]
  },
  {
    skill: 'Combine translation and rotation of a rigid link',
    repair: {
      title: 'Rotate the displacement from the moving reference point',
      why: 'A coupler rarely has a fixed pin. The rigid-body velocity relation from Dynamics gives a second point’s motion even while the first moves.',
      url: '/courses/dynamics/06',
      steps: [
        text('Point A moves right at 0.5 m/s. Point B is 0.2 m above A on a link rotating counterclockwise at 3 rad/s.'),
        text('The rotational velocity of B relative to A points left with magnitude 3 × 0.2 = 0.6 m/s. Adding the translation gives 0.1 m/s left.'),
        text('The difference in velocities has no component along the straight link. A component along it would change the length.')
      ]
    },
    checks: [
      numerical('An instant finds B 150 mm to the right of A on a rigid link. A moves down at 0.4 m/s. The link rotates counterclockwise at 6 rad/s. Taking upward as positive, find the vertical velocity of B.',
        'Vertical velocity', 'm/s', 0.5, 0.0001, 'The right end rises relative to A for counterclockwise rotation.',
        [text('The relative vertical speed is 6 × 0.150 = 0.9 m/s upward.'),text('Add the reference motion to get −0.4 + 0.9 = +0.5 m/s.')],
        'The difference between the two vertical velocities is 0.9 m/s. Dividing by the spacing recovers 6 rad/s.',
        [[0.9, '0.9 m/s is relative to A, which itself moves downward.'], [1.3, 'The two vertical contributions have opposite signs.']]),
      decide('Two distinct points on a rigid link have exactly the same velocity vector at one instant in planar motion. What follows at that instant?',
        [['The link must be stationary.', 'A common nonzero translation gives equal velocities.'],
         ['Its angular velocity is zero.', 'The relative speed equals the magnitude of angular velocity times their nonzero separation.'],
         ['Its angular acceleration is zero.', 'An instant of zero angular velocity can occur at a reversal with finite angular acceleration.']],
        1, 'Subtract the two point velocities. What multiplies the nonzero distance between the points?',
        [text('The rigid-link relative velocity is perpendicular to the link and has magnitude |ω| times the point spacing.'),
         text('The difference vanishes, so ω = 0 at this instant. Its derivative remains undetermined.')],
        'A link moving in translation while starting to rotate can meet these conditions.')
    ]
  },
  {
    skill: 'Track torque through a stepped load path',
    repair: {
      title: 'Cut a shaft between torque inputs and outputs',
      why: 'The torsion calculation in Mechanics of Materials requires the torque crossing each section. Several driven components can share one shaft without carrying equal torques.',
      url: '/courses/solids/05',
      steps: [
        text('A motor supplies 90 N·m to a shaft at constant speed. Two pulleys in sequence remove 35 and 55 N·m. Ignore drag.'),
        text('A cut before both pulleys transmits 90 N·m. A cut between them transmits 55 N·m because the first pulley has taken 35 N·m.'),
        text('A cut beyond both pulleys transmits zero torque if that end is free.')
      ]
    },
    checks: [
      decide('Two coaxial torques of equal magnitude and opposite sign act at opposite ends of a stationary uniform shaft. No other torques act. What is the internal torque magnitude between them?',
        [['Zero at every section', 'The external sum is zero for the whole shaft. An isolated end still needs a balancing torque.'],
         ['Twice one applied magnitude', 'Each isolated end carries just one applied torque.'],
         ['One applied magnitude', 'A cut must balance the torque on either retained end.']],
        2, 'Cut through the shaft and keep just the left portion.',
        [text('Only one external end torque acts on the retained piece.'),text('Static equilibrium requires an equal and opposite torque across the cut.')],
        'The internal torques on the two faces cancel on reassembly, leaving the original pair of external torques.'),
      numerical('A motor at the left end delivers 160 N·m to a shaft turning at steady speed. Three successive outputs remove 45, 35 and 80 N·m. Ignore other torques. What torque magnitude crosses a cut between the first two outputs?',
        'Transmitted torque', 'N·m', 115, 0.01, 'Compare the torque entering the first output with the torque it removes.',
        [text('The motor supplies 160 N·m before any output. The first removes 45 N·m.'),text('The next segment must carry 160 − 45 = 115 N·m.')],
        'A cut viewed from the other end gives 35 + 80 = 115 N·m.',
        [[80, '80 N·m is the torque left after two outputs.'], [160, '160 N·m reaches the first output before it draws torque.']])
    ]
  }
] satisfies Entry[]
