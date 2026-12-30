import {reported} from '../discrete'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Separate pressure, area and resultant force',
    repair: {
      title: 'Choose the pressure difference acting on the surface',
      why: 'Thermodynamics distinguishes absolute and gauge pressure. That distinction determines which pressure acts across a cover exposed to two fluids.',
      url: '/courses/thermo/01',
      steps: [
        text('A flat cover has 150 kPa absolute on its inner face and 100 kPa absolute on its outer face. Both are uniform. The net pressure is 50 kPa outward.'),
        text('Over 0.030 m² this gives 50 000 × 0.030 = 1500 N outward.'),
        text('Adding 20 kPa on both sides changes neither the difference nor the net force.')
      ]
    },
    checks: [
      numerical('A flat inspection plate of area 120 cm² has uniform absolute pressures of 170 kPa inside and 95 kPa outside. Find the net pressure force, taking outward as positive.',
        'Resultant force', 'N', 900, 0.1, 'Convert the area and subtract the two opposing pressure contributions.',
        [text('The exposed area is 120 × 10⁻⁴ = 0.012 m². The excess pressure is 75 000 Pa.'),
         text('Multiplying gives 900 N outward.')],
        'The inner fluid exerts 2040 N outward and the outer fluid exerts 1140 N inward.',
        [[2040, '2040 N is the one-sided force before including the outside pressure.'], [0.9, 'The product of kPa and m² gives kN. Express the same force in N.']]),
      decide('A flat circular diaphragm is exposed to the same uniform pressure difference in two tests. The diameter in the second test is 50% larger. What is the ratio of second to first net pressure force for a nonzero difference?',
        [['1.50', 'This scales a length. The force acts over the full disk.'],
         ['2.25', 'The area scales with the square of the diameter.'],
         ['1.25', 'The radius increases by the same percentage as the diameter.']],
        1, 'Write the force as a constant pressure difference times πd²/4.',
        [text('The pressure difference and geometric constant cancel in the ratio.'),text('The diameter factor 1.5 enters twice, giving 2.25.')],
        'A disk with twice the diameter would have four times the area. The stated increase is smaller.')
    ]
  },
  {
    skill: 'Read a velocity gradient across a gap',
    repair: {
      title: 'Freeze the other coordinates',
      why: 'The partial derivative from Multivariable Calculus distinguishes shear across a fluid layer from a change in velocity measured over time.',
      url: '/courses/calc3/04',
      steps: [
        text('At one instant a straight velocity profile rises from 0 to 0.6 m/s over a 3 mm gap. Divide the velocity change by the distance normal to the plates.'),
        text('The gradient is 0.6/0.003 = 200 s⁻¹. Adding the same speed to both endpoints leaves this gradient fixed.'),
        text('A time derivative of velocity would instead have units of acceleration.')
      ]
    },
    checks: [
      decide('A steady velocity component is u(x,y) = ax + by² for constants a and b. Which expression measures its local change per unit y at fixed x?',
        [['a + 2by', 'That follows a path on which x and y increase together at the same rate.'],
         ['b y', 'A quadratic term contributes twice its coefficient times y to the local derivative.'],
         ['2b y', 'At fixed x the first term is constant.']],
        2, 'Compare the profile at y and y + h while preserving x.',
        [text('The velocity difference is b(2yh + h²). The term ax cancels.'),text('Divide by h and let h tend to zero to obtain 2by.')],
        'The profile is symmetric about y = 0 and its transverse slope there must vanish.'),
      reported(numerical('With y in meters, a velocity profile in m/s is u = 8 − 500y². Find the signed derivative du/dy at y = 40 mm.',
        'Velocity gradient', 's⁻¹', -40, 0.01, 'Express the coordinate in meters before evaluating the derivative.',
        [text('The derivative in reciprocal seconds is −1000y with y in meters.'),text('At 0.040 m it is −40 s⁻¹.')],
        'At 39 and 41 mm the speeds are 7.2395 and 7.1595 m/s. Their difference over 0.002 m gives −40 s⁻¹.',
        [[-40000, 'Using a numerical coordinate of 40 in this formula treats the distance as meters.'], [7.2, '7.2 m/s is the local velocity itself.']]),'nonperiodic rate')
    ]
  },
  {
    skill: "Predict storage under continuous drainage",
    repair: {
      title: "Shift the volume balance to equilibrium",
      why: "A changing discharge makes stored volume a first-order balance. Differential Equations shows how the steady volume and the transient contribute separately.",
      url: "/courses/diffeq/03",
      steps: [
        text("Consider an 80 L tank holding 18 L initially. Liquid enters at 6 L/s and drains at one tenth of the stored volume per second."),
        text("The flows balance at 60 L. For time t in seconds the gap D = 60 − V in liters obeys dD/dt = −D/10, with D(0) = 42."),
        text("Thus V = 60 − 42 exp(−t/10) in liters. Every 10 s the remaining gap shrinks by a factor of e. The volume rises more slowly as the outlet catches up.")
      ]
    },
    checks: [
      numerical("A buffer starts with 110 L of liquid. The inlet supplies 4 L/s and the only outlet discharges V/(12 s), where V is the stored volume. Assume constant density and no overflow. How much liquid remains after 12 s?",
        "Stored volume", "L", 70.80852535262943, 0.00055,
        "Use inflow minus outflow. Find the steady volume before solving for how the excess changes.", [
          text("In liters and seconds the balance is dV/dt = 4 − V/12. The steady volume is 48 L, so the excess starts at 62 L."),
          text("The excess falls by the same fraction in equal times. At 12 s the volume is about 70.809 L.", String.raw`V(t)=48+62e^{-t/12},\qquad V(12)=48+62/e`),
        ],
        "The volume falls toward 48 L. Replacing the decreasing outlet rate by its initial value would predict too much drainage.",
        [[40.466738528858656, "That volume follows from an empty inlet. Account for the 4 L/s that continues to enter throughout the test."], [48, "At that volume the outlet would exactly match the inlet. The initial excess only partly decays in 12 s."]]),
      decide("A tank receives a constant positive inflow. The discharge is proportional to the stored volume with a fixed positive coefficient. At three equally spaced times the exact volumes are 91 L, 67 L and 55 L. What steady volume do these readings imply?", [
          ["43 L", "The successive drops halve. The remaining decrease after the last reading is a geometric sum of 12 L."],
          ["49 L", "The next reading is halfway from 55 L to equilibrium. The outflow still exceeds inflow there."],
          ["31 L", "That would require another 24 L drop after the third reading. The observed rate of approach leaves only half that much."],
        ], 0, "A linear balance with constant forcing makes the distance to equilibrium shrink by a fixed factor over equal intervals. Look at the two observed drops.", [
          text("The drops are 24 L and 12 L. If the excess is multiplied by r each interval, consecutive drops have the same ratio r. Here r = 1/2."),
          text("The 12 L drop from 67 L to 55 L removed half the previous excess. Another 12 L remains above equilibrium, placing it at 43 L."),
        ],
        "Subtracting 43 L gives excesses of 48, 24 and 12 L. Each is half its predecessor.")
    ]
  }
] satisfies Entry[]
