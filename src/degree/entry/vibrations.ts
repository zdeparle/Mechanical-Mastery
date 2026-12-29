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
    skill: 'Express kinetic energy in one angular coordinate',
    repair: {
      title: 'Replace each speed by the same coordinate rate',
      why: 'Rigid-body energy in Dynamics lets a vibration model combine a translating mass and a rotating part without counting either contribution twice.',
      url: '/courses/dynamics/11',
      steps: [
        text('A 3 kg carriage moves at speed v = 0.2ω m/s, with ω in rad/s. A separate drum has inertia 0.08 kg·m² about its fixed axis.'),
        text('The carriage contributes ½ × 3 × 0.2² × ω² to the energy. Combine it with ½ × 0.08 × ω².'),
        text('The effective inertia is 0.12 + 0.08 = 0.20 kg·m². The radius enters twice because kinetic energy uses speed squared.')
      ]
    },
    checks: [
      decide('A rotating shaft drives a separate mass m at speed rω without slip. If r doubles and shaft speed stays fixed, how does the mass contribution to inertia referred to the shaft change?',
        [['It doubles.', 'The speed doubles, while kinetic energy depends on its square.'],
         ['It halves.', 'The mass moves faster at the larger radius for the same angular speed.'],
         ['It quadruples.', 'Its kinetic energy at fixed angular speed grows by a factor of four.']],
        2, 'Compare ½m(rω)² with ½Jω².',
        [text('Matching the energy coefficients gives J = mr².'),text('Replacing r by 2r gives J = 4mr².')],
        'The contribution vanishes as r tends to zero at fixed shaft speed.'),
      numerical('A shaft has inertia 0.060 kg·m² and drives a 5 kg slider through a no-slip cable at radius 0.10 m. The shaft turns at 8 rad/s. Find the total kinetic energy, neglecting the cable mass.',
        'Kinetic energy', 'J', 3.52, 0.001, 'Sum the slider’s translation and the shaft’s rotation.',
        [text('The slider speed is 0.8 m/s. Its energy is ½ × 5 × 0.8² = 1.60 J.'),
         text('The shaft energy is ½ × 0.060 × 8² = 1.92 J. The total is 3.52 J.')],
        'The combined inertia 0.060 + 5 × 0.10² = 0.110 kg·m² yields the same energy at 8 rad/s.',
        [[1.6, '1.60 J accounts for the slider alone.'], [1.92, '1.92 J accounts for the shaft alone.']])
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
