import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Differentiate a changing input along a trajectory',
    repair: {
      title: 'Distinguish a local slope from a total rate',
      why: 'An evolving state can change both arguments of a rate law. The chain rule from Multivariable Calculus accounts for both effects when checking a proposed solution.',
      url: '/courses/calc3/05',
      steps: [
        text('In dimensionless variables take f(t,x) = tx² and x(t) = 1 + t. At t = 1 the partial derivative holding x fixed is x² = 4.'),
        text('Motion in x contributes an additional 2tx times dx/dt. At t = 1 this adds 4, so the total derivative is 8.'),
        text('Substituting first gives f = t + 2t² + t³. Its derivative at 1 is also 8.')
      ]
    },
    checks: [
      numerical("A model uses h(t,y) = t² + 3y with dimensionless variables. At t = 2 a sensor reports a state y = 5 and a rate dy/dt = −3. Find dh/dt along this trajectory.",
        "Total derivative", "", -5, 0.001,
        "Trace the change through t² and then through the moving state. Which quantity has the reported rate?", [
          text("With y fixed the explicit time derivative is 2t = 4. Motion of the state changes the second term at 3(dy/dt) = −9."),
          text("Both changes occur together. The total derivative is 4 − 9 = −5."),
        ],
        "For a small positive increment ε the square rises by about 4ε. The state term falls by about 9ε, leaving a net decrease of about 5ε.",
        [[4, "This derivative holds the state fixed. The state changes at the reported rate during the same time interval."], [-9, "This includes the state motion alone. The model also depends on the clock through t²."]]),
      decide('Let z(t) = exp(−2x(t)) with dimensionless inputs. At one instant x = 0 and dx/dt = −3. Which value is dz/dt there?',
        [['−2', 'That is the slope with respect to x at zero. The state is moving through that point.'],
         ['+6', 'The inner argument increases at 6 and the exponential has slope 1 at zero.'],
         ['−6', 'Both the negative exponent coefficient and the decreasing input affect the sign.']],
        1, 'First differentiate the exponent with respect to time.',
        [text('The exponent rate is −2(dx/dt) = 6.'),text('Multiplying by exp(0) leaves dz/dt = 6.')],
        'Decreasing x makes −2x larger, so the response must rise at this instant.')
    ]
  },
  {
    skill: 'Reconstruct a state from a rate and one reference value',
    repair: {
      title: 'Add the accumulated change to the known value',
      why: 'Initial conditions supply the level missing from a derivative. This is the one-dimensional version of recovering a potential difference by integration along a path.',
      url: '/courses/calc3/11',
      steps: [
        text('A reservoir receives a signed rate (3 − t) L/s with t in seconds. It holds 12 L at t = 1 s. From 1 to 3 s the rate falls linearly from 2 to zero.'),
        text('This triangle adds 2 L. The volume reaches 14 L at t = 3 s.'),
        text('Going backward from t = 3 s reverses the integral and returns the original 12 L.')
      ]
    },
    checks: [
      decide('A smooth temperature signal has a known derivative at every time in a six-minute run. No temperature has been recorded. Which result can be recovered uniquely?',
        [['Temperature at the start', 'Adding a constant to the whole record preserves the derivative.'],
         ['The mean temperature over the run', 'A constant offset changes the mean by precisely that offset.'],
         ['The change between minutes 2 and 5', 'A definite integral fixes the difference independently of any offset.']],
        2, 'Compare two signals that differ by 10 degrees everywhere.',
        [text('Two signals with the same derivative on an interval differ by a constant.'),
         text('The constant cancels in T(5) − T(2), which equals the integral of the derivative from 2 to 5.')],
        'If the derivative vanishes throughout, the change is zero while the constant level remains unknown.'),
      numerical('A carriage has velocity (2t + 1) m/s with t in seconds. Its coordinate at 4 s is 33 m. Find the coordinate at 1 s.',
        'Earlier coordinate', 'm', 15, 0.01, 'Compute the forward displacement first. Which end of the displacement is known?',
        [text('From 1 to 4 s the velocity rises linearly from 3 to 9 m/s. The mean velocity is 6 m/s.'),
         text('The forward displacement is 18 m. The earlier coordinate is 33 − 18 = 15 m.')],
        'A position function x = t² + t + 13 in meters satisfies both the velocity law and the stated final position.',
        [[18, '18 m is the displacement during the interval.'], [51, 'Adding 18 m to the final coordinate moves in the wrong time direction.']])
    ]
  },
  {
    skill: 'Fit constants using independent initial data',
    repair: {
      title: 'Write one equation for each observation',
      why: 'A pair of integration constants can only be fixed by independent conditions. Row reduction shows when two observations actually repeat one constraint.',
      url: '/courses/linear/01',
      steps: [
        text('Take y = A cos t + B sin t. At zero the value is A and the slope is B. Thus y(0) = 2 and y′(0) = −1 fix both constants.'),
        text('Replacing the slope with y(π) = −2 only repeats the constraint A = 2. It gives no information about B.'),
        text('Checking the value at π/2 would directly measure B.')
      ]
    },
    checks: [
      numerical('A dimensionless response has the form y(t) = A exp(t) + B exp(−t). At t = 0 its value is 7 and its derivative is −3. Find B.',
        'Constant B', '', 5, 0.001, 'Both exponentials start at 1. Their derivatives have opposite signs there.',
        [text('The initial value gives A + B = 7 and the derivative gives A − B = −3.'),
         text('Subtracting the derivative equation from the value equation yields 2B = 10 and B = 5.')],
        'A = 2 restores both the initial value 2 + 5 and the initial slope 2 − 5.',
        [[2, '2 is the coefficient of the growing exponential.'], [10, 'The difference of the two observations equals twice B.']]),
      decide('A model is y(t) = A + Bt. The observation y(2) = 5 is known. Which second condition is inconsistent with the model and the first observation?',
        [['2A + 4B = 11', 'Doubling the original equation must give 10 on the right.'],
         ['2A + 4B = 10', 'This repeats the original equation. It allows infinitely many pairs.'],
         ['A + 3B = 5', 'A constant solution satisfies both observations.']],
        0, 'Classify each pair as one solution, many solutions or no solution.',
        [text('The first observation gives A + 2B = 5. Multiplying by two fixes 2A + 4B at 10.'),
         text('A simultaneous requirement of 11 is impossible. Subtraction would produce 0 = 1.')],
        'A = 5 and B = 0 satisfy the two other candidates together with the original observation.')
    ]
  }
] satisfies Entry[]
