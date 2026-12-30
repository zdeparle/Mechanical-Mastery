import figuresE3 from '../figures/returns/aero/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Convert a speed into dynamic pressure',
    repair: {
      title: 'Separate the kinetic term from static pressure',
      why: 'The mechanical energy equation in Fluids uses a kinetic term per unit volume. That same quantity scales loads measured on a small wind-tunnel model.',
      url: '/courses/fluids/07',
      steps: [
        text('A classroom fan produces a uniform 5 m/s flow at an assumed density of 1.20 kg/m³. Dynamic pressure is ½ρV² = 15 Pa.'),
        text('It is a pressure scale, so multiplying by a 0.020 m² reference area gives a force scale of 0.30 N. An actual measured force can differ from that scale.'),
        text('Doubling speed at the same density quadruples the kinetic term.')
      ]
    },
    checks: [
      numerical('A small teaching tunnel has a uniform test speed of 8 m/s and air density 1.15 kg/m³. Find the dynamic pressure q = ½ρV².',
        'Dynamic pressure', 'Pa', 36.8, 0.01, 'Square the speed before multiplying by half the density.',
        [text('The speed squared is 64 m²/s².'),text('Half the density times that value is 0.575 × 64 = 36.8 Pa.')],
        'The units are kg/(m·s²), equivalent to N/m². Multiplying by 0.10 m² would give a force scale of 3.68 N.',
        [[73.6, 'ρV² alone is twice the requested pressure scale.'], [4.6, 'Using speed to the first power leaves the wrong units.']]),
      decide('A uniform low-speed air stream slows from 9 to 6 m/s with density fixed. What fraction of the original dynamic pressure remains?',
        [['2/3', 'This is the speed fraction. Pressure uses its square.'],
         ['5/9', 'This fraction describes what was lost.'],
         ['4/9', 'The speed ratio is 2/3, so the dynamic pressure ratio is 4/9.']],
        2, 'Distinguish the fraction remaining from the relative decrease.',
        [text('The common density and factor of one half cancel.'),text('The ratio of squared speeds is 36/81 = 4/9.')],
        'The remaining and lost fractions add to 4/9 + 5/9 = 1.')
    ]
  },
  {
    skill: 'Match a dimensionless flow condition',
    repair: {
      title: 'Keep the reference length with the viscosity',
      why: 'Dimensional analysis in Fluids distinguishes two geometrically similar tests that can have different ratios of inertial to viscous effects.',
      url: '/courses/fluids/09',
      steps: [
        text('A 0.12 m model in a 2 m/s stream has Reynolds number VL/ν = 16 000 for kinematic viscosity 1.5 × 10⁻⁵ m²/s.'),
        text('A second model at 0.08 m in the same fluid needs 3 m/s to preserve the speed-length product.'),
        text('Matching this number controls one similarity condition. Other effects and differences in surface finish can still matter.')
      ]
    },
    checks: [
      decide('Two geometrically similar models use the same reference-length convention. The second has half the length and runs in a fluid with half the kinematic viscosity. Which speed matches the first Reynolds number VL/ν?',
        [['The original speed', 'Length and kinematic viscosity change in the same ratio.'],
         ['Twice the original speed', 'This compensates for length alone and overlooks the smaller viscosity.'],
         ['Half the original speed', 'The ratio L/ν already matches, so this change would halve the Reynolds number.']],
        0, 'Form the ratio of the two Reynolds numbers before substituting any speed.',
        [text('The factor from the two lengths is 1/2 and the inverse viscosity factor is 2.'),text('Their product is 1. Equal speeds therefore give equal Reynolds numbers.')],
        'With dynamic viscosity instead of kinematic viscosity, bring density into the calculation using ν = μ/ρ.'),
      numerical('A wind-tunnel model uses length 75 mm, speed 4 m/s and kinematic viscosity 1.5 × 10⁻⁵ m²/s. Find its dimensionless Reynolds number VL/ν.',
        'Reynolds number', '', 20000, 1e-9, 'Convert the length so the product of speed and length has the same units as the viscosity.',
        [text('The speed-length product is 4 × 0.075 = 0.300 m²/s.'),text('Divide by 0.000015 m²/s to obtain 20000.')],
        'Working in millimeters gives 4000 mm/s × 75 mm divided by 15 mm²/s, again 20000.',
        [[2e7, '75 mm must enter the meter-based formula as 0.075 m.'], [5e-5, 'The viscosity divided by VL is the reciprocal of the requested number.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Integrate a measured load over uneven spacing',
    repair: {
      title: 'Give each interval its actual width',
      why: 'The trapezoid rule in Numerical Methods turns pressure samples into forces. Using a single average spacing can overemphasize a densely sampled region.',
      url: '/courses/numerical/09',
      steps: [
        text('A signed pressure difference is 0, 20 and 10 Pa at x = 0, 0.1 and 0.4 m. Assume linear behavior between taps.'),
        text('The two contributions per unit span are 0.1 × 10 = 1 N/m and 0.3 × 15 = 4.5 N/m. The total is 5.5 N/m.'),
        text('Multiplying by span gives a force only if this profile applies across the span.')
      ]
    },
    checks: [
      numerical('A flat strip extends from x = 0 to 0.6 m and is 0.5 m across. A normal pressure difference is 10, 30 and 0 Pa at x = 0, 0.2 and 0.6 m. It varies linearly between taps and is uniform across the width. Find the resultant normal force.',
        'Normal force', 'N', 5, 0.001, 'Integrate along x first. The result at that stage is force per unit width.',
        [text('The interval contributions are 0.2 × (10 + 30)/2 = 4 N/m and 0.4 × (30 + 0)/2 = 6 N/m.'),text('Multiplying 10 N/m by 0.5 m gives 5 N.')],
        'The inferred mean load is 5/0.30 ≈ 16.67 Pa, between the lowest and highest pressure.',
        [[10, '10 N/m is the load per unit width.'], [4, 'A simple average of the three taps would give 4 N. The spacing and endpoint weights matter.']]),
      decide('Three taps at 0, 0.1 and 0.5 m each acquire the same +2 Pa calibration offset. How much does the trapezoidal pressure integral per unit span change between the end taps?',
        [['+0.5 N/m', 'A constant offset covers the full interval as a rectangle.'],
         ['+1.0 N/m', 'The offset contributes 2 Pa over a total width of 0.5 m.'],
         ['+3.0 N/m', 'The three readings describe a single profile over the same interval. The offset contributes once over each width.']],
        1, 'Integrate the difference between the biased and unbiased profiles.',
        [text('The difference is a constant 2 Pa on both subintervals.'),text('Its integral is 2 × 0.1 + 2 × 0.4 = 1.0 N/m.')],
        'Subdividing the same interval with additional taps would preserve this offset contribution.')
    ]
  }
] satisfies Entry[]
