import drawing from '../../figures/labs/computing/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Can the valve map ignore approach direction?',
  question:
    'A positioning program uses one lookup table regardless of whether the valve is opening or closing. Do independent records support that simplification near the target flow?',
  predict:
    'Flow rises with position on both branches. At each position the closing branch gives more flow. For a map halfway between them, predict the sign of predicted minus observed flow on each branch. Which branch needs the smaller position for a target both can reach?',
  context: [
    t(
      'Treat each column as a separate monotone map under the same pressure conditions. Positive position means greater opening. The direction names describe the approach to a settled point. The combined model averages the two predicted flows at each position.',
    ),
    t(
      'For each direction use piecewise linear interpolation on the calibration rows only. Locate the two bracketing positions in that subset. The same interpolation can be inverted locally if the two flow readings differ.',
      String.raw`Q(x)=Q_i+\frac{x-x_i}{x_{i+1}-x_i}(Q_{i+1}-Q_i)`,
    ),
    t(
      'Check every withheld flow. Require absolute prediction errors at most 0.25 L/min. A model that passes this test is approved only for the demonstrated conditions and the checked interval. Do not extrapolate outside the calibration range.',
    ),
  ],
  record: {
    title: 'Steady flow after two approach directions',
    method:
      'The synthetic table was constructed from two monotone response curves with small verification deviations. Positions and row flags are exact. Flows are rounded to 0.01 L/min. Flag 0 gives the calibration rows. Flag 1 marks two independently constructed checks that must be excluded from interpolation.',
    columns: ['Position (mm)', 'Opening (L/min)', 'Closing (L/min)', 'Check flag'],
    rows: [
      [0, 0, 0, 0],
      [2, 1, 2, 0],
      [5, 4, 6, 0],
      [6.5, 7.1, 8.9, 1],
      [8, 9.9, 12.2, 1],
      [9, 12, 14, 0],
      [14, 22, 22, 0],
    ],
  },
  tasks: [
    num(
      'For an opening approach, invert the calibration curve for a desired 11 L/min. Give position in mm.',
      'Opening command',
      'mm',
      8.5,
      0.0005,
      'Filter to calibration rows before finding the two flows surrounding 11.',
      [
        t(
          'The opening values 4 and 12 bracket 11 at 5 and 9 mm. The fractional travel is (11 − 4)/(12 − 4) = 7/8.',
        ),
        t('Starting at 5 mm and moving 7/8 of 4 mm gives 8.5 mm.'),
      ],
      'The separately inverted closing branch gives 7.5 mm at the same target.',
      [[8, 'This is the command from the averaged map. The opening branch has lower flow at that position.']],
    ),
    num(
      'Using both directions and both reserved positions, find the largest absolute flow error of the direction-specific predictions.',
      'Worst separate-map error',
      'L/min',
      0.2,
      0.0005,
      'At both reserved positions use only the 5 and 9 mm calibration rows.',
      [
        t('The predicted opening and closing pairs are (7, 9) and (10, 12) L/min.'),
        t('Absolute errors are 0.10, 0.10, 0.10 and 0.20 L/min. The largest is 0.20 L/min.'),
      ],
      'Even the largest error is below the stipulated 0.25 L/min limit.',
      [[0, 'Including a check row in its own interpolation makes the validation error vanish artificially.']],
    ),
    num(
      'Repeat the error calculation with a single map that averages the two branch predictions. Compare the same four observations.',
      'Worst single-map error',
      'L/min',
      1.2,
      0.0005,
      'Compare the same prediction separately with each direction instead of averaging the observations.',
      [
        t(
          'The single-map predictions are 8 and 11 L/min. At the first location both absolute discrepancies are 0.9 L/min.',
        ),
        t('At 8 mm they are 1.1 and 1.2 L/min. The latter is the largest.'),
      ],
      'Averaging the two signed residuals could hide substantial directional errors.',
      [
        [
          0.05,
          'A comparison with the averaged readings tests only the average response, while each approach must pass.',
        ],
      ],
    ),
    decide(
      'Which implementation follows the evidence and the stated accuracy rule?',
      [
        [
          'Select the map by the known approach direction.',
          'Each branch passes its own independent comparisons.',
        ],
        [
          'Average the two predictions at each command.',
          'A small pooled residual does not control either directional error.',
        ],
        [
          'Select the lower prediction at each command.',
          'That would introduce large errors on closing approaches.',
        ],
      ],
      0,
      'Apply the maximum-error requirement before judging simpler software preferable.',
      [
        t('The two-map maximum is 0.20 L/min and the single-map maximum is 1.20 L/min.'),
        t(
          'Use the branch matching the documented approach and flag a missing direction rather than claiming full accuracy.',
        ),
      ],
      'Only two reserved positions were checked. Different pressure or a reversal immediately before measurement could alter the response.',
    ),
  ],
  report: assignment(
    'Specify the valve lookup contract',
    'Deliver a bounded lookup function with distinct calibration and verification sets. Qualify the simpler implementation only if all four withheld predictions satisfy the tolerance.',
    [
      'Show the branch-specific target commands and verify both by forward interpolation.',
      'Return an explicit failure for an unknown direction or a position outside the calibrated domain.',
      'Bound the contribution of flow rounding to the worst residual and name a new test near a reversal.',
    ],
    [
      python(
        'Use an explicit branch and a bounded search on calibration rows only.',
        `cal = [(0,0,0),(2,1,2),(5,4,6),(9,12,14),(14,22,22)]
def flow(x, side):
    if side not in (1,2):
        raise ValueError("unknown approach")
    for a,b in zip(cal,cal[1:]):
        if a[0]<=x<=b[0]:
            w = (x-a[0])/(b[0]-a[0])
            return (1-w)*a[side]+w*b[side]
    raise ValueError("outside calibration")
print(flow(8.5,1),flow(7.5,2))`,
        '11.0 11.0',
        'Both command inversions close on the target under their respective forward maps. A production function would also check increasing positions and compatible units.',
      ),
      t(
        'Linear interpolation uses nonnegative weights summing to one. Rounded endpoint flows can alter a prediction by at most 0.005 L/min. The check reading contributes another 0.005 L/min. This leaves the separate-map maximum below 0.25 and the single-map maximum above it.',
      ),
      t(
        'Decline the single map. Reserve additional observations near an actual direction reversal with the preceding travel distance and settling time recorded. The two monotone approach curves may be insufficient there.',
      ),
    ],
  ),
  readings: [
    reading(
      'Fundamentals of Numerical Computation · Piecewise linear interpolation',
      'https://fncbook.com/pwlin/',
      'Use the local interpolation formula and the nonnegative weights between neighboring samples.',
    ),
    reading(
      'Python tutorial · Loops, range and break',
      'https://docs.python.org/3/tutorial/controlflow.html',
      'Inspect adjacent rows while keeping the search bounded by the available calibration table.',
    ),
  ],
} satisfies Investigation
