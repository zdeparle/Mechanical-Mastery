import figuresE2 from '../figures/returns/capstone2/E2'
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
    drawings:figuresE2,
    skill: "Recover position at the time of use",
    repair: {
      title: "Track a measurement across clocks",
      why: "Mechatronics follows a sample from acquisition to use. During integration, a correct coordinate at the sensor can be stale by the time it is assigned to a scan.",
      url: "/courses/mechatronics/05",
      steps: [
        text("One clock timestamps acquisition at 20.0 ms. Another records use at 23.0 ms. The receiving clock reads 0.5 ms ahead at each physical instant."),
        text("Convert the time of use to the first clock. It reads 22.5 ms, so the sample is 2.5 ms old."),
        text("At constant velocity +60 mm/s the position has changed by +0.15 mm. A packet arrival time only tells you how much of that delay preceded receipt.")
      ]
    },
    checks: [
      numerical("A carriage moves at a constant −240 mm/s. On one common clock a position is sampled at 10.0 ms, received at 10.6 ms and used at 10.8 ms. What signed correction in micrometers must be added to the sampled position to get the position at use?",
        "Position correction", "μm", -192, 0.01,
        "Choose the timestamps that define the coordinate you have and the coordinate you need.", [
          text("The sample age at use is 10.8 − 10.0 = 0.8 ms. This includes both transmission and waiting in the receiver."),
          text("Multiplying −240 mm/s by 0.0008 s gives −0.192 mm, or −192 μm."),
        ],
        "Motion before receipt contributes −144 μm. The additional −48 μm before use brings the total to −192 μm.",
        [[-48, "This counts only the wait after receipt. The reported position was measured before transmission."], [192, "The correction advances the reported position in time. At negative velocity the new coordinate is smaller."]]),
      decide("A source records acquisition at 15.00 ms on its own clock. The controller records use at 16.50 ms on a second clock, known to read between 0.20 and 0.40 ms ahead of the source clock. Rates match. What interval gives the full range of sample ages at use?", [
          ["1.70 to 1.90 ms", "Adding the offset treats the receiving clock as behind. Its reading already includes the positive offset."],
          ["1.30 to 1.70 ms", "This centers the uncertainty on simultaneous clock readings, which are ruled out by the stated offset interval."],
          ["1.10 to 1.30 ms", "Subtract the positive clock offset from the apparent age. The largest offset gives the smallest age."],
        ], 2, "Imagine the two clocks viewed at the instant of acquisition. What would the controller have read?", [
          text("At acquisition the controller would read between 15.20 and 15.40 ms. Its reading at use is 16.50 ms."),
          text("Both times are now on one clock. The shortest age is 16.50 − 15.40 = 1.10 ms. The longest is 16.50 − 15.20 = 1.30 ms."),
        ],
        "An intermediate offset of +0.30 ms gives an age of 1.20 ms, inside the derived interval.")
    ]
  },
  {
    skill: "Distinguish development records from qualification evidence",
    repair: {
      title: "Preserve the observation and its role",
      why: "Engineering Practice separates a trial’s outcome from the claim it supports. A project team needs both to state accurately what the released configuration has demonstrated.",
      url: "/courses/practice/13",
      steps: [
        text("An instrument fails a drift check. A technician adjusts the correction against that same record until the recomputed error falls inside the tolerance."),
        text("The record establishes that the earlier setting failed and explains the change. The recomputed result tells the team how the new correction fits that record."),
        text("Keep both results with their settings. A new run on a reserved specimen under the agreed protocol can give an independent test of the revised setting.")
      ]
    },
    checks: [
      decide("A draft states that every validation run of a revised bracket passed. The team then discovers a failed run of the same revision missing from the draft. Its measured load is available, but the loading fixture may have slipped. The protocol allows exclusion only for a documented setup fault. How should the reviewer handle this record?", [
          ["Exclude the run provisionally and issue the passing summary while checking the fixture.", "An unverified possibility does not meet the exclusion rule. The draft would hide contrary evidence."],
          ["Include the failure and its open setup question, then resolve eligibility under the protocol.", "The report needs the observed outcome and its uncertainty. A later exclusion must follow the declared rule and leave a record."],
          ["Replace the run with a successful repeat on the bracket and retain the passing summary.", "A later pass cannot establish the cause of the earlier failure or authorize its removal."],
        ], 1, "Separate the recorded observation from the rule that determines whether a test is valid.", [
          text("The load result exists and conflicts with the draft. The suspected fault is a hypothesis. Preserve the record and identify which conclusion depends on it."),
          text("Review fixture evidence against the written exclusion rule. Correct the summary to show the disposition and its basis before making a qualification claim."),
        ],
        "If a setup fault is documented, the run can leave the qualification count while remaining visible in the test history."),
      discrete(numerical("A validation report lists 46 distinct specimens. Seven passed during tuning and cannot count toward independent validation. Each of the other specimens was tested independently after the design was frozen. Among these, 4 failed, 8 were stopped intact before the required duration, and the rest completed the full test intact. How many independent completed successes can be reported?",
        "Independent successes", "count", 27, 0,
        "Check separately which units influenced the design and which demonstrated the full required duration.", [
          text("Remove the 7 development specimens. The independent group contains 46 − 7 = 39 specimens."),
          text("Failures and interrupted tests are disjoint and neither qualifies as a complete success. The count is 39 − 4 − 8 = 27 specimens."),
        ],
        "The four groups account for 7 + 4 + 8 + 27 = 46 distinct specimens. The eight shortened runs still belong in the report.",
        [[35, "This includes runs stopped before the required duration. Their survival to the target remains unknown."], [34, "This includes the seven tuning results. A full-duration run used to select the design lacks independence."]]),{"count": ["specimen", "specimens"]})
    ]
  }
] satisfies Entry[]
