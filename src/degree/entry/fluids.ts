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
    skill: 'Convert mechanical work to a power requirement',
    repair: {
      title: 'Track the moving boundary over a timed interval',
      why: 'A moving wall can supply mechanical energy to a fluid. The work convention used in Thermodynamics helps keep the direction of transfer explicit.',
      url: '/courses/thermo/04',
      steps: [
        text('A belt drives a fluid layer with a steady tangential force of 30 N along its motion. In 4 s the belt travels 6 m.'),
        text('The belt supplies 30 × 6 = 180 J, averaging 45 W. The equal and opposite load on the belt removes power from it.'),
        text('The same answer follows by multiplying 30 N by the belt speed of 1.5 m/s.')
      ]
    },
    checks: [
      numerical('A piston steadily displaces 8 L in 4 s against a constant pressure difference of 60 kPa. Ignoring friction, what mean mechanical power is required to overcome this pressure difference?',
        'Required power', 'W', 120, 0.01, 'Integrate the pressure difference over the displaced volume, then divide by time.',
        [text('The work is 60 000 Pa × 0.008 m³ = 480 J.'),text('The required mean power is 480/4 = 120 W.')],
        'A 0.010 m² piston would need 600 N and move 0.80 m in 4 s, giving 600 × 0.20 = 120 W.',
        [[480, '480 J is the total work. The stroke lasts four seconds.'], [0.12, '0.12 kW represents this same power in kilowatts.']]),
      decide('Fluid pressure exerts a finite normal force on a stationary, impermeable flat wall. What mechanical power does that pressure force deliver through motion of the wall?',
        [['Zero', 'The wall has zero normal velocity, so the pressure force does no boundary work.'],
         ['Pressure times wall area', 'Pressure times area is a force. Motion in the force direction is also needed.'],
         ['Pressure times the fluid speed parallel to the wall', 'Parallel motion has no component along the normal pressure force.']],
        0, 'Identify the velocity of the material on which the force acts.',
        [text('Power is the dot product of the applied force and the velocity of its point of application.'),
         text('The wall remains fixed, so this dot product vanishes regardless of the pressure magnitude.')],
        'If the wall were a moving piston, its normal speed would enter the power calculation.')
    ]
  }
] satisfies Entry[]
