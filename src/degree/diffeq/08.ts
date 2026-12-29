import figures from '../figures/diffeq/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Linear systems and the matrix exponential',

  question:
    'Two thermal masses exchange heat with each other while losing heat to a room. Which combination of their readings disappears first, and how should an unequal heater input enter the prediction?',
  goals: [
    'Convert coupled balances or a higher-order equation to a first-order state system.',
    'Construct a matrix exponential from eigenvectors, complex modes or a repeated-root block.',
    'Evolve a forced state and connect modal decay to physically meaningful combinations of measurements.',
  ],
  needs: [
    'Multiply matrices and solve for an eigenbasis.',
    'Use power series for the exponential, sine and cosine.',
    'Evaluate a convolution for a causal response.',
  ],
  onPaper: {
    after:"Propagate the free state with a matrix exponential",
    title:"Does the order of two short flows matter?",
    ask:"A tracer begins at r₀ = (1, 1) mm in a planar mixer. During stroke A the velocity is (2y, 0) mm/s for 0.50 s. During B it is (0, −3x) mm/s for 1/3 s. Use the instantaneous numerical coordinates in mm and assume no other motion. Find both possible endpoints. Could the constant time-averaged velocity field over the same total time reproduce either endpoint?",
    steps:[
      {text:"Each stroke holds one coordinate fixed. Each velocity matrix squares to zero, so its exponential stops after the linear term. Multiply by the duration before adding the identity.",
        math:"P_A=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix},\\qquad P_B=\\begin{bmatrix}1&0\\\\-1&1\\end{bmatrix}"},
      {text:"Apply the first stroke on the right. A raises x to 2 before B uses it. Starting with B instead makes y zero before A acts.",
        math:"P_BP_A\\mathbf r_0=\\begin{bmatrix}2\\\\-1\\end{bmatrix}\\mathrm{mm},\\qquad P_AP_B\\mathbf r_0=\\begin{bmatrix}1\\\\0\\end{bmatrix}\\mathrm{mm}"},
      {text:"For the averaged field, its matrix times the full duration is the sum of the two duration-weighted generators. Its square is minus the identity.",
        math:"D=\\begin{bmatrix}0&1\\\\-1&0\\end{bmatrix},\\qquad e^D=I\\cos1+D\\sin1"},
      {text:"That motion is a clockwise rotation by one radian. It preserves the initial radius √2 mm. The actual endpoints have radii √5 mm and 1 mm, so the average misses both."},
    ],
    verify:"Each stroke preserves area because the moving coordinate gains a multiple of the fixed one. Both ordered products have determinant one. Area preservation alone places no requirement on the distance of a particular tracer from the origin.",
  },
  sections: [
    {
      title: 'Choose enough state variables',
      steps: [
        {
          text: 'A state should contain the information needed to predict the future for a known forcing. In a mass-spring system one position does not specify the velocity. Use both. In a pair of well-mixed thermal masses, each temperature supplies one storage coordinate.',
        },
        {
          text: 'For a driven mass with damping choose x₁ = position and x₂ = velocity. The first row defines velocity and the second row expresses acceleration.',
          math: String.raw`\frac{d}{dt}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0&1\\-k/m&-c/m\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}+\begin{bmatrix}0\\F(t)/m\end{bmatrix}`,
        },
        {
          text: 'Because the state entries have different units, entries in the matrix need not all have identical dimensions. Check the product in each row against the derivative on its left. The eigenvalues of a continuous-time state generator have inverse-time units.',
        },
      ],
    },
    {
      title: 'Propagate the free state with a matrix exponential',
      steps: [
        {
          text: 'For a constant square A, define the exponential by its convergent matrix power series. The zeroth term is the identity. Termwise differentiation gives A times the same exponential.',
          math: String.raw`e^{At}=I+At+\frac{A^2t^2}{2!}+\cdots,\qquad x(t)=e^{At}x(0)`,
        },
        {
          text: 'For A = SΛS⁻¹ the powers reduce to powers of the eigenvalues, giving exp(At) = S exp(Λt) S⁻¹. In practice solve for the initial coefficients and propagate each eigenvector contribution individually.',
        },
        {
          text: 'For a conjugate pair a ± ib use the real and imaginary parts of a complex mode. They combine sine and cosine at angular frequency |b| with a common envelope exp(at). Real initial data give a real state.',
        },
        {
          text: 'A defective block A = λI + N with N² = 0 has exponential exp(λt)(I + tN). Here λI and N commute, so their exponentials multiply. Since N² = 0, the power series for exp(tN) ends at I + tN. Replacing the exponential of a sum by a product of exponentials can give a different evolution when the matrices fail to commute.',
        },
      ],
    },
    {
      title: 'Account for a distributed input',
      steps: [
        {
          text: 'For x′ = Ax + g(t) differentiate exp(−At)x(t). The terms involving Ax cancel. Integrate and multiply by exp(At) to obtain the forced state.',
          math: String.raw`x(t)=e^{At}x(0)+\int_0^te^{A(t-s)}g(s)\,ds`,
        },
        {
          text: 'For a constant input g, any equilibrium x* must solve Ax* = −g. Subtracting it reduces the problem to free evolution of the deviation. If A is singular, check consistency and uniqueness of this algebraic problem.',
        },
        {
          text: 'Every free state decays to zero precisely when all eigenvalues have strictly negative real parts. An eigenvalue with positive real part permits growth. If a nonzero row ℓ satisfies ℓA = 0, then (ℓx)′ = 0 for the free system. This gives a conserved quantity even when other states grow. For example, x₁′ = x₂ and x₂′ = 0 keep x₂ fixed but make x₁ grow linearly if x₂ starts positive.',
        },
        {
          text: 'Over a fixed interval of length h the state transition is exp(Ah). Its modal multipliers are exp(λh). This links continuous-time real parts to discrete-time magnitudes without treating the entries of A as direct update fractions.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Resolve two rates in a heat exchange model',
      prompt:
        'Two identical bodies have temperature excesses x and y in K. In minutes, x′ = −3x + 2y and y′ = 2x − 3y. Start at (12, 4) K. Find both excesses after one minute.',
      steps: [
        {
          text: 'Adding the equations shows the mean decays at 1 min⁻¹. Subtracting shows the difference decays at 5 min⁻¹. The coupling equalizes temperatures faster than the room removes common excess.',
        },
        {
          text: 'The initial state consists of 8(1, 1) + 4(1, −1). Apply the corresponding exponentials.',
          math: String.raw`x(t)=8e^{-t}+4e^{-5t},\qquad y(t)=8e^{-t}-4e^{-5t}`,
        },
        { text: 'At one minute the readings are about 2.970 K and 2.916 K above the room.' },
      ],
      check:
        'Their sum is 16/e K, independent of the internal transfer rate. The remaining difference is only 8 exp(−5) K.',
    },
    {
      title: 'Two equal decay rates in a cascade',
      prompt:
        'In normalized units x′ = −2x + y and y′ = −2y. Find the state from (0, 3) and identify when x reaches its maximum.',
      steps: [
        {
          text: 'The matrix is −2I + N with a single one above the diagonal. Squaring N gives zero, so the exponential requires just one nonconstant term after extracting the scalar decay.',
        },
        {
          text: 'The state is (3t exp(−2t), 3 exp(−2t)). Differentiating x gives 3 exp(−2t)(1 − 2t), which vanishes at t = 1/2 and changes from positive to negative.',
        },
      ],
      check:
        'At the peak y = 2x, making the first balance zero. Both components tend to zero in spite of the initial increase of x.',
    },
    {
      title: 'A continuously forced rotation',
      prompt:
        'In scaled units x′ = −2y + 2 and y′ = 2x. Start at the origin. Find an equilibrium and solve the forced trajectory.',
      steps: [
        {
          text: 'Setting the rates to zero gives (0, 1). Put z = (x, y − 1). Its matrix A has rows (0, −2) and (2, 0), so A² = −4I.',
        },
        {
          text: 'Even and odd powers in the exponential yield I cos(2t) + (A/2) sin(2t). Apply this to z(0) = (0, −1) and add back the equilibrium.',
        },
        {
          text: 'The result is x = sin(2t) and y = 1 − cos(2t). The constant input shifts the center of the circular trajectories.',
        },
      ],
      check:
        'The initial derivative is (2, 0). For all times x² + (y − 1)² = 1, so the orbit never settles at its center.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Initial acceleration',
      unit: 'm/s²',
      value: -1,
      abs: 0.0005,
      slips: [{ value: -2, feedback: 'Divide net force by the mass to obtain acceleration.' }],
      prompt:
        'A translator has m = 2 kg, k = 30 N/m and c = 4 N·s/m. At the initial instant x = 0.2 m, v = −0.5 m/s and the applied force is +2 N. What is the derivative of the velocity coordinate?',
      hint: 'Compute spring and damper forces with their signs.',
      solution: [{ text: 'The net force is 2 − 30·0.2 − 4(−0.5) = −2 N. Dividing by 2 kg yields −1 m/s².' }],
      check:
        'A negative velocity produces a positive damping force. It partially offsets the negative spring force.',
    },
    {
      kind: 'choice',
      prompt:
        'For a continuous free system a mode has eigenvalue −3 + 4i per second. How does its complex amplitude change over one second?',
      hint: 'Compute the magnitude of the exponential multiplier.',
      options: [
        {
          text: 'Its magnitude grows fivefold and phase is fixed.',
          feedback: 'Five is the magnitude of the generator eigenvalue, which is not the sampled multiplier.',
        },
        {
          text: 'It rotates by +4 rad and shrinks by exp(−3).',
          feedback:
            'The real part controls the exponential envelope. The imaginary part determines rotation.',
        },
        {
          text: 'Its sign reverses and magnitude is fixed.',
          feedback: 'A pure sign reversal would require unit magnitude and phase change π modulo 2π.',
        },
      ],
      correct: 1,
      solution: [
        { text: 'The multiplier is exp(−3 + 4i) = exp(−3)[cos 4 + i sin 4]. Its length is exp(−3).' },
      ],
      check: 'At a two-second interval the same mode has magnitude multiplier exp(−6).',
    },
    {
      kind: 'number',
      label: 'First coordinate',
      unit: '',
      value: 4 * Math.exp(-2),
      abs: 0.00055,
      slips: [
        {
          value: 0,
          feedback:
            'The initial first component is zero, but the second component feeds it through the upper-right entry.',
        },
      ],
      prompt: 'For x′ = −x + 2y and y′ = −y, start at (0, 1). Find x(2) to three decimals.',
      hint: 'Solve y first and multiply the first equation by exp(t).',
      solution: [
        {
          text: 'The second component is exp(−t). The derivative of exp(t)x is 2. With x(0) = 0 this yields x = 2t exp(−t), so x(2) ≈ 0.541.',
        },
      ],
      check: 'The derivative at zero is 2, consistent with the original first row.',
    },
    {
      kind: 'choice',
      prompt:
        'For a constant matrix A and fixed vector g, suppose Ax* + g = 0. Which state solves x′ = Ax + g from x(0) = b?',
      hint: 'Write the equation for x − x* and identify its initial value.',
      options: [
        { text: 'exp(At)b + x*.', feedback: 'At zero this gives b + x*.' },
        {
          text: 'exp(At)(b + x*) − x*.',
          feedback: 'This has the correct initial value but reverses the sign of the forcing in general.',
        },
        {
          text: 'x* + exp(At)(b − x*).',
          feedback: 'The deviation starts at b − x* and evolves homogeneously.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The derivative of the constant equilibrium is zero. Its contribution Ax* cancels g, leaving z′ = Az for z = x − x*.',
        },
      ],
      check: 'When b = x* this expression stays at equilibrium for every t.',
    },
    {
      kind: 'number',
      label: 'Conserved total',
      unit: 'kg',
      value: 14,
      abs: 0.0005,
      slips: [
        {
          value: 7,
          feedback: 'Seven is the initial mean per compartment. The requested quantity is the combined mass.',
        },
      ],
      prompt:
        'Two well-mixed compartments exchange a solute. In kg and minutes the balances are x′ = −0.3x + 0.1y and y′ = 0.3x − 0.1y. Starting from (11, 3) kg, find x + y after 20 min.',
      hint: 'Add the rates before solving either equation.',
      solution: [
        {
          text: 'The derivatives sum to zero identically. Thus x + y stays at its initial value 11 + 3 = 14 kg.',
        },
      ],
      check:
        'Each matrix column sums to zero. The row vector (1, 1) is a left eigenvector with eigenvalue zero.',
    },
  ],
  assignment: {
    title: 'Predict unequal heating in a coupled instrument',
    brief:
      'In minutes and kelvins, two temperature excesses obey x′ = −3x + y + 6 and y′ = x − 3y. Both start at room temperature. The heater input of 6 K/min remains constant. A design target requires the steady difference to be at most 1 K.',
    deliverables: [
      'Find steady temperatures and classify the homogeneous modes.',
      'Predict both readings at 0.5 min. Derive your result by adding and subtracting the equations.',
      'Apply the steady criterion. Keeping the input fixed, replace the exchange rate of 1 min⁻¹ with a common positive rate g and preserve a loss rate of 2 min⁻¹ to the room for each body. Find the smallest acceptable g.',
    ],
    review: [
      {
        text: 'The sum S obeys S′ = −2S + 6. The difference D obeys D′ = −4D + 6. Their equilibria are 3 and 1.5 K, giving x* = 2.25 K and y* = 0.75 K. The uniform mode (1, 1) decays at 2 min⁻¹. The difference mode (1, −1) decays at 4 min⁻¹ because both temperatures change when heat moves between them.',
      },
      {
        text: 'The zero-start solutions are S = 3[1 − exp(−2t)] and D = 1.5[1 − exp(−4t)]. At half a minute, (S + D)/2 ≈ 1.597 K and (S − D)/2 ≈ 0.300 K.',
      },
      {
        text: 'The original steady difference 1.5 K is excessive. For exchange terms g(y − x) and g(x − y), the difference rate becomes D′ = −(2 + 2g)D + 6. Requiring 6/(2 + 2g) ≤ 1 gives g ≥ 2 min⁻¹.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 3.4 · Eigenvalue method',
      url: 'https://www.jirka.org/diffyqs/html/eigenmethod_section.html',
      lookFor:
        'Read each eigenvalue as a continuous generator and use the associated eigenvector to recover the state.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 3.8 · Matrix exponentials',
      url: 'https://www.jirka.org/diffyqs/html/sec_matexp.html',
      lookFor: 'Derive the matrix exponential of a repeated-root block.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 3.9 · Nonhomogeneous systems',
      url: 'https://www.jirka.org/diffyqs/html/nonhomogsys_section.html',
      lookFor: 'Compare equilibrium shifting with variation of parameters for forced systems.',
    },
  ],
} satisfies Week
