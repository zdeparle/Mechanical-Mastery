import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Recover unknown coefficients from an identity',
    repair: {
      title: 'Compare the same powers on both sides',
      why: 'The coefficient equations used in partial fractions are small linear systems. Each power supplies a separate condition.',
      url: '/courses/calc2/04',
      steps: [
        text('Suppose a(x + 1) + b(x − 1) must equal 7x + 3 for every x. Expanding gives (a + b)x + (a − b).'),
        text('Match coefficients to get a + b = 7 and a − b = 3. Adding gives a = 5, so b = 2.'),
        text('At x = 1 the b term drops out and the two expressions both give 10.')
      ]
    },
    checks: [
      decide('For every real t, p(2t − 1) + q(t + 3) = t + 8. Which pair of equations captures the full requirement?',
        [['2p + q = 1 and −p + 3q = 8', 'The first line matches the slope and the second matches the intercept.'],
         ['2p − q = 1 and p + 3q = 8', 'The minus sign belongs to the constant multiplying p.'],
         ['2p + q = 8 and −p + 3q = 1', 'The constant on the right is 8. The coefficient of t is 1.']],
        0, 'Try t = 0 first, then collect the terms that depend on t.',
        [text('The constant term on the left is −p + 3q. It must equal 8.'),
         text('The coefficient of t is 2p + q. Matching it to 1 also fixes the behavior away from zero.')],
        'Two affine functions that agree in intercept and slope agree for every input.'),
      numerical('A fit uses a(x − 2) + b(x + 1) to reproduce 4x − 5 exactly for every x. Find a.',
        'Coefficient a', '', 3, 0.001, 'Choose an x that makes the term in b vanish.',
        [text('At x = −1 the requirement becomes −3a = −9.'),text('This gives a = 3. Matching the slope leaves b = 1.')],
        'The fitted constant is −2 × 3 + 1 = −5, and the two coefficients add to 4.',
        [[1, 'The coefficient of x + 1 is 1. The question concerns the other term.'], [4, '4 is the sum of the two coefficients.']])
    ]
  },
  {
    skill: 'Read the direction of a parameterized line',
    repair: {
      title: 'Subtract two points to remove the offset',
      why: 'A linear system with one free parameter can describe a line of solutions. Parametric curves separate its direction from its starting point.',
      url: '/courses/calc2/08',
      steps: [
        text('For (x, y) = (4 − 2t, 9 + t), t = 0 gives (4, 9) and t = 1 gives (2, 10).'),
        text('Subtract to get (−2, 1) per unit increase of t. Adding any multiple of this pair to (4, 9) stays on the line.'),
        text('A negative multiple moves in the reverse direction and still belongs to the same line.')
      ]
    },
    checks: [
      numerical('A line is given by x = 5 + 3t and y = 4 − 2t. Find the y coordinate of the point with x = 14.',
        'Coordinate y', '', -2, 0.001, 'One value of t must satisfy both coordinates.',
        [text('The x equation gives t = (14 − 5)/3 = 3.'),text('At this parameter y = 4 − 6 = −2.')],
        'Every point satisfies 2x + 3y = 22. The pair (14, −2) passes.',
        [[3, '3 is the shared parameter. Use it in the y equation.'], [-6, 'The change in y is −6 relative to the starting ordinate 4.']]),
      decide('Which pair of expressions covers exactly the same line as (1 + 2t, 3 − t) when both parameters range over all real numbers?',
        [['(1 + s, 3 − 2s)', 'The direction ratio changes from −1/2 to −2.'],
         ['(5 − 4s, 1 + 2s)', 'The new starting point is on the line and its direction is a nonzero multiple of the original direction.'],
         ['(5 − 4s, 3 + 2s)', 'The direction is parallel, but the starting point fails the original line equation.']],
        1, 'Check the starting point as well as the ratio of the two increments.',
        [text('Eliminating t gives x + 2y = 7. Substituting (5 − 4s, 1 + 2s) gives 7 for all s.'),
         text('Setting t = 2 − 2s reproduces that pair and allows every real value of t.')],
        'Setting s = 1 returns (1, 3), the original point at t = 0.')
    ]
  },
  {
    skill: 'Identify a quadratic from values and derivatives',
    repair: {
      title: 'Recover a coefficient from its derivative',
      why: 'Taylor polynomials illustrate how three independent measurements can determine three coefficients. Repeated measurements of the same quantity cannot do that.',
      url: '/courses/calc2/14',
      steps: [
        text('For p(x) = a + bx + cx², the value, slope and second derivative at zero are a, b and 2c.'),
        text('Readings of 5, −3 and 8 therefore give p(x) = 5 − 3x + 4x².'),
        text('If only the value and slope were known, changing the quadratic term would leave both readings intact.')
      ]
    },
    checks: [
      decide('A quadratic p(x) has known p(0) and p′(0). Which extra reading still leaves the coefficient of x² undetermined?',
        [['p(1)', 'At x = 1 the quadratic term contributes its full coefficient.'],
         ['p′(−1)', 'At x = −1 the quadratic coefficient enters the derivative with a factor −2.'],
         ['p(1) − p(−1)', 'The two squared terms are equal and cancel. The difference repeats information about the slope.']],
        2, 'Separate terms that change sign under x → −x from those that stay fixed.',
        [text('Write p = a + bx + cx². The known readings already fix a and b.'),
         text('Subtracting the two endpoint values gives 2b for every c. This comparison cannot distinguish different curvatures.')],
        'Both 1 + x + x² and 1 + x + 5x² give the same three readings.'),
      numerical('A quadratic p(x) = a + bx + cx² has slope −1 at x = 0 and slope 11 at x = 3. Find c.',
        'Coefficient c', '', 2, 0.001, 'The slope changes linearly. Identify its change per unit x.',
        [text('The slope rises by 12 over an interval of 3, so p″ = 4.'),text('The second derivative of cx² is 2c, giving c = 2.')],
        'With b = −1 the derivative is −1 + 4x. Both stated slopes follow.',
        [[4, '4 is the second derivative. A squared term contributes twice its coefficient.'], [6, 'A slope change of 12 spans three units of x. Account for that interval.']])
    ]
  }
] satisfies Entry[]
