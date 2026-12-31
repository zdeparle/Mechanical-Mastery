import drawing from '../../figures/labs/computing/02'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Recover a stage move across a counter rollover',
  question:
    'A positioning stage reverses during a run and its encoder wraps through zero. Which intervals can software reconstruct uniquely, and where must it flag an ambiguous move?',
  predict:
    'Sketch a small positive move starting near the highest counter value. Predict why removing all negative row differences would also discard real motion.',
  context: [
    t(
      'The encoder reports integers from 0 through 255. Each positive count moves the stage +0.125 mm and the code wraps from 255 to 0. Negative motion wraps in reverse. There is no counter reset. A physical bound limits the magnitude of motion to 800 counts per second.',
    ),
    t(
      'For a pair of consecutive rows, first compute the later code minus the earlier one. Every candidate physical increment differs from that raw difference by a whole number of 256-count spans. Keep candidates consistent with the elapsed time in seconds.',
      String.raw`d=c_{j+1}-c_j+256k,\qquad |d|\le800(t_{j+1}-t_j),\quad k\in\mathbb Z`,
    ),
    t(
      'Count all admissible increments before choosing one. A unique increment gives signed displacement between samples. Summing absolute increments gives distance only under the additional assumption of no reversal between consecutive observations. Make that assumption here.',
    ),
  ],
  record: {
    title: 'Eight unsigned encoder words',
    method:
      'The synthetic log was constructed from integer stage increments and an eight-bit repeating counter. Time in ms and codes are exact. Analyze consecutive observations through 600 ms, then reserve the final interval to test whether the same decoder can safely report a unique result.',
    columns: ['Time (ms)', 'Code (count)'],
    rows: [
      [0, 238],
      [100, 5],
      [200, 49],
      [300, 26],
      [400, 238],
      [500, 218],
      [600, 242],
      [850, 66],
    ],
  },
  tasks: [
    discrete(num(
      'Through 600 ms, how many intervals require adding or subtracting a counter span from the raw difference?',
      'Wrap corrections',
      '',
      2,
      0.001,
      'For each 100 ms interval the largest possible displacement is 80 counts.',
      [
        t('The raw increments are −233, 44, −23, 212, −20 and 24. The first and fourth violate the bound.'),
        t(
          'Adding 256 to the first and subtracting 256 from the fourth gives 23 and −44. Two intervals needed correction.',
        ),
      ],
      'The corrected increments are all within ±80 counts.',
      [
        [
          3,
          'A negative raw difference need not indicate a wrap. The −23 and −20 moves are admissible reversals.',
        ],
      ],
    ),{count:['interval','intervals','correction','corrections','wrap','wraps']}),
    num(
      'Calculate the signed displacement from the first reading to 600 ms using the corrected increments.',
      'Net motion',
      'mm',
      0.5,
      0.0005,
      'Accumulate signed counts before applying the pitch.',
      [
        t('The first six physical increments are +23, +44, −23, −44, −20 and +24 counts.'),
        t('The sum is +4 counts, giving +0.5 mm.'),
      ],
      'Both wrap corrections happen to cancel in the endpoint difference. That coincidence does not validate the intervening path.',
      [[4, 'This is the net count change. Each count represents only 0.125 mm.']],
    ),
    num(
      'Under the no-reversal-within-an-interval assumption, determine total distance through 600 ms.',
      'Travel distance',
      'mm',
      22.25,
      0.005,
      'Take absolute values after correcting each signed increment.',
      [
        t('The absolute counts total 23 + 44 + 23 + 44 + 20 + 24 = 178.'),
        t('The pitch converts these to 178·0.125 = 22.25 mm.'),
      ],
      'The much smaller net displacement comes from moving back toward the starting position.',
      [[0.5, 'Signed cancellation measures endpoint change. Distance must retain both directions.']],
    ),
    decide(
      'Should the decoder extend the reconstructed position to 850 ms without additional evidence?',
      [
        [
          'Yes, choose the smallest absolute increment automatically.',
          'The assumed bound can allow a larger reverse move as well.',
        ],
        [
          'No, because two different increments fit the data.',
          'Both possible directions meet the actual duration-dependent bound.',
        ],
        [
          'No, because a decreasing raw count means a reset.',
          'A decrease can represent genuine negative motion or a forward rollover.',
        ],
      ],
      1,
      'Compute the count bound from the actual last time gap.',
      [
        t(
          'The 250 ms interval permits up to 200 counts. The raw difference −176 and the corrected alternative +80 both qualify.',
        ),
        t(
          'The two possibilities represent −22 mm or +10 mm. The existing record does not identify which occurred.',
        ),
      ],
      'A decoder based only on adjacent code values cannot recover the missing direction.',
    ),
  ],
  report: assignment(
    'Specify a decoder that can decline a reading',
    'Accept one increment only when exactly one candidate satisfies the physical bound. Return a list of unresolved interval end times along with the cumulative distance through the last unique interval.',
    [
      'Write a loop over adjacent pairs with explicit time conversion.',
      'Show the first-six displacement and distance and both possibilities at the last timestamp.',
      'Derive a strict maximum time gap that guarantees uniqueness when the bound is valid.',
    ],
    [
      python(
        'Check the candidate list with integer millisecond arithmetic. The recorded intervals allow at most one complete span of correction in either direction.',
        `ts = [0,100,200,300,400,500,600,850]
code = [238,5,49,26,238,218,242,66]
moves, unresolved = [], []
for j in range(1, len(code)):
    raw = code[j]-code[j-1]
    limit = 800*(ts[j]-ts[j-1])
    ok = [d for d in (raw-256,raw,raw+256) if 1000*abs(d)<=limit]
    if len(ok)!=1:
        unresolved.append((ts[j], ok))
        break
    moves.append(ok[0])
print(sum(moves)*0.125, sum(map(abs,moves))*0.125, unresolved)`,
        '0.5 22.25 [(850, [-176, 80])]',
        'The loop stops accumulating at the first unresolved interval. For longer gaps the candidate range would also have to expand.',
      ),
      t(
        'At most one integer increment can qualify if the interval of admissible motion has width strictly less than 256 counts. Require 2·800Δt < 256, hence Δt < 0.160 s.',
      ),
      t(
        'At exactly 160 ms both +128 and −128 may fit the same codes. Retain timestamps and raw values so an independent direction channel can resolve such a gap later.',
      ),
    ],
  ),
  readings: [
    reading(
      'Python tutorial · Lists and slices',
      'https://docs.python.org/3/tutorial/introduction.html',
      'Check how the first and last indices of a sequence relate to its consecutive intervals.',
    ),
    reading(
      'Python tutorial · List comprehensions and paired iteration',
      'https://docs.python.org/3/tutorial/datastructures.html',
      'Use paired iteration or a comprehension to retain an explicit list of admissible increments.',
    ),
  ],
} satisfies Investigation
