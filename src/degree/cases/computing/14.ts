import drawings from '../../figures/cases/computing/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Does the energy buffer ever fill?',
  weeks: ['08', '10', '11', '12'],
  setup:
    'A program reports stored energy only at the input timestamps. How could every reported value lie inside the permitted range while the buffer actually discards energy during the run?',
  main: {
    brief:
      'A simulated energy buffer starts at 45 J, holds at most 150 J and cannot supply energy below zero. At times [0, 1, 3, 4, 6] s the net input powers are [20, 100, −60, 60, −80] W. Use exact linear interpolation of power in time. Positive power charges the buffer. At capacity discard only the excess inflow. At zero record any unmet demand. Between limits every joule is stored or withdrawn without loss. Count contact at equality. Process the entire record in order.',
    tasks: [
      num(
        'When does the buffer first fill, measured from the start?',
        'First contact',
        's',
        1.5885621722338523,
        0.000051,
        'Locate a power reversal. Before it, integrate the local linear power from the preceding timestamp to an unknown elapsed time.',
        [
          t(
            'The first second adds 60 J. With u in seconds after that, power is 100 − 80u W and another 45 J fills the buffer.',
          ),
          t(
            'Solve for the first root while power is positive, then add the first second.',
            String.raw`100u-40u^2=45,\quad t=1+\frac{100-\sqrt{2800}}{80}\approx1.58856\ \mathrm s.`,
          ),
        ],
        'The unconstrained energy reaches 167.5 J at 2.25 s, then falls before the next sample.',
        [
          [
            0.5885621722,
            'This is the elapsed time after the second timestamp. Measure from the beginning of the record.',
          ],
          [2.25, 'At this time power changes sign. The buffer has already filled.'],
        ],
      ),
      num(
        'How much energy does the buffer actually hold at the end?',
        'Final stored energy',
        'J',
        104.28571428571429,
        0.00051,
        'Split each interval at its interior power zero. Update energy with a signed area, clipping on each monotone piece.',
        [
          t(
            'The first crest spills 17.5 J. From 2.25 to 3.5 s the negative triangles remove 22.5 + 15 J. The following positive triangle adds 15 J through 4 s, leaving 127.5 J.',
          ),
          t(
            'Next comes a gain of 60²/140 ≈ 25.714 J before reversal. Capacity binds again. Subtract the final withdrawal of 80²/140 J from a full buffer. About 104.2857 J remains.',
          ),
        ],
        'The unconstrained total of 125 J less the two spills of 17.5 and about 3.214 J matches the final store.',
        [
          [125, 'This integrates the net power correctly but ignores discarded inflows.'],
          [
            107.5,
            'The first overflow alone cannot account for all the discarded energy. Check the last interval.',
          ],
        ],
      ),
      decide(
        'Which regression test best checks the event handling independently of the original sample spacing?',
        [
          [
            'Integrate each timestamp interval and clip once at its end.',
            'An interior maximum can be invisible to both endpoint values.',
          ],
          [
            'Insert each power reversal and check the storage after each piece.',
            'The inserted points preserve the power curve and separate charging from discharging.',
          ],
          [
            'Sort the powers low to high and then integrate.',
            'Changing order changes both the areas and the available storage.',
          ],
        ],
        1,
        'Seek an equivalent representation with no reversal inside any interval.',
        [
          t(
            'A linear power segment has at most one isolated zero. When endpoints have opposite signs, the zero splits two triangles.',
          ),
          t(
            'On each resulting piece energy can meet only the limit in the direction of travel. Compare final storage, spill and unmet demand.',
          ),
        ],
        'Also test an endpoint power of zero and a flat interval of zero power.',
      ),
    ],
    defend:
      'Describe a single chronological pass and its conservation test. Explain why the trapezoid rule can integrate power exactly over a sample interval and still predict the wrong storage.',
    review: [
      t(
        'For each sign-consistent piece, compute signed joules by duration times mean power. Record the excess above 150 J or deficit below zero before clipping.',
      ),
      t(
        'Both overflows occur between samples. Rejected inflow cannot be recovered on the next negative piece. The store never empties.',
      ),
      t(
        'With spill S and unmet demand U, check the accounting identity separately from whether the correct events were detected.',
        String.raw`E_f-E_i=\int P\,dt-S+U.`,
      ),
    ],
  },
  transfer: {
    brief:
      'A constant auxiliary draw D between 0 and 15 W inclusive now subtracts from the original power at every instant. Find the smallest continuous draw that prevents all spill and leaves no unmet demand. Equality with a storage limit is allowed. Keep the same record and initial storage.',
    tasks: [
      num(
        'What minimum draw works?',
        'Draw',
        'W',
        7.953494659147452,
        0.000051,
        'Consider the largest unconstrained energy. Each power zero moves as D changes. Bracket the draw that makes the highest crest just touch capacity.',
        [
          t(
            'After the first second the store holds 105 − D joules, using D in watts. The next positive triangle has height 100 − D and duration (100 − D)/80 s.',
          ),
          t(
            'Setting this crest to 150 J gives the lower root. At that draw the later crest is only about 132.53 J.',
            String.raw`105-D+\frac{(100-D)^2}{160}=150,\quad D=180-\sqrt{29600}\approx7.95349.`,
          ),
        ],
        'At 7.90 W the first crest exceeds capacity. At 8 W it reaches only 149.9 J.',
      ),
      decide(
        'Which residual is positive for overflow and negative for unused capacity throughout the run, with zero for exact contact?',
        [
          [
            'Total discarded energy over the run.',
            'Spill becomes zero over an entire acceptable interval, obscuring the boundary.',
          ],
          [
            'Final stored energy minus capacity.',
            'A late withdrawal can erase evidence of a higher earlier value.',
          ],
          [
            'Peak unclipped energy minus capacity.',
            'Raising the draw lowers every positive-time energy. Evaluate both crests before selecting the larger.',
          ],
        ],
        2,
        'The sign should distinguish unused headroom from excess demand for storage.',
        [
          t(
            'Integrate without upper clipping. At every time t the new energy is the original unconstrained energy less Dt.',
          ),
          t(
            'The maximum decreases through 150 J as the draw increases. Check the lower limit separately.',
          ),
        ],
        'An exact tangency permits zero spill even though the buffer touches capacity.',
      ),
    ],
    defend:
      'Show that the draw you recommend respects both limits throughout the record. Why might the later peak cease to govern as draw rises?',
    review: [
      t(
        'In joules the later crest is 145 − 4D + (60 − D)²/140. The later time accumulates more auxiliary withdrawal. Any smaller draw would already overflow at the earlier crest.',
      ),
      t(
        'At the chosen draw the final store is about 77.28 J. The interior trough after 3 s exceeds 100 J, since through 3 s the store holds over 121 J and then loses less than 20 J. The initial 45 J is also positive.',
      ),
    ],
  },
  rubric: [
    'Did I isolate every change in direction before updating the store?',
    'Did I reconcile final energy with both rejected input and unmet demand?',
    'Did I check competing peaks, troughs and the endpoints after changing the power curve?',
  ],
} satisfies StudyCase
