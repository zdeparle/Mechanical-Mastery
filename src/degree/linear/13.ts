import figures from '../figures/linear/13'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Singular values and pseudoinverses',

  question:
    'A sensor pair distinguishes one motion clearly and barely distinguishes a second. When would reconstructing everything in the data give a less useful estimate?',
  goals: [
    'Construct a singular value decomposition from the spectrum of AᵀA, including rectangular and rank-deficient maps.',
    'Use the pseudoinverse to separate the least-squares residual from the minimum-norm input.',
    'Quantify the tradeoff between low-rank approximation and amplification of measurement errors.',
  ],
  needs: [
    'Diagonalize a real symmetric matrix using orthonormal eigenvectors.',
    'Compute a projection, a residual and a nullspace.',
    'Choose consistent physical scales for comparing component magnitudes.',
  ],
  sections: [
    {
      title: 'Look for input directions with simple gains',
      steps: [
        {
          text: 'A rectangular sensor map A can have different numbers of input and output coordinates. Its product AᵀA is square and symmetric. For any real v, the quadratic form vᵀAᵀAv equals the squared length of Av. The eigenvalues are therefore nonnegative.',
        },
        {
          text: 'Choose orthonormal eigenvectors vᵢ of AᵀA. Take the square roots of the positive eigenvalues in descending order to obtain the nonzero singular values. If the rank is smaller than the lesser of the row and column counts, complete the usual list to that length with zeros. Divide each corresponding output by its gain.',
          math: String.raw`A^TAv_i=\sigma_i^2v_i,\qquad u_i=\frac{Av_i}{\sigma_i}\quad(\sigma_i>0)`,
        },
        {
          text: 'For positive gains, the dot product of uᵢ and uⱼ is vᵢᵀ(AᵀA)vⱼ divided by σᵢσⱼ. Substituting the eigenvalue equation gives (σⱼ/σᵢ)vᵢᵀvⱼ. This is one for i = j and zero otherwise. Remaining input eigenvectors lie in the nullspace. A rank r map from n inputs to m outputs factors into three pieces.',
          math: String.raw`A=U_r\Sigma_r V_r^T=\sum_{i=1}^r\sigma_i u_i v_i^T`,
        },
        {
          text: 'The compact matrices Uᵣ and Vᵣ have r columns and respectively m and n rows. A full decomposition extends both bases and fills a rectangular m by n diagonal matrix with zeros beyond the r gains.',
        },
      ],
    },
    {
      title: 'Invert the observed directions',
      steps: [
        {
          text: 'For an observation b, each component along uᵢ has been scaled by σᵢ. Reverse that scaling and restore the corresponding input direction. The Moore–Penrose pseudoinverse assigns zero to input components invisible to the observation.',
          math: String.raw`\hat x=A^+b=\sum_{i=1}^r v_i\frac{u_i^Tb}{\sigma_i}`,
        },
        {
          text: 'The fit A x̂ is the projection of b onto the column space. Its residual is smallest in the Euclidean norm. Adding any nullspace vector preserves that fit and increases input length unless the added vector is zero, since x̂ lies in the row space.',
        },
        {
          text: 'Consider a map with columns (2, 0, 1)ᵀ and (0, 2, 1)ᵀ. The common third channel couples the columns. The sum and difference directions diagonalize the Gram matrix, with eigenvalues 6 and 4. Normalize these directions before taking singular gains.',
          math: String.raw`A^TA=\begin{bmatrix}5&1\\1&5\end{bmatrix},\qquad v_{1,2}=\frac1{\sqrt2}(1,\pm1)^T,\qquad \sigma_1=\sqrt6,\quad \sigma_2=2`,
        },
        {
          text: 'Applying A and dividing by each gain gives u₁ = (1, 1, 1)ᵀ/√3 and u₂ = (1, −1, 0)ᵀ/√2. The reading b = (3, 1, 5)ᵀ has components 9/√3 and 2/√2 along these axes. Divide by the gains to get 3/√2 and 1/√2 along the input axes v₁ and v₂. Reconstructing gives x̂ = (2, 1)ᵀ.',
        },
        {
          text: 'The fitted reading is (4, 2, 3)ᵀ. Residual (−1, −1, 2)ᵀ is perpendicular to both original columns. No input change can remove it. The two positive gains establish uniqueness of the fitted input even though its reading misses the observed point.',
        },
        {
          text: 'A small positive gain amplifies error during inversion. For full column rank the largest output amplification is σ₁ and the largest inverse amplification on the column space is 1/σᵣ. Their product is the two-norm condition number.',
        },
        {
          text: 'Treating a small positive gain as zero creates a different estimator. It rejects noise and signal in that direction together. Choose a threshold from measurement uncertainty and an acceptable bias, with units and scales declared.',
        },
      ],
    },
    {
      title: 'Retain a low-dimensional description',
      steps: [
        {
          text: 'Keeping the k largest terms gives a best rank-at-most-k approximation in squared entrywise error. The Frobenius norm is the square root of the sum of the squared entries. Distinct unit outer products uᵢvᵢᵀ are perpendicular in the entrywise dot product because it factors into the two vector dot products. Thus the squared Frobenius error of truncation is the sum of the discarded squared singular values.',
          math: String.raw`\|A-A_k\|_F^2=\sum_{i>k}\sigma_i^2`,
        },
        {
          text: 'For principal component analysis, use at least two observations for a sample covariance. Arrange observations in rows, subtract each column mean and declare any standardization. A constant column has zero sample spread and cannot be divided by its own standard deviation. The sample covariance of the centered matrix X with N observations is XᵀX divided by N − 1.',
        },
        {
          text: 'The right singular vectors are principal directions. Projecting each centered observation onto a direction gives its score. The associated sample variance is σᵢ²/(N − 1). Changing a direction’s sign flips its scores together and preserves the reconstruction.',
        },
        {
          text: 'Large variance can reflect a change of units or an unwanted disturbance. A low-variance channel may carry the signal of interest. Choose retained directions using the physical task as well as explained variance.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A rectangular transducer',
      prompt:
        'In scaled units A has columns (3, 4, 0) and (0, 0, 2). Find the singular directions and estimate the minimum-residual input for b = (6, 8, 5).',
      steps: [
        {
          text: 'The two columns are perpendicular with lengths 5 and 2. Thus AᵀA is diagonal with entries 25 and 4. The input directions are the standard coordinate vectors.',
        },
        {
          text: 'The output directions are (3/5, 4/5, 0) and (0, 0, 1). Project b onto them to get the coordinates 10 and 5.',
        },
        {
          text: 'Divide by the respective gains to find x̂ = (2, 2.5). The inverse gain in the second direction is 1/2, larger than the first direction’s 1/5.',
        },
      ],
      check:
        'Direct multiplication gives (6, 8, 5), so this observation has zero residual. The condition number is 5/2.',
    },
    {
      title: 'Two actuators with one measured total',
      prompt:
        'Identically scaled actuators contribute x₁ + 2x₂ to one output. Find the least Euclidean input norm producing exactly 10 units.',
      steps: [
        {
          text: 'The row direction is (1, 2)/√5 and its only positive singular value is √5. Multiplying that direction by 10/√5 gives (2, 4).',
        },
        {
          text: 'All exact fits equal (2, 4) + t(−2, 1). The two displayed vectors are perpendicular. The squared length of the full input is 20 + 5t². Its minimum occurs at t = 0, so the least norm is √20 = 2√5, attained at (2, 4).',
        },
      ],
      check:
        'The input (10, 0) also reaches 10 but has squared length 100. A different actuator cost could change the preferred allocation.',
    },
    {
      title: 'How much variation lies along one direction?',
      prompt:
        'Four observations after centering are (2, 0), (−2, 0), (0, 1), (0, −1), in common units. Find the leading principal component and its share of variance.',
      steps: [
        {
          text: 'The two columns have squared lengths 8 and 2 and zero dot product. Divide XᵀX by three to get sample variances 8/3 and 2/3.',
        },
        {
          text: 'The leading direction is the first axis up to sign. Its variance share is 8/(8 + 2) = 80%. A rank-one reconstruction along it loses the two vertical observations’ departures from the mean.',
        },
      ],
      check:
        'The squared entrywise error after reconstruction is 1 + 1 = 2, matching the discarded squared singular value.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Smallest singular value',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [{ value: 4, feedback: 'The eigenvalues of the Gram matrix are squared singular values.' }],
      prompt:
        'A real matrix A has two columns and AᵀA has rows (10, 6) and (6, 10). Find the smaller singular value of A.',
      hint: 'Try equal and opposite input patterns as eigenvectors of the Gram matrix.',
      solution: [{ text: 'The eigenvalues of AᵀA are 16 and 4. Their positive square roots are 4 and 2.' }],
      check: 'The sum of squared singular values is 20, the trace of AᵀA.',
    },
    {
      kind: 'choice',
      prompt:
        'Two least-squares minimizers differ by a nonzero vector in the nullspace of A. How can you identify the minimum-length minimizer among all of them?',
      hint: 'What happens to the fit when the nullspace component is removed?',
      options: [
        {
          text: 'Choose one with the smallest residual.',
          feedback: 'All minimizers have the same fitted vector and residual.',
        },
        {
          text: 'Choose the solution orthogonal to the entire nullspace.',
          feedback: 'Any remaining nullspace component can be removed while preserving the fit.',
        },
        {
          text: 'Choose the one with all coordinates nonnegative.',
          feedback: 'Nonnegativity is a different constraint and may even be infeasible.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The row space and nullspace are orthogonal complements in input space. Projecting any minimizer onto the row space keeps the same output while removing all unnecessary squared length.',
        },
      ],
      check:
        'When A has full column rank its nullspace is zero and the least-squares estimate is already unique.',
    },
    {
      kind: 'number',
      label: 'Input error norm',
      unit: '',
      value: 0.5,
      abs: 0.0005,
      slips: [
        { value: 0.7, feedback: 'The two errors lie along perpendicular axes. Add their squares before taking the square root.' },
        { value: 0.4, feedback: 'The weaker channel contributes more, but the stronger channel also carries an error.' },
        { value: 0.25, feedback: 'That is the squared error. Report a length in the input space.' },
      ],
      prompt:
        'A calibrated two-channel sensor has singular values 0.40 and 0.075. In the corresponding orthonormal basis of left singular vectors, its output error has coordinates (0.12, −0.030). Both channels are retained in the pseudoinverse. What is the Euclidean norm of the resulting input error? All readings are normalized.',
      hint: 'Undo each gain separately. In which basis do those two corrected coordinates live?',
      solution: [
        { text: 'The right singular vectors give perpendicular input directions. Their coefficients are 0.12/0.40 = 0.30 and −0.030/0.075 = −0.40.' },
        { text: 'The error length is √(0.30² + (−0.40)²) = 0.50. The smaller output error creates the larger input component.' },
      ],
      check: 'Pass the signed components back through the sensor. The two gains reproduce +0.12 and −0.030.'
    },
    {
      kind: 'number',
      label: 'Frobenius error',
      unit: '',
      value: 5,
      abs: 0.0005,
      slips: [
        { value: 25, feedback: 'You found the squared norm. Take its square root.' },
        {
          value: 4,
          feedback:
            'The largest discarded gain gives the operator norm error. Include all discarded terms for the Frobenius norm.',
        },
      ],
      prompt:
        'A matrix has singular values 12, 7, 4 and 3. Among matrices of rank at most two, minimize the Frobenius norm of the approximation error. What is that minimum norm?',
      hint: 'Square and add the discarded gains, then convert back to a norm.',
      solution: [{ text: 'In a best rank-two approximation keep the two largest singular values, 12 and 7. The discarded components are orthogonal under the Frobenius inner product, so their squared norms add. The error norm is √(4² + 3²) = 5.' }],
      check:
        'The retained squared norm is 193 and the omitted squared norm is 25, summing to the original 218.',
    },
    {
      kind: 'choice',
      prompt:
        'A displacement channel is changed from meters to millimeters before covariance-based principal component analysis. All other channels keep their old units. What should you expect?',
      hint: 'Consider how scaling one column affects its squared length and cross products.',
      options: [
        {
          text: 'Only the sign of a component can change.',
          feedback: 'Scaling one feature alters the geometry and can change component ordering.',
        },
        {
          text: 'Centering removes the effect completely.',
          feedback: 'Subtracting the mean still leaves every displacement deviation multiplied by 1000.',
        },
        {
          text: 'Even the principal directions can change.',
          feedback: 'That column’s variance grows by a factor of one million in numerical units.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Centering removes an offset. Scaling still changes the covariance matrix. Fix a justified physical reference scale or use a correlation-based analysis if equal standardized variation suits the question.',
        },
      ],
      check:
        'Multiplying every channel by the same positive constant preserves the eigenspaces, a different intervention.',
    },
  ],
  assignment: {
    title: 'Set a reconstruction policy for a weak channel',
    brief:
      'In the corresponding orthonormal input and output singular bases, the two channels obey b₁ = 4x₁ and b₂ = 0.05x₂. The measured output coordinates are 8 and 0.1. The respective absolute measurement errors are bounded by 0.04 and 0.15. Treat each bound as attainable and all quantities as dimensionless.',
    deliverables: [
      'Recover both input coordinates and give the allowed interval for each true coordinate.',
      'Compare with dropping the second singular direction. State the new prediction and output residual.',
      'Can the data certify a positive second coordinate? Specify a measurement requirement that would resolve the sign at the same nominal reading.',
    ],
    review: [
      {
        text: 'The full estimate is (2, 2). Dividing each error bound by its gain gives uncertainties ±0.01 and ±3. The intervals are [1.99, 2.01] and [−1, 5].',
      },
      {
        text: 'Dropping the weak direction gives input (2, 0), output (8, 0) and residual (0, 0.1). This residual fits the declared measurement tolerance. A true second coordinate of 5 would nevertheless be missed entirely.',
      },
      {
        text: 'The sign is unresolved. An error bound of exactly 0.1 would still admit a zero true output. At the same nominal reading, a bound of 0.09 gives a true output of at least 0.01 and hence an input of at least 0.2. Any bound strictly below 0.1 resolves the sign. The gain is positive, so the corresponding input must also be positive.',
      },
    ],
  },
  readings: [
    {
      title: 'MIT 18.06SC · Singular Value Decomposition',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/singular-value-decomposition/',
      lookFor: 'Connect the orthonormal input and output bases to the nonzero singular values.',
    },
    {
      title: 'MIT 18.06SC · Left and Right Inverses and Pseudoinverse',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/left-and-right-inverses-pseudoinverse/',
      lookFor: 'Compare exact, least-squares and minimum-norm recovery.',
    },
    {
      title: 'MIT 18.06 · Principal component analysis, §7.4',
      url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/4d876a9159e32543eb0d73b4d4382f4c_MIT18_06S10ZoomNotes.pdf#page=52',
      lookFor:
        'Locate the centering step and connect the principal directions to variance and low-rank approximation.',
    },
  ],
} satisfies Week
