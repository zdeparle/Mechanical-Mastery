import {product,scale,endpoints,period} from './bridges/calc2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Differentiate a product with a changing inner variable',
    repair: {
      preparation:[product], related:'Related example · Slopes and tangents',
      title: 'Track both contributions to the slope',
      why: 'Integration by parts starts with the product rule. A missing term can leave a perfectly plausible but incorrect work integral.',
      url: '/lesson/02-02/text',
      steps: [
        text('Consider a response f(x) = x² sin(4x) with dimensionless x in radians. Hold the sine fixed for one term and the square fixed for the other.'),
        text('The argument of the sine advances four times as fast as x. Carry that factor into the derivative.', String.raw`f'(x)=2x\sin(4x)+4x^2\cos(4x)`),
        text('At x = π/8 the sine is at its peak. Only the change in the square contributes, giving a slope of π/4.')
      ]
    },
    checks: [
      numerical(
        'A dimensionless calibration curve is f(u) = (3 − u)(1 + 2u)². Find its slope at u = 1.',
        'Slope', '', 15, 0.001, 'List the value and the derivative of each factor before combining them.',
        [
          text('At u = 1, the two factors are 2 and 9. Their slopes are −1 and 4(1 + 2u) = 12.'),
          text('Vary each factor in turn and add the two contributions.', String.raw`f'(1)=(-1)(9)+(2)(12)=15`)
        ],
        'Expanding gives 3 + 11u + 8u² − 4u³. At u = 1 its slope is 11 + 16 − 12.',
        [[-9, 'Holding the squared factor fixed gives −9. It changes with u as well.'],
         [24, 'The factor 3 − u also changes. Include its negative slope.'],
         [3, 'The inner quantity 1 + 2u has slope 2. Carry it through the square.']]
      ),
      decide(
        'A sensor model multiplies a rising gain by a decay. With dimensionless time u, the output is (2 + u) exp(−u/2). Which tangent does it have at startup, u = 0?',
        [
          ['Rising, with slope +1', 'That accounts for gain alone. The decay has a nonzero slope from the outset.'],
          ['Horizontal', 'The gain and decay contributions cancel at startup.'],
          ['Falling, with slope −1', 'That accounts for decay alone. The gain is still rising.']
        ], 1, 'Evaluate the two terms of the product rule at the same instant.',
        [
          text('The exponential starts at 1 with slope −1/2. The gain starts at 2 with slope 1.'),
          text('The initial slope is 1 × 1 + 2 × (−1/2) = 0. A horizontal tangent at one instant allows later motion.')
        ],
        'For positive u the derivative is −(u/2) exp(−u/2). The output starts falling just after the initial instant.'
      )
    ]
  },
  {
    skill: 'Recover a signed change from a rate',
    repair: {
      preparation:[scale,endpoints], related:'Related example · Accumulated change',
      title: 'Carry the lower limit through the calculation',
      why: 'Work and flow totals depend on the direction of the transfer. Losing a sign or the lower endpoint changes the physical prediction.',
      url: '/lesson/02-03/text',
      steps: [
        text('Let t count seconds and let a carriage move at (t − 3) m/s. From 1 to 4 s the velocity changes sign once.'),
        text('An antiderivative gives position up to an additive constant. Subtract the position at 1 s from that at 4 s.', String.raw`\Delta x=\left[\tfrac12t^2-3t\right]_1^4\,\mathrm m=(-4+2.5)\,\mathrm m=-1.5\,\mathrm m`),
        text('Before the reversal it travels 2 m left and afterwards 0.5 m right. The distance counter adds both lengths and reads 2.5 m.')
      ]
    },
    checks: [
      numerical(
        'A tank begins with 40 L. With t in seconds, the signed flow into it is (6 − 4t) L/s from 0 to 4 s. What is the net change in volume over the run?',
        'Volume change', 'L', -8, 0.001, 'A negative flow drains the tank. The question asks for a change, so the starting volume cancels.',
        [
          text('Integrate the linear rate in time.', String.raw`\Delta V=\left[6t-2t^2\right]_0^4\,\mathrm L=(24-32)\,\mathrm L=-8\,\mathrm L`),
          text('The tank gains 4.5 L before the reversal at 1.5 s, then loses 12.5 L.')
        ],
        'The mean of the endpoint rates is −2 L/s for this linear ramp. Four seconds at that rate leaves 32 L in the tank.',
        [[32, '32 L is the final inventory. Subtract the starting inventory to obtain the change.'],
         [17, 'Adding the two transferred volumes counts both directions as positive.'],
         [8, 'Net inflow is positive by convention. The outflow lasts longer and reaches a greater magnitude.']]
      ),
      decide(
        'A spring force along the x axis is −6x N with x in meters. A slider moves from x = 2 m to x = 1 m. Find the work done by the spring by integrating its force along the motion.',
        [
          ['−9 J', 'The force and displacement both point toward smaller x. Check the order of the limits.'],
          ['−3 J', 'Using the final position alone loses the starting contribution.'],
          ['+9 J', 'The signed integral is positive because the spring pulls in the direction of travel.']
        ], 2, 'Integrate the force from the starting coordinate to the ending coordinate.',
        [
          text('Work is the integral of force along the displacement. Here the upper limit is the smaller coordinate.', String.raw`W=\int_2^1 -6x\,dx\,\mathrm J=\left[-3x^2\right]_2^1\,\mathrm J=9\,\mathrm J`),
          text('The two endpoint forces are −12 N and −6 N. Their mean is −9 N, acting through −1 m.')
        ],
        'A 1 m move under a force that stays between 6 and 12 N in the direction of travel must give between 6 and 12 J.'
      )
    ]
  },
  {
    skill: 'Read a phase in radians and reduce a squared wave',
    repair: {
      preparation:[period], related:'Related example · Phase lag in degrees',
      title: 'Count cycles of the quantity being integrated',
      why: 'A heating calculation may use the square of a signal. Its period and mean differ from those of the original wave.',
      url: '/math/07-04',
      steps: [
        text('A displacement proportional to cos(2θ) repeats every π radians of shaft angle. A shift of π/2 reverses the displacement and preserves its square.'),
        text('Solve the double-angle identity for the squared cosine.', String.raw`\cos^2(2\theta)=\tfrac12[1+\cos(4\theta)]`),
        text('The square repeats every π/2 radians and has mean 1/2 over a full repeat. At θ = 0 it must equal 1.')
      ]
    },
    checks: [
      numerical(
        'A profile sensor reads sin(5θ), where θ is shaft angle in radians. Find the smallest positive shaft rotation that repeats the entire signed waveform.',
        'Rotation', 'rad', 2 * Math.PI / 5, 0.001, 'The angle inside the sine must advance by one complete turn.',
        [
          text('A shaft advance Δθ adds 5Δθ to the phase. A full repeat requires 5Δθ = 2π.'),
          text('Divide by five to obtain 2π/5 radians, about 1.257 rad.')
        ],
        'There are five repeats in one shaft turn, each spanning 72°.',
        [[Math.PI/5, 'Half a phase turn reverses the sign away from the zero crossings.'],
         [2*Math.PI, 'One shaft revolution repeats the waveform several times. Find the first full repeat.']]
      ),
      decide(
        'A normalized loss is sin²(3u), with u in radians. Which expression separates its constant part from its oscillating part?',
        [
          ['(1 − cos(6u))/2', 'The double-angle identity uses twice the argument of the original sine.'],
          ['(1 + cos(6u))/2', 'This gives a peak at the origin, where the stated loss vanishes.'],
          ['(1 − cos(3u))/2', 'This preserves the old frequency even though a reversal of the sine preserves its square.']
        ], 0, 'Start from cos(2v) = 1 − 2 sin²(v) and identify v.',
        [
          text('Rearrange for sin²(v), then set v = 3u.', String.raw`\sin^2(3u)=\tfrac12-\tfrac12\cos(6u)`),
          text('The constant term 1/2 remains after averaging over a full period of the loss.')
        ],
        'At u = π/6 the original sine reaches 1. At u = π/3 it returns to zero. The reduced form must agree at both points.'
      )
    ]
  }
] satisfies Entry[]
