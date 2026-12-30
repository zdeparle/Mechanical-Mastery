import figuresE1 from '../figures/returns/statics/E1'
import figuresE2 from '../figures/returns/statics/E2'
import figuresE3 from '../figures/returns/statics/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Select a body and its external forces',
    repair: {
      title: 'Trace each force across a boundary',
      why: 'A joint force can be essential on a single member and disappear from the equilibrium of an entire frame. Physics I uses the same distinction for linked bodies.',
      url: '/courses/physics1/03',
      steps: [
        text('A 40 N instrument sits on a 15 N tray. The tray and instrument rest on one scale. Isolate the instrument first. Gravity pulls it down with 40 N and the tray pushes it up with 40 N.'),
        text('For the tray alone, the instrument pushes down with 40 N. Add the tray weight to find the upward scale force of 55 N.'),
        text('Draw the boundary around both items. Only the two weights and the 55 N scale force cross it. The contact pair lies inside.')
      ]
    },
    checks: [
      decide('A stationary lighting head hangs from a vertical cable attached to a wall bracket. Ignore air forces and cable weight. Which two forces belong on the lighting head alone?',
        [['Earth on head and head on cable', 'The second force acts on the cable. Both entries must act on the isolated head.'],
         ['Cable on head and head on cable', 'These are an interaction pair on different bodies. The head also has weight.'],
         ['Earth on head and cable on head', 'Gravity and the cable pull act on the same isolated body.']],
        2, 'Read the object after the word “on” in each force description.',
        [text('Gravity acts down on the head and the cable pulls it up. Stationarity requires equal magnitudes.'),
         text('The bracket pulls on the far end of the cable. It has no direct contact with the head.')],
        'Cut the cable in the thought experiment. The head still has weight and loses its upward pull.'),
      numerical('An upper block of mass 3 kg sits on a 5 kg block on a level bench. Both are at rest. A clamp presses vertically down on the top block with 14 N. Use g = 9.80 m/s². Find the magnitude of the force the bench exerts on the lower block.',
        'Bench force', 'N', 92.4, 0.01, 'Enclose both blocks and leave the clamp and bench outside.',
        [text('The two weights total (3 + 5) × 9.80 = 78.4 N. The clamp adds a downward external force.'),
         text('The bench supplies 78.4 + 14 = 92.4 N upward.')],
        'The upper block passes 43.4 N down to the lower block. Adding the lower weight of 49 N gives the same support force.',
        [[78.4, 'The two weights total 78.4 N before the clamp acts.'], [43.4, '43.4 N is the force passed through the interface between the blocks.']])
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Compute a signed moment about a point',
    repair: {
      title: 'Use the perpendicular distance to the force line',
      why: 'A fixed-axis torque in Physics I becomes a moment equation for a stationary support. The lever arm can be much shorter than the part.',
      url: '/courses/physics1/08',
      steps: [
        text('A handle tip is 0.3 m right of a pivot and 0.4 m above it. A horizontal 20 N push to the right acts through the tip.'),
        text('The horizontal force line passes 0.4 m above the pivot. The push tends to rotate clockwise, so its moment is −8 N·m with counterclockwise positive.'),
        text('Sliding the point of application along this horizontal line leaves the moment unchanged. Moving the line down to the pivot reduces it to zero.')
      ]
    },
    checks: [
      numerical('A pin is at the origin, with x right and y up. At (120, 50) mm a force has components (−30, −40) N. Find its signed moment about the pin, counterclockwise positive.',
        'Moment', 'N·m', -3.3, 0.001, 'Resolve the force into two pushes and give each its own signed arm.',
        [text('The downward component contributes (0.120)(−40) = −4.8 N·m. The leftward component above the pin contributes +(0.050)(30) = +1.5 N·m.'),
         text('The sum is −3.3 N·m, a clockwise tendency.')],
        'The maximum possible moment magnitude is 0.130 m × 50 N = 6.5 N·m. This force is oblique to the arm.',
        [[-6.3, 'The two components turn the arm in opposite senses. A leftward pull above the pivot acts counterclockwise.'], [3.3, 'The downward force to the right has the larger moment. Check its sign.'], [-3300, '−3300 N·mm and −3.3 N·m describe the same moment. Check the selected unit.']]),
      decide('A 60 N push acts at the end of a 0.20 m lever. Its direction can rotate in the plane. Which change halves the moment magnitude from its maximum without changing the force?',
        [['Set the angle to the lever at 30°.', 'The perpendicular distance becomes half of the full arm.'],
         ['Set the angle to the lever at 60°.', 'The perpendicular distance is then about 87% of the arm.'],
         ['Aim directly toward the pivot.', 'The force line would pass through the pivot, removing the moment entirely.']],
        0, 'Measure the angle from the lever itself. Which component is perpendicular to it?',
        [text('A perpendicular push gives the maximum moment, 60 × 0.20 = 12 N·m.'),
         text('For a 6 N·m moment the transverse component must be 30 N. The ratio 30/60 equals sin 30°.')],
        'The supplementary angle 150° would give the same magnitude. Of the listed settings only 30° works.')
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Balance a rigid body and test a support assumption',
    repair: {
      title: 'Check both force and moment at the contacts',
      why: 'Beam reactions in statics require the force and rotation conditions from Physics I. A resting pad can push up only while it stays in contact.',
      url: '/courses/physics1/10',
      steps: [
        text('A light board rests on two pads 2 m apart. A single 80 N downward load lies 0.5 m from the left pad, between the pads.'),
        text('Moments about the left pad require the right reaction times 2 m to equal 40 N·m. The right pad supplies 20 N, leaving 60 N on the left.'),
        text('About the right pad, 60 × 2 balances 80 × 1.5 in N·m. Both reactions are upward, which the pads can supply.')
      ]
    },
    checks: [
      decide('A light rigid plank rests on smooth pads at x = 0 and 1 m. Its only load is 90 N downward at x = 1.2 m. No tie holds the plank down. What does a two-pad equilibrium calculation imply?',
        [['The right pad supplies all 90 N.', 'This balances vertical force but leaves 18 N·m about the right pad.'],
         ['The left pad would have to pull down.', 'Taking moments requires 108 N on the right and −18 N on the left. An untied pad cannot supply that pull.'],
         ['The pads share 45 N each.', 'Equal forces would put the support resultant at the midpoint.']],
        1, 'Take moments about the left pad before applying vertical balance.',
        [text('The right reaction must supply 90 × 1.2 = 108 N·m about the left pad. Dividing by its 1 m arm gives 108 N upward.'),
         text('This exceeds the 90 N load by 18 N. Vertical balance would require 18 N downward at the left pad. The proposed resting equilibrium is impossible.')],
        'The load lies beyond the entire support span. Two upward reactions can only put their resultant inside that span.'),
      numerical('A uniform horizontal beam weighs 180 N and rests at its ends 3 m apart. A 120 N load acts downward 0.5 m from the right end. Find the upward reaction at the left end.',
        'Left reaction', 'N', 110, 0.01, 'Choose the right support as the moment center. Include the beam’s own weight at midspan.',
        [text('About the right end the weights produce 180 × 1.5 + 120 × 0.5 = 330 N·m counterclockwise.'),
         text('The left reaction has a 3 m arm, so its magnitude is 330/3 = 110 N.')],
        'The other reaction is 300 − 110 = 190 N. Moments about the left give 190 × 3 = 180 × 1.5 + 120 × 2.5.',
        [[190, '190 N belongs to the support nearer the extra load.'], [20, 'The added load alone contributes 20 N to the left support. Include the beam weight.']])
    ]
  }
] satisfies Entry[]
