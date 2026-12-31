import drawings from '../../figures/cases/calc3/07'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Where should the thickness gauge stop?',
  weeks: ['04', '05', '06', '07'],
  setup:
    'A gauge reports the mean coating thickness in a small window. Before moving the gauge, which features of a curved thickness map could make the reading differ from the value at the center?',
  main: {
    brief:
      'A virtual gauge moves on a diagonal track with center C = (s, 2 − s). The allowed station coordinate s runs from 0.25 to 1.75 cm inclusive. Enter all planar coordinates as numerical values in cm. The formula gives thickness h in micrometres over every possible window. The reading is the uniform area mean over a disk of radius a = 0.60 cm about C. The inspection calls for the highest obtainable reading and asks whether it reaches 15.82 micrometres. Treat the map as exact.',
    math: String.raw`h(x,y)=11+5.2x+6y-2x^2-xy-3y^2.`,
    tasks: [
      num(
        'What reading does the gauge give at the reference station s = 0.85 cm?',
        'Reference reading',
        'μm',
        15.48,
        0.00051,
        'Translate the disk to the origin. Which linear and mixed terms survive reflection? Find the mean squared distance from the center in polar coordinates.',
        [
          t(
            'Put (u, v) = (x, y) − C. The disk averages of u, v and uv vanish. By symmetry each squared coordinate contributes half the mean of the squared radius.',
            String.raw`\overline{u^2}=\overline{v^2}=\frac{1}{2\pi a^2}\int_0^{2\pi}\int_0^a r^3\,dr\,d\theta=\frac{a^2}{4}.`,
          ),
          t(
            'The center thickness is 15.93 μm. The quadratic terms subtract (2 + 3) × 0.60²/4 = 0.45 μm, so the disk reads 15.48 μm.',
          ),
        ],
        'The disk mean approaches the center value as a tends to zero.',
        [
          [15.93, 'This samples the center alone. Negative quadratic terms reduce the mean.'],
          [15.03, 'The mean squared radius includes both coordinate squares. Each receives half.'],
        ],
      ),
      num(
        'Which station coordinate maximizes the reading on the allowed track?',
        'Best station',
        'cm',
        1.15,
        0.000051,
        'Substitute the track coordinates in the center value and account for the disk correction. Check the full interval.',
        [
          t(
            'The window correction is constant because the quadratic coefficients are constant. On this track the mean becomes',
            String.raw`M(s)=10.55+9.2s-4s^2=15.84-4(s-1.15)^2.`,
          ),
          t(
            'The vertex lies within the allowed range. Both ends give strictly smaller values, so the unique maximum occurs at s = 1.15 cm.',
          ),
        ],
        'At this station the reading exceeds the threshold by just 0.02 μm.',
        [
          [
            0.85,
            'This is the other coordinate of the maximizing center. Station s measures its x position.',
          ],
        ],
      ),
      decide(
        'What should be true of the local thickness gradient at the maximizing center?',
        [
          [
            'Both components of the gradient are zero.',
            'The search can move only along the track. A normal slope is possible.',
          ],
          [
            'It points along the track toward larger s.',
            'A nonzero component in that direction would permit an improvement along the track.',
          ],
          [
            'It points along a normal to the track.',
            'The mean and center value differ by a constant here. Only the tangent derivative must vanish at the interior maximum.',
          ],
        ],
        2,
        'Take the dot product with the track tangent (1, −1).',
        [
          t('At the optimum the two partials of h both equal −0.25 μm per cm.'),
          t(
            'The directional derivative along the track is proportional to their difference. The gradient instead points perpendicular to it.',
          ),
        ],
        'Moving both coordinates down together would leave this track.',
      ),
    ],
    defend:
      'Explain when replacing the gauge by a point probe gives the correct location yet an unreliable threshold decision. Use the model to give a specific example.',
    review: [
      t(
        'Translation of a fixed symmetric window cancels linear departures from the center. This quadratic map leaves the same curvature correction everywhere.',
      ),
      t(
        'The point maximum is 16.29 μm, but the full disk reaches 15.84 μm. Both clear the stated 15.82 μm threshold.',
      ),
      t(
        'A requirement of 16.00 μm would divide those predictions. A fixed correction can preserve the maximizer without preserving a decision about level.',
      ),
    ],
  },
  transfer: {
    brief:
      'A mask now blocks the half of each disk below its horizontal centerline. The gauge divides by visible area only. Keep the same map, radius, track and 15.82 μm threshold. Positive y is up. For the pass decision, compare just two stations under the mask, the original optimum and the new optimum.',
    tasks: [
      num(
        'Where is the maximum reading with this mask?',
        'Revised station',
        'cm',
        1.3091549430918952,
        0.000051,
        'Average the vertical offset over a half disk. Multiply it by the local y partial, which varies along the track.',
        [
          t(
            'Reflection across the vertical diameter still removes u and uv. Second moments are unchanged. The vertical offset has positive mean.',
            String.raw`\bar v=\frac{2}{\pi a^2}\int_0^\pi\int_0^a r^2\sin\theta\,dr\,d\theta=\frac{4a}{3\pi}.`,
          ),
          t(
            'Add (5s − 6) times this mean to M. Its derivative becomes 9.2 − 8s + 4/π, giving s = 1.15 + 1/(2π) ≈ 1.309155 cm within the track.',
          ),
        ],
        'The second derivative remains −8. The shift is toward greater y partial.',
        [
          [
            0.9908450569,
            'That shift corresponds to seeing the lower half. The visible offsets are positive in y.',
          ],
        ],
      ),
      decide(
        'How does the mask affect the original threshold decision?',
        [
          [
            'Only the revised station passes.',
            'The vertical slope changes along the track, so the mask can penalize one location and improve another.',
          ],
          [
            'Both the original and revised stations pass.',
            'The old reading had a small margin. The vertical slope at that point reduces it.',
          ],
          [
            'Neither of the two stations passes.',
            'The normalization area also halves. Compare averages.',
          ],
        ],
        0,
        'Evaluate the new mean at both coordinates with the same visible-area normalization.',
        [
          t('At the old optimum the mean changes by −0.25 × 0.8/π μm to about 15.7763 μm.'),
          t('At the revised optimum the mean rises to about 15.8777 μm, above the threshold.'),
        ],
        'The correction changes sign where the local vertical slope vanishes.',
      ),
    ],
    defend:
      'Explain why a single offset calibrated at the previous best station cannot correct all the masked readings.',
    review: [
      t(
        'The added term is (5s − 6) × 0.8/π μm. It vanishes at 1.20 cm and has opposite signs on either side.',
      ),
      t(
        'An offset measured at one station would leave a slope error elsewhere. The mask requires a position-dependent correction.',
      ),
    ],
  },
  rubric: [
    'Did I integrate over area with the correct normalization in each window?',
    'Did I distinguish a constrained stationary point from a zero gradient?',
    'Did I use the remaining symmetry to calculate the new optimum and test the threshold?',
  ],
} satisfies StudyCase
