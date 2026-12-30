import figuresE1 from '../figures/returns/circuits/E1'
import figuresE2 from '../figures/returns/circuits/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Use a signed voltage between two points',
    repair: {
      title: 'Name the positive lead before subtracting',
      why: 'Circuit equations depend on the order of the terminals. Physics II defines voltage as a potential difference and connects its sign to energy transfer.',
      url: '/courses/physics2/03',
      steps: [
        text('Points A and B have potentials −1 V and +3 V relative to a common reference. A meter with its positive lead at A and negative lead at B reads −1 − 3 = −4 V.'),
        text('Swapping leads gives +4 V. Raising both listed potentials by 5 V leaves either difference unchanged.'),
        text('Choose a reference once and mark the lead order whenever the voltage is used again.')
      ]
    },
    checks: [
      numerical('Two nodes have potentials +2.5 V at P and −1.5 V at Q against the same ground. A meter has its positive lead at Q and its negative lead at P. What is the signed reading?',
        'Meter reading', 'V', -4, 0.001, 'Subtract the potential at the negative lead from that at the positive lead.',
        [text('The requested difference is VQ − VP.'),text('Using the signed potentials gives −1.5 − 2.5 = −4.0 V.')],
        'If Q became the reference, P would sit at +4 V. The same lead order would still read −4 V.',
        [[4, 'The reverse lead order gives +4 V.'], [1, 'Adding the two ground-referenced values gives 1 V. The meter reads a difference.']]),
      decide('A charge of −2 mC moves from a point at 1 V to one at 4 V. With ΔU = qΔV, what happens to its electric potential energy?',
        [['It decreases by 6 mJ.', 'The potential rises by 3 V and the charge is negative.'],
         ['It increases by 6 mJ.', 'That sign would fit a positive 2 mC charge moving between the same points.'],
         ['It decreases by 8 mJ.', 'The final potential alone misses the 1 V starting level.']],
        0, 'Use the potential at the destination minus the potential at the start.',
        [text('The signed potential change is +3 V. The charge is −0.002 coulomb.'),
         text('Their product is −0.006 J = −6 mJ.')],
        'Adding the same constant to both potentials preserves the energy change.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Accumulate charge from a current record',
    repair: {
      title: 'Use a single current arrow for the whole record',
      why: 'Physics II treats current as signed charge per time. The same accounting determines whether a component gains or loses stored charge.',
      url: '/courses/physics2/05',
      steps: [
        text('Take current into a terminal as positive. A 3 mA pulse lasts 4 ms, followed by −1 mA for 5 ms.'),
        text('The signed areas are +12 and −5 μC because a milliampere times a millisecond is a microcoulomb. The net transfer is +7 μC.'),
        text('The total magnitude carried in both directions would instead sum to 17 μC.')
      ]
    },
    checks: [
      numerical('With current to the right positive, a pulse rises linearly from 0 to 8 mA over 6 ms. It then stays at −2 mA for 5 ms after an ideal step. Find the net signed charge transferred to the right.',
        'Net charge', 'μC', 14, 0.001, 'The first area is triangular and the second lies below zero.',
        [text('The ramp carries (8/2) × 6 = 24 μC to the right. The second interval carries 2 × 5 = 10 μC to the left.'),
         text('The total signed transfer is 24 − 10 = 14 μC.')],
        'The net must be positive and smaller than the 24 μC from the first interval.',
        [[34, 'Adding both magnitudes counts total transfer in either direction.'], [38, 'A rectangle at the peak value would double the charge in the ramp.']]),
      decide('At a junction with no charge buildup, one branch carries 8 mA in and a second carries 11 mA out. A third branch has a reference arrow pointing out. What signed current must the third branch report?',
        [['+3 mA', 'This would create a further outward flow rather than supply the missing inflow.'],
         ['−3 mA', 'A negative reading on the outward arrow represents the extra 3 mA entering the junction.'],
         ['−19 mA', 'Those two given currents oppose each other in the charge balance.']],
        1, 'Treat all three outward currents as signed and sum them.',
        [text('With outward positive, the known currents sum to −8 + 11 = 3 mA.'),text('Zero buildup requires the last current to equal −3 mA.')],
        'The two physical inflows then total 8 + 3 = 11 mA, equal to the physical outflow.')
    ]
  },
  {
    skill: 'Read a first-order response from its balance',
    repair: {
      title: 'Separate the steady value from the changing part',
      why: 'A resistor and capacitor can produce a first-order equation. Differential Equations gives a way to check the starting value and long-time limit before solving a circuit.',
      url: '/courses/diffeq/03',
      steps: [
        text('Let v be in volts and t in seconds, with dv/dt = (6 − v)/2 in the corresponding units. A constant solution requires v = 6 V.'),
        text('Subtract 6 from v. The remaining difference decays by a factor exp(−t/2) from its value at zero.'),
        text('Starting at 2 V gives v = 6 − 4 exp(−t/2). The initial slope is +2 V/s and tends to zero.')
      ]
    },
    checks: [
      decide('A voltage satisfies 3 dv/dt + v = 9 with v in volts and t in seconds. It starts at 12 V. Which response fits the equation and the initial value?',
        [['9 + 3 exp(−3t)', 'The initial and final values match, but the derivative at zero would be −9 V/s.'],
         ['9 − 3 exp(−t/3)', 'At zero this gives 6 V instead of 12 V.'],
         ['9 + 3 exp(−t/3)', 'The excess of 3 V decays with time constant 3 s.']],
        2, 'Check the initial voltage and the initial derivative independently.',
        [text('The equation requires dv/dt = (9 − 12)/3 = −1 V/s initially.'),text('The function 9 + 3 exp(−t/3) starts at 12 V with that slope and decays toward 9 V.')],
        'Substituting the derivative −exp(−t/3) cancels the exponential terms for all t.'),
      numerical('A first-order model gives v(t) = 10 − 8 exp(−t/4) volts with t in seconds. How long does the voltage take to reach 6 V?',
        'Elapsed time', 's', 4*Math.log(2), 0.001, 'Compare the remaining gap to 10 V with its initial value.',
        [text('The gap has fallen from 8 V to 4 V. Thus exp(−t/4) = 1/2.'),
         text('Taking natural logarithms gives t = 4 ln 2 ≈ 2.773 s.')],
        'At 4 s the remaining fraction is 1/e, less than one half. The halfway time must be shorter.',
        [[4, '4 s is the time constant. The remaining gap then falls below half.'], [-4*Math.log(2), 'The logarithm of 1/2 and the coefficient of t are both negative.']])
    ]
  }
] satisfies Entry[]
