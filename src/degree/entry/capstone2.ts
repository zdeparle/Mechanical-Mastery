import {discrete} from '../discrete'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Relate field coverage to sample locations',
    repair: {
      title: 'Identify cell centers and boundary marks',
      why: 'The specification in Senior Design I separates coverage from sample pitch. A verification run can have the expected number of samples and still omit part of the field.',
      url: '/courses/capstone1/02',
      steps: [
        text('A 24 mm strip is divided into 12 equal cells. Each cell is 2 mm wide. One reading at each center gives positions 1, 3, …, 23 mm from the left edge.'),
        text('Marking both boundaries and every intervening cell edge would instead give 13 positions.'),
        text('A record length verifies only the count. The starting coordinate and pitch determine where the readings land.')
      ]
    },
    checks: [
      decide('A 40 mm field is divided into 100 equal cells. The first boundary is at x = 0. A sensor reports one reading at the center of every cell. What are the first and last sample coordinates?',
        [['0.20 and 39.80 mm', 'Each center lies half a pitch from its nearest outer boundary.'],
         ['0 and 39.60 mm', 'These are left edges of the first and last cells.'],
         ['0 and 40.00 mm', 'Those are the field boundaries. Including both with 0.40 mm spacing would need 101 positions.']],
        0, 'Find the pitch and then the offset of the first center from its boundary.',
        [text('The pitch is 40/100 = 0.40 mm. Half a pitch is 0.20 mm.'),
         text('The first center is at 0.20 mm and the last is at 40 − 0.20 = 39.80 mm.')],
        'Between those centers are 99 intervals of 0.40 mm, covering 39.60 mm.'),
      discrete(numerical('A reference strip has equally spaced marks from x = 0 to 75 mm inclusive, with a mark at each endpoint. The pitch is 0.25 mm. How many distinct marks must a complete verification log contain?',
        'Marks', 'count', 301, 0, 'Count the gaps, then include the starting endpoint.',
        [text('The span contains 75/0.25 = 300 equal intervals.'),text('Each interval adds one new mark after the starting mark, for 301 marks.')],
        'Numbering from zero puts the last mark at index 300. Its coordinate is 300 × 0.25 = 75 mm.',
        [[300, '300 is the number of intervals. The first mark belongs in the record.'], [299, '299 would count only the interior marks.']]),{count:['mark','marks']})
    ]
  },
  {
    skill: 'Account for motion during a sensor exposure',
    repair: {
      title: 'Track the start, midpoint and end of integration',
      why: 'The drive and sensor budget in Senior Design I separates motion during exposure from spacing between triggers. Integration tests must check both against the actual timing.',
      url: '/courses/capstone1/09',
      steps: [
        text('At constant velocity +20 mm/s an exposure opens at x = 8.000 mm and lasts 4 ms. The sensor moves 0.080 mm during that time.'),
        text('With uniform time weighting, the mean exposure position is halfway along that motion, at 8.040 mm.'),
        text('The next frame may start much later. Its trigger interval cannot replace exposure duration in the calculation of travel during one exposure.')
      ]
    },
    checks: [
      numerical('A sensor moves at 32 mm/s throughout a run. Exposures begin 5 ms apart and each lasts 1.5 ms. How far does the sensor travel during a single exposure?',
        'Exposure travel', 'μm', 48, 0.001, 'Use only the time during which the sensor integrates.',
        [text('During 0.0015 s the sensor travels 32 × 0.0015 = 0.048 mm.'),text('Multiplying by 1000 gives 48 μm.')],
        'Successive starts are 160 μm apart. The sensor integrates for 30% of each interval and travels 30% of that spacing during exposure.',
        [[160, '160 μm separates consecutive triggers.'], [24, '24 μm is the displacement from the start to the midpoint of one exposure.']]),
      decide('A sensor integrates uniformly while moving at constant signed velocity −40 mm/s for 2 ms. It starts integrating at x = 15.000 mm. What coordinate represents the mean position during that exposure?',
        [['14.920 mm', 'That is the position when integration ends.'],
         ['15.040 mm', 'The negative velocity shifts the mean toward smaller coordinates.'],
         ['14.960 mm', 'The average coordinate lies 0.040 mm below the starting value.']],
        2, 'Under constant velocity and uniform weighting, average the endpoint positions.',
        [text('The full displacement is −40 × 0.002 = −0.080 mm.'),text('Half this displacement added to 15.000 mm gives 14.960 mm.')],
        'The same result follows by evaluating the position 1 ms after integration begins.')
    ]
  },
  {
    skill: 'Separate development evidence from a verification result',
    repair: {
      title: 'Check which data influenced the chosen settings',
      why: 'The independent verification plan from Senior Design I protects a release claim from reuse of the same data that selected the design.',
      url: '/courses/capstone1/13',
      steps: [
        text('A team tunes a correction using six reference positions, then reports the residuals at those same six positions. Those residuals describe the fit.'),
        text('Freeze the correction and use reserved positions under the required load for an independent check. Keep their identities with the configuration and criterion.'),
        text('If the team changes the correction after viewing a reserved result, that observation has become development evidence for the new setting.')
      ]
    },
    checks: [
      decide('A team chooses a correction using runs A and B. Run C reveals an error, so the team adjusts the correction using C and then freezes it. Run D uses an independent specimen and is evaluated once against a predeclared limit. Which run is independent evidence for the frozen correction?',
        [['Run C, since it first exposed the error', 'C influenced the revised setting and therefore belongs to its development history.'],
         ['Run D, performed after the final adjustment', 'D played no role in selecting the frozen correction and follows the stated evaluation rule.'],
         ['Run B, since it predates the adjustment', 'B already contributed to selection of the correction.']],
        1, 'Trace which results were available when each design choice was made.',
        [text('The final correction depends on A, B and C. None of those runs was reserved from the full selection process.'),
         text('D alone supplies a fresh check of the frozen setting under the stated conditions.')],
        'One independent run supports a statement about that run. It does not by itself establish performance across every future job.'),
      discrete(numerical('A plan reserves 36 distinct specimens for a final check. Eight of them are later used to tune the hardware and seven to tune the software. Exactly three are used for both. How many remain unused by either tuning step?',
        'Reserved specimens left', 'count', 24, 0, 'Subtract the number of distinct specimens used for tuning, counting shared specimens once.',
        [text('The tuning sets contain 8 + 7 − 3 = 12 distinct specimens.'),text('The remaining untouched set contains 36 − 12 = 24 specimens.')],
        'The groups contain five hardware-only, four software-only, three shared and 24 untouched specimens. Together they total 36.',
        [[21, 'Subtracting the two set sizes independently removes each shared specimen twice.'], [12, '12 specimens entered tuning. The question asks for the rest.']]),{count:['specimen','specimens']})
    ]
  }
] satisfies Entry[]
