import drawings from '../../figures/cases/linear/07'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Which gauge disagrees with the straight bar?',
  weeks: ['01', '03', '05', '06'],
  setup:
    'Four gauges observe the same straight bar at equal spacings. How could you look for an isolated readout fault without knowing the overall translation or tilt?',
  main: {
    brief:
      'In a simulated alignment check use dimensionless station coordinate s in units of one gauge spacing. The true vertical displacement is exactly a + bs in μm, positive upward. Simultaneous readings at stations 0, 1, 2 and 3 are respectively 41, 48, 44 and 62 μm. At most one gauge has a nonzero additive error. All others read exactly. Define signed error as indicated minus true displacement. The matrix below maps the four readings to two adjacent second differences.',
    math: String.raw`D=\begin{pmatrix}1&-2&1&0\\0&1&-2&1\end{pmatrix}.`,
    tasks: [
      num(
        'Under the stated fault model, what is the signed error of the faulty gauge?',
        'Signed error',
        'μm',
        -11,
        0.00051,
        'Show D annihilates both the constant and the station vector. An isolated gauge error gives a multiple of one column of D.',
        [
          t(
            'The two differences are 41 − 96 + 44 = −11 μm and 48 − 88 + 62 = 22 μm. Both would vanish for exact readings of a line.',
          ),
          t(
            'Only the column for station 2, (1, −2), has this direction up to sign. Multiplication by −11 μm produces the observed pair.',
          ),
        ],
        'Adding 11 μm to the reading at station 2 restores a constant first difference.',
        [
          [11, 'This is the correction to add to the display. Report indication minus truth.'],
          [
            22,
            'One gauge enters the second difference with coefficient −2. Check both weighted sums.',
          ],
        ],
      ),
      num(
        'What is the true displacement midway between the two central stations?',
        'Midpoint displacement',
        'μm',
        51.5,
        0.00051,
        'Recover a and b from two consistent readings and use the others as a check.',
        [
          t('The intact outer readings give a = 41 μm and b = (62 − 41)/3 = 7 μm per station.'),
          t('At s = 1.5 the line gives 41 + 7 × 1.5 = 51.5 μm.'),
        ],
        'The corrected central pair of 48 and 55 μm brackets this midpoint symmetrically.',
        [[46, 'Averaging the two raw central readings retains half the error.']],
      ),
      decide(
        'Suppose the last gauge were unavailable and the first three readings were all you had. Which claim would remain justified?',
        [
          [
            'The middle instrument is uniquely at fault.',
            'The unknown error magnitude can compensate for any nonzero coefficient.',
          ],
          [
            'A fault of unknown location is present.',
            'Each possible pair of intact readings defines a line and assigns an error to the remaining reading.',
          ],
          [
            'The three readings cannot reveal any fault.',
            'A line has only two coefficients. The remaining difference still tests compatibility.',
          ],
        ],
        1,
        'Count the independent compatibility checks left after removing the final reading.',
        [
          t(
            'The surviving second difference gives −11 μm. The available coefficients for an isolated error are 1, −2 and 1.',
          ),
          t(
            'Possible signed errors are −11, +5.5 or −11 μm at the respective stations. They all fit the remaining evidence.',
          ),
        ],
        'A second independent check works here because its column patterns separate all four possible locations.',
      ),
    ],
    defend:
      'Prove that a single nonzero fault can always be localized with the original four gauges. Give an example of an error pattern these checks would miss outside that model.',
    review: [
      t(
        'The columns for translation and tilt are independent. Their span has dimension two in four-reading space.',
      ),
      t(
        'Both rows of D annihilate that span and are independent, so they form a basis for the left nullspace. Each column of D is nonzero and no two are parallel.',
      ),
      t(
        'Consequently a nonzero single error has a unique direction up to sign. A common shift of every readout instead looks exactly like translation and gives zero checks.',
      ),
    ],
  },
  transfer: {
    brief:
      'The same four readings might instead have come from a flexible bar. Its exact displacement is a + bs + cs² in μm with −2 ≤ c ≤ 6 in μm. Keep the one-fault bound. A fifth independent gauge can be placed at a chosen coordinate. It has a known absolute error bound of 2 μm.',
    tasks: [
      {...num(
        'Before adding the fifth gauge, what is the exact smallest true midpoint displacement compatible with the readings?',
        'Lowest midpoint',
        'μm',
        39.125,
        0,
        'Curvature adds 2c to both differences. Subtract them to eliminate c. Try each fault location, then test its inferred curvature.',
        [
          t(
            'The difference of checks is −33 μm. Dividing by the possible error coefficients (1, −3, 3, −1) gives candidate errors (−33, 11, −11, 33) μm.',
          ),
          t(
            'Substitution gives c = 11, 5.5, 0 or −5.5 μm. Stations 1 and 2 remain possible. The curved solution gives 41 − 9.5s + 5.5s² = 39.125 μm at s = 1.5, below the straight solution.',
          ),
        ],
        'The curved bar passes through 41, 37, 44 and 62 μm. Adding 11 μm to its second value recreates the record.',
      ),context:'length limit',limitFeedback:{
        below:'No admissible one-fault profile reaches that low. Recheck each reconstructed curvature against the bounds.',
        above:'An allowed profile dips lower. Try omitting each suspect reading in turn and compare the compatible midpoint values.',
      }},
      decide(
        'Which independent gauge location guarantees that its reading can distinguish the remaining explanations?',
        [
          ['At station 0.', 'Both admissible profiles agree at the left endpoint.'],
          ['At station 3.', 'Both profiles also pass through the right endpoint.'],
          [
            'At station 1.5.',
            'The predicted values differ by more than twice the added gauge error bound.',
          ],
        ],
        2,
        'Construct an interval of possible displays for each candidate profile at the proposed location.',
        [
          t(
            'At the midpoint the possible readings are [37.125, 41.125] and [49.5, 53.5] μm. They are disjoint.',
          ),
          t('At either endpoint even an exact reading cannot separate the two profiles.'),
        ],
        'A reading outside both midpoint intervals would call the revised assumptions into question.',
      ),
    ],
    defend:
      'Explain which part of the earlier uniqueness argument breaks and how the added measurement restores a decision.',
    review: [
      t(
        'The quadratic adds a third independent shape column. Only one independent combination of the original four readings now cancels the shape.',
      ),
      t(
        'The curvature bounds eliminate two candidate faults. The new measurement separates the remaining pair even after allowing its own bounded error.',
      ),
    ],
  },
  rubric: [
    'Did I establish which motions the two compatibility checks cancel?',
    'Did I distinguish signed error from the correction applied to a reading?',
    'Did I test all allowed curvatures and compare bounded predictions at the extra gauge?',
  ],
} satisfies StudyCase
