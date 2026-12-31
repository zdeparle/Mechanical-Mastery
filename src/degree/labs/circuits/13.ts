import drawing from '../../figures/labs/circuits/13'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Which converter codes justify changing the indicator?',
  question:
    'A displacement monitor flickers near its threshold. Can a pair of integer code limits prevent unsupported state changes without ignoring a real excursion?',
  predict:
    'A code reports a range of possible input voltages. Before looking at the log, sketch how a bounded analog offset expands that range at each end.',
  context: [
    t(
      'An ideal 8-bit converter spans 0 to 2560 mV, with no clipping in these trials. For true signal v and unknown error e between −8 and +8 mV, the code c is the floor of (v + e)/10. The upper end of a bin belongs to the next code.',
      String.raw`10c\le v+e<10(c+1)\qquad\text{in millivolts}`,
    ),
    t(
      'The indicator starts off. Turn on only when the code guarantees that the true voltage is at least 1300 mV. Turn off only when it guarantees a true voltage at most 1260 mV. In all other cases retain the previous state. Use the widest set of codes consistent with each rule.',
    ),
    t(
      'The design must also guarantee an on indication at every sample with true voltage at least 1330 mV and an off indication at every sample at most 1230 mV. The two bounds on error apply at each sample with either sign possible.',
    ),
  ],
  record: {
    title: 'Converter trace with a separate reference channel',
    method:
      'Synthetic integer codes generated from an analog signal with bounded additive offsets. Reference voltages are exact in the exercise. Use only the code column to determine the indicator state. Hold the reference column for the final check.',
    columns: ['Sample', 'Code', 'Reference (mV)'],
    rows: [
      [1, 124, 1243],
      [2, 128, 1278],
      [3, 130, 1296],
      [4, 129, 1292],
      [5, 131, 1320],
      [6, 130, 1308],
      [7, 127, 1276],
      [8, 125, 1254],
      [9, 124, 1248],
      [10, 126, 1263],
      [11, 131, 1315],
      [12, 123, 1238],
      [13, 132, 1330],
      [14, 123, 1230],
    ],
  },
  tasks: [
    discrete(num(
      'What is the smallest code that justifies switching on for every allowed analog error?',
      'First on code',
      '',
      131,
      0.0001,
      'The smallest possible true voltage for code c occurs at the lower bin edge with a positive error of 8 mV.',
      [
        t('The true voltage must be at least 10c − 8 mV. Require 10c − 8 ≥ 1300.'),
        t(
          'The continuous boundary is 130.8, so code 131 is the first qualifying integer. Its true lower bound is 1302 mV.',
        ),
      ],
      'Code 130 could occur with a true signal as low as 1292 mV.',
      [
        [
          130,
          'This uses the bin edge directly. A positive input error can push a lower true signal into code 130.',
        ],
      ],
    ),{count:['code','codes']}),
    discrete(num(
      'What is the largest code that justifies switching off?',
      'Last off code',
      '',
      124,
      0.0001,
      'Use the upper edge of the entire code bin and the most negative error.',
      [
        t(
          'The true voltage is below 10(c + 1) + 8 mV. For an unconditional off decision require that upper endpoint to be no greater than 1260.',
        ),
        t('This gives c ≤ 124.2. The largest integer is 124. Its possible true voltage is below 1258 mV.'),
      ],
      'For code 125 a true voltage of 1262 mV is possible, even though the displayed code begins at 1250 mV.',
      [
        [
          125,
          'The full bin width matters at the upper endpoint. A bounded error can place a signal above 1260 mV in code 125.',
        ],
      ],
    ),{count:['code','codes']}),
    discrete(num(
      'Replay all samples from the off state. How many changes of indicator state occur?',
      'State changes',
      '',
      6,
      0.0001,
      'Only count a qualifying code when the prior state is different. Codes inside the middle band preserve that state.',
      [
        t(
          'The first switch on occurs at sample 5. The state remains on through sample 8, then turns off at 9.',
        ),
        t(
          'The next switches are on at 11, off at 12, on at 13 and off at 14. The complete trace contains six changes.',
        ),
      ],
      'Each on transition is followed by an off transition, so the final state matches the start.',
      [[7, 'An off command at sample 1 leaves an already off indicator unchanged.']],
    ),{count:['change','changes','state changes','transition','transitions']}),
    decide(
      'What decision follows after comparing the codes with the reserved reference voltages?',
      [
        [
          'Use code 130 for switching on because its ideal lower edge equals 1300 mV.',
          'Sample 3 shows a true signal of 1296 mV in code 130. That change would violate the rule.',
        ],
        [
          'Keep the prior indication between the off and on thresholds.',
          'Reference readings at each transition meet the signal requirements, and worst-case error checks support both outer guarantees.',
        ],
        [
          'Switch the indicator off at intermediate codes.',
          'At sample 6 code 130 occurs with true voltage 1308 mV. An off transition there would be unsupported.',
        ],
      ],
      1,
      'Check the reference voltage whenever the indicator changes state. Find the lowest possible code at 1330 mV and the highest at 1230 mV.',
      [
        t(
          'The on transitions have reference values 1320, 1315 and 1330 mV. The off transitions have 1248, 1238 and 1230 mV.',
        ),
        t(
          'At 1330 mV the lowest input is 1322 mV, giving code 132. At 1230 mV the highest is 1238 mV, giving code 123. Both extremes enforce the intended state.',
        ),
      ],
      'The rules concern the signal at sample instants. They do not guarantee detection of a short excursion between samples.',
    ),
  ],
  report: assignment(
    'Specify the state machine at the boundary',
    'Give a reproducible trace and determine the tightest true-voltage guarantees for on and off at a sample. State whether equality is included at each threshold.',
    [
      'Record code limits, initial state and transition samples.',
      'Test both true-voltage boundaries against the allowed errors.',
      'Name a timing limitation that the code sequence cannot resolve.',
    ],
    [
      python(
        'Replay the observed codes with memory in the intermediate band.',
        `codes = [124,128,130,129,131,130,127,125,124,126,131,123,132,123]
state = False
for i,c in enumerate(codes,1):
    old = state
    if c >= 131:
        state = True
    elif c <= 124:
        state = False
    if old != state:
        print(i, int(state))`,
        `5 1
9 0
11 1
12 0
13 1
14 0`,
        'The initial state is off. The new state follows each printed sample index.',
      ),
      t(
        'For a guaranteed on sample even with −8 mV error, require v − 8 ≥ 1310 mV. Thus v ≥ 1318 mV suffices, including equality.',
      ),
      t(
        'For a guaranteed off sample require v + 8 < 1250 mV, so v < 1242 mV. Equality can produce code 125 and retain a previous on state. A minimum pulse duration or separate timing capture would be needed to address unsampled pulses.',
      ),
    ],
  ),
  readings: [
    reading(
      'Analog Devices · Analog-to-digital conversion',
      'https://wiki.analog.com/university/courses/electronics/text/chapter-20',
      'Find the interval of analog voltages consistent with a digital code.',
    ),
    reading(
      'MIT 6.002 · The digital abstraction',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l4/',
      'Compare a guaranteed high or low state with a transition region that requires an explicit policy.',
    ),
  ],
} satisfies Investigation
