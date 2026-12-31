import drawings from '../../figures/cases/calc3/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Does the height profile change the work per lap?',
  weeks: ['09', '11', '13', '14'],
  setup:
    'A follower returns to its starting point along a raised oval track. A colleague wants to replace the track by its plan view in the energy model. What would need to stay the same for that shortcut to preserve the work?',
  main: {
    brief:
      'In a simulated mechanism, enter coordinates in metres to obtain a smooth force field F in newtons. The follower travels once around the boundary of the graph z = f(x,y) over the elliptical region D. It runs counterclockwise viewed from above, starting at the rightmost point. Compute signed work done by this field alone. A positive result adds energy to the follower. Use the exact path, without friction or any other force contribution.',
    math: String.raw`\begin{gathered}F=(-3y+2z,\ 5x-z,\ x+2y),\\ f=0.12x^3+0.24xy-0.18y^2,\\ D:\ \left(\frac{x-0.5}{1.5}\right)^2+\left(\frac{y+0.25}{0.75}\right)^2\le1.\end{gathered}`,
    tasks: [
      num(
        'What is the projected area mean of x² over D?',
        'Mean square x',
        'm²',
        0.8125,
        0.000051,
        'Map a centered unit disk to D. Keep both the shift and the scale when squaring x.',
        [
          t(
            'Take x = 0.5 + 1.5u and y = −0.25 + 0.75v. The constant Jacobian 1.125 cancels upon dividing by the projected area.',
          ),
          t(
            'On the unit disk u averages to zero and u² averages to a quarter by polar integration. Hence the mean is 0.5² + 1.5²/4 = 0.8125 m².',
          ),
        ],
        'The answer exceeds the square of the centroid coordinate by the positive variance.',
        [
          [0.5625, 'This is the centered second moment per unit area. Restore the shifted origin.'],
          [0.25, 'Squaring the mean loses the variation across the ellipse.'],
        ],
      ),
      num(
        'Find the work done by F on the specified lap.',
        'Signed work',
        'J',
        25.06696413253381,
        0.000051,
        'Use the upward vector area over D. Contract it with the curl before averaging the polynomial.',
        [
          t(
            'Stokes’ theorem uses curl F = (3, 1, 8) N/m and the oriented graph element (−fₓ, −fᵧ, 1) dA. Their coefficient is',
            String.raw`8-3f_x-f_y=8-1.08x^2-0.36y-0.24x.`,
          ),
          t(
            'The means of x and y are 0.5 and −0.25 m. Including mean x² gives 7.0925 N/m over 1.125π square metres. The work is about 25.06696 J.',
          ),
        ],
        'Curl times area has units of newton metres. Reversing travel flips the sign.',
        [
          [28.274333882, 'This uses only the vertical curl component. Check the graph slopes.'],
          [
            -25.06696413,
            'A downward normal corresponds to clockwise travel when viewed from above.',
          ],
        ],
      ),
      decide(
        'Which design edit is guaranteed to preserve the original work in this field?',
        [
          [
            'Flatten the oval onto the xy plane.',
            'This moves its boundary vertically by varying amounts around the lap.',
          ],
          [
            'Raise every point on the oval by the same 0.30 m.',
            'The added force is constant on the translated path. Its integral around the closed loop vanishes.',
          ],
          [
            'Reverse the lap at half the original speed.',
            'Reversal changes the sign of line work. This force field is independent of speed.',
          ],
        ],
        1,
        'Check the field change and the differential displacement under each edit.',
        [
          t(
            'A rigid vertical translation by h leaves all differential displacements unchanged. At corresponding points the force gains (2h, −h, 0).',
          ),
          t(
            'The resulting work change is h times the closed integral of 2 dx − dy, which vanishes.',
          ),
        ],
        'By the surface method, a constant translation changes neither graph slope.',
      ),
    ],
    defend:
      'Explain why a different spanning surface can be legitimate even when simply integrating over the flat projected ellipse is wrong. Quantify the flat shortcut error.',
    review: [
      t(
        'Stokes’ theorem preserves the integral for surfaces sharing the same oriented spatial boundary in this smooth field.',
      ),
      t(
        'A flat ellipse at zero height has a different boundary. Its work is 8 × 1.125π ≈ 28.27433 J.',
      ),
      t(
        'The shortcut overstates work by about 3.20737 J. A replacement surface preserving the edge heights could instead change shape in the interior.',
      ),
    ],
  },
  transfer: {
    brief:
      'Keep the same plan and force field. For 0 ≤ θ ≤ 2π follow the rising path below, then return vertically at fixed x and y to the start. Compare with the original lap. The added rise h is 0.28 m. Treat the final vertical return as a separate path segment.',
    math: String.raw`x=0.5+1.5\cos\theta,\quad y=-0.25+0.75\sin\theta,\quad z=f(x,y)+h\theta/(2\pi).`,
    tasks: [
      num(
        'How much extra work does the field do on the rising path alone, relative to the original oval?',
        'Change before return',
        'J',
        0.84,
        0.000051,
        'Call the added height q. The changes include both a horizontal force increment and work through dq. Integrate the first term by parts.',
        [
          t(
            'Subtract the original line integral at matching angles. The difference is',
            String.raw`\int\!\big[q\,d(2x-y)+(x+2y)\,dq\big]=[q(2x-y)]_0^{2\pi}+\int(-x+3y)\,dq.`,
          ),
          t(
            'At the endpoint 2x − y = 4.25 m. Since dq is uniform in angle, the remaining integral uses the angular mean −1.25 m. The extra work on the rising segment is (4.25 − 1.25) × 0.28 = 0.84 J.',
          ),
        ],
        'The difference tends to zero linearly with rise.',
        [[1.19, 'This keeps the endpoint term but loses the remaining signed integral.']],
      ),
      decide(
        'After including the vertical return, which comparison is correct?',
        [
          [
            'It cancels all the extra work.',
            'Closing a path does not require zero circulation for this field.',
          ],
          [
            'It adds to the extra work.',
            'At the rightmost point the vertical force is positive while displacement is downward.',
          ],
          [
            'It cancels part of the extra work.',
            'The return removes less work than the ramp adds.',
          ],
        ],
        2,
        'Read the vertical force at the fixed return coordinates and multiply by the signed height change.',
        [
          t('At x = 2 and y = −0.25 m, the vertical force is 1.50 N throughout the return.'),
          t('That segment contributes −0.42 J, leaving a net increase of 0.42 J per cycle.'),
        ],
        'The vertical segment would contribute nothing if the local vertical force vanished.',
      ),
    ],
    defend:
      'Why does the rigid translation argument fail for this new cycle? Identify which contributions only appear because the rise varies.',
    review: [
      t(
        'The horizontal increment depends on angle, and the vertical differential acquires dq. Neither can be removed by a constant translation.',
      ),
      t(
        'The ramp is open in space. Closing it adds a segment whose work must be included before discussing circulation.',
      ),
    ],
  },
  rubric: [
    'Did I carry the shifted ellipse and its area normalization through the second moment?',
    'Did I match orientation and spatial boundary before applying Stokes’ theorem?',
    'Did I keep both ramp contributions and close the loop with the signed vertical return?',
  ],
} satisfies StudyCase
