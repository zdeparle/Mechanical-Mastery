import figuresE3 from '../figures/returns/dynamics/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Differentiate a position constraint',
    repair: {
      title: 'Keep the time dependence on every coordinate',
      why: 'A linkage can impose a relation between two unknown rates. Differentiating a relation along a solution uses the same chain rule as checking a differential equation.',
      url: '/courses/diffeq/01',
      steps: [
        text('A point remains on x² + y² = 25 m². At (3, 4) m the x velocity is 2 m/s.'),
        text('The constant radius gives 2xẋ + 2yẏ = 0, hence ẏ = −3 × 2/4 = −1.5 m/s.'),
        text('The velocity (2, −1.5) is perpendicular to the radius. Its dot product with (3, 4) vanishes.')
      ]
    },
    checks: [
      numerical('A pin stays in a slot described by y = x²/(4 m). At x = 3 m its horizontal velocity component is −2 m/s. Find its signed vertical velocity, positive upward with increasing y.',
        'Vertical velocity', 'm/s', -3, 0.001, 'Find the slope of the slot and multiply by the horizontal component of velocity.',
        [text('At x = 3 m the tangent slope is 2x/(4 m) = 1.5.'),text('The vertical rate is (dy/dx)(dx/dt) = 1.5 × (−2) = −3 m/s.')],
        'The pin is on the rising side of the slot. Moving left there takes it downward.',
        [[1.5, '1.5 is a dimensionless path slope. The time rate also depends on the horizontal velocity.'], [3, 'The positive slope multiplies a negative horizontal velocity.']]),
      decide('A fixed-length link has end coordinates satisfying x² + y² = L² with L positive. At x = L and y = 0, what does the first derivative of the constraint require?',
        [['Both velocity components vanish.', 'A vertical tangent velocity is compatible with the constraint.'],
         ['Only the horizontal component must vanish.', 'At this instant the coefficient of the vertical rate is zero.'],
         ['Only the vertical component must vanish.', 'A horizontal component would change the length at first order.']],
        1, 'Substitute the point into the differentiated equation before dividing by any coordinate.',
        [text('Differentiation gives xẋ + yẏ = 0. At (L, 0) this reduces to Lẋ = 0.'),
         text('Since L is positive, ẋ must vanish. This equation supplies no value for ẏ.')],
        'A point on a rotating wheel can pass the rightmost position with a purely vertical velocity.')
    ]
  },
  {
    skill: 'Project loads into a moving direction at one instant',
    repair: {
      title: 'Resolve the vector in a local basis',
      why: 'The force projections learned in Statics also work along the tangent and normal of a curved path. The directions change from one position to another.',
      url: '/courses/statics/01',
      steps: [
        text('At one point a path has unit tangent (4/5, 3/5). A perpendicular unit direction to the left is (−3/5, 4/5).'),
        text('A 50 N force downward projects to −30 N along the tangent and −40 N along the left normal.'),
        text('Recombine the signed components. The horizontal parts cancel and the vertical parts sum to −50 N.')
      ]
    },
    checks: [
      decide('A track tangent points along (5, 12). Which unit normal points 90° counterclockwise from the tangent in a right-handed xy plane?',
        [['(12/13, −5/13)', 'This unit normal is clockwise from the tangent.'],
         ['(−5/13, 12/13)', 'Changing the sign of just the first coordinate reflects the tangent. Its dot product with (5, 12) remains nonzero.'],
         ['(−12/13, 5/13)', 'A quarter turn counterclockwise maps (x, y) to (−y, x). The original length is 13.']],
        2, 'Start from positive x. Its counterclockwise quarter turn must point along positive y.',
        [text('Normalize the tangent to (5/13, 12/13).'),text('Rotate to (−12/13, 5/13). The dot product with the tangent is zero.')],
        'The determinant of the ordered tangent and normal pair is +1, as required for this orientation.'),
      numerical('At one instant the unit tangent is (0.8, −0.6). A force has components (15, 40) N. Find its signed tangential component.',
        'Tangential force', 'N', -12, 0.001, 'Retain the sign of each tangent coordinate in the dot product.',
        [text('The x contribution is 15 × 0.8 = 12 N.'),text('The y contribution is 40 × (−0.6) = −24 N, giving −12 N in total.')],
        'The perpendicular component along (0.6, 0.8) is 41 N. The squares of 41 and −12 sum to 15² + 40².',
        [[36, 'Adding component magnitudes loses the opposing contribution in y.'], [41, '41 N is the component along the left normal.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Move a force without losing its moment',
    repair: {
      title: 'Carry the couple to the reference point',
      why: 'Rigid-body dynamics tracks the total force and its moment about the mass center. The equivalent system from Statics preserves both.',
      url: '/courses/statics/03',
      steps: [
        text('A 40 N upward force acts 0.15 m to the right of a body’s center. About the center its moment is +6 N·m with counterclockwise positive.'),
        text('Moving the upward force to the center removes this moment. Add a +6 N·m couple to the shifted force.'),
        text('A shift along the original vertical force line would require no couple because its horizontal arm stays fixed.')
      ]
    },
    checks: [
      numerical('In a plane, a 75 N rightward thrust acts 80 mm above the mass center. Replace it with the same thrust at the center. What signed couple must accompany it, counterclockwise positive?',
        'Required couple', 'N·m', -6, 0.001, 'Match the moment of the original thrust about the mass center.',
        [text('The perpendicular arm is 0.080 m. Pushing the upper edge right tends to turn the body clockwise.'),
         text('The relocated thrust has zero arm. The extra couple must supply −75 × 0.080 = −6 N·m.')],
        'About the original application point, the relocated force gives +6 N·m. The added couple cancels it.',
        [[6, 'A positive couple would turn the body counterclockwise.'], [0, 'Moving the thrust to the center removes its arm and leaves a moment to restore.']]),
      decide('Two parallel forces of 30 N act in opposite directions on lines 0.1 m apart. Which single replacement preserves their effect on an ideal rigid body?',
        [['A pure 3 N·m couple in the original turning sense', 'The forces cancel in translation and produce a nonzero moment.'],
         ['A 30 N force through the midpoint', 'That would give a net translational force.'],
         ['No applied force or couple', 'The two lines of action are distinct. Their moments survive the force cancellation.']],
        0, 'Take moments about any point on one force line.',
        [text('The net force vanishes. Take moments about a point on the first force’s line of action. Its arm is zero.'),
         text('The other supplies 30 × 0.1 = 3 N·m. A pure couple reproduces this moment.')],
        'Moving the moment center adds a term proportional to net force. That term is zero here.')
    ]
  }
] satisfies Entry[]
