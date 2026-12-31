import drawing from '../../figures/labs/capstone2/02'
import {withWords} from '../../unitWords'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Can matched parts close the optical gap?',
  question:
    'A replacement head arrives as numbered mounts and sensor cassettes. Every part in the first lot has its own dimensional record. Can the team issue a pairing list that protects the optical gap on every assembly?',
  predict:
    'A taller mount lifts the head. A longer cassette projects toward the sheet. Decide whether to pair a tall mount with a long or a short cassette, then name a requirement that pairing cannot settle.',
  context: [
    t(
      'In alternate build M2 the mounts support a noncontact line head over a stationary flat drawing facsimile. Consider only the central gap in an unloaded inspection at 22 °C. A nominal 30.000 mm mount height and a 26.000 mm downward projection give a 4.000 mm gap. Ignore angular errors for this inspection.',
    ),
    t(
      'The table gives deviations from nominal in micrometres. Pairing mount i with cassette j gives gap error e. Each component deviation must be within ±45 μm. The gap must be within ±50 μm of nominal. Both requirements apply.',
      String.raw`e_{ij}=M_i-C_j,\qquad g_{ij}=4000\ \mu\mathrm{m}+e_{ij}`,
    ),
    t(
      'Use total reading bounds of ±4 μm for each mount and ±6 μm for each cassette. Either sign combination is possible. A pass requires the entire possible interval inside the tolerance. A disjoint interval demonstrates nonconformance. Any other overlap leaves the decision open. The project permits tracked pairs but forbids mixing in spares without review.',
    ),
  ],
  record: {
    title: 'M2 · Mount height and downward projection deviations',
    method:
      'Synthetic inspection with separate simulated comparators. The stated bounds include rounding. Row i contains mount i and cassette i as delivered. Use IDs 1 through 4 once each for pairing. Hold out the two proposed spare sets, IDs 5 and 6, for individual disposition.',
    columns: ['ID', 'Mount (μm)', 'Cassette (μm)'],
    rows: [
      [1, -39, 26],
      [2, -28, -33],
      [3, 15, 7],
      [4, 37, -20],
      [5, 38, 53],
      [6, 34, 43],
    ],
  },
  tasks: [
    num(
      'For IDs 1 through 4, what is the smallest remaining component margin after allowing for reading error?',
      'Minimum part margin',
      'μm',
      2,
      0.01,
      'Apply each comparator bound to its own component, then subtract the largest guarded deviation from 45 μm.',
      [
        t(
          'The mount with the largest indication magnitude is at −39 μm. It uses up 39 + 4 = 43 μm. The cassette at −33 μm uses 33 + 6 = 39 μm.',
        ),
        t(
          'The tightest component margin is 45 − 43 = 2 μm. Every individual component in this lot passes its own rule.',
        ),
      ],
      'The allowed assembled gap error has a separate limit.',
      [[6, 'That leaves the largest mount reading unguarded. Include its 4 μm bound.']],
    ),
    withWords(num(
      'For same-ID pairs 1 through 4, find the largest possible absolute gap error in micrometres.',
      'Largest guarded gap error',
      'μm',
      75,
      0.01,
      'Subtract projection from height before taking the magnitude. Then allow for both reading bounds.',
      [
        t(
          'The indicated gap errors are −65, +5, +8 and +57 μm. The bound on each difference is 4 + 6 = 10 μm.',
        ),
        t(
          'Pair 1 reaches 75 μm in magnitude. Its interval from −75 to −55 μm lies wholly below the permitted band. Pair 4 spans +47 to +67 μm and remains unresolved.',
        ),
      ],
      'The first pair fails even in its most favorable case.',
      [
        [
          65,
          'The magnitude of the indicated difference still needs the combined measurement bound.',
        ],
        [67, 'This is the upper end for pair 4. Pair 1 has a larger negative extreme.'],
      ],
    )),
    num(
      'Reassign the first four cassettes without reuse. What is the smallest achievable worst guarded gap error?',
      'Best worst error',
      'μm',
      21,
      0.01,
      'Find the nearest available projection for the tallest mount. Then see whether a complete matching can meet that lower bound.',
      [
        t(
          'Mount 4 is +37 μm. Even its nearest cassette, +26 μm, leaves 11 μm indicated difference. No pairing can beat a guarded maximum of 21 μm.',
        ),
        t(
          'In mount order choose cassettes 2, 4, 3 and 1. The signed differences become −6, −8, +8 and +11 μm. Adding the bound to their magnitudes achieves that lower bound.',
        ),
      ],
      'Under this inspection model the matched lot has at least 29 μm of gap margin.',
      [
        [
          11,
          'That is the smallest possible maximum indicated difference. The matched parts retain their original reading bounds.',
        ],
      ],
    ),
    decide(
      'What does the static gap check support for the first four sets?',
      [
        [
          'Issue the matched list as evidence of free interchangeability.',
          'The failed original pairing is a counterexample to free interchangeability.',
        ],
        [
          'Approve just the named pairs pending a new gap test on swaps.',
          'The bound applies to each selected combination. The service record must preserve the association.',
        ],
        [
          'Approve the field on the center gap alone.',
          'A central unloaded check leaves tilt, travel and loaded motion untested.',
        ],
      ],
      1,
      'Ask which part identities the gap calculation uses and where the gap was evaluated.',
      [
        t(
          'Pairing closes the static gap screen for four identified assemblies. It preserves the individual part checks.',
        ),
        t(
          'Record the two serial numbers and both inspection results together. Treat any later substitution as a new dimensional comparison.',
        ),
      ],
      'An accepted pairing does not establish image quality across the drawing.',
    ),
  ],
  report: assignment(
    'Disposition two spare sets',
    'Review IDs 5 and 6 as supplied, keeping individual part and assembled gap limits in force. For a hypothetical improved inspection assume the central indication stays unchanged.',
    [
      'Give the bounded intervals for the two cassette deviations and both same-ID gap errors.',
      'Classify each spare set and say whether a different pairing could settle the part issue.',
      'Find the largest reading bound that could clear cassette 6 at its indicated value. Specify what must be retained in the inspection history.',
    ],
    [
      t(
        'The mounts reach guarded magnitudes of 42 and 38 μm. Both pass. Cassette 5 spans +47 to +59 μm and fails. Cassette 6 spans +37 to +49 μm and remains unresolved.',
      ),
      t(
        'The two gap intervals are −25 to −5 μm and −19 to +1 μm. Both meet the assembly limit. Neither gap clears the independent component issue. Segregate the first spare set for disposition and hold the second for better evidence.',
      ),
      t(
        'With the same +43 μm indication, a bound of 2 μm or less would place cassette 6 inside its limit. Preserve the earlier reading, instrument identity and decision alongside any new inspection. Recompute the gap for the actual selected pair.',
      ),
    ],
  ),
  readings: [
    reading(
      'JCGM 106 · Measurement uncertainty in conformity assessment',
      'https://www.bipm.org/en/doi/10.59161/JCGM106-2012',
      'Compare a specification interval with the region of indications accepted by a decision rule. Identify why two related characteristics need separate decisions.',
    ),
  ],
} satisfies Investigation
