import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Locate an equilibrium and measure its local stiffness',
    repair: {
      title: 'Take the slope at the balance point',
      why: 'Small motions in Dynamics are measured from equilibrium. The derivative of restoring force there sets the first-order stiffness of the vibrating model.',
      url: '/courses/dynamics/13',
      steps: [
        text('With position x in meters, a net force F = 24 − 300x N vanishes at x = 0.08 m.'),
        text('Introduce a displacement u from that point. Substitution gives F = 24 − 300(0.08 + u) = −300u N. The stiffness is 300 N/m.'),
        text('A positive disturbance gives a negative force. A constant extra load would shift the balance point without changing this linear spring’s slope.')
      ]
    },
    checks: [
      numerical('With x measured in meters, a net force in newtons is F(x) = 60 − 200x − 500x². At equilibrium x = 0.20 m. Find the local stiffness defined as −dF/dx at that point.',
        'Local stiffness', 'N/m', 400, 0.01, 'Differentiate the force law before evaluating it at the given position.',
        [text('The force derivative is −200 − 1000x in N/m.'),text('At x = 0.20 m it equals −400 N/m. Taking the negative gives 400 N/m.')],
        'The force falls by about 0.4 N over a positive 1 mm perturbation. At the original point it is exactly zero.',
        [[200, 'The linear term contributes 200 N/m. The quadratic term has a nonzero slope at this equilibrium.'], [-400, '−400 N/m is the force derivative before applying the stated stiffness sign.']]),
      decide('In a one-coordinate conservative model with positive mass, a smooth potential energy has zero slope and a strictly negative second derivative at the operating point. What does the local model predict?',
        [['Small oscillations with positive stiffness', 'A restoring energy well requires positive curvature.'],
         ['An unstable equilibrium', 'A displacement lowers the potential and the corresponding force pushes farther from the equilibrium.'],
         ['No conclusion until the fourth derivative is known', 'The quadratic term is already nonzero and determines the local curvature.']],
        1, 'The force is the negative derivative of potential energy.',
        [text('The zero slope gives zero force. Negative curvature makes the force slope positive.'),text('A small displacement therefore produces a force in the same direction as the displacement.')],
        'The top of a smooth dome is an example. A flat point with zero curvature would need a different check.')
    ]
  },
  {
    skill: "Separate numerical decay from mechanical damping",
    repair: {
      title: "Check what one update does to amplitude",
      why: "Numerical Methods tests a step by its amplification factor. In Vibrations that test helps distinguish energy loss in a machine from energy loss in the calculation.",
      url: "/courses/numerical/11",
      steps: [
        text("For a mode z′ = 6iz with time in seconds, the exact amplitude stays fixed. Forward Euler with h = 0.10 s multiplies z by 1 + 0.6i."),
        text("The squared magnitude of that factor is 1.36, so one step increases amplitude by about 16.6%. The oscillator has no physical source supplying that increase."),
        text("Check a computation against a known invariant and repeat at smaller steps over the same duration. A stable calculation can also lose amplitude or accumulate phase error.")
      ]
    },
    checks: [
      decide("An undamped oscillator has a complex mode satisfying z′ = iωz with ω positive. Its exact amplitude is constant. For a backward Euler step h with ωh = 1, how does the amplitude after two steps of size h/2 compare with that after one step of h? Start both runs from the same nonzero amplitude.", [
          ["The shorter steps give less amplitude.", "A single half step has a larger multiplier magnitude. Squaring that magnitude still leaves more of the original amplitude than one full step."],
          ["Both runs retain the same amplitude.", "The exact amplitude stays fixed. The implicit step introduces numerical decay that depends on step length."],
          ["The shorter steps give more amplitude.", "The two shorter steps retain four fifths of the original amplitude. A single full step retains only about seven tenths."],
        ], 2, "Write the implicit step with the derivative evaluated at the new state. Compare magnitudes over equal elapsed time.", [
          text("Backward Euler gives a complex multiplier. Its magnitude sets the amplitude ratio.", String.raw`z_{n+1}=\frac{z_n}{1-i\omega h},\qquad \left|\frac{z_{n+1}}{z_n}\right|=\frac{1}{\sqrt{1+(\omega h)^2}}`),
          text("A full step retains 1/√2 ≈ 0.707. Two half steps retain 1/(1 + 0.5²) = 0.800. The finer run loses less amplitude over this interval."),
        ],
        "Both ratios are below one. A bounded numerical response can still suggest damping absent from the physical model."),
      numerical("A 3 kg mass on a 1200 N/m spring moves without damping or forcing. Its initial displacement from equilibrium is +0.010 m and its velocity is +0.20 m/s. Use one forward Euler step of 0.025 s for displacement and velocity, both based on the old state. Find the signed change in computed mechanical energy, final minus initial.",
        "Computed energy change", "J", 0.03, 1e-05,
        "Update position with old velocity and velocity with old acceleration. Add kinetic and spring energies at each endpoint.", [
          text("The initial acceleration is −1200 × 0.010/3 = −4 m/s². The computed endpoint is x = 0.015 m and v = 0.10 m/s."),
          text("Initial energy is 0.060 + 0.060 = 0.120 J. The new kinetic and spring energies sum to 0.015 + 0.135 = 0.150 J. The change is +0.030 J."),
        ],
        "The exact motion conserves energy. Here the position increment and velocity decrement leave a positive second-order contribution from both squared terms.",
        [[0.15, "That is the energy at the computed endpoint. Subtract the sum of kinetic and spring energy at the start."], [0, "The physical oscillator conserves energy exactly. Test whether the specified discrete update also has that property."]])
    ]
  },
  {
    skill: 'Recognize a direction preserved by a matrix',
    repair: {
      title: 'Compare the image with the original vector',
      why: 'A vibration mode preserves a displacement pattern up to scale. Linear Algebra introduces this idea through eigenvectors.',
      url: '/courses/linear/10',
      steps: [
        text('Consider a matrix with rows (3, −1) and (−1, 3). Acting on (1, 1) gives (2, 2). Both coordinates scale by 2.'),
        text('Acting on (1, −1) gives (4, −4). The relative sign stays negative and the scale is 4.'),
        text('Any nonzero multiple represents the same direction. A zero vector cannot specify a pattern.')
      ]
    },
    checks: [
      numerical('A matrix has rows (5, −2) and (−2, 5). For the vector (3, −3), find the scalar λ such that the matrix times the vector equals λ times the vector.',
        'Eigenvalue', '', 7, 0.001, 'Form both row products before dividing by the corresponding coordinates.',
        [text('The image is (15 + 6, −6 − 15) = (21, −21).'),text('Both ratios equal 7, so λ = 7.')],
        'Changing the input vector to (−1, 1) gives (−7, 7). The same eigenvalue remains.',
        [[21, '21 is the first output coordinate. Its input coordinate was 3.'], [3, 'The equal-sign vector (1, 1) has eigenvalue 3.']]),
      decide('A matrix has rows (2, 1) and (1, 2). Which input produces a nonzero output parallel to itself?',
        [['(−2, 2)', 'The output is (−2, 2), a multiple with factor one.'],
         ['(1, 0)', 'The image is (2, 1), so the second coordinate no longer vanishes.'],
         ['(1, 2)', 'The image is (4, 5). The two coordinate ratios differ.']],
        0, 'A single scale factor must work for every coordinate.',
        [text('The row products for (−2, 2) are −4 + 2 and −2 + 4.'),text('They reproduce the original nonzero pair exactly.')],
        'Any nonzero vector with equal and opposite coordinates works for this matrix.')
    ]
  }
] satisfies Entry[]
