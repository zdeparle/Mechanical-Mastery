import drawing from '../../figures/labs/capstone2/12'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Does a second identifier check save station time?',
  question:
    'A confirmation step increases average time per attempt. Can it reduce the station time needed per correctly identified, readable drawing?',
  predict:
    'Imagine two batches occupying the same time. In one, a missing mark and a wrong identifier affect the same drawing. In the other they affect different drawings. Which batch delivers more usable files?',
  context: [
    t(
      'Workflow trial W12 simulates a single scanner station with disposable 600 × 400 mm drawing facsimiles. Method 1 accepts the suggested identifier. Method 2 asks for a side-by-side identifier confirmation. Each block models one operator and one job mix using six distinct one-attempt jobs per method. Matched sets have comparable difficulty. Odd blocks try method 1 first, even blocks method 2.',
    ),
    t(
      'Time covers loading, scan, review, filing and return through station availability. All attempted jobs occupy time. The independent audit takes place off station. A mark miss means the designated reader recognized fewer than 12 of 12 revision details. A link miss means the filed identifier was wrong. Count a job with both faults only once among the losses.',
      String.raw`N_{\mathrm{usable}}=6-N_{\mathrm{mark}}-N_{\mathrm{link}}+N_{\mathrm{both}}`,
    ),
    t(
      'For each group of blocks require at most 90 occupied seconds per usable file, no wrong links and a full reader result on every job proposed as complete. Each attempt here was proposed as complete. Pool times and usable counts separately. The reserved challenge group must pass on its own.',
    ),
  ],
  record: {
    title: 'W12 · Occupied seconds and independent audit of six jobs per row',
    method:
      'Synthetic work logs and exact audit counts. The occupied totals are exact for this simulation. Use matched blocks 1 through 4 for routine work. Reserve blocks 5 and 6 with faint strokes and similar identifiers. No names, real user records or population estimates are involved.',
    columns: ['Block', 'Method', 'Time (s)', 'Mark misses', 'Link misses', 'Both'],
    rows: [
      [1, 1, 396, 1, 1, 1],
      [1, 2, 492, 0, 0, 0],
      [2, 1, 402, 1, 1, 0],
      [2, 2, 510, 0, 0, 0],
      [3, 1, 414, 2, 1, 1],
      [3, 2, 504, 0, 0, 0],
      [4, 1, 390, 0, 1, 0],
      [4, 2, 498, 0, 0, 0],
      [5, 1, 408, 2, 2, 1],
      [5, 2, 510, 1, 0, 0],
      [6, 1, 426, 1, 2, 0],
      [6, 2, 498, 0, 1, 0],
    ],
  },
  tasks: [
    discrete(num(
      'How many usable files does method 1 supply over routine blocks 1 through 4?',
      'Usable files',
      '',
      18,
      0.01,
      'Count the union of the two audit exceptions within each row.',
      [
        t(
          'The four routine rows include four mark misses and four link misses. Two jobs belong to both groups.',
        ),
        t(
          'Six distinct jobs fail the audit. That leaves 24 − 6 = 18 usable files, with 5, 4, 4 and 5 in the separate blocks.',
        ),
      ],
      'The denominator is the count delivered after audit. All 24 attempts still consume station time.',
      [
        [
          16,
          'Two jobs were counted as losses twice. Restore the overlap before computing usable files.',
        ],
        [
          20,
          'That accounts for only one type of exception. Check the overlap between the two lists.',
        ],
      ],
    ),{count:['file','files']}),
    num(
      'For routine blocks, calculate the pooled seconds per usable file saved by confirmation. Subtract method 2 from method 1.',
      'Pooled saving',
      's',
      5.5,
      0.005,
      'For each method divide total occupied time by total usable files before differencing.',
      [
        t(
          'Method 1 occupies 1,602 s for 18 usable files, or 89 s each. Method 2 occupies 2,004 s for 24, or 83.5 s each.',
        ),
        t(
          'The pooled saving is 89 − 83.5 = 5.5 s per usable file. Confirmation costs 402 s across these attempts but delivers six additional files.',
        ),
      ],
      'Both pooled times are below 90 s. The identifier and reader checks remain separate.',
      [
        [
          -16.75,
          'That compares time per attempt. Method 1 loses six of its proposed files in the audit.',
        ],
        [-5.5, 'The requested saving is the original time minus the time with confirmation.'],
      ],
    ),
    num(
      'Repeat the comparison by computing the saving within each routine block and assigning all four blocks equal weight. What is this mean saving?',
      'Equal-block saving',
      's',
      6.8,
      0.005,
      'Compute time per usable file separately in each row. Pair rows before taking an arithmetic mean.',
      [
        t(
          'The paired differences are 396/5 − 492/6 = −2.8 s, 100.5 − 85 = 15.5 s, 103.5 − 84 = 19.5 s and 78 − 83 = −5 s.',
        ),
        t('Their sum is 27.2 s. An equally weighted block therefore saves 6.8 s on average.'),
      ],
      'Equal weighting describes a typical block. The station budget uses pooled occupied time and actual output.',
      [
        [
          5.5,
          'This is the pooled saving. In this question a four-output block and a five-output block carry equal weight.',
        ],
      ],
    ),
    decide(
      'Which recommendation follows from the routine comparison alone?',
      [
        [
          'Choose method 1 because it averages fewer seconds per attempt.',
          'Its wrong links and missing marks prevent acceptance under the stated rule.',
        ],
        [
          'Advance method 2 because it wins per accepted job.',
          'It clears the routine criteria, though the time benefit varies by block.',
        ],
        [
          'Conclude that confirmation saves time for each operator.',
          'It costs more time per usable file in two blocks. These synthetic records cannot establish a universal effect.',
        ],
      ],
      1,
      'Check each required outcome and inspect the sign of the four paired differences.',
      [
        t(
          'Only method 2 delivers all 24 proposed files correctly on the routine mix. Its aggregate saving coexists with slower results in blocks 1 and 4.',
        ),
        t(
          'Counterbalancing order limits a simple first-method advantage. The few simulated blocks still leave differences among job mixes and operators unresolved.',
        ),
      ],
      'The station record cannot verify an 18 s automatic pass because it lacks the park and file-verification timestamps.',
    ),
  ],
  report: assignment(
    'Challenge the confirmation step',
    'Open blocks 5 and 6. Keep the routine decision on record while ruling separately on the difficult mix. No additional attempts are included.',
    [
      'Compute both challenge times per usable file and list the exceptions by method.',
      'Calculate method 2’s pooled result over all six blocks and explain why that figure alone could mislead.',
      'Decide whether to release the workflow. Specify the evidence needed after a change.',
    ],
    [
      t(
        'Each method 1 challenge row loses three distinct jobs. The method has three mark misses and four link misses with one overlap, leaving six usable files. Its time is 834/6 = 139 s each. Method 2 loses one job to each exception on different blocks, leaving ten files at 1,008/10 = 100.8 s each.',
      ),
      t(
        'Combining all method 2 blocks gives 3,012/34 ≈ 88.59 s per usable file. That aggregate conceals both the missed challenge budget and a wrong link on a proposed completion.',
      ),
      t(
        'Hold release. Preserve the mistaken link and missed detail as separate failure cases. Evaluate a revised confirmation and review process on fresh matched sets with similar identifiers and faint marks. Require zero such escapes and no more than 90 s per usable file in each agreed group.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Randomized block designs',
      'https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm',
      'Identify the nuisance variation a matched block can absorb. Contrast randomized order with the fixed alternating sequence in this simulation.',
    ),
    reading(
      'NASA · Product validation',
      'https://www.nasa.gov/reference/5-4-product-validation/',
      'Follow the connection between intended use and the operating scenarios a validation record needs to represent.',
    ),
  ],
} satisfies Investigation
