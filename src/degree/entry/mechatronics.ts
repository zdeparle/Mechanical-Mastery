import figuresE3 from '../figures/returns/mechatronics/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Map sensor counts to a signed position',
    repair: {
      title: 'Anchor the calibration at a known position',
      why: 'The static calibration from Measurements links a digital count to a physical coordinate. The sign and reference determine how a stage interprets its encoder.',
      url: '/courses/measure/02',
      steps: [
        text('An encoder reads 120 counts at the home point and 920 counts at +4 mm. The calibration is linear over that travel.'),
        text('Subtract the home reading before dividing by the sensitivity of 800/4 = 200 counts/mm. At 420 counts the position is +1.5 mm.'),
        text('If the sensor direction changes, the fitted sensitivity changes sign. Keep the same physical axis in both readings.')
      ]
    },
    checks: [
      numerical('An axis reports 2400 counts at x = 0 and 1800 counts at x = +6 mm. Assume a linear scale without rollover. Find x at 2050 counts.',
        'Axis coordinate', 'mm', 3.5, 0.001, 'Calculate the signed change in counts per millimeter using both reference points.',
        [text('The scale is (1800 − 2400)/6 = −100 counts/mm.'),text('The change from home is −350 counts, so x = (−350)/(−100) = +3.5 mm.')],
        'The inferred position lies between 0 and 6 mm. The forward rule 2400 − 100x reproduces 2050.',
        [[-3.5, 'Counts decrease on positive travel. Both the change and the sensitivity have negative sign.'], [2.5, '2.5 mm is the remaining distance to the +6 mm reference.']]),
      decide('A position estimate is x = (n − n₀)/400 mm. After a reset every count n, including the home reading, increases by 25. The physical axis stays still. Which change preserves the original coordinate?',
        [['Increase n₀ by 25.', 'Both readings gain the same shift, which cancels in the difference.'],
         ['Increase the denominator to 425.', 'A common offset does not change the counts per millimeter.'],
         ['Decrease n₀ by 25.', 'That would increase the numerator by 50 counts.']],
        0, 'Test the new rule at home and at a second fixed position.',
        [text('The revised count is n + 25. The revised home count is n₀ + 25.'),text('Subtracting them restores n − n₀ with the same sensitivity.')],
        'A 1 mm displacement still produces exactly 400 additional counts.')
    ]
  },
  {
    skill: 'Relate a sample interval to unresolved motion',
    repair: {
      title: 'List both sample times and the time between them',
      why: 'Measurements shows why a sampled record cannot resolve every waveform. A stage can also move appreciably between two fresh position readings.',
      url: '/courses/measure/06',
      steps: [
        text('A sensor reports at 200 Hz. With uniform sampling the period is 1/200 = 0.005 s.'),
        text('At 0.6 m/s a stage travels 3 mm per sample. If 0.6 m/s is only a speed bound, the separation of two readings can be smaller.'),
        text('Repeated equal readings can conceal an excursion and return between sample times.')
      ]
    },
    checks: [
      decide('A sensor samples at exactly 100 Hz beginning at t = 0. Which nonzero real motion in millimeters, with t in seconds, produces a zero reading at every sample in this ideal model?',
        [['cos(2π × 100t)', 'This starts at 1 and returns to 1 at each sample.'],
         ['sin(2π × 25t)', 'At t = 0.01 s this reaches 1.'],
         ['sin(2π × 100t)', 'Each sample falls at an integer number of complete cycles.']],
        2, 'Insert t = n/100 for integer n.',
        [text('The 100 Hz sine becomes sin(2πn) = 0 at every reading.'),text('It still reaches 1 mm at t = 0.0025 s between the first two readings.')],
        'A stationary axis at zero produces the same data. A new sample timing can distinguish the two motions.'),
      numerical('A stage moves at constant 240 mm/s. Its position is read every 2.5 ms. How far does it move during three complete sample intervals?',
        'Travel', 'mm', 1.8, 0.0001, 'Convert the full elapsed time to seconds before multiplying by speed.',
        [text('Three intervals total 7.5 ms = 0.0075 s.'),text('The travel is 240 × 0.0075 = 1.8 mm.')],
        'The sample rate is 400 Hz. Each interval contains 240/400 = 0.6 mm of travel.',
        [[1.2, 'Three readings span only two intervals. The question specifies three complete intervals.'], [0.6, '0.6 mm is the travel during one interval.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Predict the effect of a held command',
    repair: {
      title: 'Mark the instant when a command becomes active',
      why: 'Sampled control distinguishes the decision time from the duration over which the actuator applies a command. That timing determines the displacement budget.',
      url: '/courses/controls/12',
      steps: [
        text('An ideal velocity source holds +20 mm/s for 0.1 s, then −10 mm/s for 0.1 s. Its displacements are +2 and −1 mm.'),
        text('The net change is +1 mm. A command arriving exactly at the end of the second interval acts only on future motion.'),
        text('If the update takes an extra sample interval, include another interval at the old command.')
      ]
    },
    checks: [
      numerical('An ideal stage holds a velocity command until the next update. Starting at x = 4 mm it receives +50 mm/s at 0 ms, −20 mm/s at 40 ms and zero at 100 ms. Find x at 100 ms.',
        'Final coordinate', 'mm', 4.8, 0.0001, 'The two held values have different durations.',
        [text('The stage first advances 50 × 0.040 = 2 mm, then moves −20 × 0.060 = −1.2 mm.'),text('Adding both to 4 mm gives 4.8 mm.')],
        'The mean velocity over 0.1 s is 8 mm/s. It adds 0.8 mm to the start.',
        [[0.8, '0.8 mm is the net displacement relative to the starting point.'], [5.5, 'A simple mean of the velocities gives the wrong time weighting.']]),
      decide('A discrete error model is eₙ₊₁ = −0.6eₙ with no forcing. For any nonzero initial error, what happens over repeated updates in exact arithmetic?',
        [['The error grows and keeps its sign.', 'The multiplier is negative with magnitude below one.'],
         ['The error shrinks and alternates sign.', 'Each step reverses the sign and leaves 60% of the preceding magnitude.'],
         ['The error reaches zero on the second update.', 'Two steps leave 0.36 times the original error.']],
        1, 'Multiply the starting error by the update factor twice.',
        [text('One update reverses sign. A second gives e₂ = 0.36e₀.'),text('The magnitude after n updates is 0.6ⁿ times the original magnitude and tends to zero.')],
        'With a starting error of 5 mm the next readings are −3 and +1.8 mm.')
    ]
  }
] satisfies Entry[]
