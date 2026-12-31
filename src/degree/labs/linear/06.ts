import drawing from '../../figures/labs/linear/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Recover work in a skew motion basis',
  question:
    'A stage reports displacement along two nonperpendicular slides. Which force coefficients can software multiply by those readings to recover true work?',
  predict:
    'Predict whether a force aligned with the second slide can do work when only the first slide moves. Consider the angle between the slides before choosing a formula.',
  context: [
    t(
      'The ordered slide readings q₁ and q₂ are coefficients in a fixed oblique basis. Their physical displacement in an orthonormal laboratory frame is d = Bq. The first two records excite one slide at a time. Recover B from these rows.',
    ),
    t(
      'One unknown constant laboratory force F acts throughout all trials. Signed work W equals the Cartesian dot product Fᵀd. One N·mm equals one mJ. The recorded work is an independent reference.',
    ),
    t(
      'Compare two proposed coefficient vectors for computing work directly from q. One comes from representing the force as a vector in the slide basis. The other comes from rewriting the work identity for every displacement.',
      String.raw`\mathbf f_{\rm slide}=B^{-1}\mathbf F,\qquad W=\mathbf F^TB\mathbf q=(B^T\mathbf F)^T\mathbf q`,
    ),
    t(
      'Use the first three records to establish the map. Accept a formula only if its absolute work errors across all later records are at most 0.10 mJ.',
    ),
  ],
  record: {
    title: 'Slide readings, laboratory displacement and work',
    method:
      'The synthetic table uses an exact linear coordinate map and a single constant Cartesian force. Treat the signed millimeter and millijoule entries as exact. The first two rows isolate the basis vectors and the third checks superposition. Hold the final three rows out of the calculation of B and F.',
    columns: ['q₁ (mm)', 'q₂ (mm)', 'dx (mm)', 'dy (mm)', 'Work (mJ)'],
    rows: [
      [2, 0, 2, 0, 6],
      [0, 5, 3, 4, 25],
      [2, 5, 5, 4, 31],
      [1, 2, 2.2, 1.6, 13],
      [-2, 1, -1.4, 0.8, -1],
      [3, -3, 1.2, -2.4, -6],
    ],
  },
  tasks: [
    num(
      'Infer both unit slide directions in the laboratory frame and compute their dot product.',
      'Basis dot product',
      '',
      0.6,
      0.0005,
      'Divide the displacement vector from each single-slide trial by its active signed slide reading.',
      [
        t('The two directions are (2,0)/2 = (1,0) and (3,4)/5 = (0.6,0.8). Both have unit length.'),
        t('Their dot product is 1·0.6 + 0·0.8 = 0.6. They are independent and oblique.'),
      ],
      'The determinant is 0.8, so coordinate recovery is possible despite the nonzero dot product.',
      [
        [
          0.8,
          'This is the determinant and the sine of the included angle. The dot product gives the cosine for unit directions.',
        ],
      ],
    ),
    num(
      'Recover the laboratory y component of the constant force from the first two work readings.',
      'Laboratory force component',
      'N',
      4,
      0.005,
      'Use the actual Cartesian displacements in each work equation.',
      [
        t('The first trial gives 2Fₓ = 6, so Fₓ = 3 N. The second supplies 3Fₓ + 4Fᵧ = 25.'),
        t('The remaining work is 16 mJ from 4 mm of vertical travel, giving Fᵧ = 4 N.'),
      ],
      'The third row gives 3·5 + 4·4 = 31 mJ as required.',
      [
        [
          5,
          'The second slide coefficient for work is 25/5 N. Its displacement has components in both Cartesian directions.',
        ],
      ],
    ),
    num(
      'Form B⁻¹F and multiply its components directly by q in each reserved trial. Find the largest absolute error in this proposed work formula.',
      'Worst work error',
      'mJ',
      9,
      0.005,
      'Solve Bf = F, then compare fᵀq with the reference work. Use the same f in every trial.',
      [
        t(
          'The laboratory force (3,4) is five times the second basis column, so its slide-vector coordinates are (0,5). The proposed formula gives 5q₂.',
        ),
        t(
          'The predictions are 10, 5 and −15 mJ against references 13, −1 and −6. Absolute errors are 3, 6 and 9 mJ.',
        ),
      ],
      'The sign of the second prediction is wrong, even though the force-vector coordinates themselves are correct.',
      [[3, 'This is the first held-out error only. Compare all three reserved trials.']],
    ),
    decide(
      'Which coefficients satisfy the work test and why?',
      [
        [
          'Use BᵀF because its components are the work per unit motion on the two slides.',
          'The transpose follows by associating the factors of the Cartesian dot product.',
        ],
        [
          'Use B⁻¹F because resolving both vectors in the slide basis preserves work.',
          'A Euclidean component dot product generally changes under an oblique basis.',
        ],
        [
          'Use slide force magnitudes because reversing travel preserves work.',
          'A displacement opposite the force can produce negative work.',
        ],
      ],
      0,
      'Ask what the work formula must return for a unit displacement on either slide.',
      [
        t('The work coefficients are (3,5) N. Applying 3q₁ + 5q₂ gives 13, −1 and −6 mJ.'),
        t('Every residual is zero in the ideal record. The alternative formula fails the 0.10 mJ rule.'),
      ],
      'With orthonormal columns the inverse and transpose would coincide, hiding the distinction.',
    ),
  ],
  report: assignment(
    'Specify the force interface',
    'Deliver a work-preserving interface and an independent check using the metric matrix BᵀB. Keep vector coordinates distinct from work-conjugate coefficients.',
    [
      'Report B, the laboratory force and both proposed coefficient vectors.',
      'Calculate BᵀB and show how it maps the slide-vector force to the work coefficients.',
      'Give a regression test with q₂ = 0 that exposes the wrong implementation.',
    ],
    [
      t(
        'B has columns (1,0) and (0.6,0.8). The laboratory force is (3,4) N. Its vector coordinates in the slide basis are (0,5), while work uses (3,5).',
      ),
      t(
        'The metric matrix has diagonal entries 1 and off-diagonal entries 0.6. Applied to (0,5), it returns (3,5). This agrees with the independent work calibration.',
      ),
      t(
        'For q = (2,0) mm, the correct result is 6 mJ. A direct dot product with (0,5) would report zero. Retain this isolated direction alongside the combined and reversed moves.',
      ),
    ],
  ),
  readings: [
    reading(
      'Georgia Tech Interactive Linear Algebra · Bases as Coordinate Systems',
      'https://textbooks.math.gatech.edu/ila/bases-as-coord-systems.html',
      'Distinguish a vector in physical space from its coordinate list in a chosen basis.',
    ),
    reading(
      'Georgia Tech Interactive Linear Algebra · Matrix Multiplication',
      'https://textbooks.math.gatech.edu/ila/matrix-multiplication.html',
      'Use associativity of matrix products to move the displacement basis into a work coefficient row.',
    ),
  ],
} satisfies Investigation
