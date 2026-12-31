import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  title: 'Does each correction keep the guide inside tolerance?',
  weeks: ['06', '11', '12', '13'],
  setup:
    'A guide controller reduces each isolated error mode over time. One direction has a much tighter tolerance. What would you check before promising that no correction can carry an accepted state outside the permitted region?',
  main: {
    brief:
      'In a simulated alignment routine the signed error vector e = (x, y)ᵀ is in μm. Each correction applies the same matrix A with k = 1.80. There is no noise or offset. A state is accepted when the weighted length R is at most 75 μm. The guarantee must cover all accepted initial states and every correction thereafter. All gains are dimensionless.',
    math: String.raw`e_{j+1}=A e_j,\qquad A=\begin{pmatrix}0.60&k\\0&0.60\end{pmatrix},\qquad R(e)=\sqrt{x^2+9y^2}.`,
    tasks: [
      num(
        'How large can R be immediately after one correction of an initially accepted state?',
        'Largest next R',
        'μm',
        72.81152949374527,
        0.000051,
        'Use z = (x, 3y)ᵀ, whose ordinary Euclidean length equals R. Find the greatest singular value of the map in z coordinates.',
        [
          t(
            'In z coordinates the map B has diagonal entries 0.60 and upper coupling k/3 = 0.60. Its squared gains are the eigenvalues of',
            String.raw`B^\mathsf{T}B=0.36\begin{pmatrix}1&1\\1&2\end{pmatrix}.`,
          ),
          t(
            'The larger eigenvalue is 0.36(3 + √5)/2. Its square root times 75 μm gives approximately 72.81153 μm.',
          ),
        ],
        'A maximizing scaled direction has second coordinate (1 + √5)/2 times the first.',
        [
          [
            45,
            'This applies an eigenvalue of A to every direction. The coupling can add to the first error.',
          ],
          [
            70.6869177,
            'The eigenvalue of the symmetric product multiplies squared length. Take its square root.',
          ],
          [
            148.6249037,
            'This treats x and y as equally weighted. Scale the input and output coordinates.',
          ],
        ],
      ),
      {...num(
        'Holding the diagonals fixed, what is the exact largest nonnegative k that keeps every initially accepted state inside the region at every step?',
        'Limiting gain',
        '',
        1.92,
        0,
        'Require nonnegative loss of squared length in every scaled direction. Test the resulting symmetric matrix, allowing equality.',
        [
          t(
            'With g = k/3, the first diagonal of I − BᵀB is 0.64. Its determinant simplifies to',
            String.raw`0.64(0.64-g^2)-(0.60g)^2=0.64^2-g^2.`,
          ),
          t(
            'A positive first pivot and nonnegative determinant make the loss nonnegative in every direction. Thus 0 ≤ g ≤ 0.64, or k ≤ 1.92.',
          ),
        ],
        'At equality the direction z = (0.60, 1) maps to (1, 0.60), preserving length.',
        [
          [
            0.64,
            'This is the coupling in the scaled coordinates. Convert back to the specified gain.',
          ],
        ],
      ),context:'specified limit',limitFeedback:{
        below:'A larger coupling still preserves the region. Increase it to the first direction with zero loss in squared weighted length.',
        above:'Some boundary direction grows on the first step. Check the sign of the determinant in scaled coordinates.',
      }},
      decide(
        'What can be promised for the original repeated correction?',
        [
          [
            'Every accepted state stays accepted and its weighted length tends to zero.',
            'The same strict upper bound on length ratio applies at every correction.',
          ],
          [
            'The state can leave the region before converging to zero.',
            'Transient growth can matter, but here the scaled one-step bound excludes an exit.',
          ],
          [
            'Both individual errors shrink and neither can grow on any step.',
            'Starting on the y-axis creates an x error through coupling.',
          ],
        ],
        0,
        'Distinguish a guarantee about the whole vector from a statement about each coordinate.',
        [
          t(
            'In the scaled frame every step has length gain at most about 0.97082. Repeated multiplication bounds the error by a decreasing geometric sequence.',
          ),
          t('Coordinate x can still rise while the more heavily weighted y shrinks.'),
        ],
        'The initial state (0, 25) μm maps to (45, 15) μm. Its weighted length falls from 75 to about 63.64 μm.',
      ),
    ],
    defend:
      'Show that the worst-case bound is attained by a real accepted state. Explain why testing just the two axis directions need not find it.',
    review: [
      t(
        'Take a unit eigenvector of BᵀB for its larger eigenvalue. Multiply by 75 μm in scaled coordinates, then divide its second component by three.',
      ),
      t(
        'This state lies on the acceptance boundary and attains the computed maximum. Positive cross terms reward simultaneous errors of like sign.',
      ),
      t(
        'The scaled axis gains are 0.60 and 0.60√2. Both are smaller than the largest singular value.',
      ),
    ],
  },
  transfer: {
    brief:
      'A revision alternates a forward update P with a return update Q, starting with P and repeating indefinitely. These matrices act in the original physical coordinates. Keep the same acceptance region. The review must cover repeated pairs, even though each update would converge if used alone.',
    math: String.raw`P=\begin{pmatrix}0.60&2.25\\0&0.60\end{pmatrix},\qquad Q=\begin{pmatrix}0.60&0\\0.25&0.60\end{pmatrix}.`,
    tasks: [
      num(
        'Find the largest weighted length gain over one complete forward and return pair.',
        'Gain per pair',
        '',
        1.171911438678184,
        0.0000051,
        'Transform both matrices to scaled coordinates before composing. Check whether the two transformed updates are transposes.',
        [
          t(
            'The scaled forward map has upper coupling 0.75. The return has lower coupling 0.75. The complete map is their symmetric product, return on the left.',
            String.raw`C=\begin{pmatrix}0.36&0.45\\0.45&0.9225\end{pmatrix}.`,
          ),
          t(
            'This positive definite matrix has trace 1.2825 and determinant 0.1296. Its largest eigenvalue is about 1.171911, also its largest singular value.',
          ),
        ],
        'The characteristic polynomial at 1 is negative, so one eigenvalue exceeds 1.',
        [
          [
            1.08254858,
            'This is the largest gain for one forward update. The paired map has the squared gain.',
          ],
        ],
      ),
      decide(
        'Which conclusion follows if this alternating sequence is repeated?',
        [
          [
            'Each map has eigenvalues 0.60, so the pair shrinks every error by 0.36.',
            'The two triangular maps mix different directions. Their individual eigenvalues cannot simply be paired.',
          ],
          [
            'Some arbitrarily small errors eventually exceed tolerance.',
            'A scaled eigenvector of the pair grows geometrically on successive returns.',
          ],
          [
            'Only a single transient increase is possible.',
            'The expanding direction repeats at every pair boundary.',
          ],
        ],
        1,
        'Follow an eigenvector of the complete pair across repeated returns.',
        [
          t(
            'Scale the expanding eigenvector to any small nonzero length. After n pairs its length is multiplied by the dominant eigenvalue to power n.',
          ),
          t('That factor eventually exceeds any fixed bound. The other eigenvector still decays.'),
        ],
        'The zero state remains zero. The instability statement concerns some nonzero initial states.',
      ),
    ],
    defend:
      'Explain why a one-step gain above one would be insufficient by itself to prove sustained growth. What property of this pair completes the argument?',
    review: [
      t(
        'A maximizing input of a single map need not be returned to that direction. Repeating one triangular update alone ultimately damps the error.',
      ),
      t(
        'Here the return is the scaled transpose. The paired map restores the maximizing direction with gain above one, establishing repeatable growth.',
      ),
    ],
  },
  rubric: [
    'Did I transform both the input and output when applying the tolerance weights?',
    'Did I prove attainability and test the equality case for coupling?',
    'Did I distinguish transient growth from a repeating unstable direction of the pair?',
  ],
} satisfies StudyCase
