import drawing from '../../figures/labs/capstone1/04'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Can a full line queue hide behind spare bandwidth?',
  question:
    'The file writer can accept more lines than the scanner produces over a short trial. Will a 512,000 byte buffer preserve every row of a drawing when the writer grants access in bursts?',
  predict:
    'Suppose a writer is idle while its queue is empty. Can a later cluster of missed grants consume that spare capacity? Mark when you expect the peak fill to occur relative to a grant.',
  context: [
    t(
      'Study alternate interface Q4 on a stationary 600 × 400 mm disposable facsimile. The head travels along X at 50 mm/s. Position triggers arrive every 0.100 mm. Each line contains 4,000 transverse samples in two-byte words plus 64 bytes of identity and timing data.',
    ),
    t(
      'Start the queue empty. Every 40 ms the writer offers one instantaneous grant for up to the stated number of complete lines. Each interval includes arrivals at its ending instant. All arrivals enter before service. Unused grant capacity expires. There is no other traffic or overhead.',
    ),
    t(
      'First replay with unlimited storage. Let q be lines left after the previous grant, a the new arrivals, P the fill just before service and g the grant. Only whole lines fit in the installed buffer.',
      String.raw`P_i=q_{i-1}+a_i,\qquad q_i=\max(0,P_i-g_i)`,
    ),
  ],
  record: {
    title: 'Q4 · Writer grants during one cruise segment',
    method:
      'Synthetic trace with two clusters of short grants on a shared writer. The grants and times are exact. Use intervals 1 through 8 for the first review. Keep the same queue and reserve 9 through 12 for a challenge after sizing.',
    columns: ['Interval', 'End (ms)', 'Grant (lines)'],
    rows: [
      [1, 40, 30],
      [2, 80, 30],
      [3, 120, 0],
      [4, 160, 6],
      [5, 200, 28],
      [6, 240, 5],
      [7, 280, 44],
      [8, 320, 40],
      [9, 360, 0],
      [10, 400, 0],
      [11, 440, 10],
      [12, 480, 80],
    ],
  },
  tasks: [
    discrete(num(
      'How many more line slots are offered than requested in intervals 1 through 8? Count all offers, even those that expire.',
      'Excess offered slots',
      '',
      23,
      0.01,
      'Compute arrivals from cruise speed, trigger pitch and elapsed time.',
      [
        t(
          'The line rate is 50/0.100 = 500 per second. That gives 20 arrivals per 40 ms, or 160 across 320 ms.',
        ),
        t('The eight grants sum to 183 slots. The surplus is 23.'),
      ],
      'This total discards the sequence of events.',
    ),{count:['slot','slots','line slots']}),
    discrete(num(
      'Replay intervals 1 through 8. What peak number of complete lines must the buffer hold?',
      'Peak fill in lines',
      '',
      61,
      0.01,
      'Record each fill before removing any lines with that grant.',
      [
        t(
          'The successive fills after service are 0, 0, 20, 34, 26, 41, 17 and 0 lines. The first two offers each lose ten unused slots.',
        ),
        t(
          'Add the next 20 lines to the 41 waiting at the end of interval 6. The peak is 61 just before grant 7.',
        ),
      ],
      'After grant 8 the queue is empty. Three more slots expire there.',
      [
        [
          41,
          'That peak comes from the queue after service. New lines need space before the writer can take them.',
        ],
      ],
    ),{count:['line','lines','record','records']}),
    discrete(num(
      'How many bytes must be available for that first replay, including each line record?',
      'Required storage',
      'bytes',
      491904,
      0.1,
      'Multiply the peak whole-line count by the full record length.',
      [
        t(
          'Each transverse sample occupies two bytes. With the identity and timing fields this is 4,000 × 2 + 64 = 8,064 bytes per line.',
        ),
        t('The first peak therefore takes 61 × 8,064 = 491,904 bytes.'),
      ],
      'The installed size fits 63 full lines with 3,968 bytes left.',
      [[488000, 'That count strips the tracking fields from every line.']],
    ),'bytes'),
    decide(
      'Which interface claim can the first eight grants support?',
      [
        [
          'A surplus of 23 slots guarantees lossless operation over every 320 ms segment.',
          'Two schedules with the same total can have different peak queues.',
        ],
        [
          'This trace fits without establishing a bound for clustered delays.',
          'The first peak fits. The order of future grants still matters.',
        ],
        [
          'An empty final queue proves no earlier lines could have been lost.',
          'A finite queue can discard rows during a burst and empty later.',
        ],
      ],
      1,
      'Separate a trace-specific replay from a promise about all future schedules.',
      [
        t(
          'The first trace needs 61 slots and the interface offers 63. The two spare slots describe this replay only.',
        ),
        t(
          'Specify how much service must occur over consecutive intervals and how the file is marked if any line is missing.',
        ),
      ],
      'A row count alone cannot distinguish an authentic line from a duplicate.',
    ),
  ],
  report: assignment(
    'Challenge the interface contract',
    'Use grants 9 through 12 with the original queue. In a finite replay discard arrivals that cannot fit, then service the stored lines normally. Assume the writer never blocks the moving head.',
    [
      'Show the four peak fills with unlimited storage and identify the critical grant.',
      'Calculate the loss in the installed queue and the minimum complete-record capacity for this longer trace.',
      'Specify the handoff after overflow and a trace check to require before accepting a file.',
    ],
    [
      t(
        'Starting empty after grant 8, fills before service are 20, 40, 60 and 70. The ten slots at grant 11 leave 50 lines waiting.',
      ),
      t(
        'The installed queue can accept only 13 of the next 20 lines. Seven are lost before grant 12, even though that grant clears the queue. Holding 70 lines takes 564,480 bytes.',
      ),
      t(
        'Flag the pass as incomplete. Require a one-to-one record from requested X positions through acquired lines to stored rows. Repeat the replay against the agreed worst service schedule before freezing a capacity.',
      ),
    ],
  ),
  readings: [
    reading(
      'NASA · System design processes',
      'https://www.nasa.gov/reference/4-0-system-design-processes/',
      'Follow the treatment of functional inputs, outputs and failure consequences across an interface. Decide which writer guarantee belongs in the specification.',
    ),
  ],
} satisfies Investigation
