import drawing from '../../figures/labs/capstone1/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Which file path costs least when the forecast is wrong?',
  question:
    'Three file handling concepts share a scanner. The archive cannot predict how often its network will be busy. Which concept gives up the fewest preference points in its worst operating state?',
  predict:
    'A fast link might lead on quiet days and fall behind when shared. Predict what a decision based on the worst lost opportunity needs from the other concepts in each state.',
  context: [
    t(
      'Study F6, a simulated line scanner for disposable 600 × 400 mm drawings. Path 1 writes directly, 2 stages a local copy and 3 compresses the image. State 1 is a quiet network and state 2 is busy. Each row represents ten accepted jobs, including all time spent on review, retries and return. Monthly maintenance falls outside that occupancy window.',
    ),
    t(
      'For this screen require at most 90 s per accepted job and all 12 revision marks read correctly on a separate chart in every included state. Hold other requirements open. Apply the same feasible set across states. Give full time credit at 60 s per job and zero at 100 s. Maintenance earns full credit at zero hours per month and zero at ten. Weight the two linear scores by 0.6 and 0.4, with T in seconds per job and H in hours per month.',
      String.raw`S=0.6\frac{100(100-T)}{40}+0.4(100-10H)`,
    ),
    t(
      'In each state, regret is the best eligible score for that state minus the score of the chosen path. Select the path with the smallest maximum regret. This policy needs no probabilities.',
      String.raw`R_{ij}=\max_{k\ {\rm eligible}} S_{kj}-S_{ij}`,
    ),
  ],
  record: {
    title: 'F6 · Matched job bundles and independent reader checks',
    method:
      'Synthetic ten-job totals from the same mix of clean and faint sheets on each path. Times and monthly effort are exact scenario inputs. Counts are simulated reader outcomes. Use states 1 and 2 first. Hold state 3, a local storage delay, for the report.',
    columns: ['State', 'Path', 'Occupied (s)', 'Service (h/month)', 'Correct of 12'],
    rows: [
      [1, 1, 660, 4, 12],
      [1, 2, 770, 3, 12],
      [1, 3, 620, 2, 12],
      [2, 1, 860, 4, 12],
      [2, 2, 780, 3, 12],
      [2, 3, 670, 2, 11],
      [3, 1, 750, 4, 12],
      [3, 2, 900, 3, 12],
      [3, 3, 660, 2, 12],
    ],
  },
  tasks: [
    num(
      'Under state 1, what is the signed score advantage of path 1 over path 2 in points?',
      'Quiet score gap',
      'score points',
      12.5,
      0.01,
      'Convert the batch time to seconds per accepted job. A saved second contributes 1.5 weighted points.',
      [
        t(
          'Path 1 saves 77 − 66 = 11 s per job. That adds 16.5 points. Its extra hour of service costs 4 points.',
        ),
        t('The scores are 75 and 62.5. The signed gap is +12.5.'),
      ],
      'Monthly effort stays in hours per month, even though the batch has ten jobs.',
      [[16.5, 'The timing benefit needs the penalty for one extra hour of monthly maintenance.']],
    ),
    num(
      'Treat a busy day as having probability p and a quiet day as having probability 1 − p. At what p would the two expected scores tie? Enter a fraction.',
      'Busy fraction',
      '',
      25 / 57,
      0.00055,
      'Subtract in the same order in both states. Weight the busy gap by p and the quiet gap by 1 − p. At a tie the weighted sum is zero.',
      [
        t(
          'In state 2, path 1 is 8 s slower and still costs one extra hour. The gap becomes −12 − 4 = −16.',
        ),
        t(
          'The expected gap is 12.5(1 − p) − 16p. Setting it to zero gives p = 12.5/28.5 ≈ 0.4386.',
        ),
      ],
      'The tie occurs below one half because a busy day reverses the ranking by a larger amount.',
      [[32 / 57, 'That is the quiet fraction. Assign p to the negative gap.']],
    ),
    num(
      'Across the first two states, how many points of maximum regret does path 1 incur after screening?',
      'Worst regret of path 1',
      'score points',
      16,
      0.01,
      'A concept that misses a mandatory check in either state cannot set the benchmark in either one.',
      [
        t(
          'Path 3 loses a mark on the busy chart. Keep only paths 1 and 2. Path 1 wins when quiet and trails by 16 when busy.',
        ),
        t('The larger of 0 and 16 is 16 points.'),
      ],
      'Regret cannot be negative because each eligible path is part of its own comparison set.',
    ),
    decide(
      'With only states 1 and 2, what selection follows from the stated policy?',
      [
        ['Stage locally on path 2 to minimize the worst lost opportunity.', 'It gives up at most 12.5 points across these states.'],
        [
          'Write directly with path 1 because quiet days are more common.',
          'There is no frequency forecast, and this policy compares worst lost opportunity.',
        ],
        [
          'Compress with path 3 because its average score is highest.',
          'Compression missed a required mark. A score cannot clear the screen.',
        ],
      ],
      0,
      'Calculate path 2’s regret on both the quiet and busy days.',
      [
        t(
          'Path 2 gives up 12.5 points when quiet and none when busy. Its maximum is smaller than the 16 for path 1.',
        ),
        t(
          'Retain path 1 as a competing design. A different set of possible states can change this conclusion.',
        ),
      ],
      'A preference among the screened alternatives leaves the remaining verification work open.',
    ),
  ],
  report: assignment(
    'Reopen the operating envelope',
    'Include state 3 without changing the score or the policy. Treat 90 s per accepted sheet as eligible at equality.',
    [
      'Document the gate result for each path over all three states.',
      'Update the maximum regrets and explain any change in selection.',
      'Give a next test and a limit on applying this comparison to another archive.',
    ],
    [
      t(
        'Paths 1 and 2 still clear the screens. State 3 takes exactly 90 s per accepted job on path 2. The earlier reader miss still excludes path 3.',
      ),
      t(
        'In state 3 direct writing saves 15 s per job, worth 22.5 points, at a 4 point service penalty. Path 2 now gives up 18.5 points. Direct writing retains a worst regret of 16 and becomes the provisional choice.',
      ),
      t(
        'Repeat matched bundles at the storage delay boundary. A small increase there could exclude path 2 before scoring. Revisit the states, scales and reader procedure before applying this recommendation to another archive.',
      ),
    ],
  ),
  readings: [
    reading(
      'NASA · Decision analysis',
      'https://www.nasa.gov/reference/6-8-decision-analysis/',
      'Identify when uncertainty in an input can change the preferred alternative. Compare that question with the decision to include another operating state.',
    ),
  ],
} satisfies Investigation
