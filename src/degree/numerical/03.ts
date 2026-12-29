import figures from '../figures/numerical/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Iterative solves and eigenvalue estimates',

  question:
    'Two parts of a cooling model keep exchanging revised temperature estimates. How do you tell whether the revisions will settle, and how many more sweeps could still matter?',
  goals: [
    'Construct Jacobi and Gauss–Seidel updates and distinguish simultaneous from sequential use of data.',
    'Assess convergence from the iteration matrix and obtain a stopping certificate under a contraction bound.',
    'Estimate a dominant eigenvalue using normalized power iteration and test the resulting pair with a residual.',
  ],
  needs: [
    'Rearrange a set of equations for individual unknowns.',
    'Use an induced matrix norm and the geometric series.',
    'Express a state in independent eigenvector directions.',
  ],
  sections: [
    {
      title: 'One sweep of the equations',
      steps: [
        {
          text: 'For Ax = b with nonzero diagonal, solve row i for xᵢ. Each off-diagonal term comes from another unknown. Jacobi evaluates all of them from the same previous iterate, then replaces the full vector.',
          math: String.raw`x_i^{(k+1)}=\frac{b_i-\sum_{j\ne i} a_{ij}x_j^{(k)}}{a_{ii}}`,
        },
        {
          text: 'Gauss–Seidel sweeps in a chosen order and immediately uses updated components in later rows. Its iteration changes when the row order changes. A fixed point of either method satisfies the original equations. If A is nonsingular, both methods must return the same vector when they converge. If the system has multiple solutions, two converged sweeps need not select the same one.',
        },
        {
          text: 'For a sparse matrix a sweep can use only the stored nonzero coefficients. The speed advantage depends on how many sweeps are needed and the cost of checking convergence.',
        },
        {
          text: 'Compare the second component of each first sweep from the zero vector. The two assignments on one line read the original pair before either changes.',
          program: {
            source: `x, y = 0.0, 0.0
x, y = (6 + y)/2, (2 + x)/2
jacobi_y = y
x, y = 0.0, 0.0
x = (6 + y)/2
y = (2 + x)/2
print(jacobi_y, y)`,
            output: '1.0 2.5',
            explain:
              'In the first update y sees the old x = 0. The sequential update uses the just-computed x = 3. Both implement the same two balance equations at convergence.',
          },
        },
      ],
    },
    {
      title: 'Translate a change between sweeps into an error bound',
      steps: [
        {
          text: 'Write a stationary iteration as xₖ₊₁ = Gxₖ + c. A fixed point x* satisfies x* = Gx* + c. The spectral radius of G is the largest absolute value of its eigenvalues. Subtraction gives eₖ₊₁ = Geₖ for the error in either consistent sign convention.',
        },
        {
          text: 'In exact arithmetic all starting vectors converge to the unique fixed point when the spectral radius of G is less than one. An induced norm bound ‖G‖ ≤ q < 1 suffices. A norm above one leaves the spectral test open.',
        },
        {
          text: 'A scaled error can grow before it decays. With the matrix below an initial error (0, 1) becomes (3, ½) on the first sweep. Both eigenvalues are ½. The off-diagonal element of the kth power is 3k divided by 2 to the power k − 1.',
          math: String.raw`G=\begin{bmatrix}1/2&3\\0&1/2\end{bmatrix},\qquad G^k=\begin{bmatrix}2^{-k}&3k\,2^{1-k}\\0&2^{-k}\end{bmatrix}`,
        },
        {
          text: 'Every entry tends to zero even though the infinity norm of G is 3.5. Multiplying the displayed power by G checks the formula at the next sweep.',
        },
        {
          text: 'For Jacobi, the infinity norm is the largest ratio of the absolute off-diagonal row sum to the diagonal magnitude. Strict row diagonal dominance gives a bound below one.',
        },
        {
          text: 'Under contraction each following update has norm at most q times the previous one. If the latest update has norm d, then the future updates have norms at most qd, q²d, q³d and so on. Their sum is bounded by qd/(1 − q). Starting the tail with d would also count the step already completed.',
          math: String.raw`\|x_*-x_k\|\le\frac{q}{1-q}\|x_k-x_{k-1}\|`,
        },
        {
          text: 'A tiny observed update may coexist with a large remaining error when q is nearly one. Monitor the true balance residual as well, set a maximum iteration count and report a failed stopping test explicitly.',
        },
      ],
    },
    {
      title: 'Estimate the strongest repeated action',
      steps: [
        {
          text: 'Power iteration applies a matrix repeatedly to a vector, normalizing after each multiplication. For a real symmetric matrix let λ₁ be nonzero and strictly larger in magnitude than all other eigenvalues. Start with a nonzero component along its unit eigenvector. After k multiplications each other component relative to the leading one has acquired a factor (λᵢ/λ₁)ᵏ. Normalizing the vector preserves these ratios.',
        },
        {
          text: 'With unit Euclidean length, the Rayleigh quotient estimates the signed eigenvalue. The eigenpair residual measures how far the image departs from a scalar multiple of the trial vector.',
          math: String.raw`v_{k+1}=\frac{Av_k}{\|Av_k\|_2},\quad \rho(v)=\frac{v^TAv}{v^Tv},\quad r_v=Av-\rho(v)v`,
        },
        {
          text: 'The quotient works for any nonzero vector. Replacing v by 3v multiplies numerator and denominator by nine, leaving the estimate unchanged. The residual Av − ρv triples. Compare residual norms only at a stated normalization or divide each by the length of its own trial vector.',
        },
        {
          text: 'The leading direction can alternate sign for a negative dominant eigenvalue. Equal largest magnitudes can prevent convergence to a single direction. A starting vector exactly perpendicular to the dominant mode of a symmetric matrix can miss it entirely.',
        },
        {
          text: 'A small eigenpair residual supports an approximate eigenpair. It cannot establish that a larger unseen eigenvalue is absent. For symmetric positive definite linear solves, conjugate gradient uses growing search spaces and is often more effective than the elementary stationary iterations studied here.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare two relaxation sweeps',
      prompt:
        'Solve 4x − y = 4 and −2x + 5y = 10 starting from (0, 0). Compute the first two Jacobi sweeps and the first Gauss–Seidel sweep, updating x first.',
      steps: [
        {
          text: 'The equations give x = 1 + y/4 and y = 2 + 0.4x. Simultaneous replacement gives (1, 2) and then (1.5, 2.4).',
        },
        {
          text: 'The first sequential sweep sets x = 1, then y = 2.4. For Jacobi, the infinity norm of G is max(0.25, 0.4) = 0.4.',
        },
        {
          text: 'At Jacobi sweep two the largest component change is 0.5. The contraction estimate bounds remaining infinity error by 0.4·0.5/0.6 = 1/3.',
        },
      ],
      check: 'The exact solution (5/3, 8/3) differs from sweep two by at most 4/15, below the stated bound.',
    },
    {
      title: 'A small update far from convergence',
      prompt:
        'A normalized calibration offset evolves by xₖ₊₁ = 0.999xₖ + 0.001 from zero. Would stopping at an update below 0.002 certify an absolute error below 0.002?',
      steps: [
        {
          text: 'The first change is 0.001 and the fixed point is 1. After the first update the error is 0.999.',
        },
        {
          text: 'The contraction multiplier q/(1 − q) is 999. The update certificate gives exactly 999·0.001 = 0.999. A raw change threshold is much too optimistic.',
        },
      ],
      check: 'Subtract the fixed point to obtain xₖ − 1 = −0.999ᵏ. The error decreases very slowly.',
    },
    {
      title: 'Test an estimated mode',
      prompt:
        'A symmetric matrix has rows (3, 1) and (1, 3). Starting with (1, 0), compute one normalized power step and its Rayleigh quotient.',
      steps: [
        {
          text: 'The image is (3, 1). Normalize to v = (3, 1)/√10. Applying the matrix again gives (10, 6)/√10.',
        },
        { text: 'The quotient is (3·10 + 1·6)/10 = 3.6. The residual is (−0.8, 2.4)/√10 with norm 0.8.' },
        {
          text: 'The equal and opposite coordinate modes have eigenvalues 4 and 2. Repeated application reduces the smaller component relative to the larger by a factor 1/2 per step.',
        },
      ],
      check:
        'The residual is perpendicular to v. Starting at (1, −1) instead would give the exact smaller eigenpair and never discover 4 in exact arithmetic.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Updated second component',
      unit: '',
      value: 3,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback: 'That value uses the old first component. This sweep uses each new value immediately.',
        },
      ],
      prompt:
        'Update x = (8 + y)/4, then y = (4 + x)/2, from (0, 0) using Gauss–Seidel. What is y after one sweep?',
      hint: 'Complete the x update before substituting into the second equation.',
      solution: [
        { text: 'The first component becomes 2. The second uses this value, giving (4 + 2)/2 = 3.' },
      ],
      check: 'A simultaneous Jacobi update from the same data gives a second component of 2.',
    },
    {
      kind: 'choice',
      prompt:
        'An iteration matrix has infinity norm 1.2 and eigenvalues 0.6 and −0.4, with no other eigenvalues. What follows for a stationary affine iteration?',
      hint: 'A norm bound below one is sufficient. Use the spectral test when the eigenvalues are known.',
      options: [
        {
          text: 'It must diverge because the norm exceeds one.',
          feedback: 'One step may enlarge some errors without preventing long-run decay.',
        },
        {
          text: 'It converges for all starts in exact arithmetic.',
          feedback: 'Both eigenvalue magnitudes are below one, giving spectral radius 0.6.',
        },
        {
          text: 'It must alternate forever because one eigenvalue is negative.',
          feedback: 'The negative mode reverses sign but shrinks geometrically.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Every error trajectory evolves by powers of G. Those powers tend to zero for spectral radius below one. The infinity norm alone would not establish this here.',
        },
      ],
      check: 'A starting error aligned with the second eigenvector is multiplied by −0.4 on each sweep.',
    },
    {
      kind: 'number',
      label: 'Error bound',
      unit: 'ΔK',
      value: 0.06,
      abs: 0.0005,
      slips: [
        {
          value: 0.08,
          feedback:
            'The requested tail begins after the most recent update. Its first possible term is q times that update.',
        },
      ],
      prompt:
        'A thermal iteration contracts by at most 0.75 in the infinity norm. The latest update has norm 0.020 K. What bound follows for the remaining error after this update?',
      hint: 'Sum the future changes starting with 0.75 times the last one.',
      solution: [{ text: 'Use 0.75/(1 − 0.75) times 0.020 K, giving 0.060 K.' }],
      check:
        'The next possible change is at most 0.015 K. The infinite geometric tail is four times that amount.',
    },
    {
      kind: 'choice',
      prompt:
        'Normalized power iterates alternate exactly between v and −v, with Av = −5v and ‖v‖₂ = 1. What does this demonstrate?',
      hint: 'A direction can be unchanged even though its representative vector changes sign.',
      options: [
        {
          text: 'The method has found an eigenvector with quotient −5.',
          feedback: 'A negative eigenvalue reverses the normalized vector at each application.',
        },
        {
          text: 'The eigenvalue is +5 since the vector norm grows fivefold.',
          feedback: 'The normalization factor is positive. The Rayleigh quotient retains the sign.',
        },
        {
          text: 'The matrix cannot have any other eigenvalue.',
          feedback: 'One invariant line says nothing about the remaining directions.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The quotient vᵀAv is −5. The eigenpair residual is zero. An oriented iterate difference alone would fail to identify the convergence of this direction.',
        },
      ],
      check: 'The same quotient is obtained from −v.',
    },
    {
      kind: 'number',
      label: 'Rayleigh quotient',
      unit: '',
      value: 2.8,
      abs: 0.0005,
      slips: [
        { value: 14, feedback: 'That is the quadratic numerator. Divide by the vector’s squared norm.' },
      ],
      prompt: 'A diagonal matrix has entries 6 and 2. Find the Rayleigh quotient of v = (1, 2).',
      hint: 'Form vᵀAv and vᵀv separately.',
      solution: [
        {
          text: 'The image is (6, 4). The numerator is 6 + 8 = 14 and the denominator is 1 + 4 = 5. Their ratio is 2.8.',
        },
      ],
      check:
        'The quotient lies between the two diagonal eigenvalues and is closer to the second because the second component has more squared weight.',
    },
  ],
  assignment: {
    title: 'Make a stopping decision for a heat balance',
    brief:
      'Two temperature rises x and y in K satisfy 4x − y = 10 and −x + 3y = 3 with conductances in W/K and heat inputs in W. Run Jacobi from zero. A report requires the infinity-norm error below 0.010 K. Use the contraction estimate as the stopping test.',
    deliverables: [
      'Determine the iteration matrix and its infinity-norm contraction factor.',
      'Tabulate the first five pairs and the update-based error bounds. Identify the first certified sweep.',
      'Solve the system directly to compare actual and certified errors. State why rounded screen values should not control the stop.',
    ],
    review: [
      {
        text: 'Use xₖ₊₁ = (10 + yₖ)/4 and yₖ₊₁ = (3 + xₖ)/3. The rows of G are (0, 1/4) and (1/3, 0). Their absolute row sums are 1/4 and 1/3, giving q = 1/3. Half the last update norm bounds the remaining error.',
      },
      {
        text: 'The first five pairs rounded to five decimals are (2.5, 1), (2.75, 1.83333), (2.95833, 1.91667), (2.97917, 1.98611) and (2.99653, 1.99306). The bounds are 1.25, 0.41667, 0.10417, 0.03472 and 0.00868 K.',
      },
      {
        text: 'Sweep five first certifies the request. The exact solution is (3, 2) K and actual error is about 0.00694 K at sweep five. Use full precision for the stopping calculation because rounding can hide a small but still important update.',
      },
    ],
  },
  readings: [
    {
      title: 'Netlib · Templates for the Solution of Linear Systems, §2.2',
      url: 'https://www.netlib.org/templates/templates.pdf#page=17',
      lookFor: 'Trace one simultaneous and one sequential update on the same linear system.',
    },
    {
      title: 'Driscoll & Braun · Power iteration',
      url: 'https://fncbook.com/python/power/',
      lookFor: 'Watch how the eigenvalue ratio and the starting vector enter the direction estimate.',
    },
  ],
} satisfies Week
