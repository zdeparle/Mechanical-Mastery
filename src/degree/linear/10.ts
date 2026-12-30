import figures from '../figures/linear/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Eigenvalues and eigenvectors',

  question:
    'Two thermometers measure departures from a common reference. After one sampling interval, which paired readings preserve their shape, and which decay at different rates?',
  goals: [
    'Translate shape preservation into the eigenvalue equation for a square map.',
    'Use a characteristic polynomial and nullspaces to recover eigenvalues and eigenvectors, including complex pairs.',
    'Separate a repeated root from the number of independent eigenvectors it supplies.',
  ],
  needs: [
    'Compute a determinant and a nullspace.',
    'Solve a real quadratic equation and identify its discriminant.',
    'Write a physical state in consistent coordinates.',
  ],
  sections: [
    {
      title: 'Keep the shape and allow a scale factor',
      steps: [
        {
          text: 'A linear update can mix coordinates. In a special state v the output equals a multiple of the same vector. A nonzero v with this property is an eigenvector. Its multiplier λ is the associated eigenvalue.',
          math: String.raw`Av=\lambda v,\qquad v\ne0`,
        },
        {
          text: 'For a sampled process starting in this eigenspace, λ = 1 preserves the state. A negative real multiplier reverses the signs of nonzero components at each step. A zero multiplier sends that whole pattern to zero in one step. An arbitrary initial state can combine several patterns. A nonzero multiple of v qualifies for the same eigenvalue.',
        },
        {
          text: 'With column states, the entries in column j tell where one unit initially in compartment j goes. If each column sums to one, every input keeps its total. This is a left eigenvector statement about the row of ones. A stationary distribution instead solves a right eigenvector equation.',
          math: String.raw`\mathbf1^TA=\mathbf1^T,\qquad A v=v`,
        },
        {
          text: 'For a nonnegative transfer matrix, test a proposed stationary distribution by checking its signs, its total and the unchanged state equation. In a two-pattern model with one stationary direction, a second multiplier of magnitude below one shrinks its own component on each update. The conserved total then fixes the amount of the surviving pattern.',
        },
        {
          text: 'The zero vector is excluded because it satisfies the equation for every λ. The solution set of (A − λI)v = 0 includes zero and forms a subspace. For an eigenvalue this is its eigenspace.',
        },
        {
          text: 'The operator determines the units of λ. A map from one sampled displacement to the next has dimensionless multipliers. A stiffness matrix mapping displacements to forces has eigenvalues with stiffness units when all coordinates are translations in the same units.',
        },
      ],
    },
    {
      title: 'Find roots, then find directions',
      steps: [
        {
          text: 'A nonzero vector in the nullspace requires singularity. For an n by n matrix, expanding the determinant of λI − A gives a monic polynomial of degree n.',
          math: String.raw`p(\lambda)=\det(\lambda I-A),\qquad p(\lambda)=0`,
        },
        {
          text: 'For two coordinates, expanding the determinant gives a compact formula. The trace is the sum of the diagonal entries.',
          math: String.raw`p(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det A`,
        },
        {
          text: 'For each root, return to the original matrix and solve a homogeneous system. Roots alone say how a pure pattern changes. Eigenvectors specify which sensors participate in the pattern and their relative amplitudes.',
        },
        {
          text: 'Count a root’s occurrences in the polynomial as its algebraic multiplicity. Count independent vectors in its eigenspace as its geometric multiplicity. The latter lies between one and the algebraic multiplicity. A repeated root can supply too few independent directions to form a basis.',
        },
      ],
    },
    {
      title: 'Interpret complex directions in a real model',
      steps: [
        {
          text: 'Use i² = −1. For real numbers h and d with h² < 4d, the quadratic formula for λ² − hλ + d = 0 gives two roots with equal real parts and opposite imaginary parts. They are complex conjugates.',
          math: String.raw`\lambda=\frac h2\pm i\frac{\sqrt{4d-h^2}}2,\qquad |a+ib|^2=(a+ib)(a-ib)=a^2+b^2`,
        },
        {
          text: 'For instance, λ² − 4λ + 13 = 0 gives 2 ± 3i. The product is 13, so each root has magnitude √13. For a two-coordinate real update with a nonreal pair, that product is its determinant. For two real roots the product need not determine their separate magnitudes.',
        },
        {
          text: 'A real matrix has a characteristic polynomial with real coefficients. If a nonreal eigenvalue λ and eigenvector v solve the equation, conjugating every entry gives another solution (λ̄, v̄).',
        },
        {
          text: 'Write λ = a + ib and v = u + iw with u and w real. Comparing real and imaginary parts produces two real equations.',
          math: String.raw`Au=au-bw,\qquad Aw=bu+aw`,
        },
        {
          text: 'The vectors u and w are independent. Otherwise v would be a complex multiple of a real direction, and a real matrix could not multiply that direction by a nonreal λ. Both images lie in their plane. In the ordered basis (u, w) the columns are (a, −b) and (b, a). They have equal length and are perpendicular in coefficient coordinates. One update is a rotation with scale √(a² + b²) in those coordinates. The physical coordinate axes need not coincide with that basis. A changing direction in a real measurement can be consistent with a simple complex pair.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Separate common and differential temperature errors',
      prompt:
        'In a linearized model each probe retains 0.7 of its old error and receives 0.2 of the other probe’s error per sample. Find two independent pure patterns and their multipliers.',
      steps: [
        {
          text: 'The update matrix has rows (0.7, 0.2) and (0.2, 0.7). The characteristic equation factors into two distinct roots.',
          math: String.raw`(\lambda-0.7)^2-0.04=(\lambda-0.9)(\lambda-0.5)=0`,
        },
        {
          text: 'The first root requires equal entries. The second requires opposite entries. Thus (1, 1) decays by a factor 0.9 and (1, −1) by a factor 0.5 at each step.',
        },
        {
          text: 'An observation (4, 0) K combines 2 K of each pattern. One update gives (2.8, 0.8) K. The difference has halved while the mean has fallen from 2 to 1.8 K.',
        },
      ],
      check: 'The two multipliers sum to 1.4 and multiply to 0.45, matching the trace and determinant.',
    },
    {
      title: 'The same roots with different motions',
      prompt:
        'Compare 3I in two dimensions with the matrix B whose rows are (3, 2) and (0, 3). Both have characteristic polynomial (λ − 3)². How many independent directions preserve shape?',
      steps: [
        { text: 'For 3I, every nonzero vector qualifies. Its eigenspace has dimension two.' },
        {
          text: 'Subtracting 3I from B leaves one nonzero equation 2v₂ = 0. The only eigenvectors are nonzero multiples of (1, 0), so the geometric multiplicity is one.',
        },
      ],
      check:
        'Apply B to (0, 1). The result (2, 3) adds a new first component and fails to preserve that direction.',
    },
    {
      title: 'A quarter turn',
      prompt:
        'The map takes (x, y) to (−y, x) in perpendicular axes. Find its eigenvalues over the complex numbers and one eigenvector for each.',
      steps: [
        { text: 'The trace is zero and the determinant is one. The polynomial λ² + 1 vanishes at i and −i.' },
        {
          text: 'Choose the first component to be one. The first row requires −v₂ = λ, so the vectors are (1, −i) for i and (1, i) for −i.',
        },
        {
          text: 'Both roots have magnitude one. The origin stays fixed. Each nonzero real vector returns after four quarter turns, visiting four distinct vectors of equal length along the way.',
        },
      ],
      check: 'The second row requires 1 = λv₂ = −λ², which holds for both roots.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'A square matrix has a nonzero vector w with Aw = 0. Which conclusion follows?',
      hint: 'Compare that equation with the general eigenvector definition.',
      options: [
        {
          text: 'Every vector is an eigenvector.',
          feedback: 'The statement supplies information about one direction only.',
        },
        {
          text: 'The vector w has eigenvalue zero.',
          feedback: 'A zero multiplier is permitted for a nonzero eigenvector.',
        },
        {
          text: 'Zero is the only possible eigenvalue.',
          feedback: 'For instance, a coordinate projection can have both zero and one as eigenvalues.',
        },
      ],
      correct: 1,
      solution: [
        { text: 'Aw equals zero times w. This exhibits a nontrivial nullspace and establishes singularity.' },
      ],
      check: 'The determinant must vanish because its columns are dependent.',
    },
    {
      kind: 'number',
      label: 'Multiplier',
      unit: '',
      value: -2,
      abs: 0.0005,
      slips: [
        { value: 2, feedback: 'The output reverses direction. Its length ratio alone loses the sign.' },
      ],
      prompt:
        'The matrix with rows (1, 3) and (3, 1) acts on the vector (1, −1). Find its signed eigenvalue.',
      hint: 'Compare corresponding components after multiplication.',
      solution: [
        {
          text: 'The output (−2, 2) equals −2 times the input. Both nonzero components give the same ratio.',
        },
      ],
      check: 'A second update gives (4, −4), restoring the original orientation.',
    },
    {
      kind: 'number',
      label: 'Other eigenvalue',
      unit: '',
      value: 3,
      abs: 0.0005,
      slips: [
        { value: 12, feedback: 'The determinant gives the product of both roots. Divide by the known root.' },
      ],
      prompt:
        'A real two-coordinate update has trace 7, determinant 12 and one eigenvalue 4. Find the other eigenvalue.',
      hint: 'The linear coefficient of the monic quadratic fixes the sum of its roots.',
      solution: [{ text: 'The two roots add to 7, so the missing root is 7 − 4 = 3.' }],
      check: 'Their product is 3·4 = 12 as required.',
    },
    {
      kind: 'choice',
      prompt:
        'A 3 by 3 matrix has only the eigenvalue 5 and rank(A − 5I) = 2. Which conclusion is justified?',
      hint: 'Apply rank plus nullity to the shifted matrix.',
      options: [
        {
          text: 'The eigenspace has dimension three.',
          feedback: 'Multiplicity as a root does not determine the eigenspace dimension.',
        },
        {
          text: 'There are exactly two independent eigenvectors.',
          feedback: 'The given rank counts independent constraints on an eigenvector.',
        },
        {
          text: 'The eigenspace is a line through zero.',
          feedback: 'Nullity is 3 − 2 = 1. Any two eigenvectors are proportional.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The shifted matrix has a one-dimensional nullspace. All eigenvectors lie on its single line. A three-vector eigenbasis is impossible.',
        },
      ],
      check:
        'Even infinitely many choices of length along this line cannot supply a second independent vector.',
    },
    {
      kind: 'number',
      label: 'Complex multiplier magnitude',
      unit: '',
      value: 0.5,
      abs: 0.0005,
      slips: [
        { value: 0.25, feedback: 'The product of conjugate multipliers gives their squared magnitude.' },
      ],
      prompt:
        'An update matrix has rows (0.3, −0.4) and (0.4, 0.3). What is the magnitude of either complex eigenvalue?',
      hint: 'Use the trace and determinant or derive the two roots directly.',
      solution: [{ text: 'The roots are 0.3 ± 0.4i. Each magnitude is √(0.09 + 0.16) = 0.5.' }],
      check:
        'The physical columns are perpendicular and each has length 0.5, confirming uniform scaling in this case.',
    },
  ],
  assignment: {
    title: 'Recognize a persistent imbalance',
    brief:
      'Two vessels exchange a conserved tracer once per cycle. Vessel 1 sends 30% of its mass to vessel 2 and vessel 2 sends 10% to vessel 1, both fractions applied to the beginning-of-cycle masses. No tracer enters or leaves. Start with (80, 20) g.',
    deliverables: [
      'Construct the column-state update. Verify conservation for arbitrary nonnegative initial masses.',
      'Compute both eigenvalues and an independent vector for each. Identify which pattern can represent nonnegative mass on its own.',
      'Decompose the initial state. Predict the first cycle and limiting masses. Explain why equal masses need not be stationary.',
    ],
    review: [
      {
        text: 'The rows are (0.7, 0.1) and (0.3, 0.9). Each column sums to one, so the total is conserved. All entries are nonnegative.',
      },
      {
        text: 'Trace 1.6 and determinant 0.6 give multipliers 1 and 0.6. For λ = 1, the first row gives −0.3v₁ + 0.1v₂ = 0, so choose (1, 3). For λ = 0.6, it gives 0.1v₁ + 0.1v₂ = 0, so choose (1, −1). Only a positive multiple of the first pattern can represent nonzero masses by itself. The second is a signed deviation and has zero total.',
      },
      {
        text: 'Write (80, 20) = 25(1, 3) + 55(1, −1). The first update gives (58, 42) g. After n cycles the coefficient 55 becomes 55·0.6ⁿ g, leaving (25, 75) g in the limit.',
      },
      {
        text: 'At the limiting state the two transferred masses are each 7.5 g. At equal positive masses the unequal fractions produce unequal transfers. For example, starting from (50, 50) g gives 15 g in one direction and 5 g in the other, leaving (40, 60) g.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Eigenvalues and Eigenvectors',
      url: 'https://textbooks.math.gatech.edu/ila/eigenvectors.html',
      lookFor: 'Check what the zero multiplier means geometrically and how to find a full eigenspace.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · The Characteristic Polynomial',
      url: 'https://textbooks.math.gatech.edu/ila/characteristic-polynomial.html',
      lookFor: 'Compare the roles of the determinant and trace in the characteristic polynomial.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Complex Eigenvalues',
      url: 'https://textbooks.math.gatech.edu/ila/complex-eigenvalues.html',
      lookFor: 'Recover a real invariant plane from a conjugate eigenpair.',
    },
  ],
} satisfies Week
