import figuresE2 from '../figures/returns/heat/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Close an energy balance over a time interval',
    repair: {
      title: 'Record power crossings before calculating stored energy',
      why: 'The closed-system energy balance in Thermodynamics distinguishes a rate of heat transfer from the resulting change in stored energy.',
      url: '/courses/thermo/04',
      steps: [
        text('A rigid sealed box takes in 125 W electrically and releases heat at 95 W. With no other transfers the stored energy rises at 30 W.'),
        text('If both rates persist for 20 s, the energy gain is 30 × 20 = 600 J.'),
        text('Under steady conditions the outgoing heat rate would have to reach 125 W to maintain zero storage rate.')
      ]
    },
    checks: [
      decide('A sealed rigid unit rejects 180 W of heat steadily while receiving electrical power. No other energy crosses its boundary and its total energy is constant. What electrical input does the balance require?',
        [['0 W', 'Constant stored energy allows simultaneous transfers in opposite directions.'],
         ['360 W', 'This would leave a positive storage rate of 180 W.'],
         ['180 W', 'Input and loss must balance when the storage rate is zero.']],
        2, 'Set the time rate of change of stored energy equal to input minus output.',
        [text('Electrical power enters the unit while heat leaves it.'),text('The balance is 0 = P − 180 W, so P = 180 W.')],
        'In ten seconds both transfers total 1800 J in opposite directions.'),
      numerical('Over one minute a stationary sealed enclosure receives 5.4 kJ electrically. It releases heat at a constant 65 W with no other transfers. Find the signed change in stored energy, positive for a gain.',
        'Energy change', 'kJ', 1.5, 0.001, 'Convert the heat rate into energy for the same time interval.',
        [text('Heat leaving in 60 s totals 3900 J = 3.9 kJ.'),text('The stored energy changes by 5.4 − 3.9 = +1.5 kJ.')],
        'The average electrical input is 90 W. The net 25 W sustained for 60 s yields 1500 J.',
        [[3.9, '3.9 kJ is the outgoing transfer alone.'], [9.3, 'The two transfers cross the boundary in opposite directions.']])
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Infer a spatial slope from neighboring temperatures',
    repair: {
      title: 'Use the distance between the two readings',
      why: 'The difference formula from Numerical Methods supplies the local slope needed to infer conduction from a temperature record.',
      url: '/courses/numerical/08',
      steps: [
        text('A temperature profile measures 44 °C at 1 mm and 40 °C at 5 mm. The centered slope estimate at 3 mm is −4 K divided by 0.004 m, or −1000 K/m.'),
        text('The two readings straddle the target. Their separation is twice the offset from the target to either sensor.'),
        text('A shared constant thermometer error cancels from this difference. A position error can still change the slope.')
      ]
    },
    checks: [
      numerical('A slab has temperatures 58 °C at x = 2 mm and 52 °C at x = 8 mm. Estimate the signed heat flux in positive x at 5 mm using the centered slope and q = −k dT/dx, with k = 0.35 W/(m·K).',
        'Estimated flux', 'W/m²', 350, 0.01, 'Use the full sensor separation in meters. Keep the minus sign in the flux law.',
        [text('The estimated slope is (52 − 58)/0.006 = −1000 K/m.'),text('Multiplying by −0.35 W/(m·K) yields +350 W/m².')],
        'The warmer sensor is on the low-x side. The estimated heat transfer points toward higher x.',
        [[-350, 'The temperature falls as x increases. The given flux law reverses the gradient sign.'], [700, '3 mm is half the distance between the two sensor positions.']]),
      decide('The same +2 K zero shift is added to all sensors across a slab with a nonzero centered temperature difference. With sensor positions exact and conductivity fixed, what changes in the resulting slope estimate?',
        [['It is unchanged.', 'The difference of readings cancels a common additive shift.'],
         ['It rises by 2 K per meter.', 'The offset is a temperature. It cancels before division by distance.'],
         ['It changes sign.', 'Adding the same number preserves the order of the two temperatures.']],
        0, 'Subtract the shifted values symbolically before using the sensor spacing.',
        [text('The numerator becomes (T₂ + 2) − (T₁ + 2) = T₂ − T₁.'),text('The denominator is fixed, so the slope estimate stays the same.')],
        'Separate offsets at the two outer sensors could instead alter the difference.')
    ]
  },
  {
    skill: 'Convert a local flux into a signed total rate',
    repair: {
      title: 'Assign each face its outward direction',
      why: 'A fluid control volume counts flow leaving each face with a positive outward sign. A surface energy balance can use exactly the same convention.',
      url: '/courses/fluids/05',
      steps: [
        text('An opening of area 0.2 m² carries 3 kg/(m²·s) inward. Another of area 0.1 m² carries 5 kg/(m²·s) outward.'),
        text('The net outward transfer is −0.6 + 0.5 = −0.1 kg/s. With no other openings, the enclosed mass rises at 0.1 kg/s.'),
        text('For a heat flux in W/m², the analogous area multiplication gives watts.')
      ]
    },
    checks: [
      decide('A heat-flux vector points along positive x throughout a flat wall. The solid occupies 0 ≤ x ≤ L. Using each face’s outward normal, what are the signed outward fluxes at x = 0 and x = L respectively?',
        [['Positive, positive', 'The left face points outward along negative x.'],
         ['Negative, positive', 'Heat enters at the left face and exits at the right face.'],
         ['Positive, negative', 'This pair would describe a flux pointing along negative x.']],
        1, 'The outward normal points away from the solid at each boundary.',
        [text('At x = 0 the normal opposes the flux vector, giving a negative dot product.'),text('At x = L the normal is parallel to the flux and the dot product is positive.')],
        'If flux magnitude and area are the same at both faces, the two outward rates sum to zero.'),
      numerical('A casing loses heat through 0.12 m² at a uniform 500 W/m² and gains heat through 0.04 m² at a uniform 200 W/m². Other surfaces are insulated. Find the net outward heat rate.',
        'Net outward rate', 'W', 52, 0.001, 'Multiply each flux by its own area before combining signs.',
        [text('The outward region releases 60 W. The inward region receives 8 W.'),text('The outward total is 60 − 8 = 52 W.')],
        'At steady state an internal source of 52 W would balance these transfers if there were no other inputs.',
        [[68, 'Adding the unsigned rates counts both crossings outward.'], [48, 'Subtracting fluxes before multiplying by total area would apply both fluxes everywhere.']])
    ]
  }
] satisfies Entry[]
