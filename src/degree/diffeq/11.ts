import figures from '../figures/diffeq/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Boundary conditions and Sturm–Liouville modes',

  question:
    'A second-order equation has two specified endpoint values. When do those two conditions determine a unique shape, and when can they leave an entire family or no solution?',
  goals: [
    'Distinguish an initial value problem from a two-point boundary value problem.',
    'Derive admissible eigenvalues for fixed, free and mixed endpoints, including the zero case.',
    'Prove weighted orthogonality for regular Sturm–Liouville modes and use a quotient to check signs and scales.',
  ],
  needs: [
    'Solve a constant-coefficient second-order homogeneous equation.',
    'Apply integration by parts and orthogonal projection.',
    'Recognize the nullspace of a singular linear system.',
  ],
  onPaper: {
    after: 'Check the sign of the spectral parameter',
    title: 'A rod with a partly cooled end',
    ask: 'Test kL = π/4 and k = 0. Which admits a nonzero mode? A uniform rod on 0 ≤ x ≤ L has −X″ = k²X. At the left end X′(0) = 0. At the right a linear heat loss gives LX′(L) + (π/4)X(L) = 0. Take L positive.',
    steps: [
      {
        text: 'For positive k, start with A cos(kx) + B sin(kx). The left condition sets B = 0. Differentiate the surviving cosine before applying the right condition. Write z = kL.',
        math: '-z\\sin z+\\frac{\\pi}{4}\\cos z=0',
      },
      {
        text: 'At z = π/4 the sine and cosine are equal, so the balance holds. For k = 0 return to the differential equation. The solution is linear, and the left condition makes it constant. The right condition then forces that constant to zero.',
      },
    ],
    verify:
      'With a positive cosine amplitude, the right end has positive temperature excess and a negative outward slope, consistent with heat loss. If both ends were insulated, a nonzero constant mode would survive.',
  },
  sections: [
    {
      title: 'Two conditions can fail to be independent',
      steps: [
        {
          text: 'For a regular linear second-order equation, specifying the value and slope at one point determines the two coefficients of a homogeneous basis. Conditions imposed at different points instead test which initial slopes can reach the requested endpoint.',
        },
        {
          text: 'Prescribing a value is called a Dirichlet condition. A specified normal derivative is a Neumann condition. A linear combination of value and derivative gives a Robin condition. For a thermal boundary distinguish a specified flux from a derivative by applying the conductivity and outward-normal sign.',
        },
        {
          text: 'For a homogeneous equation with homogeneous endpoint conditions, zero is always a solution. A parameter λ becomes an eigenvalue when a nonzero solution can satisfy both ends. At those parameter values a forced problem may be incompatible or nonunique.',
        },
      ],
    },
    {
      title: 'Check the sign of the spectral parameter',
      steps: [
        {
          text: 'Consider −X″ = λX on 0 < x < L, with both endpoints fixed at zero. Multiply by X and integrate by parts. The boundary product XX′ vanishes.',
          math: String.raw`\lambda\int_0^L X^2\,dx=\int_0^L(X')^2\,dx`,
        },
        {
          text: 'For a nonzero real mode the denominator ∫X² dx is positive. Dividing gives the Rayleigh quotient λ = ∫(X′)² dx / ∫X² dx, which is nonnegative and has units of inverse length squared. This quotient uses the vanished boundary product. Other endpoint conditions can leave a boundary contribution. If λ = 0, X must be constant, hence zero under these conditions. For λ > 0 write k = √λ. The initial endpoint removes the cosine, and the far endpoint gives sin(kL) = 0.',
        },
        {
          text: 'The nonzero modes are sin(nπx/L), with eigenvalues (nπ/L)² for positive integers n. The value n = 0 gives the zero function. A different endpoint condition changes the permitted wavelengths.',
        },
        {
          text: 'With zero slope at both ends the same integral identity holds but a nonzero constant is admissible. The zero mode belongs to the solution and requires its own coefficient.',
        },
      ],
    },
    {
      title: 'Use the weight supplied by the physics',
      steps: [
        {
          text: 'A regular Sturm–Liouville problem on a finite interval has positive p and w, real q and sufficiently smooth coefficients. At each end impose a homogeneous real linear condition on X and pX′ with coefficients independent of λ.',
          math: String.raw`-(pX')'+qX=\lambda wX`,
        },
        {
          text: 'Multiply the equation for Xₙ by Xₘ and the other equation by Xₙ, subtract and integrate. The common q terms cancel. At either end, each pair (X, pX′) lies on the same line through the origin fixed by that boundary condition. The determinant of the two pairs vanishes there, so the entire endpoint term is zero.',
          math: String.raw`(\lambda_n-\lambda_m)\int_a^b w X_nX_m\,dx=\left[p(X_nX_m'-X_mX_n')\right]_a^b`,
        },
        {
          text: 'Distinct eigenvalues therefore give orthogonality with weight w. A projection coefficient must use the same weight in numerator and denominator.',
          math: String.raw`c_n=\frac{\int_a^b w fX_n\,dx}{\int_a^b w X_n^2\,dx}`,
        },
        {
          text: 'Regular problems of this type have real eigenvalues and a complete family in the weighted square-integrable space. Convergence in that norm does not guarantee matching the prescribed value at every endpoint of an arbitrary expanded function.',
        },
      ],
    },
    {title:'Which forcing can the free mode accommodate?',steps:[
      {text:'A dimensionless boundary problem has a free homogeneous shape X = cos x. Adding any multiple of this shape leaves both endpoint conditions unchanged. Can a uniform correction b make the specified load compatible?',
        math:'-y\'\'-y=x+b,\\quad y\'(0)=0,\\quad y(\\pi/2)=0'},
      {text:'Multiply by X, subtract y times the homogeneous equation and integrate. The boundary expression vanishes at the left because both slopes are zero and at the right because both values are zero.',
        math:'\\int_0^{\\pi/2}(x+b)\\cos x\\,dx=\\left[yX\'-Xy\'\\right]_0^{\\pi/2}=0'},
      {text:'The integral of x cos x is π/2 − 1 on this interval. The integral of cos x is one. Compatibility therefore requires b = 1 − π/2.'},
      {text:'Check existence directly. A particular solution is −x − b. Adding sin x restores zero slope at the left. At the right this combination vanishes precisely for the correction just found.',
        math:'y=-x-b+\\sin x+C\\cos x'},
      {text:'If the correction is wrong, no choice of C can repair it. If it is right, every C works. A separate measurement such as the left value would select one solution.'}
    ]},
  ],
  worked: [
    {
      title: 'A second condition at the far end',
      prompt: 'On 0 ≤ x ≤ π solve y″ + y = 0 with y(0) = 0 and y(π) = b. Compare b = 1 and b = 0.',
      steps: [
        {
          text: 'The first condition removes the cosine term, leaving y = A sin x. Its far endpoint is zero regardless of A.',
        },
        {
          text: 'For b = 1 no solution exists. For b = 0 every amplitude A is possible, including zero. Both cases come from the same singular boundary map.',
        },
      ],
      check: 'Moving the far condition to π/2 would give A = b and restore uniqueness.',
    },
    {
      title: 'One fixed end and one zero-slope end',
      prompt: 'Find the modes of −X″ = λX with X(0) = 0 and X′(L) = 0 for L > 0.',
      steps: [
        {
          text: 'Multiply by X and integrate from 0 to L. Integration by parts cancels the endpoint product XX′ at both ends, giving λ∫X² dx = ∫(X′)² dx. A nonzero mode therefore has λ ≥ 0. Equality would make X constant and X(0) = 0 would force that constant to be zero.',
        },
        {
          text: 'With λ = k² > 0 the mode is A sin(kx). A zero derivative at L requires cos(kL) = 0.',
          math: String.raw`k_n=\frac{(2n+1)\pi}{2L},\qquad \lambda_n=k_n^2,\qquad n=0,1,\ldots`,
        },
        {
          text: 'The lowest shape contains a quarter of a wavelength along the interval. Its eigenvalue is one quarter of the lowest fixed-fixed eigenvalue at the same length.',
        },
      ],
      check: 'At x = L each mode has zero slope and magnitude one when normalized with A = 1.',
    },
    {
      title: 'A weighted projection changes the mean',
      prompt:
        'A constant mode X₀ = 1 is available on [0, 1] with spatial weight w = 1 + x. Find the coefficient of this mode for f(x) = x.',
      steps: [
        {
          text: 'The numerator is the integral of x + x², equal to 1/2 + 1/3 = 5/6. The denominator is the integral of 1 + x, equal to 3/2.',
        },
        {
          text: 'The coefficient is 5/9. The growing weight favors the larger values near the right end, increasing the coefficient above the unweighted mean 1/2.',
        },
      ],
      check:
        'The weighted integral of x − 5/9 vanishes. This is the residual orthogonality condition for the constant mode.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A uniform rod is insulated on its sides and has zero heat flux at both ends. There is no internal source. Which spatial mode can represent a nonzero equilibrium temperature excess?',
      hint: 'A steady uniform profile has zero first and second derivatives.',
      options: [
        { text: 'Only a sine with one half-wave.', feedback: 'Its derivatives at the ends are nonzero.' },
        {
          text: 'A constant zero-eigenvalue mode.',
          feedback: 'A constant profile satisfies both zero-flux conditions and has zero curvature.',
        },
        {
          text: 'No nonzero equilibrium is possible.',
          feedback: 'There is no prescribed temperature forcing the mean to zero.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The steady equation is X″ = 0. Its linear profiles must have zero slope, leaving an arbitrary constant value.',
        },
      ],
      check: 'In a thermally insulated rod the initial total stored heat determines the surviving mean.',
    },
    {
      kind: 'number',
      label: 'Lowest eigenvalue',
      unit: 'm⁻²',
      value: Math.PI ** 2 / 4,
      abs: 0.00055,
      slips: [
        {
          value: Math.PI / 2,
          feedback: 'That is the wavenumber in inverse meters. Square it for the eigenvalue.',
        },
      ],
      prompt:
        'For −X″ = λX on a 2 m interval with zero value at both ends, find the smallest eigenvalue to three decimals.',
      hint: 'Exactly one half-wave fits the fundamental mode.',
      solution: [{ text: 'Use x from one end. A nonzero mode must fit whole half-waves between the two fixed zeros. The first fits exactly one, so k(2 m) = π. Its eigenvalue is k² = π²/4 m⁻² ≈ 2.467 m⁻².' }],
      check: 'Doubling the length at fixed boundary type would reduce this eigenvalue by a factor of four.',
    },
    {
      kind: 'number',
      label: 'Coefficient',
      unit: '',
      value: 7 / 6,
      abs: 0.00055,
      slips: [
        { value: 1, feedback: 'The unweighted average misses the larger mass assigned near the right end.' },
      ],
      prompt:
        'For w = 1 + x on [0, 2], project f(x) = x onto the constant mode X = 1. Find the weighted coefficient to three decimals.',
      hint: 'Use the integral of w times f divided by the integral of w.',
      solution: [
        {
          text: 'The numerator is 2 + 8/3 = 14/3 and the denominator is 2 + 2 = 4. The ratio is 7/6 ≈ 1.167.',
        },
      ],
      check: 'The result lies between the ordinary mean 1 and the maximum 2.',
    },
    {
      kind: 'choice',
      prompt: 'For −X″ = λX on [0, L] with X(0) = 0 and X′(L) = 0, why is zero excluded as an eigenvalue?',
      hint: 'Solve the equation with λ exactly zero before using sines or cosines.',
      options: [
        {
          text: 'The order of the equation rules out λ = 0.',
          feedback: 'Two zero-derivative boundaries permit a constant mode.',
        },
        {
          text: 'Index zero designates the zero function.',
          feedback: 'Indexing varies. The mixed problem often numbers its first nonzero mode from zero.',
        },
        {
          text: 'Both conditions force a linear profile to vanish.',
          feedback: 'Both the constant and linear coefficients vanish.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'For λ = 0 the solution is A + Bx. X(0) = 0 requires A = 0 and X′(L) = 0 requires B = 0. The zero function cannot qualify as an eigenfunction.',
        },
      ],
      check: 'For the positive spectrum the lowest wavenumber is π/(2L), which is strictly positive.',
    },
    {
      kind: 'number',
      label: 'Required slope',
      unit: '',
      value: -3,
      abs: 0.0005,
      slips: [
        { value: 3, feedback: 'Rearrange the Robin condition before dividing by its slope coefficient.' },
      ],
      prompt:
        'At a dimensionless boundary a mode satisfies 2X + 4X′ = 0. Its endpoint value is 6. Find its signed derivative there.',
      hint: 'The derivative term must cancel twice the endpoint value.',
      solution: [{ text: 'Substitute the value into 12 + 4X′ = 0. Thus X′ = −3.' }],
      check: 'The two terms sum to 12 − 12 = 0.',
    },
  ],
  assignment: {
    title: 'Check two mounting conditions for a taut string',
    brief:
      'A uniform ideal string is 1.2 m long with constant tension 90 N and linear density 0.025 kg/m. Small transverse mode shapes satisfy −X″ = k²X and angular frequency ω = k√(T/ρ). Compare both ends fixed with the left end fixed and the right end sliding freely in the transverse direction on a massless frictionless guide. The latter end has zero transverse force, so X′(L) = 0.',
    deliverables: [
      'Derive the allowed positive wavenumbers for both supports. Explain why zero is excluded.',
      'Compute the first three frequencies in hertz for each arrangement.',
      'A measured mode is 37.5 Hz. Identify which ideal support arrangement can produce it and describe a separate physical observation to test the assignment.',
    ],
    review: [
      {
        text: 'The left endpoint selects a sine. Fixing the right endpoint gives k = nπ/L for n ≥ 1. A zero derivative there gives k = (2n + 1)π/(2L) for n ≥ 0. The only linear solution under either pair of conditions is zero.',
      },
      {
        text: 'Wave speed is √(90/0.025) = 60 m/s. Dividing angular frequency by 2π gives 25, 50 and 75 Hz for two fixed ends, and 12.5, 37.5 and 62.5 Hz for the mixed case.',
      },
      {
        text: 'The observed value matches the second mixed mode. Look for nonzero motion at the sliding endpoint and an interior node at 2L/3 = 0.8 m. A real guide with mass or friction can shift these frequencies.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.1 · Boundary value problems',
      url: 'https://www.jirka.org/diffyqs/html/bvp_section.html',
      lookFor: 'Compare unique, incompatible and nonunique two-point boundary problems.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 5.1 · Sturm–Liouville problems',
      url: 'https://www.jirka.org/diffyqs/html/slproblems_section.html',
      lookFor: 'Derive the weighted orthogonality identity using the two endpoint conditions.',
    },
  ],
} satisfies Week
