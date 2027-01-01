import {power,accumulate,components,delta} from './bridges/physics1'
import figuresE1 from '../figures/returns/physics1/E1'
import figuresE2 from '../figures/returns/physics1/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Read velocity from a position record',
    repair: {
      preparation:[power,accumulate], related:'Related example · Reading a tangent',
      title: 'Compare a chord with a tangent',
      why: 'The first motion record mixes isolated readings with a fitted curve. The two support different claims about the velocity.',
      url: '/lesson/02-02/text',
      steps: [
        text('Let a bead move along a straight wire with x = t² − 4t meters and t in seconds. At 0 and 3 s it sits at 0 and −3 m. Its average velocity is −1 m/s.'),
        text('At 3 s the tangent gives a different result.', String.raw`v(3)=\left.(2t-4)\right|_{t=3}\,\mathrm{m/s}=2\,\mathrm{m/s}`),
        text('The bead turned at 2 s. Its net displacement can point left even while it moves right at the finish.')
      ]
    },
    checks: [
      numerical('A pen moves along a straight slot. Its signed position in millimeters is x = 2t² − 7t + 3, with t in seconds. Find its instantaneous velocity at t = 1 s.',
        'Velocity', 'mm/s', -3, 0.001, 'Differentiate before inserting the time.',
        [text('The derivative of the constant starting offset vanishes. The remaining terms give v = 4t − 7 mm/s, with t in seconds.'),
         text('At 1 s the velocity is 4 − 7 = −3 mm/s. The pen moves toward smaller coordinates.')],
        'From 0.9 to 1.1 s the position changes by −0.6 mm. The centered slope is exact here because the position is quadratic.',
        [[-5, 'The first second averages −5 mm/s. The slope changes throughout that second.'], [3, 'The speed is positive. Velocity also records which way the pen moves.']]),
      decide('A strip passes a fixed ruler. A mark is at 14 mm at 0.2 s, 10 mm at 0.3 s and 6 mm at 0.4 s. Which conclusion follows without a model for motion between readings?',
        [['The mark never reversed direction.', 'An excursion between readings could return in time for the next sample.'],
         ['At 0.3 s the velocity was exactly −40 mm/s.', 'A centered estimate needs an assumption about the curve to be exact.'],
         ['Both intervals average −40 mm/s.', 'Each signed displacement is −4 mm over 0.1 s.']],
        2, 'Compare the information at the endpoints with what is known inside each interval.',
        [text('Each interval gives the same ratio of displacement to elapsed time, −4/0.1 = −40 mm/s.'),
         text('A smooth change that vanishes at all three sample times can still alter the velocity between them or at the middle time.')],
        'Move the mark 1 mm forward and back during the first interval. The endpoint calculation stays unchanged.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Resolve a direction into signed components',
    repair: {
      preparation:[components], related:'Related example · A moment arm and a reference angle',
      title: 'Name the axis that touches the angle',
      why: 'Gravity and a launch velocity can point along different axes. Their signs have to survive the move from the sketch to the equations.',
      url: '/math/04-01',
      steps: [
        text('Take right and up as positive. A 10 m/s launch points 30° above the leftward horizontal. The horizontal leg touches the marked angle.'),
        text('Use cosine on that leg, sine on the other and then assign signs.', String.raw`(v_x,v_y)=(-10\cos30^\circ,10\sin30^\circ)\,\mathrm{m/s}\approx(-8.66,5.00)\,\mathrm{m/s}`),
        text('As the angle shrinks to zero the vertical component vanishes, while the horizontal component tends to −10 m/s.')
      ]
    },
    checks: [
      decide('A survey cart moves at 8 m/s, 30° west of north. Take x positive east and y positive north. Which pair gives (vₓ, vᵧ) in m/s to two decimals?',
        [['(−4.00, +6.93)', 'The heading lies closer to north than to west. The westward component is negative.'],
         ['(−6.93, +4.00)', 'This points 30° north of west. The stated angle starts from north.'],
         ['(+4.00, +6.93)', 'That heading lies east of north. Check the sign of the first coordinate.']],
        0, 'Start from the north arrow and turn toward the west.',
        [text('North is adjacent to the marked angle, so vᵧ = 8 cos 30°. West has magnitude 8 sin 30°.'),
         text('Putting east first gives (−4.00, +6.93) m/s after rounding.')],
        'The northward component should exceed the westward one in magnitude. Their squares add to approximately 64 m²/s².'),
      numerical('A taut cable runs from a hook to a point 9 m right and 12 m below it. The pull on the hook is 125 N along the cable. Find its signed vertical component, positive upward.',
        'Vertical pull', 'N', -100, 0.01, 'Use the signed vertical change divided by the straight cable length.',
        [text('The right triangle has hypotenuse √(9² + 12²) = 15 m. The vertical fraction of the direction is −12/15.'),
         text('Multiplying by 125 N gives −100 N.')],
        'The horizontal pull is +75 N. The two perpendicular components reconstruct 125 N.',
        [[100, 'That magnitude would point upward with this sign. The anchor is lower than the hook.'], [75, '75 N is the pull along the horizontal leg.']])
    ]
  },
  {
    skill: 'Distinguish speed from a change in velocity',
    repair: {
      preparation:[delta], related:'Related example · Braking a sled',
      title: 'Ask what changes during the interval',
      why: 'Choosing forces from the direction of travel alone fails for braking, coasting and cornering.',
      url: '/lesson/03-02/text',
      steps: [
        text('A 4 kg cart rolls east. In 2 s its eastward speed drops from 7 to 3 m/s. Its mean acceleration is (3 − 7)/2 = −2 m/s² with east positive.'),
        text('For constant mass, mean net force equals mass times mean acceleration. The result is −8 N, directed west.'),
        text('If the cart instead holds a steady 3 m/s due east, the net force is zero. A motor may still be balancing drag.')
      ]
    },
    checks: [
      numerical('A sled travels to the right on a straight horizontal track at a steady 1.4 m/s. The only horizontal forces are a horizontal tow, 18 N of drag and 7 N of sliding resistance. Use net force = mass × acceleration. How large is the tow?',
        'Tow force', 'N', 25, 0.01, 'Both resistances oppose the same motion.',
        [text('Neither speed nor direction changes. The horizontal acceleration is zero.'),
         text('Taking right as positive gives T − 18 − 7 = 0 in newtons, so T = 25 N.')],
        'Cutting the tow would leave 25 N acting to the left and the sled would slow down.',
        [[0, 'Zero is the total horizontal force. One force must balance the other two.'], [11, 'A difference would fit opposing resistances. Here they point the same way.']]),
      decide('A puck follows a circular path at constant nonzero speed. For fixed mass the net force is proportional to the rate of change of the velocity vector. Which horizontal net force maintains the turn on a level table?',
        [['Zero throughout the turn', 'Zero force would preserve the direction as well as the speed.'],
         ['Toward the circle center', 'Successive velocity arrows turn through the same angle as the radius. Their small change points inward in the limit.'],
         ['Forward along the path', 'A forward force would increase the speed.']],
        1, 'Compare equal-length velocity arrows just before and just after the rightmost point of a counterclockwise turn.',
        [text('Near the rightmost point, the puck moves upward with a small rightward component before the point and a small leftward one afterwards.'),
         text('The change points left, toward the center. Rotating this argument around the circle gives an inward net force.')],
        'An inward force is perpendicular to the instantaneous velocity. It can turn the velocity while preserving its length.')
    ]
  }
] satisfies Entry[]
