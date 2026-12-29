import figures from '../figures/linear/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Diagonalization, powers and stability',

  question:
    'A controller has two decaying eigenvalues. Could a small error still grow large during the first few updates?',
  goals: [
    'Construct and check a diagonalization with consistent eigenpair ordering.',
    'Compute state histories by powers and distinguish asymptotic decay from boundedness.',
    'Identify growth from a repeated eigenvalue or from nearly aligned modal directions.',
  ],
  needs: [
    'Find an eigenvalue and its whole eigenspace.',
    'Solve for the coordinates of a vector in a given basis.',
    'Recognize convergence of powers of a scalar and their behavior with a negative base.',
  ],
  sections: [
    {
      title: 'A change of coordinates that untangles an update',
      steps: [
        {
          text: 'Consider an unforced time-invariant model xₖ₊₁ = Axₖ with state x measured after integer numbers of samples. If n independent eigenvectors are available, put them in the columns of S and their multipliers down the diagonal of D in exactly the same order.',
        },
        {
          text: 'The identity AS = SD expresses all n eigenvector equations at once. Independence makes S invertible. Multiplying on the right by the inverse converts this into a factorization.',
          math: String.raw`A=SDS^{-1},\qquad A^k=SD^kS^{-1}`,
        },
        {
          text: 'The initial modal coordinates c solve Sc = x₀. Advance each coordinate by the scalar power of its eigenvalue, then reconstruct. In a nonorthogonal basis the transpose need not invert S.',
          math: String.raw`x_k=\sum_{j=1}^n c_j\lambda_j^k v_j\quad(k\ge1)`,
        },
        {
          text: 'Choose one eigenvector for each distinct eigenvalue. They are independent. Otherwise take a shortest nontrivial relation among them. Apply A − λI using one of the participating eigenvalues λ. That vector drops out, and every other participating coefficient is multiplied by its own nonzero eigenvalue difference. This gives a shorter relation, contradicting the choice. Repeated eigenvalues require checking the dimensions of their eigenspaces. A matrix can be diagonalizable over the complex numbers even when a real diagonalization is impossible.',
        },
      ],
    },
    {
      title: 'Distinguish three predictions',
      steps: [
        {
          text: 'For a finite-dimensional fixed matrix, every free trajectory decays to zero exactly when all eigenvalue magnitudes are below one. The largest of these magnitudes is the spectral radius. An initial condition that misses a growing mode can mask instability.',
        },
        {
          text: 'An eigenvalue of magnitude one allows a persistent mode. For a diagonalizable matrix with all magnitudes at most one, every orbit is bounded. The value −1 gives alternation. Complex values on the unit circle can sustain rotation.',
        },
        {
          text: 'A bound over all time steps can still be large. Nearly aligned eigenvectors can require large modal coefficients of opposite sign to represent a small initial state. Unequal decay rates upset their cancellation. Check the actual time history against short-term limits.',
        },
        {
          text: 'For a sampled limit, compare consecutive readings. Consider the nonnegative sequence sₖ = (3/4)ᵏ − (1/4)ᵏ. A forward difference gives the sign of each step without locating the maximum of a continuous curve.',
          math: String.raw`s_{k+1}-s_k=\frac14\left(\frac14\right)^k(3-3^k)`,
        },
        {
          text: 'The difference is positive at k = 0, zero at k = 1 and negative thereafter. Samples 1 and 2 share the peak 1/2. If the measured component changes sign, compare consecutive absolute values or their squares for a magnitude limit.',
        },
        {
          text: 'Keep time conventions explicit. In a continuous model x′ = Ax a pure mode evolves as an exponential. Its real part in the exponent must be negative for decay. In a sampled map, the multiplier itself is raised to an integer power.',
        },
      ],
    },
    {
      title: 'A repeated root can sustain growth',
      steps: [
        {
          text: 'A defective matrix lacks a full eigenbasis. A two-coordinate Jordan block has λ on its diagonal and a single one immediately above. Write it as λI + N, with N² = 0.',
        },
        {
          text: 'The two terms commute. All but the first two terms of the binomial expansion vanish. For λ nonzero and positive integer k this gives',
          math: String.raw`(\lambda I+N)^k=\lambda^k I+k\lambda^{k-1}N`,
        },
        {
          text: 'At λ = 1 the off-diagonal entry grows like k. If 0 < |λ| < 1, the exponential decay eventually dominates that factor k. At λ = 0 the square vanishes directly.',
        },
        {
          text: 'For a larger block with nonzero λ the same expansion gives powers of λ times polynomial factors in k. If N³ = 0 but N² is nonzero, any choice of two N factors among k copies of I + N contributes N². There are k(k − 1)/2 such choices. Hence (I + N)ᵏ = I + kN + [k(k − 1)/2]N². A block with λ = 0 vanishes once the power reaches the block size. Every trajectory is bounded exactly when all eigenvalue magnitudes are at most one and every block at unit magnitude has size one.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Separate the slow error from an alternating correction',
      prompt:
        'A sampled error update has rows (0.25, 0.5) and (0.5, 0.25). Starting from (6, 2) mm, find the state after three updates and the long-term result.',
      steps: [
        {
          text: 'Multiplying (1, 1) gives 0.75(1, 1). Multiplying (1, −1) gives −0.25(1, −1). The vectors are independent and (6, 2) = 4(1, 1) + 2(1, −1).',
        },
        {
          text: 'Advance the two coordinates separately. The alternating term changes sign three times.',
          math: String.raw`x_3=4(0.75)^3(1,1)+2(-0.25)^3(1,-1)`,
        },
        {
          text: 'This gives (1.65625, 1.71875) mm. Both terms vanish in the limit. The difference decays more rapidly than the mean.',
        },
      ],
      check: 'The initial difference 4 mm becomes −0.0625 mm, agreeing with three multiplications by −0.25.',
    },
    {
      title: 'Accumulation without an expanding eigenvalue',
      prompt:
        'A position estimate p in millimeters is updated by adding a fixed step bias b in millimeters. The bias is carried unchanged. Start at (p, b) = (0, 0.2) mm. Does this error remain bounded?',
      steps: [
        {
          text: 'The map has rows (1, 1) and (0, 1). Its eigenvalue 1 is repeated and its eigenspace has only the direction (1, 0).',
        },
        {
          text: 'The kth power has off-diagonal entry k, giving (0.2k, 0.2) mm. Position error reaches 20 mm after 100 updates and grows without bound.',
        },
      ],
      check:
        'Setting b = 0 produces a constant trajectory. That special initial condition hides the unbounded behavior.',
    },
    {
      title: 'A transient that exceeds the initial error',
      prompt:
        'In scaled coordinates an update has rows (0.8, 6) and (0, 0.5). Start from (0, 1). Predict the first two steps and the limit.',
      steps: [
        { text: 'Direct updates give (6, 0.5) and (7.8, 0.25). The initial length was only one.' },
        {
          text: 'The two eigenvectors can be (1, 0) for 0.8 and (−20, 1) for 0.5. The initial state combines 20 times the first vector and one copy of the second.',
        },
        {
          text: 'The first coordinate equals 20(0.8ᵏ − 0.5ᵏ). Both terms decay to zero. They cancel exactly at the start, then the faster mode fades first, exposing a large transient.',
        },
      ],
      check:
        'A first-coordinate limit of 7 would be exceeded on step two even though both eigenvalues promise eventual decay.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'First coordinate',
      unit: '',
      value: 2.625,
      abs: 0.0005,
      slips: [
        {
          value: 3.375,
          feedback: 'The second multiplier is negative. Its third power reverses the contribution.',
        },
      ],
      prompt:
        'An initial state equals 3(1, 1) + 3(1, −1). The respective modal multipliers are 1 and −0.5 per step. Find the first coordinate after three steps.',
      hint: 'Multiply each initial modal coefficient by its own multiplier cubed.',
      solution: [{ text: 'The first coordinate is 3·1³ + 3·(−0.5)³ = 3 − 0.375 = 2.625.' }],
      check: 'The coordinates must sum to 6 because the equal-component mode is unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'A real 3 by 3 matrix has eigenvalue 2 with eigenspace dimension two and eigenvalue 5 with eigenspace dimension one. Can it be diagonalized?',
      hint: 'Count independent directions across distinct eigenspaces.',
      options: [
        {
          text: 'No, a repeated eigenvalue rules that out.',
          feedback: 'Repeated roots are allowed if enough eigenvectors exist.',
        },
        {
          text: 'Yes, the two eigenspace bases span three dimensions.',
          feedback: 'Vectors in the second eigenspace add an independent direction to a basis of the first.',
        },
        {
          text: 'Only if the eigenvectors can be chosen orthogonal.',
          feedback: 'Invertibility of the basis matrix suffices for ordinary diagonalization.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Choose a basis of the two-dimensional eigenspace and any nonzero vector from the remaining eigenspace. Their concatenation gives an invertible S.',
        },
      ],
      check: 'The diagonal entries can be ordered 2, 2, 5 if the corresponding columns follow that order.',
    },
    {
      kind: 'number',
      label: 'Position error',
      unit: 'mm',
      value: 3.5,
      abs: 0.0005,
      slips: [
        {
          value: 2.5,
          feedback: 'That is the accumulated increment alone. Include the initial position error.',
        },
      ],
      prompt:
        'Each update adds twice the current bias to the position error and leaves the bias unchanged. Initial position error is 1 mm and bias is 0.125 mm. What position error follows ten steps?',
      hint: 'Use a constant increment because the bias is carried unchanged.',
      solution: [
        {
          text: 'The increment is 0.25 mm per update. Ten increments add 2.5 mm to the original 1 mm, yielding 3.5 mm.',
        },
      ],
      check: 'In the tenth power of the update matrix the off-diagonal entry is 20.',
    },
    {
      kind: 'choice',
      prompt:
        'A fixed discrete update is diagonalizable over the complex numbers. Its complete spectrum is −1 and 0.4. Which statement holds for every initial condition?',
      hint: 'Distinguish boundedness from convergence to zero.',
      options: [
        { text: 'All states are bounded and decay to zero.', feedback: 'The −1 mode keeps its magnitude indefinitely.' },
        {
          text: 'All states have magnitudes growing without bound.',
          feedback: 'Even the persistent mode has bounded magnitude.',
        },
        {
          text: 'All states stay bounded, some oscillating forever.',
          feedback: 'A nonzero component in the −1 direction alternates while the other component decays.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Write the initial state in the eigenbasis. Both powers have magnitude at most one. Finite fixed basis vectors and bounded coefficients give a bounded state.',
        },
      ],
      check: 'Starting with a pure −1 eigenvector gives a two-state cycle.',
    },
    {
      kind: 'number',
      label: 'Upper-right entry',
      unit: '',
      value: 0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.0625,
          feedback:
            'The diagonal entry is the direct fourth power. The upper-right entry also counts the positions of one factor N.',
        },
      ],
      prompt: 'A matrix has rows (0.5, 1) and (0, 0.5). What is the upper-right entry of its fourth power?',
      hint: 'Square the matrix twice or expand the block as λI plus a square-zero matrix.',
      solution: [
        {
          text: 'The off-diagonal coefficient is 4·0.5³ = 0.5. All terms containing two strictly upper triangular factors vanish.',
        },
      ],
      check:
        'The second power has diagonal 0.25 and upper-right entry 1. Squaring that result gives the same 0.5.',
    },
  ],
  assignment: {
    title: 'Settle a transient limit dispute',
    brief:
      'Two scaled alignment errors follow the fixed, unforced update xₖ₊₁ = 0.9xₖ + 3yₖ and yₖ₊₁ = 0.6yₖ. Start at (0, 1). An operating test requires |xₖ| ≤ 4.8 for every integer k ≥ 0. The design team reports both eigenvalues below one.',
    deliverables: [
      'Give a closed expression for each component and verify the first update.',
      'Locate the largest absolute first component over all sample times. Justify where the increase ends.',
      'Apply the limit and explain what a spectral-radius check establishes.',
    ],
    review: [
      {
        text: 'The upper triangular update has eigenvalues 0.9 and 0.6. The first keeps y = 0. For the second, 0.3x + 3y = 0, giving the direction (−10, 1). Write the initial state as 10(1, 0) + (−10, 1). Advancing the modes gives xₖ = 10(0.9ᵏ − 0.6ᵏ) and yₖ = 0.6ᵏ. Step one gives (3, 0.6).',
      },
      {
        text: 'The first component is nonnegative. Its forward difference is 4·0.6ᵏ − 0.9ᵏ, positive exactly when 4 > 1.5ᵏ. Since 1.5³ = 3.375 and 1.5⁴ = 5.0625, the change from step three to four is positive. The change from four to five and every later change is negative.',
      },
      {
        text: 'The peak occurs at step 4. Its value is 10(0.6561 − 0.1296) = 5.265. The test fails. Spectral radius 0.9 establishes decay as the sample count grows, while the finite-time limit requires a separate calculation.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Diagonalization',
      url: 'https://textbooks.math.gatech.edu/ila/diagonalization.html',
      lookFor: 'Identify which matrix stores the eigenvectors and which acts on their coefficients.',
    },
    {
      title: 'MIT 18.06SC · Similar Matrices and Jordan Form',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/similar-matrices-and-jordan-form/',
      lookFor: 'Trace the connection between a repeated multiplier and failure to find a basis.',
    },
    {
      title: 'Stanford EE263 · Powers of a Jordan block',
      url: 'https://ee263.stanford.edu/lectures/jcf.pdf#page=10',
      lookFor: 'Inspect the power of a block and account for polynomial growth alongside scalar powers.',
    },
  ],
} satisfies Week
