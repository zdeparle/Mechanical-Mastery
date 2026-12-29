import figures from '../figures/linear/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Matrix inverses and pivoted LU',

  question:
    'A calibration matrix stays fixed while the measurements change every second. Which work should the software do once, and which steps belong to each new reading?',
  goals: [
    'Relate a square matrix inverse to solvability for every right side.',
    'Perform elimination with partial pivoting and record the factors in the convention PA = LU.',
    'Reuse triangular factors for new inputs and distinguish residual accuracy from sensitivity.',
  ],
  needs: [
    'Eliminate variables with row swaps and row additions.',
    'Multiply matrices in the specified order.',
    'Check a proposed solution by substituting into the original equations.',
  ],
  workshop: '04-02',
  sections: [
    {
      title: 'What an inverse must undo',
      steps: [
        {
          text: 'For an n by n matrix A an inverse B restores every input and output. The identity matrix I has diagonal entries one and zeros elsewhere.',
          math: String.raw`BA=AB=I,\qquad \mathbf x=A^{-1}\mathbf b`,
        },
        {
          text: 'For a square matrix, a pivot in every column also means a pivot in every row. This makes Ax = b uniquely solvable for every b. Equivalently, the homogeneous system has no nonzero solution and the matrix is invertible.',
        },
        {
          text: 'To construct the inverse, solve for the inputs that produce the coordinate vectors. Augment A by all columns of the identity and apply each row operation to the complete array.',
          math: String.raw`[A\mid I]\longrightarrow[I\mid A^{-1}]`,
        },
        {
          text: 'For invertible factors, undo the last operation first. The product inverse reverses the order. An inverse acts on whole vectors, so taking the reciprocal of each entry does not construct it.',
          math: String.raw`(BA)^{-1}=A^{-1}B^{-1}`,
        },
      ],
    },
    {
      title: 'Store the elimination multipliers',
      steps: [
        {
          text: 'Work in the current array after all previous elimination steps and swaps. To remove an entry below a pivot, divide that current entry by the current pivot and subtract that multiple of the pivot row. The multiplier keeps its original sign when stored below the diagonal of L.',
          math: String.raw`\ell_{ik}=a_{ik}/a_{kk},\qquad R_i\leftarrow R_i-\ell_{ik}R_k`,
        },
        {
          text: 'The upper triangular result is U. The lower triangular factor L has ones on its diagonal. With no swaps, multiplication LU reconstructs the original matrix. With row swaps, use PA = LU, where P puts the original rows into their final order.',
        },
        {
          text: 'Partial pivoting selects an entry of largest magnitude in the active column at or below the current row. Swap entire active rows. Also exchange the multipliers already stored for those rows in earlier columns of L.',
        },
        {
          text: 'For a nonzero pivot this selection keeps the magnitude of each new multiplier at most one. It limits one source of rounding amplification. It does not guarantee an insensitive physical model. A remaining all-zero pivot column in a square solve signals singularity in exact arithmetic.',
        },
      ],
    },
    {
      title: 'Solve twice, check once',
      steps: [
        {
          text: 'Permute the measurement vector in the same way as the equations. Solve the lower triangular system from top to bottom and the upper triangular system from bottom to top.',
          math: String.raw`L\mathbf y=P\mathbf b,\qquad U\mathbf x=\mathbf y`,
        },
        {
          text: 'A fixed coefficient matrix permits repeated solves with these same factors. Recompute the factors if the coefficient matrix changes. Building an explicit inverse is usually unnecessary for solving individual right sides.',
        },
        {
          text: 'If two runs use the same A, subtract their equations. A change in only channel j gives a right side proportional to the unit column eⱼ. Solve for that single response using the stored factors. Its entry i is the change in recovered input i per unit change in reading j.',
          math: String.raw`A\Delta x=\Delta b,\qquad \Delta b=h e_j\quad\Longrightarrow\quad\Delta x=h A^{-1}e_j`,
        },
        {
          text: 'Apply the recorded permutation to the change in readings too. The unknown coordinates stay in their original order because the factorization exchanged equations, never input columns.',
        },
        {
          text: 'Use the original unpermuted equations to check the residual b − Ax. A tiny residual means the computed solution nearly satisfies the data. Nearly redundant inputs can still make that solution highly sensitive to small measurement changes.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recover the mixing coefficients',
      prompt:
        'For the matrix with rows (2, 1) and (1, 1), find its inverse and the input producing output (7, 4).',
      steps: [
        {
          text: 'Start with the identity on the right. Exchange rows, subtract twice the new first row from the second, and then negate the second row.',
          math: String.raw`\left[\begin{array}{cc|cc}2&1&1&0\\1&1&0&1\end{array}\right]\to\left[\begin{array}{cc|cc}1&1&0&1\\0&1&-1&2\end{array}\right]`,
        },
        {
          text: 'Subtract the second row from the first. The inverse has rows (1, −1) and (−1, 2). Apply it to the measured right side.',
          math: String.raw`\mathbf x=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}\begin{bmatrix}7\\4\end{bmatrix}=\begin{bmatrix}3\\1\end{bmatrix}`,
        },
      ],
      check:
        'Multiplying the original matrix by either inverse column gives the corresponding coordinate vector. The recovered input gives 2(3) + 1 = 7 and 3 + 1 = 4.',
    },
    {
      title: 'A later pivot moves an earlier multiplier',
      prompt:
        'Factor the matrix with rows (2, 2, 1), (1, 1, 2) and (0, 3, 3) using partial pivoting. Solve for the right side (5, 1, 3).',
      steps: [
        {
          text: 'Keep the first pivot two. The multipliers below it are 1/2 and zero. After elimination, the second row begins with two zeros while the third row has a three in column two.',
        },
        {
          text: 'Exchange rows two and three. The stored 1/2 must move into row three of L. The final permutation orders the original rows as 1, 3, 2.',
          math: String.raw`L=\begin{bmatrix}1&0&0\\0&1&0\\1/2&0&1\end{bmatrix},\qquad U=\begin{bmatrix}2&2&1\\0&3&3\\0&0&3/2\end{bmatrix}`,
        },
        {
          text: 'Permute the right side to (5, 3, 1). Forward substitution gives y = (5, 3, −1.5). The final row gives 1.5x₃ = −1.5, so x₃ = −1. Next 3x₂ + 3x₃ = 3 gives x₂ = 2. Finally 2x₁ + 2x₂ + x₃ = 5 gives x₁ = 1.',
        },
      ],
      check:
        'Row three of LU is half the first U row plus the third U row. It reconstructs the original second row (1, 1, 2), as the swap requires.',
    },
    {
      title: 'A small reading change moves the solution',
      prompt:
        'Consider x + y = 2 and x + 1.001y = 2.001. What happens when the second right side increases by only 0.001?',
      steps: [
        { text: 'Subtracting rows leaves 0.001y = 0.001 originally and 0.001y = 0.002 after the change.' },
        {
          text: 'The solution moves from (1, 1) to (0, 2). Both pairs solve their own data exactly. The two rows respond almost identically to the unknowns, allowing a small difference in readings to control a large difference in inputs.',
        },
      ],
      check:
        'The matrix is invertible because its second pivot is nonzero. Invertibility by itself gives no tolerance guarantee.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'Three strain channels follow b = Ax in scaled units. A stored factorization has PA = LU and puts the channels in order 3, 1, 2. In their original order the readings change by (0, 0, +8). What signed change does the solver infer for the third input x₃?',
      math: String.raw`L=\begin{pmatrix}1&0&0\\1/2&1&0\\-1/4&1/2&1\end{pmatrix},\quad U=\begin{pmatrix}3&0&1\\0&2&1\\0&0&2\end{pmatrix}`,
      options: [
        {
          text: '+4 units',
          feedback:
            'Leaving the change in row three gives this value. The third channel moves to the first row before elimination.',
        },
        {
          text: '−2 units',
          feedback:
            'This follows from moving the change to row two. That would undo the stated row permutation.',
        },
        {
          text: '+2 units',
          feedback:
            'The first permuted row receives the change. Both multipliers in the last row of L then contribute to the final input.',
        },
      ],
      correct: 2,
      hint:
        'Write the changes in the stored row order. After the forward solve, which row of U determines x₃ on its own?',
      solution: [
        {
          text: 'Subtract the two calibration equations. The permuted change is (8, 0, 0). The first two rows of the forward solve give 8 and −4.',
          math: String.raw`L y=P\,\Delta b,\qquad y_1=8,\quad y_2=-8/2`,
        },
        {
          text: 'Solve the last row of L, then the last row of U. The other two input changes can wait.',
          math: String.raw`y_3=8/4-(-4)/2=4,\qquad 2\Delta x_3=4`,
        },
      ],
      check:
        'Back substitution gives Δx = (2, −3, 2). Multiplying by U gives (8, −4, 4) and then by L gives (8, 0, 0). Restoring the channel order recovers (0, 0, 8).',
    },
    {
      kind: 'number',
      prompt:
        'Eliminate the entry −6 below a pivot of 8 using row i minus a multiplier times the pivot row. What signed multiplier is stored in L?',
      label: 'Stored multiplier',
      unit: '',
      value: -0.75,
      abs: 0.0001,
      slips: [
        {
          value: 0.75,
          feedback:
            'That is the amount added to the row. The stored value is the coefficient in the subtraction convention.',
        },
      ],
      hint: 'Solve −6 − 8ℓ = 0.',
      solution: [
        { text: 'Divide the entry to remove by the pivot itself.', math: String.raw`\ell=-6/8=-0.75` },
      ],
      check: 'Subtracting −0.75 times the pivot row adds six in the target column.',
    },
    {
      kind: 'number',
      prompt: 'Solve the upper triangular system for its first unknown x.',
      math: String.raw`\begin{bmatrix}2&-3\\0&4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}1\\12\end{bmatrix}`,
      label: 'First unknown',
      unit: '',
      value: 5,
      abs: 0.001,
      slips: [
        { value: -4, feedback: 'The first row subtracts 3y. Move that term to the right by adding 3y.' },
        { value: 3, feedback: 'Three is the final unknown y. Substitute it into the first equation.' },
      ],
      hint: 'Start with the last row. Its pivot is four.',
      solution: [{ text: 'The second row gives y = 3. The first row becomes 2x − 9 = 1, so x = 5.' }],
      check: 'The first reconstructed output is 10 − 9 = 1.',
    },
    {
      kind: 'choice',
      prompt:
        'The first pivot candidate of a square matrix is zero, and a lower row has a nonzero entry in the same column. What conclusion is justified immediately?',
      options: [
        {
          text: 'A row swap can supply a nonzero pivot here.',
          feedback:
            'That allows elimination to continue. Later columns still decide whether the full matrix is invertible.',
        },
        {
          text: 'The entire matrix is singular.',
          feedback:
            'A missing diagonal entry can be replaced by a lower candidate. A row-swapped identity is a counterexample.',
        },
        {
          text: 'All unknowns except the first are already uniquely determined.',
          feedback: 'No conclusions about later pivots follow from examining just the first column.',
        },
      ],
      correct: 0,
      hint: 'Consider the identity matrix with its first two rows exchanged.',
      solution: [
        {
          text: 'Exchange a suitable row into the active location. Partial pivoting selects a largest-magnitude candidate. Continue examining the trailing matrix.',
        },
      ],
      check:
        'A nonzero first pivot is necessary for this elimination step, yet insufficient to prove full rank.',
    },
    {
      kind: 'number',
      prompt:
        'A fixed calibration matrix is inverted exactly. The first row of its inverse is (2, −3). Two readings change by (+0.02, −0.01) in normalized units. What signed change follows in the first recovered input?',
      label: 'First input change',
      unit: '',
      value: 0.07,
      abs: 0.0001,
      slips: [
        {
          value: 0.01,
          feedback:
            'The second reading falls. Multiplication by its negative coefficient gives a positive contribution.',
        },
      ],
      hint: 'Apply the same inverse to the difference of right sides.',
      solution: [
        {
          text: 'Linearity gives the change directly without the original readings.',
          math: String.raw`\Delta x_1=2(0.02)-3(-0.01)=0.07`,
        },
      ],
      check: 'Both contributions act in the same direction, so the change exceeds 0.04.',
    },
  ],
  assignment: {
    title: 'Reuse a three-channel calibration',
    brief:
      'A calibrated instrument follows b = Ax in normalized units. The rows of A are (1, 2, 0), (3, 1, 1) and (0, −2, 4). Two runs give b₁ = (4, 6, −6) and b₂ = (3, 2, 8). Use partial pivoting with the largest available absolute pivot at each step.',
    deliverables: [
      'Give the final row order and the factors in PA = LU. Show where each earlier multiplier ends up.',
      'Solve for both inputs by reusing the factors. Verify both results against the original channels.',
      'For an isolated +0.9 change in the third reading, compute the change in recovered inputs. State which arithmetic can be reused and which data must be permuted.',
    ],
    review: [
      {
        text: 'Move row two to the top. The elimination multipliers for the other original rows are 1/3 and zero. In the second column, −2 has larger magnitude than 5/3. The final original row order is 2, 3, 1.',
      },
      {
        text: 'Move the first-column multiplier 1/3 to row three. The second multiplier there is −5/6. For example, the last U entry is −1/3 − (−5/6)(4) = 3. In LU the last row is one third of row one of U minus five sixths of row two plus row three. That gives (1, 2, 0), the original first row as required.',
        math: String.raw`L=\begin{bmatrix}1&0&0\\0&1&0\\1/3&-5/6&1\end{bmatrix},\quad U=\begin{bmatrix}3&1&1\\0&-2&4\\0&0&3\end{bmatrix}`,
      },
      {
        text: 'The permuted readings are (6, −6, 4) and (2, 8, 3). Forward solves give (6, −6, −3) and (2, 8, 9). Back substitution gives the two input vectors (2, 1, −1) and (−1, 2, 3). Applying the original channels gives (2 + 2, 6 + 1 − 1, −2 − 4) = (4, 6, −6) and (−1 + 4, −3 + 2 + 3, −4 + 12) = (3, 2, 8).',
      },
      {
        text: 'For the perturbation, use PΔb = (0, 0.9, 0). Forward substitution gives (0, 0.9, 0.75) since the last component is 0 − (−5/6)(0.9). Back substitution gives (−0.10, 0.05, 0.25). Multiplying by A gives the original-order perturbation (0, 0, 0.9). Only right sides change, so both triangular factors remain reusable.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Matrix Inverses',
      url: 'https://textbooks.math.gatech.edu/ila/matrix-inverses.html',
      lookFor: 'Trace how reducing the identity alongside a square coefficient matrix yields an inverse.',
    },
    {
      title: 'MIT 18.06SC · Factorization into A = LU',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/factorization-into-a-lu/',
      lookFor:
        'Connect each elimination multiplier to the lower factor and reconstruct rows by multiplication.',
    },
    {
      title: 'Cornell CS 5220 · LU pivoting',
      url: 'https://www.cs.cornell.edu/courses/cs5220/2020fa/lec/2020-10-22-lu.html',
      lookFor:
        'Inspect the pivoting discussion and identify why previously computed entries must follow their rows.',
    },
  ],
} satisfies Week
