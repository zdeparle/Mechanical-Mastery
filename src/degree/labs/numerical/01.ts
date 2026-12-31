import drawing from '../../figures/labs/numerical/01'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'The logger says two pulses arrived together',
  question:
    'An event logger preserves total elapsed time but sometimes reports coincident pulses. Can a change in number representation recover every interval?',
  predict:
    'Two clocks store identical intervals. One counts nanoseconds from boot, the other from the first pulse. Predict which record a fixed-precision export might damage first.',
  context: [
    t(
      'The counter stores exact integer nanoseconds. Its first pulse is at B = 2⁵³ ns. The table retains each exact integer displacement d from that pulse and a suspect exported offset. Intervals run from one row to the next.',
    ),
    t(
      'The suspect exporter converts each absolute time B + d to binary64 before subtracting B. Use 53 significant binary digits and round to nearest with ties to an even last retained digit. Between the indicated powers of two, adjacent stored values differ by two ticks.',
      String.raw`2^{53}\le B+d<2^{54},\qquad \widehat d=\operatorname{fl}(B+d)-B`,
    ),
    t(
      'The event detector requires every exported interval to be strictly positive and within 0.5 ns of its counter interval. Compare with an exporter that subtracts the integer origin first and only then converts the displacement.',
    ),
  ],
  record: {
    title: 'Pulse offsets from a long-running counter',
    method:
      'Synthetic integer events and binary64 absolute-time conversion. All printed nanoseconds are exact integers. Diagnose events 1 through 5, then hold events 6 through 8 for a prediction check including interval 5 to 6.',
    columns: ['Event', 'Counter d (ns)', 'Export (ns)'],
    rows: [
      [1, 0, 0],
      [2, 1, 0],
      [3, 3, 4],
      [4, 6, 6],
      [5, 9, 8],
      [6, 13, 12],
      [7, 15, 16],
      [8, 20, 20],
    ],
  },
  tasks: [
    num(
      'What is the largest absolute error in an individual exported offset among events 1 through 5?',
      'Offset error',
      'ns',
      1,
      0.001,
      'Match counter and export in each row before taking absolute values.',
      [
        t('Export minus counter at the first five events gives 0, −1, +1, 0 and −1 ns.'),
        t(
          'The largest magnitude is 1 ns, half the distance between adjacent representable absolute timestamps.',
        ),
      ],
      'Offsets 1 and 3 are exact ties that round in opposite directions.',
      [[2, 'The spacing is 2 ns. A nearest-value offset error can reach half the spacing.']],
    ),
    num(
      'Find the largest absolute error of an adjacent interval through event 5.',
      'Interval error',
      'ns',
      2,
      0.001,
      'Take differences within each column, then compare the resulting intervals.',
      [
        t('The counter gives 1, 2, 3 and 3 ns. The export gives 0, 4, 2 and 2 ns.'),
        t(
          'From event 2 to 3 the true 2 ns interval grows to 4 ns. Its two endpoint errors reinforce, giving 2 ns of error.',
        ),
      ],
      'Adding the four signed interval errors gives the final offset error of −1 ns.',
      [[1, 'A single timestamp can move by 1 ns. Opposite endpoint errors can combine.']],
    ),
    num(
      'Predict the exported interval from event 6 to 7 using the tie rule, then compare with the stored result.',
      'Exported interval',
      'ns',
      4,
      0.001,
      'At this magnitude a tie selects the multiple of four nanoseconds among the adjacent stored values.',
      [
        t(
          'Thirteen lies between 12 and 14. The even final retained bit selects 12. Fifteen rounds to 16 by the same rule.',
        ),
        t('Their difference is 4 ns, agreeing with the export even though the counter difference is 2 ns.'),
      ],
      'The interval from 5 to 6 is accurate because both endpoints move down by one tick.',
      [[2, 'Rounding the exact interval would preserve it. This exporter rounds each absolute time first.']],
    ),
    decide(
      'Which change meets both requirements for this record?',
      [
        [
          'Recompute differences from the already rounded export using more digits.',
          'The first pair already has identical stored offsets. Extra display digits cannot separate it.',
        ],
        [
          'Form integer offsets before converting to binary64.',
          'Small integer offsets survive conversion exactly and preserve every positive interval.',
        ],
        [
          'Accept the export on the strength of its total duration.',
          'Endpoint errors can cancel while individual intervals violate the limit.',
        ],
      ],
      1,
      'Check where the first loss of information occurs.',
      [
        t(
          'The original export fails both positivity and interval accuracy. The first two pulses collapse into a single time.',
        ),
        t(
          'All integer offsets lie between 0 and 20. Binary64 represents them exactly once the common origin has been removed.',
        ),
      ],
      'Retain the origin as a separate integer if future work needs absolute timestamps.',
    ),
  ],
  report: assignment(
    'Specify a regression test for the exporter',
    'Use all eight pulses to compare the current exporter and the revised ordering. Explain what happens when the same pattern starts at 2⁵⁴ ns.',
    [
      'List the failed intervals by ending event.',
      'Compare the maximum errors and full elapsed times.',
      'Predict the new spacing and test the revised ordering at the larger origin.',
    ],
    [
      t(
        'Intervals ending at 2, 3, 4, 5, 7 and 8 fail the 0.5 ns error gate. The interval ending at 2 is also zero. Both pipelines still give 20 ns overall.',
      ),
      python(
        'Check ordering at two origins with binary64 Python floats.',
        `d = [0, 1, 3, 6, 9, 13, 15, 20]
def error(values):
    e = [a - b for a, b in zip(values, d)]
    return max(abs(y - x) for x, y in zip(e, e[1:]))
for bits in (53, 54):
    b = 2**bits
    old = [float(b + x) - b for x in d]
    new = [float((b + x) - b) for x in d]
    print(bits, error(old), error(new))`,
        `53 2.0 0.0
54 3.0 0.0`,
        'Taking adjacent differences of the offset errors measures interval damage.',
      ),
      t(
        'At 2⁵⁴ ns the spacing doubles to 4 ns. The largest observed error depends on this particular pattern. Integer subtraction first still preserves all eight offsets.',
      ),
    ],
  ),
  readings: [
    reading(
      'Driscoll & Braun · Floating-point numbers',
      'https://fncbook.com/python/floating-point/',
      'Locate the spacing change at a power of two and the role of rounding.',
    ),
    reading(
      'Python tutorial · Floating-point arithmetic and representation',
      'https://docs.python.org/3/tutorial/floatingpoint.html',
      'Check the distinction between displayed decimal digits and stored binary values.',
    ),
  ],
} satisfies Investigation
