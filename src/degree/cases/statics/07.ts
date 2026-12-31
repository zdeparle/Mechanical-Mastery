import drawings from '../../figures/cases/statics/07'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Which support limits the pull on a three-foot bed?',
  weeks: ['03', '04', '05', '06'],
  setup:
    'A horizontal pull acts above three feet. How could its height and lateral offset load the feet differently?',
  main: {
    brief:
      'A rigid test bed has feet at O = (0, 0, 0), A = (0.72, 0, 0) and B = (0, 0.48, 0) in metres. Use right-handed axes with z up. Feet push upward only. Locators add signed x and y reactions at O and a signed y reaction at A. No support supplies a couple. Only A has a magnitude limit of 242.5 N on its resultant. A vertical downward line load along y = 0.16 m rises linearly from zero at x = 0 to 1200 N/m at x = 0.60 m. A horizontal pull P in positive x increases from zero at y = 0.30 m and z = 0.24 m. Neglect all other loads. Include equality at each limit.',
    tasks: [
      num(
        'When P = 84 N, what is the signed y force of the locator at A on the bed?',
        'A locator force',
        'N',
        35,
        0.0051,
        'Take moments about the vertical axis through O. Which reactions contribute to that component?',
        [
          t(
            'The pull has a clockwise moment of 0.30P about z as seen from above. All vertical loads have zero z moment.',
          ),
          t('Equating moments requires Aᵧ = 0.30 × 84/0.72 = +35 N.'),
        ],
        'The y locator at O must supply the opposite 35 N.',
        [
          [-35, 'This would reinforce the clockwise moment. Check the force on the bed at A.'],
          [
            28,
            'The vertical offset controls the moment about y. For the z moment use the lateral offset.',
          ],
        ],
      ),
      num(
        'Find the greatest P consistent with every support condition.',
        'Pull limit',
        'N',
        113.52552788021961,
        0.00051,
        'Replace the triangular line load by its force at the centroid. Find each vertical reaction as a function of P before testing the combined force at A.',
        [
          t(
            'The load is 360 N at (0.40, 0.16) m. Moments and vertical balance give the upward forces in N.',
            String.raw`B_z=120,\quad A_z=200+P/3,\quad O_z=40-P/3.`,
          ),
          t(
            'The first foot would unload at 120 N. The combined force reaches its limit sooner at P ≈ 113.5255 N, the positive root of',
            String.raw`(200+P/3)^2+(5P/12)^2=242.5^2.`,
          ),
        ],
        'At P ≈ 113.5255 N the foot at O still pushes up by about 2.1582 N.',
        [
          [120, 'One foot reaches zero here, but the resultant at A already exceeds its limit.'],
          [
            127.5,
            'This checks the vertical part alone. A must also carry the transverse component.',
          ],
        ],
      ),
      decide(
        'Which proposed simplification preserves all reactions up to the first limit?',
        [
          [
            'Move the line load to its midpoint with unchanged total force.',
            'The triangular intensity weights the high end more heavily than the midpoint model.',
          ],
          [
            'Shift the pull along its own horizontal line.',
            'The position change is parallel to the force, so the added moment is zero.',
          ],
          [
            'Apply the pull through O without adding a couple.',
            'Both its pitch and yaw moments would disappear.',
          ],
        ],
        1,
        'Check the entire force and moment system about O.',
        [
          t(
            'The pull contributes moments (0, 0.24P, −0.30P) in N·m using P in N. Neither depends on the x coordinate.',
          ),
          t(
            'Holding the force and all moments fixed preserves the six independent reaction equations.',
          ),
        ],
        'Moving the pull on a parallel line would generally require a compensating couple.',
      ),
    ],
    defend:
      'Establish why increasing P from zero cannot produce a different support limit before your candidate. Include the reaction components at O.',
    review: [
      t('O carries the remaining vertical load. Horizontal balances give Oₓ = −P and Oᵧ = −5P/12.'),
      t(
        'B stays loaded, the vertical force at A grows, and O unloads monotonically. Both components contributing to the A resultant grow with P.',
      ),
      t(
        'The resultant starts below 242.5 N and would reach about 245.15 N at loss of contact. Its first positive crossing controls.',
      ),
    ],
  },
  transfer: {
    brief:
      'The same triangular load is reversed, highest at x = 0 and zero at x = 0.60 m. The pull remains horizontal at the same height, but its lateral offset y can be selected. Require the combined force limit at A to hold all the way up to the instant the first foot unloads.',
    tasks: [
      num(
        'What is the greatest allowed absolute lateral offset?',
        'Offset magnitude',
        'mm',
        59.53904566907059,
        0.00051,
        'Recompute the vertical reaction at A with the new load centroid. At first unloading, how much transverse force can its rating still accommodate?',
        [
          t(
            'The load moves to x = 0.20 m. Upward forces at A and O become 100 + P/3 and 140 − P/3 N. B is unchanged. O unloads at P = 420 N.',
          ),
          t(
            'A carries 240 N upward. Its remaining transverse allowance limits the offset to about 59.53905 mm. In metres,',
            String.raw`|y|\le\frac{0.72}{420}\sqrt{242.5^2-240^2}\approx0.059539.`,
          ),
        ],
        'At smaller P both the vertical reaction and the magnitude of the lateral force at A are smaller.',
      ),
      decide(
        'The revised bed uses an offset of −80 mm. What changes at the proposed unloading point?',
        [
          [
            'Side force reverses and cancels part of the upward force.',
            'The components are perpendicular. A reversal changes the sign of the side load.',
          ],
          [
            'Side force reverses and B is the first foot to lift.',
            'An x-directed pull has no moment about x.',
          ],
          [
            'Side force reverses and the resultant exceeds the limit.',
            'The resultant uses the square of each component. The offset magnitude is too large.',
          ],
        ],
        2,
        'Compare equal positive and negative offsets in the resultant equation.',
        [
          t('At P = 420 N the locator would carry −46.667 N in y.'),
          t(
            'Combined with 240 N upward, that would require about 244.49 N at A. The rating binds earlier.',
          ),
        ],
        'Centering the pull at y = 0 would leave 2.5 N of resultant margin at unloading.',
      ),
    ],
    defend:
      'Why can moving the distributed load closer to O make lateral alignment more demanding?',
    review: [
      t(
        'The closer load starts with more vertical reaction at O, so a much larger pull is needed to unload it.',
      ),
      t(
        'At unloading, B still carries 120 N and A must carry 240 N upward. The same transverse allowance must now balance yaw from a larger pull.',
      ),
    ],
  },
  rubric: [
    'Did I use the centroid of the triangular load in the correct direction?',
    'Did I separate unilateral contact from the limit on the combined force at A?',
    'Did I recompute the unloading point and preserve the sign of the revised locator load?',
  ],
} satisfies StudyCase
