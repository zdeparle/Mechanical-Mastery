import figures from '../figures/linear/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Symmetric matrices and quadratic forms',

  question:
    'Every diagonal entry of a fixture’s proposed stiffness matrix is positive. Is that enough to guarantee a restoring force in every admissible direction?',
  goals: [
    'Write a quadratic expression as a symmetric matrix form and identify its principal directions.',
    'Classify definiteness with eigenvalues, completed squares or positive leading principal minors.',
    'Use energy, constraints and a directional quotient to assess equilibrium and bound stiffness.',
  ],
  needs: [
    'Find eigenvectors and normalize them.',
    'Use orthogonal coordinates and the Euclidean norm.',
    'Integrate a linear force law over a displacement.',
  ],
  sections: [
    {
      title: 'Read the cross term before classifying the form',
      steps: [
        {
          text: 'For two displacements x and y, a real symmetric matrix has matching off-diagonal entries b. In a quadratic expression the two mirrored entries combine.',
          math: String.raw`\begin{bmatrix}x&y\end{bmatrix}\begin{bmatrix}a&b\\b&d\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=ax^2+2bxy+dy^2`,
        },
        {
          text: 'For a general real square matrix A, the same quadratic expression is obtained from its symmetric part (A + Aᵀ)/2. The skew-symmetric part contributes zero because transposing the scalar reverses that contribution’s sign.',
        },
        {
          text: 'Take a spring relaxed at zero displacement. To extend it slowly to q, match the spring force at each intermediate displacement s with an external force ks. For positive stiffness k the stored energy grows for either sign of q. Its derivative gives the holding force. The spring force points the other way.',
          math: String.raw`U(q)=\int_0^q ks\,ds=\tfrac12 kq^2,\qquad F_{\rm spring}=-kq`,
        },
        {
          text: 'In a conservative linear elastic model the stored energy is half the stiffness quadratic form. For symmetric K, differentiating the energy gives Kq. The internal restoring force on the displaced system has the opposite sign.',
          math: String.raw`U(q)=\tfrac12 q^TKq,\qquad f_{\rm int}=-Kq`,
        },
        {
          text: 'This interpretation assumes work-conjugate coordinates and small displacements. Keep the factor one half when reporting energy. The directional stiffness uses the full matrix.',
        },
      ],
    },
    {
      title: 'Use perpendicular principal directions',
      steps: [
        {
          text: 'If S is real symmetric and v, w are eigenvectors for distinct eigenvalues, compute vᵀSw two ways. Symmetry allows S to act on either vector. Distinct multipliers then force vᵀw = 0.',
        },
        {
          text: 'The spectral theorem guarantees a complete orthonormal eigenbasis for every real symmetric matrix. Repeated eigenvalues allow a choice of orthonormal basis within their eigenspace.',
        },
        {
          text: 'Write q = Qz in that basis. The quadratic form becomes a sum of weighted squares and Euclidean length is preserved.',
          math: String.raw`S=Q\Lambda Q^T,\qquad q^TSq=\sum_i\lambda_i z_i^2`,
        },
        {
          text: 'Dividing by the squared length of a nonzero q gives the Rayleigh quotient. It is a weighted average of eigenvalues, so the smallest and largest give sharp bounds. Equality at either bound occurs in the corresponding eigenspace.',
          math: String.raw`\lambda_{\min}\le\frac{q^TSq}{q^Tq}\le\lambda_{\max}`,
        },
      ],
    },
    {
      title: 'Choose a definiteness test that matches the question',
      steps: [
        {
          text: 'A symmetric matrix is positive definite when its form is positive on every nonzero vector. For positive semidefiniteness the form must be nonnegative on every vector, and it may vanish at nonzero vectors. Equivalently, all eigenvalues are nonnegative. Opposite signs in different directions make the form indefinite. Reverse the signs for negative definiteness.',
        },
        {
          text: 'All eigenvalues must be positive for positive definiteness. Equivalently, every leading principal determinant must be positive, using the top left k by k block for k from 1 through n. Allowing zeros in just these leading minors does not give a valid semidefinite test.',
        },
        {
          text: 'With a constant applied load f, total potential is stored energy less the load term, Π(q) = qᵀKq/2 − fᵀq. For unconstrained coordinates and symmetric K, stationarity gives Kq = f. Positive definite K yields a unique minimum. If motion is restricted to q = Bz with independent columns of B, the reduced stiffness is BᵀKB and the reduced load is Bᵀf. Retain both in Π. For the directional stiffness quotient, the squared physical length in the denominator becomes zᵀ(BᵀB)z.',
        },
        {
          text: 'For an affine constraint write q = q₀ + Bz. Choose any feasible q₀ and independent columns of B spanning the permitted changes. Expanding the symmetric form gives a constant, a linear term and a quadratic term. The constant affects the reported potential even though its derivative vanishes.',
          math: String.raw`\Pi(q_0+Bz)=\Pi(q_0)+z^TB^T(Kq_0-f)+\tfrac12 z^T(B^TKB)z`,
        },
        {
          text: 'For a linkage let q₀ = (1, 0)ᵀ mm and B = (1, 2)ᵀ, so an additional millimeter along the first coordinate moves the second by two. Let f = (5, 7)ᵀ N. Write ζ for the numerical value of z in millimeters. The three coefficients are Π(q₀) = 2 − 5 = −3 N·mm, Bᵀ(Kq₀ − f) = −13 N and BᵀKB = 20 N/mm.',
          math: String.raw`K=\begin{bmatrix}4&1\\1&3\end{bmatrix}\ \mathrm{N/mm},\qquad \frac{\Pi}{\mathrm{N\,mm}}=-3-13\zeta+10\zeta^2`,
        },
        {
          text: 'The positive reduced stiffness makes the stationary point the unique constrained minimum. From −13 + 20ζ = 0 obtain z = 0.65 mm and q = (1.65, 1.30)ᵀ mm. Directly, stored energy is 10.125 N·mm and the load term is 17.35 N·mm. Their difference is −7.225 N·mm, exactly the reduced value. Here Kq − f = (2.9, −1.45)ᵀ N, so Bᵀ(Kq − f) = 0. A constraint reaction can balance a remaining force normal to the allowed motion.',
        },
        {
          text: 'A zero-energy direction is possible in an unsupported assembly. It can be a rigid motion. For a nonlinear energy with zero quadratic curvature, higher-order terms may decide stability.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Find the softer direction',
      prompt:
        'For two displacements measured in mm, K has rows (5, −3) and (−3, 5) in N/mm. Find the range of energy for displacement vectors of length 2 mm.',
      steps: [
        {
          text: 'Equal motion (1, 1) has eigenvalue 2 N/mm. Opposite motion (1, −1) has eigenvalue 8 N/mm. These directions are perpendicular.',
        },
        {
          text: 'At fixed length, minimum and maximum energy are one half the eigenvalue times the squared length.',
          math: String.raw`U_{\min}=\tfrac12(2)(2^2)=4\ \mathrm{N\,mm},\quad U_{\max}=16\ \mathrm{N\,mm}`,
        },
        {
          text: 'Normalize the directions before scaling to 2 mm. A minimizing displacement is (√2, √2) mm. Its components each have magnitude less than 2 mm.',
        },
      ],
      check:
        'Applying 2 mm to the first coordinate alone gives 10 N·mm, between the bounds. The minimum and maximum correspond to 4 and 16 mJ.',
    },
    {
      title: 'Positive diagonals and negative energy',
      prompt:
        'A proposed dimensionless form is 2x² + 8xy + 3y². Could it be the stored energy of an unstressed passive linear spring network about its rest state?',
      steps: [
        {
          text: 'The symmetric coefficient matrix has rows (2, 4) and (4, 3). The determinant is 6 − 16 = −10, so the two eigenvalues have opposite signs.',
        },
        {
          text: 'At (1, 0) the form gives 2. At (1, −1) it gives −3. An unstressed passive assembly with nonnegative individual spring energies cannot produce this value.',
        },
      ],
      check: 'Completing the square gives 2(x + 2y)² − 5y², another direct way to see both signs.',
    },
    {
      title: 'A support removes the zero mode',
      prompt:
        'Two sliders share a straight frictionless guide and are joined by one axial spring of stiffness 6 N/mm. Measure both displacements in the same direction from the relaxed configuration. Compare their free energy with the case where the first slider is held at zero.',
      steps: [
        {
          text: 'The stored energy is 3(q₂ − q₁)² N·mm when q is in mm. Equal translations store zero energy. The stiffness matrix has diagonal 6 and off-diagonal −6 in N/mm.',
        },
        {
          text: 'With the first slider fixed, B = (0, 1)ᵀ and BᵀKB = 6 N/mm. A force of 12 N on the free slider gives 2 mm of static displacement.',
        },
      ],
      check:
        'Without the support a single 12 N external force cannot be balanced by the internal spring alone. The zero mode also constrains which loads can be equilibrated.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Off-diagonal entry',
      unit: '',
      value: -5,
      abs: 0.0005,
      slips: [{ value: -10, feedback: 'Both symmetric locations contribute the same cross term.' }],
      prompt: 'Represent 7x² − 10xy + 8y² exactly as qᵀSq with q = (x, y) and S symmetric. What is S₁₂?',
      hint: 'Expand the product in coordinates. There is no external factor of one half here.',
      solution: [{ text: 'The coefficient of xy is S₁₂ + S₂₁ = 2S₁₂. Thus the entry is −5.' }],
      check: 'At x = y = 1 the matrix form gives 7 − 5 − 5 + 8 = 5.',
    },
    {
      kind: 'choice',
      prompt:
        'A symmetric 2 by 2 matrix has diagonal entries 0 and −2, with zero off-diagonal entries. Both leading principal determinants are zero. Which classification fits?',
      hint: 'Evaluate the form along both coordinate axes.',
      options: [
        {
          text: 'Positive semidefinite.',
          feedback: 'Along the second axis the form is strictly negative for nonzero input.',
        },
        {
          text: 'Negative semidefinite.',
          feedback: 'The form is −2y² and vanishes for an entire line of nonzero vectors.',
        },
        { text: 'Indefinite.', feedback: 'No input can produce a positive value.' },
      ],
      correct: 1,
      solution: [
        {
          text: 'The eigenvalues are 0 and −2. Both are nonpositive, and one is zero. Checking just the leading minors with weak inequalities missed the negative direction.',
        },
      ],
      check:
        'The other one-by-one principal minor, −2, also exposes the failure of positive semidefiniteness.',
    },
    {
      kind: 'number',
      label: 'Minimum energy',
      unit: 'J',
      value: 1.8,
      abs: 0.00005,
      slips: [
        { value: 3.6, feedback: 'Use one half of force times displacement for a spring loaded from rest.' },
      ],
      prompt:
        'A symmetric positive definite translational stiffness has eigenvalues 40 and 70 N/m. What minimum elastic energy is possible at displacement length 0.3 m?',
      hint: 'Place the displacement along the eigenvector associated with lower stiffness.',
      solution: [{ text: 'Resolve the displacement into distances a and b along the orthonormal stiffness axes, in meters. Twice the energy in joules is 40a² + 70b² = 40(0.3²) + 30b². Set b = 0 to load only the softer direction. The minimum is 40(0.3²)/2 = 1.8 J.' }],
      check: 'The corresponding force magnitude is 12 N. Average force 6 N over 0.3 m gives 1.8 J.',
    },
    {
      kind: 'number',
      label: 'Static displacement',
      unit: 'mm',
      value: 3,
      abs: 0.0005,
      slips: [
        {
          value: 6,
          feedback: 'Differentiate the entire potential. The coefficient of x² doubles in its derivative.',
        },
      ],
      prompt: 'For x in mm, the total potential in N·mm is 2x² − 12x. At which displacement is it minimized?',
      hint: 'Set the first derivative to zero and check the curvature.',
      solution: [
        {
          text: 'The derivative is 4x − 12 N when x is in mm. It vanishes at x = 3 mm. Curvature 4 N/mm is positive.',
        },
      ],
      check: 'Completing the square gives 2(x − 3)² − 18, confirming the same minimum.',
    },
    {
      kind: 'choice',
      prompt:
        'A real symmetric stiffness K has a one-dimensional nullspace and is positive on all vectors outside it. A support restricts movement to a plane through zero. When is the restricted stiffness positive definite?',
      hint: 'A nonzero admissible zero-energy motion must be excluded.',
      options: [
        {
          text: 'Whenever the plane contains the null direction.',
          feedback: 'Then the free motion remains admissible.',
        },
        {
          text: 'Only if the entire plane is perpendicular to the null direction.',
          feedback: 'Perpendicularity suffices. A tilted plane can also exclude that direction.',
        },
        {
          text: 'Whenever the plane intersects the nullspace only at zero.',
          feedback: 'Then every nonzero admissible vector lies in a direction of positive energy.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Every nonzero admissible displacement has positive energy exactly when it lies outside the stated nullspace. The support changes the domain of the test.',
        },
      ],
      check: 'A plane that contains even one nonzero vector in the nullspace leaves its full line free.',
    },
  ],
  assignment: {
    title: 'Evaluate an anisotropic mounting pad',
    brief:
      'An idealized pad has a symmetric stiffness with rows (10, −4) and (−4, 10) N/mm. It is loaded from its undeformed state by f = (18, 6) N with small planar translation only. A requirement limits the norm of the static displacement to 3 mm.',
    deliverables: [
      'Compute the principal stiffnesses and verify positive definiteness independently.',
      'Find the static displacement by resolving the load along the principal axes. Check the norm limit.',
      'Report stored energy and the largest load magnitude guaranteed to satisfy the displacement limit for every direction.',
    ],
    review: [
      {
        text: 'Equal and opposite coordinate patterns have stiffnesses 6 and 14 N/mm, respectively. The leading minors are 10 N/mm and (10² − 4²) = 84 (N/mm)². Both are positive, independently confirming positive definiteness.',
      },
      {
        text: 'The load splits as 12(1, 1) + 6(1, −1) N. Dividing each coefficient by its stiffness gives (17/7, 11/7) mm. Its norm √410/7 ≈ 2.893 mm satisfies the limit.',
      },
      {
        text: 'Half the dot product of applied load and displacement is 186/7 ≈ 26.57 N·mm. Let a and b be force components along the two unit principal directions, in newtons. The squared displacement in mm² is (a/6)² + (b/14)² ≤ (a² + b²)/6². Equality occurs on the softer axis. Thus 6(3) = 18 N is the largest magnitude guaranteed to pass for every direction.',
      },
      {
        text: 'This specific load has magnitude √360 N, greater than 18 N. It passes because part of it acts along the stiffer direction.',
      },
    ],
  },
  readings: [
    {
      title: 'MIT 18.06SC · Symmetric Matrices and Positive Definiteness',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/symmetric-matrices-and-positive-definiteness/',
      lookFor: 'Follow the transition from orthogonal eigenvectors to a sum of weighted squares.',
    },
    {
      title: 'MIT 18.06SC · Positive Definite Matrices and Minima',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/positive-definite-matrices-and-minima/',
      lookFor: 'Relate positivity of pivots and eigenvalues to the curvature of a potential.',
    },
  ],
} satisfies Week
