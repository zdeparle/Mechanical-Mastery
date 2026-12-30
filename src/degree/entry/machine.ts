import figuresE2 from '../figures/returns/machine/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Weight operating states by the exposure that matters',
    repair: {
      title: 'Count shaft turns separately from operating time',
      why: 'Bearing calculations in Mechanisms use revolutions. A drive design can also need power averaged over time, which gives the same operating states different weights.',
      url: '/courses/mechanisms/13',
      steps: [
        text('A drive spends 2 min at 300 rpm and 1 min at 1200 rpm. The two states contribute 600 and 1200 turns.'),
        text('The faster state occupies one third of the time and two thirds of the revolutions. A load indexed by revolutions needs the second fraction.'),
        text('For energy use, multiply the power in each state by its own duration before adding.')
      ]
    },
    checks: [
      numerical('A shaft runs for 3 min at 400 rpm carrying 10 N·m and for 1 min at 800 rpm carrying 30 N·m. Torque always acts in the direction of rotation. Find the arithmetic mean torque per revolution over the run.',
        'Mean torque per revolution', 'N·m', 18, 0.001, 'Weight the state torques by the number of revolutions in each state.',
        [text('The shaft completes 1200 turns in the first state and 800 in the second.'),
         text('The weighted sum divided by 2000 turns is (1200 × 10 + 800 × 30)/2000 = 18 N·m.')],
        'A constant 18 N·m over the same angular travel gives the same work. A fatigue calculation may require a different average.',
        [[15, '15 N·m is the mean weighted by time.'], [20, '20 N·m gives equal weight to each state.']]),
      decide('A motor runs at 500 W mechanical output for 10 s, then at 100 W for 30 s. Power is constant within each interval. What constant output would deliver the same work in the same 40 s?',
        [['300 W', 'This gives the shorter interval the same weight as the longer one.'],
         ['200 W', 'The two intervals deliver 5000 and 3000 J, totaling 8000 J over 40 s.'],
         ['400 W', 'This puts the longer duration on the 500 W state.']],
        1, 'Use energy in joules as the quantity that must match.',
        [text('The motor supplies 500 × 10 + 100 × 30 = 8000 J.'),text('The equivalent constant power is 8000/40 = 200 W.')],
        'The mean lies closer to 100 W because the motor spends three quarters of the time there.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Protect a minimum wall against positional variation',
    repair: {
      title: 'Budget both feature size and center shift',
      why: 'The manufacturing route teaches how a displaced feature consumes stock on one side. The same geometry determines a housing’s minimum remaining wall.',
      url: '/courses/manufacture/01',
      steps: [
        text('A bore of maximum radius 12.1 mm lies nominally 16 mm from a long straight wall. The center can shift toward that wall by 0.2 mm.'),
        text('The smallest wall thickness is 16 − 0.2 − 12.1 = 3.7 mm if both limits can occur together.'),
        text('A diameter increase of 0.2 mm would consume another 0.1 mm of wall, while a center shift of 0.2 mm consumes the full amount.')
      ]
    },
    checks: [
      decide('A circular hole lies beside a long straight edge. The hole center can move 0.10 mm toward it and the diameter can grow by 0.20 mm. Both extremes can occur together. What is the largest reduction in wall thickness?',
        [['0.30 mm', 'The full diameter increase reaches two sides of the hole. Only its radius increase consumes this wall.'],
         ['0.10 mm', 'Either effect alone can use 0.10 mm of wall. They can occur together.'],
         ['0.20 mm', 'The 0.10 mm radial growth combines with the 0.10 mm center shift.']],
        2, 'Track the single point on the hole nearest to the edge.',
        [text('A 0.20 mm diameter growth moves the nearest point by 0.10 mm relative to the center.'),
         text('Moving the center 0.10 mm in the same direction brings the total shift to 0.20 mm.')],
        'A hole growing at a fixed center would consume only half this amount.'),
      {...numerical("A sleeve has minimum outside diameter 38.0 mm and maximum bore diameter 31.6 mm. The centers of the two circles can be offset by up to 0.25 mm. Assume these limits can coincide. Find the least radial wall thickness.",
        "Minimum wall", "mm", 2.95, 0,
        "Start with the concentric gap between radii and then allow for the offset.", [
          text("The outside and inside radii are 19.0 and 15.8 mm in the limiting section."),
          text("The thinner side has 19.0 − 15.8 − 0.25 = 2.95 mm of wall."),
        ],
        "The opposite side has 3.45 mm. Together the walls account for the 6.4 mm difference in diameters.",
        [[3.2, "3.2 mm is the concentric thickness."], [3.45, "3.45 mm belongs to the thicker side."]]),context:"length limit",
        limitFeedback:{
          below:"That would require a larger offset or thinner concentric wall than the limits permit. Check which diameters can occur together.",
          above:"A thinner wall is possible. Subtract the center offset from the smallest concentric radial thickness.",
        }}
    ]
  },
  {
    skill: 'Apply a bounded measurement rule to a design limit',
    repair: {
      title: 'Compare the unfavorable end of the interval',
      why: 'Measurements and Experimentation separates an indicated value from a justified conformance claim. A design review needs an explicit decision rule for each limit.',
      url: '/courses/measure/03',
      steps: [
        text('A design allows deflection up to 0.50 mm. A reading of 0.46 mm carries a stated hard bound of ±0.03 mm.'),
        text('Every value from 0.43 to 0.49 mm meets the limit, so this observation establishes compliance for the tested condition under the stated bound.'),
        text('A reading of 0.49 mm with the same bound would straddle the limit. The measurement alone would leave the decision open.')
      ]
    },
    checks: [
      {...numerical("A test requires actual clamp force of at least 1200 N. The indication differs from the actual force by at most 35 N. What is the lowest reading that guarantees the requirement for that test under this bound?",
        "Minimum indicated force", "N", 1235, 0,
        "Find the smallest true force compatible with a reading R.", [
          text("The lowest possible actual force is R − 35 N."),
          text("Requiring R − 35 ≥ 1200 gives R ≥ 1235 N. Equality qualifies."),
        ],
        "At 1234 N the true value could be 1199 N, so a lower indication would leave doubt.",
        [[1200, "A reading at the limit can include an actual force below it."], [1165, "1165 N permits the actual force to reach 1200 N only at the favorable endpoint."]]),context:"specified limit",
        limitFeedback:{
          below:"The instrument may read high. Subtract the maximum reading error and compare the resulting force with the required minimum.",
          above:"This reading guarantees enough force but is stronger than necessary. Lower it until the least possible force just meets the requirement.",
        }},
      decide('A test limit allows at most 2.00 mm of travel. A 2.01 mm reading has a hard error bound of ±0.03 mm. What can this observation establish by itself?',
        [['The outcome is unresolved.', 'The allowed interval contains travel on both sides of the limit.'],
         ['The part definitely exceeds the limit.', 'A true travel of 1.98 mm is compatible with the reading.'],
         ['The part definitely meets the limit.', 'A true travel of 2.04 mm is also compatible with the reading.']],
        0, 'Compare both endpoints of the possible travel interval with the single upper limit.',
        [text('The actual travel can range from 1.98 to 2.04 mm.'),text('Some values qualify and others fail, so the stated evidence cannot prove either outcome.')],
        'A tighter bound below 0.01 mm around the same indication would put the full interval above the limit.')
    ]
  }
] satisfies Entry[]
