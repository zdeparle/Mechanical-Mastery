import drawing from '../../figures/labs/practice/13'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which denominator belongs in the latch report?',
  question:
    'A release memo uses repeated cycles of the same latches to claim fewer than 5% of production units will fail an eight-cycle sequence. Can a reviewer sign that statement?',
  predict:
    'If a latch is easy to seat on the first attempt, would seven more cycles supply seven independent observations of how production units differ? Name the population behind the claim.',
  context: [
    t(
      'The contract defines one trial as an eight-closure sequence on one independently selected production latch. A latch fails if the largest absolute seating error during its sequence exceeds 0.30 mm. All latches are sampled from one unchanged population. Assume independent, identical failure probabilities across latches only.',
    ),
    t(
      'For a fixed sample of n complete independent trials with zero failures, use the one-sided 95% exact upper bound pᵤ. It solves the equation for observing zero failures at that probability.',
      String.raw`(1-p_u)^n=0.05,\qquad p_u=1-0.05^{1/n}`,
    ),
    t(
      'The release claim requires this upper bound to be at most 5%. A draft uses every closure as its denominator. The reviewer helped develop the latch and has been promised a bonus for meeting the delivery date. The internal policy requires disclosure and independent review of such incentives.',
    ),
  ],
  record: {
    title: 'Completed sequences on separately sampled latches',
    method:
      'Synthetic complete eight-cycle logs reduced to the smallest and largest signed error per latch. The displayed extrema are rounded to 0.001 mm. Use the records as printed. Reserve the draft denominator comparison until the unit-based result is recorded.',
    columns: ['Latch', 'Cycles', 'Min (mm)', 'Max (mm)'],
    rows: [
      [1, 8, -0.123, 0.126],
      [2, 8, -0.202, 0.141],
      [3, 8, -0.262, 0.105],
      [4, 8, -0.106, 0.193],
      [5, 8, -0.164, 0.219],
      [6, 8, -0.251, 0.155],
      [7, 8, -0.175, 0.285],
      [8, 8, -0.197, 0.161],
    ],
  },
  tasks: [
    discrete(num(
      'How many independent complete sequences meet the dimensional rule in this record?',
      'Qualifying latches',
      '',
      8,
      0.0001,
      'Check both extrema on every row and confirm that each sequence has the required length.',
      [
        t(
          'All rows have eight closures. The largest negative magnitude is 0.262 mm and the largest positive error is 0.285 mm. Both remain below 0.30 mm.',
        ),
        t(
          'Eight independently selected latches completed qualifying sequences. None failed the stated rule.',
        ),
      ],
      'Only one pass or fail outcome is assigned to each latch.',
      [[64, 'The total closure count includes repeated observations on the same eight units.']],
    ),{count:['latch','latches','sequence','sequences']}),
    num(
      'Calculate the specified one-sided upper bound on the unit failure probability, as a percentage.',
      'Unit upper bound',
      '%',
      100 * (1 - 0.05 ** (1 / 8)),
      0.0055,
      'Use the probability of eight complete successes and solve for the limiting failure probability.',
      [
        t(
          'With no failures among eight independent units, the upper bound is one minus the eighth root of 0.05.',
        ),
        t(
          'The result is 0.312344 as a fraction, or 31.23%. Zero observed failures still permits substantial uncertainty.',
        ),
      ],
      'At this upper value the chance of observing all eight passes is 0.05.',
      [[0, 'The observed failure fraction is zero. The question asks for an upper confidence limit.']],
    ),
    num(
      'What percentage upper bound would the draft obtain by incorrectly entering the total number of cycles as n?',
      'Draft upper bound',
      '%',
      100 * (1 - 0.05 ** (1 / 64)),
      0.0055,
      'Reproduce the arithmetic for audit purposes. The draft treats every recorded closure as an independent unit trial.',
      [
        t('The draft uses 8 × 8 = 64 in place of the independent latch count.'),
        t(
          'Treating all 64 trials as independent gives an upper endpoint of 1 − 0.05^(1/64) ≈ 0.04573, or 4.57%. That smaller number addresses an unsupported trial model.',
        ),
      ],
      'Even independent single-cycle outcomes would concern a different event from failing a complete eight-cycle sequence.',
      [
        [
          31.23,
          'That is the appropriate latch-level calculation. Reproduce the draft separately to expose the discrepancy.',
        ],
      ],
    ),
    decide(
      'What should the reviewer do before a release recommendation?',
      [
        [
          'Keep the original claim and append the eight latch identifiers.',
          'The unsupported denominator changes the main conclusion. An appendix would leave the claim misleading.',
        ],
        [
          'Limit the claim to eight passes, disclose the incentive and refer it for independent review.',
          'Withdraw the unsupported population claim while preserving the eight observed passes. Disclose the incentive and seek an independent reviewer.',
        ],
        [
          'Withdraw the dimensions and report no evidence after the confidence test.',
          'The observed data still help a reviewer understand the study and plan additional evidence.',
        ],
      ],
      1,
      'Separate what was observed from the population claim and address who can review it independently.',
      [
        t(
          'Eight latches passed and the upper bound remains above 5%. The appropriate finding is insufficient evidence for the proposed release claim.',
        ),
        t(
          'Retain the draft calculation and the corrected analysis in the review record. Disclose the bonus before requesting an independent decision.',
        ),
      ],
      'A deficient evidence base does not establish that the actual production failure probability exceeds 5%.',
    ),
  ],
  report: assignment(
    'Prepare the correction and the next study',
    'Draft a correction for the decision owner. Plan a fresh fixed-sample study using the same trial definition and zero-failure rule, without combining its outcome with the exploratory record. State how to handle a failure.',
    [
      'Explain the two denominators, the numerical consequence and the incentive.',
      'Derive the smallest independent sample meeting the upper-bound target with zero failures.',
      'Check the previous integer and specify how to preserve unfavorable results.',
    ],
    [
      t(
        'The draft used 64 closures and reported 4.57%. Eight independent units support a 31.23% upper bound. Notify every recipient of the corrected finding and assign independent review under the stated policy.',
      ),
      t(
        'Require 0.95 raised to n to be at most 0.05. Dividing the two negative logarithms gives n ≥ 58.404. Plan 59 fresh independent units, each receiving the full eight-cycle sequence.',
      ),
      t(
        'With zero failures, 58 units give 5.034% and 59 give 4.951%. A failure defeats the planned zero-failure criterion. Retain it, investigate and report the outcome without silently replacing that unit or extending the sample.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Exact binomial confidence limits',
      'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbici.htm',
      'Examine the tail probability used for a one-sided binomial limit.',
    ),
    reading(
      'NSPE · Code of Ethics for Engineers',
      'https://www.nspe.org/sites/default/files/resources/pdfs/Ethics/CodeofEthics/NSPECodeofEthicsforEngineers.pdf',
      'Consider the duties of truthful reporting and disclosure of a financial interest.',
    ),
  ],
} satisfies Investigation
