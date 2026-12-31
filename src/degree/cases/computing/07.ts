import {discrete} from '../../discrete'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  title: 'Which encoder count will place the probe?',
  weeks: ['03', '05', '06', '07'],
  setup:
    'A small zero error shifts an entire probe stroke. How would you choose an integer command valid for every possible shift?',
  main: {
    brief:
      'A simulated probe accepts only integer counts from 0 through 2000. Counts [0, 400, 950, 1450, 2000] indicate positions in mm of [0, 1.210, 3.080, 4.530, 6.400]. Use exact straight segments between adjacent entries. True position equals indicated position plus a single unknown offset b in [−0.008, +0.008] mm. Require true position between 3.892 and 3.938 mm inclusive for every b. Reject invalid inputs.',
    tasks: [
      {...num(
        'At command 1238, what is the exact upper bound on true position?',
        'Upper position',
        'mm',
        3.9232,
        0,
        'Interpolate between neighboring counts before applying the offset.',
        [
          t(
            'The fraction along the segment is (1238 − 950)/(1450 − 950) = 0.576. The segment gains 1.450 mm.',
          ),
          t(
            'The indicated position is 3.080 + 0.576 × 1.450 = 3.9152 mm. The positive offset gives the largest true value, 3.9232 mm.',
          ),
        ],
        'The interval spans 0.016 mm starting at 3.9072 mm.',
        [
          [
            3.9152,
            'This is the indicated coordinate. The upper physical coordinate includes the positive offset.',
          ],
          [3.9312, 'The common shift applies once.'],
        ],
      ),context:'length limit',limitFeedback:{
        below:'The probe can reach farther. Interpolate at the requested count, then apply the maximum positive shift.',
        above:'A position this high is unattainable. Recheck the two adjacent indications and apply the common offset only once.',
      }},
      discrete(num(
        'Find the smallest integer command meeting both limits for every permitted offset.',
        'First acceptable count',
        '',
        1233,
        0.01,
        'Shrink the target by the offset bound before inverting.',
        [
          t(
            'The acceptable indication range is [3.900, 3.930] mm. The surrounding segment slope is 1.450/500 = 0.002900 mm per count.',
          ),
          t(
            'The continuous lower command is 950 + 0.820/0.002900 ≈ 1232.759. Round upward. At 1233 the possible interval is [3.8927, 3.9087] mm.',
          ),
        ],
        'The preceding command can give 3.8898 mm, below the permitted lower edge.',
        [
          [
            1230,
            'This places the indication on the lower specification limit. A negative offset can carry the probe outside.',
          ],
          [1232, 'Truncating the lower root includes a count that can fall short.'],
        ],
      ),{count:['count','counts','encoder count','encoder counts','tick','ticks']}),
      decide(
        'A search finds the first strictly larger knot. What happens for a request at the final knot?',
        [
          [
            'Raise an out-of-range error when the search finds no larger count.',
            'The endpoint is an allowed input. A missing upper neighbor is expected there.',
          ],
          [
            'Extrapolate from the first interval to keep one formula.',
            'The table is piecewise linear. Early and late slopes differ.',
          ],
          [
            'Handle equality at a stored count directly, including the last one.',
            'An exact endpoint needs no second sample. Apply the same offset limits to its stored value.',
          ],
        ],
        2,
        'Distinguish a valid coordinate query from an acceptable target position.',
        [
          t('After validating input, return exact matches before interpolating.'),
          t(
            'An exact request at 2000 returns the interval about 6.400 mm, even though that interval misses this task’s target.',
          ),
        ],
        'Use separate tests for 2000, 2001 and a fractional request just inside the boundary.',
      ),
    ],
    defend:
      'Describe an algorithm returning all acceptable counts, with tests at the first accepted count and at the first count above the accepted span. Explain how you prevent rounding from changing an endpoint decision.',
    review: [
      t(
        'For each integer n, require the entire returned interval to fit. The equivalent inverse condition on this segment is',
        String.raw`3.900\le 3.080+0.002900(n-950)\le3.930.`,
      ),
      t(
        'The upper continuous endpoint is about 1243.103. Counts 1233 through 1243 work. Command 1244 can reach 3.9406 mm.',
      ),
      t(
        'Check by enumeration. On this segment compare integer tenths of a micrometre to avoid display rounding.',
      ),
    ],
  },
  transfer: {
    brief:
      'A second probe shares the same table except for an unknown indication at count 1450. All segment slopes lie between 0.0028 and 0.0036 mm per count inclusive. Keep linear interpolation, offset bound and target. Require one command for every legal table.',
    tasks: [
      {...num(
        'What is the exact largest indication allowed at the missing knot?',
        'Upper knot value',
        'mm',
        4.86,
        0,
        'Work forward from 950 and backward from 2000.',
        [
          t(
            'From 950 the missing value lies between 3.080 + 500 × 0.0028 and 3.080 + 500 × 0.0036, giving [4.480, 4.880] mm.',
          ),
          t(
            'From 2000 the interval is [6.400 − 550 × 0.0036, 6.400 − 550 × 0.0028] = [4.420, 4.860] mm. The largest common value is 4.860 mm.',
          ),
        ],
        'At that value the slopes are 0.00356 and 0.00280 mm per count.',
        [
          [
            4.88,
            'This meets the left segment limit but leaves too little rise over the final 550 counts.',
          ],
        ],
      ),context:'length limit',limitFeedback:{
        below:'A higher knot is possible. Check the upper endpoint of the overlap between the two permitted ranges.',
        above:'An indication this high leaves too little rise to the final calibration point. Test the minimum slope on that last segment.',
      }},
      {...num(
        'Among commands guaranteed to reach the lower target limit, minimize the worst overshoot of the upper target limit. Give that exact minimum overshoot.',
        'Least worst overshoot',
        'mm',
        0.19308,
        0,
        'Reach the lower edge with the shallowest slope. Test that count with the steepest admissible slope.',
        [
          t(
            'The shallowest first segment after 950 requires at least 950 + 0.820/0.0028 ≈ 1242.857 counts. Choose 1243 since higher commands only increase the upper extreme.',
          ),
          t(
            'The greatest true position there is 3.080 + 293 × 0.00356 + 0.008 = 4.13108 mm. Subtracting 3.938 leaves 0.19308 mm.',
          ),
        ],
        'The lowest possible position at this count is 3.8924 mm.',
      ),context:'length limit',limitFeedback:{
        below:'The fastest legal rise can cause more overshoot. Use the first whole count guaranteed to reach the lower edge on the slowest table.',
        above:'The least feasible count does better. Use the attainable missing knot when evaluating the worst upper position.',
      }},
      decide(
        'How should the routine handle this new probe?',
        [
          [
            'Return an unresolved placement and request a tighter calibration.',
            'Different admissible tables demand incompatible commands.',
          ],
          [
            'Copy the missing entry from the previous probe.',
            'Identical endpoints leave freedom at the interior knot.',
          ],
          [
            'Bridge the gap with one straight segment and guarantee its result.',
            'That selects one possible response and ignores others allowed by the slope limits.',
          ],
        ],
        0,
        'Compare command ranges for the two extreme rises.',
        [
          t(
            'The steepest permitted rise reaches the upper guarded indication at about count 1188.76.',
          ),
          t(
            'A command low enough for that response cannot serve every shallower one. Return the unresolved status with the bounds.',
          ),
        ],
        'A missing entry outside the relevant segment need not affect every query.',
      ),
    ],
    defend:
      'Exhibit two legal tables that rule out a universal command. Explain how to distinguish an impossible calibration table from an unresolved placement.',
    review: [
      t(
        'Filling the knot with 4.480 or 4.860 mm respects both slope bounds. The first requires at least 1243 counts and the second allows at most 1188 for this target.',
      ),
      t(
        'An empty intersection of knot intervals would contradict the calibration assumptions. Here the intersection is nonempty. The uncertainty prevents a common command.',
      ),
    ],
  },
  rubric: [
    'Did I distinguish indication, possible true position and an accepted command?',
    'Did I test the inclusive limits without first rounding displayed positions?',
    'Did I constrain the unknown knot from both neighbors and construct two admissible cases?',
  ],
} satisfies StudyCase
