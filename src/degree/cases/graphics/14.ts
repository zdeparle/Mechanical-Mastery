import drawings from '../../figures/cases/graphics/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'How long should the spare loop be?',
  weeks: ['02', '11', '12', '13'],
  setup:
    'A signal lead joins a fixed frame to a pivoting dial. A drafter checks the two stops and orders a length. How could the longest straight span occur between those views?',
  main: {
    brief:
      'In a planar motion study, a dial turns about the origin through 0° to 110° counterclockwise from positive x. Its lead attachment P travels on a 60 mm radius. A fixed attachment A is at (−36, −27) mm. All coordinates and stop angles are exact. Use straight distance AP as the required span. The available free length is L ± 0.80 mm with L the specified nominal. Define slack as actual free length less span. Require 3.60 to 26.50 mm inclusive throughout the sweep for every allowed length. A separate routing plane clears the pivot. This drawing check omits bending, connector angles and other obstacles.',
    math: String.raw`P(\theta)=(60\cos\theta,60\sin\theta)\ \mathrm{mm}.`,
    tasks: [
      num(
        'At which angle is the free length under the greatest demand?',
        'Peak-span angle',
        '°',
        36.86989764584402,
        0.00051,
        'Find the direction directly opposite the fixed attachment. Check whether the dial reaches it.',
        [
          t(
            'The fixed point lies 45 mm from the origin. AP can equal 45 + 60 mm only when the origin lies on the segment.',
          ),
          t(
            'The direction of (36, 27) lies within the sweep, at arctan(27/36) ≈ 36.8699°. This attains the upper bound.',
          ),
        ],
        'At that angle P = (48, 36) mm. The displacement from A is (84, 63) mm.',
        [[53.13010235, 'This measures from the y-axis. Use the angle from positive x.']],
      ),
      num(
        'What is the greatest nominal length L the drawing can allow?',
        'Upper nominal length',
        'mm',
        110.50611459192936,
        0.00051,
        'The longest lead has the most slack at the shortest span. Identify which stop comes closer to A.',
        [
          t(
            'The squared span increases up to alignment, then decreases. Its two endpoint spans are about 99.7246 and 84.8061 mm.',
            String.raw`d^2=5625+4320\cos\theta+3240\sin\theta\quad(\mathrm{mm}^2).`,
          ),
          t(
            'The 110° stop controls surplus. Require L + 0.80 − 84.8061 ≤ 26.50 in mm. The upper nominal is about 110.5061 mm.',
          ),
        ],
        'At this nominal the shortest lead still has about 4.706 mm slack at maximum span.',
        [
          [111.30611459, 'This is the upper actual length. Allow for a part longer than nominal.'],
          [
            112.10611459,
            'A positive length tolerance raises slack. Deduct it from the allowed actual maximum.',
          ],
        ],
      ),
      decide(
        'Stock nominals are 108.0, 110.0 and 111.0 mm. Which drawing entry guarantees the modeled range?',
        [
          [
            '108.0 mm with the given tolerance.',
            'Its shortest member has only 2.20 mm slack at maximum demand.',
          ],
          [
            '110.0 mm with the given tolerance.',
            'The shortest member clears peak demand and the longest avoids excessive slack at the far stop.',
          ],
          [
            '111.0 mm with the given tolerance.',
            'A long member has too much spare length at the shortest span.',
          ],
        ],
        1,
        'The shortest permitted part must clear the maximum span plus the minimum slack.',
        [
          t(
            'At maximum span require L − 0.80 ≥ 105 + 3.60 mm. Nominal length must reach 109.40 mm.',
          ),
          t(
            'Only 110.0 mm lies within both nominal bounds. Its possible slack spans 4.20 to about 25.994 mm.',
          ),
        ],
        'Dimension free length between the two attachment references used in the calculation.',
      ),
    ],
    defend:
      'Derive the extrema without relying on an angular sampling increment. Show why the two stop views alone could approve the wrong stock.',
    review: [
      t(
        'With α the direction opposite A, the variable term in squared distance is 5400 cos(θ − α) in square millimetres.',
      ),
      t(
        'The cosine peaks at alignment and falls as the angular separation grows over this sweep. The farther stop gives the minimum.',
      ),
      t(
        'At the stops a 108.0 mm nominal would have slack between about 7.48 and 23.99 mm across tolerances. It falls short between the stops.',
      ),
    ],
  },
  transfer: {
    brief:
      'Revision B moves A to (−27, −36) mm and extends the sweep to 130°. Keep the radius, slack limits and manufacturing tolerance. Existing leads can also be sorted individually by a length indication I. The true free length of a measured lead lies within I ± 0.15 mm. Use only that measurement bound for individual acceptance.',
    tasks: [
      num(
        'How wide is the interval of length indications that can individually establish compliance?',
        'Indication-band width',
        'mm',
        0.3748762541485,
        0.000051,
        'Recompute both span extremes. Shrink the allowed true length interval at both ends by the measurement bound.',
        [
          t(
            'Alignment shifts to 53.1301° with unchanged 105 mm span. At 130° the distance is about 82.774876 mm, shorter than the 94.154129 mm starting span.',
          ),
          t(
            'A true length must lie in [108.60, 109.274876] mm approximately. Indications from 108.75 to about 109.124876 mm guarantee that interval. The indication window is about 0.374876 mm wide.',
          ),
        ],
        'Subtract 0.30 mm from the true length band to recover the indication width.',
      ),
      decide(
        'Which revision note is justified for an uninstalled lead reading 108.90 mm?',
        [
          [
            'Accept this spare by individual measurement.',
            'Its entire measurement interval fits. The permitted true length range is narrower than a full production band.',
          ],
          [
            'Release the entire stock lot from this reading.',
            'One selected member does not bound the lot.',
          ],
          [
            'Reject the spare under the production band.',
            'A measured individual can fall inside a narrow window even when a nominal cannot guarantee the lot.',
          ],
        ],
        0,
        'Compare the measurement interval with the true length window independently of the nominal stock range.',
        [
          t(
            'Its possible actual lengths run from 108.75 to 109.05 mm. Both extremes fit Revision B.',
          ),
          t(
            'The production band is 1.60 mm wide. Moving its center cannot squeeze it inside roughly 0.675 mm.',
          ),
        ],
        'Keep the revision, measured identity and routing assumptions with the disposition.',
      ),
    ],
    defend:
      'Explain how the drawing and inspection records should distinguish a selected spare from interchangeable stock. Identify one issue outside the span model.',
    review: [
      t(
        'Associate the passing reading with that lead and Revision B. Recompute the sweep if either attachment changes.',
      ),
      t(
        'A production release needs narrower variation or a wider geometric window. A separate routing study must still check bending and interference.',
      ),
    ],
  },
  rubric: [
    'Did I justify the interior extremum and evaluate both stops?',
    'Did I apply manufacturing variation in opposite directions at the two slack limits?',
    'Did I separate individual measurement evidence from a guarantee about the whole drawing tolerance?',
  ],
} satisfies StudyCase
