import figuresE1 from '../figures/returns/thermo/E1'
import figuresE3 from '../figures/returns/thermo/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Relate pressure difference to a force balance',
    repair: {
      title: 'Keep both faces of a piston in the balance',
      why: 'A moving boundary transmits force. Isolating the piston as in Physics I shows when an outside pressure must be included in the gas pressure.',
      url: '/courses/physics1/03',
      steps: [
        text('A stationary frictionless piston of area 0.020 m² supports a total downward weight of 300 N. Air above it is at 98 kPa absolute.'),
        text('The extra pressure needed for the weight is 300/0.020 = 15 000 Pa. The gas below must supply 98 + 15 = 113 kPa absolute.'),
        text('Removing the weight would leave equal absolute pressures on both faces at equilibrium.')
      ]
    },
    checks: [
      numerical('A stationary vertical piston has equal exposed areas of 50 cm² on both faces. Above it are air at 100 kPa absolute and a total downward mechanical load of 80 N including piston weight. Ignore friction. What is the absolute pressure of the gas below?',
        'Gas pressure', 'kPa', 116, 0.01, 'Convert area to square meters and distinguish the pressure difference from the absolute pressure.',
        [text('The exposed area is 0.005 m². Balancing the mechanical load requires 80/0.005 = 16 000 Pa of extra pressure.'),
         text('The absolute gas pressure is 100 + 16 = 116 kPa.')],
        'The gas pushes up with 580 N. Atmospheric pressure contributes 500 N downward and the load supplies the other 80 N.',
        [[16, '16 kPa is the required excess over the air pressure.'], [84, 'A pressure below the air pressure would reinforce the downward mechanical load.']]),
      decide('A gauge reads inside pressure minus ambient pressure. It is attached to a sealed vessel whose internal absolute pressure remains fixed. Ambient pressure falls by 3 kPa. How does the gauge reading change?',
        [['It rises by 3 kPa.', 'The subtracted reference pressure decreases.'],
         ['It falls by 3 kPa.', 'That would follow from a fall in internal pressure at fixed ambient pressure.'],
         ['It remains fixed.', 'The inside pressure is fixed, but the reference used by this gauge changes.']],
        0, 'Write the gauge difference twice, before and after the reference changes.',
        [text('The change in the reading equals the change in internal pressure minus the change in ambient pressure.'),
         text('Subtracting −3 kPa from zero gives a +3 kPa change.')],
        'At 140 kPa inside, changing the outside from 100 to 97 kPa moves the reading from 40 to 43 kPa.')
    ]
  },
  {
    skill: 'Form an absolute temperature ratio',
    repair: {
      title: 'Distinguish a temperature from a temperature rise',
      why: 'The ideal-gas relation in Chemistry uses temperatures measured from absolute zero. Many thermal balances instead need only a difference.',
      url: '/courses/chemistry/05',
      steps: [
        text('An ideal gas warms from 20 to 40 °C. The rise is 20 K, while the endpoint temperatures are 293.15 K and 313.15 K.'),
        text('At fixed mass and volume, absolute pressure scales by 313.15/293.15, about 1.068.'),
        text('A Celsius ratio would change if a different reference zero were chosen. The kelvin ratio measures the physical change in this model.')
      ]
    },
    checks: [
      decide('For a fixed amount of an ideal gas at fixed volume, absolute pressure doubles from a state at 25 °C. Which final temperature does the model give?',
        [['50 °C', 'Twice a Celsius reading depends on the arbitrary Celsius zero.'],
         ['323.15 °C', 'The absolute temperature doubles from 298.15 K to 596.30 K.'],
         ['596.30 °C', '596.30 is the numerical endpoint on the kelvin scale.']],
        1, 'Apply the pressure ratio to the initial temperature in kelvin, then convert back.',
        [text('At fixed volume, absolute pressure divided by absolute temperature is constant.'),
         text('The initial temperature is 25 + 273.15 = 298.15 K. Doubling gives 596.30 K. Subtract 273.15 to obtain 323.15 °C.')],
        'The required rise in kelvin equals the starting absolute temperature, 298.15 K.'),
      numerical('An ideal gas in a sealed rigid tank starts at 300 K and 160 kPa absolute. Its temperature rises by 45 °C. Find the final absolute pressure.',
        'Final pressure', 'kPa', 184, 0.01, 'One Celsius degree of rise is one kelvin of rise.',
        [text('The final absolute temperature is 300 + 45 = 345 K.'),
         text('At fixed amount and volume, pressure scales by 345/300 = 1.15. The result is 184 kPa.')],
        'The 15% rise adds 24 kPa to the original pressure.',
        [[24, '24 kPa is the pressure increase. Include the starting pressure.'], [169.68, '318.15 K is the absolute temperature at 45 °C. The stated 45 degrees describe a rise.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Integrate a changing mechanical load',
    repair: {
      title: 'Match the load to the distance it acts through',
      why: 'The work integral from Calculus II also applies to a moving gas boundary. A force sample and the total stroke alone may give the wrong work.',
      url: '/courses/calc2/07',
      steps: [
        text('A resisting load increases linearly from 100 to 260 N through 0.20 m. A drive balances it throughout slow motion.'),
        text('The work supplied is a rectangle of 100 × 0.20 = 20 J plus a triangle of 160 × 0.20/2 = 16 J.'),
        text('The same work follows from a constant 180 N force through the stroke. This endpoint average works because the ramp is linear in position.')
      ]
    },
    checks: [
      numerical('A drive pushes in the direction of travel with force (20 + 12x²) N, where x is measured in meters. Find the work it supplies from x = 0 to x = 2 m.',
        'Supplied work', 'J', 72, 0.01, 'Integrate the position-dependent part separately from the constant contribution.',
        [text('The constant part supplies 20 × 2 = 40 J. The variable part has antiderivative 4x³ in joules for x in meters.'),
         text('Its contribution is 32 J, giving 72 J in total.')],
        'The straight chord joining the endpoint forces lies above the quadratic. Its 88 J estimate exceeds the exact work.',
        [[88, 'The endpoint mean would be exact for a linear force ramp. This force varies quadratically.'], [32, '32 J comes from the changing term alone. The constant force also does work.']]),
      decide('A gas pushes a piston to the right with a constant 400 N. The piston moves 30 mm left. With positive work defined as energy transferred by the gas to the piston, what is the gas work?',
        [['+12 J', 'The force and displacement point in opposite directions.'],
         ['−12 000 J', 'The product in newton millimeters must be divided by 1000 to obtain joules.'],
         ['−12 J', 'The signed displacement is −0.030 m with right positive.']],
        2, 'Use the displacement of the point where the gas applies its force.',
        [text('Convert 30 mm to 0.030 m and assign the negative sign for leftward motion.'),
         text('The product 400 × (−0.030) gives −12 J.')],
        'The piston pushes left on the gas through a leftward stroke, transferring 12 J into the gas.')
    ]
  }
] satisfies Entry[]
