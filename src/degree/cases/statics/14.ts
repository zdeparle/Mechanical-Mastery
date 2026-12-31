import drawings from '../../figures/cases/statics/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Can a band hold the drum in either direction?',
  weeks: ['03', '08', '11', '12'],
  setup:
    'A brake band pulls on opposite sides of a lever pivot. What could make its torque capacity depend on direction?',
  main: {
    brief:
      'A horizontal lever pivots freely at x = 0. Take x right, y up and counterclockwise positive. A 120 N force pulls upward at x = 0.45 m. The ends of a massless flexible band pull vertically downward on the lever at x = −0.08 and +0.22 m with tensions L and R respectively. The band wraps the lower semicircle of a drum below the lever. Drum center x = 0.07 m and radius 0.15 m. Its axle exerts no moment. The applied drum couple is M. Both parts are weightless. Test static equilibrium at this pose only. Each tension must be positive and at most 1350 N. Static friction permits a tension ratio up to two in either direction, including equality.',
    math: String.raw`\tfrac12\le L/R\le 2.`,
    tasks: [
      num(
        'Find the largest counterclockwise couple the drum can sustain.',
        'Counterclockwise capacity',
        'N·m',
        92.04545454545455,
        0.000051,
        'Take moments separately about the lever pivot and drum axle. The band pulls upward on the drum. Check its tension ceiling as well as the ratio.',
        [
          t(
            'Let d = L − R. Drum equilibrium gives M = 0.15d. The lever requires 0.22R − 0.08L = 54, in N·m. Therefore',
            String.raw`L=\frac{54+0.22d}{0.14},\qquad R=\frac{54+0.08d}{0.14}.`,
          ),
          t(
            'For positive d both tensions rise. L reaches 1350 N at d ≈ 613.636 N, giving M ≈ 92.04545 N·m. The ratio there is 1350/736.364 ≈ 1.833.',
          ),
        ],
        'The ratio increases continuously from one on this branch and remains within the friction bound.',
        [
          [135, 'Setting L = 2R would require L = 1800 N. The tension ceiling intervenes.'],
          [
            202.5,
            'Both band ends exert torque on the drum. The full tight-side tension times radius overstates the net.',
          ],
        ],
      ),
      {...num(
        'What is the exact magnitude of the largest clockwise applied couple this system can hold?',
        'Clockwise capacity',
        'N·m',
        22.5,
        0,
        'Follow the same lever balance toward negative d. Which tension decreases faster?',
        [
          t(
            'As d decreases from zero, L decreases faster than R. Both fall below their equal-tension value, so the upper tension limit cannot bind.',
          ),
          t(
            'At R = 2L the lever equation gives 0.36L = 54. Thus L = 150 N, R = 300 N and M = −22.5 N·m. Its magnitude is 22.5 N·m.',
          ),
        ],
        'Both tensions remain positive.',
        [
          [
            -22.5,
            'The applied couple is negative under the stated convention. Report the requested magnitude.',
          ],
        ],
      ),context:'specified limit',limitFeedback:{
        below:'The band can hold a larger clockwise couple. Follow the lever balance to the largest allowed right-to-left tension ratio.',
        above:'That clockwise couple needs a tension ratio beyond the allowed range. Check the lever balance with the right side tight.',
      }},
      decide(
        'Why can assuming impending slip in both directions fail?',
        [
          ['The contact angle changes when torque reverses.', 'The semicircular wrap stays fixed.'],
          [
            'Unequal arm lengths change the limiting tension ratio.',
            'The arm lengths enter the lever balance. The wrap and friction bound are unchanged.',
          ],
          [
            'A tension limit can be reached before slip begins.',
            'A static band can use less than its limiting ratio. Both restrictions must be checked.',
          ],
        ],
        2,
        'Distinguish force balance from a limiting contact inequality.',
        [
          t('At fixed M the two balances determine both tensions.'),
          t(
            'The limiting ratio becomes an equality only when relative slip is impending. A separate ceiling may end the admissible range sooner.',
          ),
        ],
        'At M = 0 both tensions equal 54/0.14 N, with no net torque on the drum.',
      ),
    ],
    defend:
      'Explain the opposite trends in band loading and check the vertical pivot force on the lever at the clockwise limit.',
    review: [
      t(
        'The longer lever arm belongs to R. Increasing L relative to R requires a larger common tension to preserve the required lever moment.',
      ),
      t(
        'Increasing R relative to L instead lowers both tensions. At the clockwise limit the downward forces sum to 450 N.',
      ),
      t(
        'The lever pin supplies 450 − 120 = 330 N upward. Taking drum and lever together also requires the axle to react to the upward band forces.',
      ),
    ],
  },
  transfer: {
    brief:
      'Remove the 120 N effort. Leave the band taut in the same geometry. A different lining has coefficient of static friction μ, so the larger tension divided by the smaller cannot exceed exp(μπ) over this wrap. Keep both tension ceilings. Consider an applied counterclockwise couple of 72 N·m. Assess existence of a static force system only.',
    tasks: [
      num(
        'What is the smallest friction coefficient compatible with this equilibrium?',
        'Minimum coefficient',
        '',
        0.3220025710597958,
        0.0000051,
        'With zero effort the two end moments about the lever pivot must cancel. Find the required ratio before using the wrap relation.',
        [
          t(
            'The lever now demands 0.08L = 0.22R, fixing L/R = 2.75. The drum requires L − R = 72/0.15 = 480 N.',
          ),
          t(
            'Solving gives R ≈ 274.286 N and L ≈ 754.286 N. Both meet their ceilings. The ratio requires μ ≥ ln(2.75)/π ≈ 0.322003.',
          ),
        ],
        'At the threshold exp(μπ) equals 2.75.',
        [
          [
            0.2206356002,
            'This reproduces the earlier ratio limit of two. Removing the effort changes the required lever balance.',
          ],
        ],
      ),
      decide(
        'At μ = 0.35, can the same effort-free arrangement also hold an applied clockwise couple of equal magnitude?',
        [
          [
            'No, the lever requires the opposite tension ordering.',
            'The lever still requires L greater than R, so it can balance only positive applied drum torque.',
          ],
          [
            'Yes, friction permits the reversed tension ratio.',
            'Friction alone permits either ordering. The lever imposes a second condition.',
          ],
          [
            'Yes, the pivot adds a balancing moment.',
            'The ideal pivot transmits force but no couple.',
          ],
        ],
        0,
        'Keep the lever equation unchanged and reverse only the external couple in the drum equation.',
        [
          t('Clockwise torque would require L − R = −480 N.'),
          t(
            'With positive tensions, L = 2.75R makes that difference positive for every possible scale.',
          ),
        ],
        'Increasing μ cannot change the sign demanded by the lever.',
      ),
    ],
    defend:
      'Which equations decide the ratio and scale separately when the effort vanishes? Why does this static calculation say little about engagement?',
    review: [
      t(
        'The homogeneous lever equation fixes the ratio. Drum torque fixes the difference and hence absolute tensions.',
      ),
      t(
        'The model assumes a taut band in the specified pose. It has no slack take-up, compliance or transient motion law to predict how that pose is reached.',
      ),
    ],
  },
  rubric: [
    'Did I reverse the directions of the band forces between the two free bodies?',
    'Did I enforce positivity, both tension ceilings and the ratio throughout each branch?',
    'Did I rederive the lever constraint after removing the effort and test the reversed couple?',
  ],
} satisfies StudyCase
