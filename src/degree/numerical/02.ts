import figures from '../figures/numerical/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Pivoting, linear solves and residuals',

  question:
    'A stiffness solver reports a tiny force imbalance. Is that enough to trust its predicted displacement, or could a nearly free direction turn that imbalance into a large motion?',
  goals: [
    'Perform partial pivoting and reuse triangular factors for several right-hand sides.',
    'Calculate a residual and distinguish backward accuracy from forward solution error.',
    'Use a matrix norm, a condition estimate or a diagonal-dominance bound to assess an engineering tolerance.',
  ],
  needs: [
    'Apply row operations and back substitution to small systems.',
    'Recognize an invertible matrix and solve with a known LU factorization.',
    'Distinguish an absolute error from a relative error.',
  ],
  onPaper: {
    after:"Get a useful certificate without an inverse",
    title:"Rescale two coupled displacements to bound their errors",
    ask:"A flexure model uses an exact stiffness matrix K with rows (2, −3) and (−3, 6) in N/mm. For a trial solution each component of the residual r = b − Kx̂ can independently range from −0.012 to +0.012 N. The ordinary row-margin test fails. Scale the unknown errors by positive factors so both row margins become equal and positive. Prove sharp upper bounds for both displacement errors. Is each within 0.030 mm?",
    steps:[
      {text:"The first row has margin 2 − 3 = −1. Let e = x − x̂ and write e₁ = pz₁ and e₂ = qz₂ with dimensionless p and q. This scales the columns, leaving the residual in newtons."},
      {text:"Equate the two margins. Choosing p = 9 and q = 5 gives both rows a margin of 3 N/mm.",
        math:"2p-3q=6q-3p,\\qquad K\\operatorname{diag}(9,5)=\\begin{bmatrix}18&-15\\\\-27&30\\end{bmatrix}"},
      {text:"Apply the certificate to z, then undo the scaling. Only the second coordinate is assured to meet the 0.030 mm limit.",
        math:"\\|\\mathbf z\\|_\\infty\\le0.012/3=0.004\\ \\mathrm{mm},\\quad |e_1|\\le0.036\\ \\mathrm{mm},\\quad |e_2|\\le0.020\\ \\mathrm{mm}"},
      {text:"Both bounds can occur together. Set both z components to +0.004 mm. Each row then leaves exactly +0.012 N of residual."},
    ],
    verify:"Solving the original two error equations by elimination gives 3e₁ = 6r₁ + 3r₂ and 3e₂ = 3r₁ + 2r₂ in the stated units. The positive coefficients confirm that two positive extreme residuals maximize both signed errors.",
  },
  sections: [
    {
      title: 'Preserve information during elimination',
      steps: [
        {
          text: 'Solve Ax = b by eliminating entries below the diagonal and then substituting from the last row upward. A zero pivot can block division even when A is invertible. A tiny pivot relative to the active column can produce large multipliers that amplify rounding.',
        },
        {
          text: 'Partial pivoting selects a remaining row whose current entry in the active column has largest magnitude. Move it to the pivot position. Apply the same row changes to the right-hand side. If an entire active column has no pivot in a square system, a unique solution is unavailable in exact arithmetic.',
        },
        {
          text: 'Store the row permutation P, elimination multipliers in a unit lower triangular L and the resulting upper triangular U. Later pivot swaps must also permute the earlier multipliers in the affected rows.',
          math: String.raw`PA=LU,\qquad Ly=Pb,\qquad Ux=y`,
        },
        {
          text: 'In a scaled system let the rows of A be (4, 2, 1), (1, 0.5, 2) and (2, 4, 3). Use load (7, 0, 7). The first pivot gives multipliers ¼ and ½. After elimination the two shorter rows have active entries (0, 7/4) and (3, 5/2). The next pivot exchanges these rows.',
          math: String.raw`PA=\begin{bmatrix}1&0&0\\1/2&1&0\\1/4&0&1\end{bmatrix}\begin{bmatrix}4&2&1\\0&3&5/2\\0&0&7/4\end{bmatrix}`,
        },
        {
          text: 'The first column of L records the exchanged order. With Pb = (7, 7, 0), forward substitution gives y = (7, 7/2, −7/4). Back substitution gives x = (1, 2, −1). Substitute that vector into the original rows to check the unpermuted load.',
        },
        {
          text: 'A dense factorization takes work proportional to n³. Each later triangular solve costs order n². For repeated loads with the same matrix, factor once. Forming the full inverse simply to multiply it by b generally wastes work.',
        },
        {
          text: 'Predict the state of this augmented matrix after its first pivot and elimination. The final column is the load.',
          program: {
            source: `a = [[0.0, 2.0, 8.0], [4.0, 1.0, 10.0]]
j = max(range(2), key=lambda i: abs(a[i][0]))
a[0], a[j] = a[j], a[0]
m = a[1][0] / a[0][0]
row = [y - m*x for x, y in zip(a[0], a[1])]
print(j, row)`,
            output: '1 [0.0, 2.0, 8.0]',
            explain:
              'The second row supplies the pivot. The old first row already has a zero in that column, so its multiplier is zero and its load remains 8.',
          },
        },
      ],
    },
    {
      title: 'Measure error with an explicit scale',
      steps: [
        {
          text: 'Use the vector infinity norm, the largest absolute component. The induced matrix infinity norm is the largest row sum of absolute entries. First make the comparison physically meaningful by scaling any mixed coordinates or equations.',
        },
        {
          text: 'For a computed x̂ define r = b − Ax̂. Substitution makes x̂ the exact solution for the perturbed right-hand side b − r. When b is nonzero, the ratio ‖r‖/‖b‖ is the relative size of that load perturbation.',
        },
        {
          text: 'For nonsingular A, the exact solution error satisfies A(x − x̂) = r. The norm of the inverse controls amplification. Combine this with ‖b‖ ≤ ‖A‖‖x‖ for a relative bound.',
          math: String.raw`\frac{\|x-\hat x\|}{\|x\|}\le\kappa(A)\frac{\|r\|}{\|b\|},\qquad \kappa(A)=\|A\|\,\|A^{-1}\|`,
        },
        {
          text: 'A specific output may be easier to certify. For a scaled solve, let the correction equations be 2e₁ + e₂ = r₁ and e₁ + e₂ = r₂. Suppose the output is e₁ + 2e₂. Subtract the first equation from three times the second to recover that combination directly.',
          math: String.raw`e_1+2e_2=3r_2-r_1,\qquad |e_1+2e_2|\le 3|r_2|+|r_1|`,
        },
        {
          text: 'With independent residual limits of 0.02 and 0.01, the output can reach 0.05 when the first residual is −0.02 and the second is +0.01. Checking attainability distinguishes a sharp bound from a convenient overestimate.',
        },
        {
          text: 'A condition number bounds worst-direction amplification. A large bound is inconclusive for a specific residual. A small bound can certify the chosen numerical tolerance under the stated exact-data assumptions.',
        },
      ],
    },
    {
      title: 'Get a useful certificate without an inverse',
      steps: [
        {
          text: 'Subtract the sum of the off-diagonal magnitudes from each diagonal magnitude. Let d be the smallest of all those margins. The certificate requires d > 0.',
          math: String.raw`d=\min_i\left(|a_{ii}|-\sum_{j\ne i}|a_{ij}|\right)>0`,
        },
        {
          text: 'Choose an index i at which the error e = x − x̂ has largest magnitude. In row i the diagonal term has magnitude |aᵢᵢ| ‖e‖∞. The other terms together can cancel at most the sum of their coefficient magnitudes times ‖e‖∞. The remaining magnitude is at least the row margin times ‖e‖∞, so |(Ae)ᵢ| ≥ d‖e‖∞. As Ae = r, this establishes a direct check.',
          math: String.raw`\|e\|_\infty\le\frac{\|r\|_\infty}{d}`,
        },
        {
          text: 'If d is nonpositive this argument provides no certificate. A different norm estimate, a residual correction solve or a comparison with trusted reference data may be more useful. In finite precision recalculate the residual with enough accuracy to expose the error being tested.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Swap before dividing',
      prompt:
        'Solve 0.001x + y = 1.001 and x + y = 2 with partial pivoting. Explain the effect on the elimination multiplier.',
      steps: [
        {
          text: 'Swap rows so the first pivot is one. Subtract 0.001 times the new first row from the second. The remaining equation is 0.999y = 0.999.',
        },
        {
          text: 'Back substitution gives y = 1 and x = 1. The multiplier was 0.001. Keeping the original first row would have used a multiplier of 1000.',
        },
      ],
      check:
        'Both original equations hold. Pivoting limits the multiplier in this column while leaving the exact equations equivalent.',
    },
    {
      title: 'Small residual in a weak direction',
      prompt:
        'A diagonal nondimensional stiffness has entries 1 and 0.0001. The load is (1, 0.0001) and a reported displacement is (1, 0). Compare relative infinity-norm residual and displacement error.',
      steps: [
        { text: 'The residual is (0, 0.0001) and the load norm is one, so the relative residual is 0.0001.' },
        {
          text: 'The true solution is (1, 1), giving relative error one. The inverse diagonal entries are 1 and 10000. The condition number is 10000.',
        },
        {
          text: 'The relative bound 10000·0.0001 = 1 is attained here. The error lies in precisely the direction that costs very little force.',
        },
      ],
      check:
        'Changing the residual to (0.0001, 0) at the same load would produce only 0.0001 of displacement error. Orientation matters.',
    },
    {
      title: 'Correct a rounded solution',
      prompt:
        'The matrix has rows (3, 1) and (1, 2), and b = (5, 5). An initial estimate is (1.01, 1.98). Use one exact residual correction.',
      steps: [
        {
          text: 'Multiplication gives (5.01, 4.97). With r = b − Ax̂, the correction right side is (−0.01, 0.03).',
        },
        {
          text: 'Solve Aδ = r. Twice the first row minus the second eliminates δ₂ and leaves 5δ₁ = −0.05. Then δ₁ = −0.01 and the second equation gives δ₂ = +0.02. Add this correction to the estimate, giving (1, 2).',
        },
      ],
      check:
        'The corrected vector gives zero residual in exact arithmetic. In floating-point iterative refinement, progress depends on factor quality and residual accuracy.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'A factorization is stored as PA = LU. Which pair of solves produces x for a new load b?',
      hint: 'Premultiply the original equation Ax = b by the same permutation.',
      options: [
        {
          text: 'Ly = Pb followed by Ux = y.',
          feedback: 'The permuted system is LUx = Pb. Solving in this order applies the factors correctly.',
        },
        {
          text: 'Uy = Pb followed by Lx = y.',
          feedback: 'This order solves ULx = Pb, generally a different product.',
        },
        {
          text: 'Ly = b followed by Ux = Py.',
          feedback: 'The permutation acts on the original load before forward substitution.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Define y = Ux. Then Ly = Pb and Ux = y. Reuse the stored pivot sequence for every new right-hand side.',
        },
      ],
      check: 'Multiplying back gives PAx = Pb. Invertibility of P recovers the original system.',
    },
    {
      kind: 'number',
      label: 'Matrix infinity norm',
      unit: '',
      value: 9,
      abs: 0.0005,
      slips: [
        {
          value: 5,
          feedback: 'Five is the largest entry magnitude. Sum absolute entries across each row first.',
        },
      ],
      prompt: 'Find the induced infinity norm of the matrix with rows (3, −2, 1), (−4, 5, 0) and (1, 1, −1).',
      hint: 'Compute three row sums using absolute values of the entries.',
      solution: [{ text: 'The sums are 6, 9 and 3. Their maximum is 9.' }],
      check:
        'The input (−1, 1, 0) has infinity norm one and produces second component 9, attaining the bound.',
    },
    {
      kind: 'number',
      label: 'Residual norm',
      unit: 'N',
      value: 0.3,
      abs: 0.0005,
      slips: [
        {
          value: 0.5,
          feedback: 'The infinity norm takes the larger absolute residual instead of adding both.',
        },
      ],
      prompt:
        'A load vector is (10, 4) N. The forces recovered from the computed displacements are (9.8, 4.3) N. Find the infinity norm of the residual b − Ax̂.',
      hint: 'Subtract componentwise, then compare magnitudes.',
      solution: [{ text: 'The residual is (0.2, −0.3) N, so its infinity norm is 0.3 N.' }],
      check: 'A norm is nonnegative even when its largest component in magnitude is negative.',
    },
    {
      kind: 'choice',
      prompt:
        'For Ax = b with A nonsingular and b nonzero, a candidate y gives ‖b − Ay‖/‖b‖ = 10⁻⁹. The corresponding norm condition number is 10¹². What follows for ‖x − y‖/‖x‖?',
      hint: 'A bound can be much larger than the actual error.',
      options: [
        {
          text: 'It is bounded above by 10⁻⁹.',
          feedback: 'The condition factor can overwhelm the small residual.',
        },
        {
          text: 'It is exactly 1000.',
          feedback: 'Multiplication gives an upper bound. Equality depends on direction.',
        },
        {
          text: 'It is at most 1000.',
          feedback: 'A sharper calculation is required to assess this solution.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The ratio bound is 10¹²·10⁻⁹ = 1000. This permits small or large actual error and fails to substantiate a small-error claim.',
        },
      ],
      check: 'A direct correction in the specific residual direction could give much better information.',
    },
    {
      kind: 'number',
      label: 'Displacement error bound',
      unit: 'mm',
      value: 0.04,
      abs: 0.0005,
      slips: [
        {
          value: 0.02,
          feedback: 'Use the smallest diagonal margin among the rows, which controls the worst case.',
        },
      ],
      prompt:
        'A stiffness matrix in N/mm has rows (6, −2) and (−2, 4). A computed displacement has residual norm 0.08 N in the infinity norm. Find the upper bound ‖r‖∞/d in mm using strict row diagonal dominance.',
      hint: 'The margin of a row is its diagonal magnitude minus the absolute off-diagonal sum.',
      solution: [
        { text: 'The margins are 4 and 2 N/mm. Using the smaller 2 gives a bound of 0.08/2 = 0.04 mm.' },
      ],
      check: 'Dividing a force imbalance by a stiffness gives displacement units.',
    },
  ],
  assignment: {
    title: 'Audit a three-coordinate displacement report',
    brief:
      'A small-displacement model has stiffness rows (4, −1, 0), (−1, 4, −1) and (0, −1, 3) N/mm. The exact model load is (2, 4, 7) N. A report lists (1.00, 1.98, 3.01) mm. The numerical acceptance rule requires every displacement component to be within 0.05 mm of the exact solution for this model.',
    deliverables: [
      'Recover the force vector and signed residual. Calculate the smallest diagonal margin.',
      'Apply the infinity-norm error certificate. Check the true error by solving the system independently.',
      'Explain whether this calculation also verifies the physical stiffnesses and applied loads.',
    ],
    review: [
      {
        text: 'The reported vector gives forces (2.02, 3.91, 7.05) N. Residual is (−0.02, 0.09, −0.05) N. Row margins are 3, 2 and 2 N/mm.',
      },
      {
        text: 'The certified bound is 0.09/2 = 0.045 mm, below 0.05 mm. For an independent solution, eliminate the outer coordinates using x = (2 + y)/4 and z = (7 + y)/3. The middle equation becomes 41y = 82 in the given units. Thus (x, y, z) = (1, 2, 3) mm and the actual maximum error is 0.02 mm. The report satisfies the numerical requirement.',
      },
      {
        text: 'The error calculation accepts the prescribed stiffness matrix and load as exact data. Model validity, manufacturing variability and load uncertainty need independent evidence.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Row pivoting',
      url: 'https://fncbook.com/python/pivoting/',
      lookFor: 'Check how a row exchange changes the order of stored multipliers and the load vector.',
    },
    {
      title: 'Driscoll & Braun · LU factorization',
      url: 'https://fncbook.com/python/lu/',
      lookFor: 'Trace the factor and solve stages for a second right-hand side.',
    },
    {
      title: 'Driscoll & Braun · Conditioning of linear systems',
      url: 'https://fncbook.com/python/condition-number/',
      lookFor: 'Match a residual norm to the matrix condition number used for the solution bound.',
    },
  ],
} satisfies Week
