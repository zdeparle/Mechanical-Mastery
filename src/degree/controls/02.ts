import figures from '../figures/controls/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Mechanical models and local linearization',

  question:
    'A spring stiffens as a stage moves away from center. Which stiffness should enter a small-motion controller designed around a biased operating position?',
  goals: [
    'Derive a dynamic model from consistent translational, rotational and electrical balances.',
    'Locate a steady operating point and linearize a nonlinear force or state equation in perturbation variables.',
    'Compare an approximate model with the original equations over a specified range.',
  ],
  needs: [
    'Write Newton’s second law and a circuit voltage balance.',
    'Differentiate a nonlinear function and use a first-order Taylor approximation.',
  ],
  sections: [
    {
      title: 'Choose states that carry the motion forward',
      steps: [
        {
          text: 'Select a positive displacement x and positive actuator force u in the same direction. A spring exerts −f(x) and a viscous damper exerts −cv, with v = ẋ. A mass m subject to an additional signed load d obeys the two state equations below.',
          math: String.raw`\dot x=v,\qquad m\dot v=u+d-cv-f(x)`,
        },
        {
          text: 'Position and velocity are separate initial conditions. Knowing position alone does not tell you whether a moving mass is approaching or leaving the commanded location. Each state derivative must have that state’s units per second.',
        },
        {
          text: 'A rotational shaft uses angular speed ω and torque. For a simplified permanent-magnet DC motor the armature current i sets torque and speed produces a back electromotive force. With input voltage V and a positive opposing load torque τₗ, write',
          math: String.raw`L\dot i=V-Ri-k_e\omega,\quad J\dot\omega=k_t i-b\omega-\tau_L`,
        },
        {
          text: 'The electrical and mechanical states interact. If terminal position is required, append θ̇ = ω. At a nonzero constant speed current and speed can be steady while angle keeps changing. Choose the equilibrium definition to match the quantity being regulated.',
        },
      ],
    },
    {
      title: 'Find the operating point before taking derivatives',
      steps: [
        {
          text: 'At a resting position x₀ the acceleration and velocity are zero, so u₀ + d₀ = f(x₀). Define displacement perturbation ξ = x − x₀ and input change δu = u − u₀. Subtract the exact equilibrium equation before discarding higher powers.',
        },
        {
          text: 'Taylor expansion gives f(x₀ + ξ) ≈ f(x₀) + f′(x₀)ξ. The incremental stiffness is the tangent f′(x₀). The secant f(x₀)/x₀ describes a line drawn from the selected origin and can be different.',
          math: String.raw`m\ddot\xi+c\dot\xi+f'(x_0)\xi=\delta u+\delta d`,
        },
        {
          text: 'For a general differentiable state equation ẋ = f(x,u) and output y = g(x,u), evaluate A = ∂f/∂x, B = ∂f/∂u, C = ∂g/∂x and D = ∂g/∂u at the chosen equilibrium. Each column describes a perturbation in one state or input.',
          math: String.raw`\delta\dot x=A\,\delta x+B\,\delta u,\quad \delta y=C\,\delta x+D\,\delta u`,
        },
        {
          text: 'Take the static moment balance of an arm with actuator voltage u and net torque 3u cos θ − 6 sin θ in N·m. At θ = π/4 the holding command is 2 V. With angles in radians, perturb both inputs to this expression and retain the linear terms.',
          math: String.raw`\delta\tau=\frac{3}{\sqrt 2}\delta u-\frac{12}{\sqrt 2}\delta\theta`,
        },
        {
          text: 'The second term includes the change in the actuator lever arm under its existing load. To keep torque zero locally, increase voltage by 4 V per radian. Differentiating the exact holding law u = 2 tan θ at π/4 gives the same slope.',
        },
        {
          text: 'A nonlinear sensor can also have operating-point-dependent sensitivity. At a local maximum its slope may be zero and the linearized output may miss changes that are visible only at second order.',
        },
      ],
    },
    {
      title: 'Test the approximations on both sides',
      steps: [
        {
          text: 'Compare the original and linearized increments at positive and negative displacements, including the largest expected motion. If the neglected leading term is quadratic, halving a sufficiently small displacement tends to divide the absolute error by four.',
        },
        {
          text: 'Predict the local slope of this nonlinear restoring law at x = 1. Compare equal positive and negative changes in x with the tangent prediction.',
          program: {
            source: `def force(x):
    return 2*x+x**3
slope = 2+3*1**2
for_steps = []
for d in (-.25, .25):
    exact = force(1+d)-force(1)
    for_steps.append((exact, slope*d))
print(for_steps)`,
            output: '[(-1.078125, -1.25), (1.453125, 1.25)]',
            explain:
              'The two tangent increments have opposite signs and equal magnitudes. The exact increments include a quadratic term with the same sign on both sides.',
          },
        },
        {
          text: 'Model reduction is also an approximation. Neglecting armature inductance when L/R is short compared with the relevant command and mechanical time scales removes a state. Setting L i̇ to zero gives i ≈ (V − kₑω)/R. Substitution into the shaft balance adds kₜkₑ/R to the effective viscous coefficient. This approximation cannot reproduce the initial current transient or a high-frequency voltage response.',
        },
        {
          text: 'A drum pulls a 5 kg carriage without slip through a radius of 0.040 m. Drag on the carriage is 60 N·s/m. Let its velocity be rω. Its kinetic energy is ½m(rω)² and its drag power loss is c(rω)². With drum inertia 0.012 kg·m² and viscous coefficient 0.024 N·m·s/rad, the torque balance becomes',
          math: String.raw`(0.012+5r^2)\dot\omega+(0.024+60r^2)\omega=\tau_{\rm in}.`,
        },
        {
          text: 'The effective inertia is 0.020 kg·m² and the drag coefficient is 0.120 N·m·s/rad. A speed perturbation at fixed torque decays with time constant 0.020/0.120 ≈ 0.167 s. Constant loads leave this ratio unchanged.',
        },
        {
          text: 'Check the physical range. Contact loss, clearance, a change of friction direction or saturation can switch the governing equations. A tangent derived on one branch need not apply across the switch. When a law contains an absolute value, choose its sign using the operating point before differentiating. Then verify that the proposed motion stays on that branch.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare two pendulum equilibria',
      prompt:
        'A point mass on a rigid massless rod of length 0.5 m swings without friction. Angle θ is measured from the downward vertical. Use g = 9.81 m/s². Linearize at rest at θ = 0 and θ = π.',
      steps: [
        {
          text: 'The torque equation reduces to θ̈ = −(g/ℓ)sin θ. For ξ near zero, sin ξ ≈ ξ, giving ξ̈ = −19.62ξ with time in seconds.',
        },
        {
          text: 'For θ = π + ξ, sin(π + ξ) ≈ −ξ, giving ξ̈ = +19.62ξ. The sign of the restoring term reverses.',
        },
        {
          text: 'The first case oscillates at √19.62 ≈ 4.429 rad/s. The second contains a growing exponential with rate about 4.429 s⁻¹.',
        },
      ],
      check:
        'A small displacement from the hanging position produces a restoring torque. A displacement from the upright position tends to increase.',
    },
    {
      title: 'Recover motor effort at a steady speed',
      prompt:
        'A motor runs steadily at 20 rad/s with b = 0.010 N·m·s/rad, opposing load 0.10 N·m, kₜ = 0.15 N·m/A, kₑ = 0.15 V·s/rad and R = 2 Ω. Find current and terminal voltage.',
      steps: [
        {
          text: 'Friction and load together require 0.010·20 + 0.10 = 0.30 N·m. Current is 0.30/0.15 = 2 A.',
        },
        { text: 'The resistive drop is 4 V and the back emf is 3 V. The required terminal voltage is 7 V.' },
      ],
      check:
        'Input power is 14 W. Resistive dissipation is 8 W and converted mechanical power is 0.30·20 = 6 W, closing the idealized balance.',
    },
    {
      title: 'Linearize a position-dependent measurement',
      prompt:
        'Numerical displacement x in mm produces voltage y = 1 + 0.2x + 0.01x² in V. Around x₀ = 5 mm estimate the voltage change for ξ = +1 mm, then check against the nonlinear relation.',
      steps: [
        {
          text: 'At 5 mm the voltage is 2.25 V and the sensitivity is 0.2 + 0.02·5 = 0.30 V/mm. The tangent change is +0.30 V.',
        },
        {
          text: 'At 6 mm the voltage is 2.56 V, a change of +0.31 V. The local prediction is low by 0.01 V.',
        },
      ],
      check: 'The missing term is 0.01ξ². At half the displacement it contributes only 0.0025 V.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Holding force',
      unit: 'N',
      value: 13,
      abs: 0.005,
      slips: [
        {
          value: 7,
          feedback:
            'The additional load is negative. The actuator must oppose it as well as balance the spring.',
        },
      ],
      prompt:
        'A stage at rest at x = 0.05 m has linear stiffness 200 N/m and a signed external load d = −3 N. The balance is m ẍ = u + d − kx. Find the required actuator force.',
      hint: 'Set the acceleration to zero and solve for u.',
      solution: [
        { text: 'The spring contributes −10 N. With load −3 N the holding input is u = 10 + 3 = 13 N.' },
      ],
      check: 'The total force is 13 − 3 − 10 = 0 N.',
    },
    {
      kind: 'choice',
      prompt:
        'A spring obeys m ẍ + F(x) = u with a smooth nonlinear restoring term. About a held position x₀ ≠ 0, which stiffness formula is valid for every such F?',
      hint: 'Subtract the equilibrium force and expand the restoring force around x₀.',
      options: [
        {
          text: 'The ratio F(x₀)/x₀.',
          feedback: 'That is a secant from the origin. It can differ from the local slope.',
        },
        {
          text: 'The derivative F′(x₀).',
          feedback: 'The derivative multiplies the first-order displacement perturbation.',
        },
        {
          text: 'The derivative F′(0).',
          feedback: 'A nonlinear spring can have different local slopes at different positions.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The constant part cancels the equilibrium effort. The remaining first-order force change is f′(x₀) times the displacement change.',
        },
      ],
      check: 'A linear spring with zero preload is a special case where the secant and tangent coincide.',
    },
    {
      kind: 'number',unitWords:'v1',
      label: 'Electrical time constant',
      unit: 'ms',
      value: 2,
      abs: 0.005,
      slips: [
        {
          value: 0.002,
          feedback:
            'That is the numerical value in seconds. Give the result in milliseconds or include the seconds unit.',
        },
      ],
      prompt:
        'A locked-rotor linear armature model has inductance 6 mH and resistance 3 Ω. Find its electrical time constant in milliseconds.',
      hint: 'With speed fixed at zero the homogeneous equation is L i̇ = −Ri.',
      solution: [{ text: 'The time constant is L/R = 0.006/3 s = 0.002 s = 2 ms.' }],
      check:
        'Tripling the resistance at fixed inductance would reduce this time constant by a factor of three.',
    },
    {
      kind: 'choice',
      prompt:
        'A linearization is taken on a contact branch where a pad is compressed. A planned displacement opens the contact. Which model check matters most?',
      hint: 'Consider whether the pad can transmit tensile force after separation.',
      options: [
        {
          text: 'Check the force slope at the compressed position.',
          feedback: 'A correct tangent in contact need not describe the force after contact is lost.',
        },
        {
          text: 'Continue the tangent force through separation.',
          feedback: 'A unilateral contact may lose all normal force when open.',
        },
        {
          text: 'Switch to the open-contact law after separation.',
          feedback:
            'The governing branch changes at separation. The tangent of the compressed branch cannot describe the entire motion.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Locate the loss-of-contact displacement, impose the appropriate force on each side and check how the control law behaves across the transition.',
        },
      ],
      check: 'Reducing the numerical time step alone cannot correct a missing physical branch.',
    },
    {
      kind: 'number',
      label: 'Local acceleration change',
      unit: 'm/s²',
      value: -0.4,
      abs: 0.0005,
      slips: [
        {
          value: 0.4,
          feedback: 'The positive displacement creates a restoring force in the negative direction.',
        },
      ],
      prompt:
        'A 5 kg mass has local stiffness 100 N/m. At zero velocity with unchanged input and load, find the linearized acceleration change for a +0.020 m displacement from equilibrium.',
      hint: 'Use the incremental spring force with its restoring sign.',
      solution: [{ text: 'The perturbation force is −100·0.020 = −2 N. Dividing by 5 kg gives −0.4 m/s².' }],
      check: 'The acceleration opposes the positive displacement because the tangent stiffness is positive.',
    },
  ],
  assignment: {
    title: 'Bound the operating range of a preloaded spring model',
    brief:
      'A 2 kg stage has viscous coefficient 10 N·s/m and restoring force f(x) = 200x + 40000x³ N with x in meters. It rests at x₀ = 0.050 m under actuator force alone. A local controller uses a linear force model. The allowed absolute error in predicted restoring-force change is 0.10 N.',
    deliverables: [
      'Find the holding input and derive the perturbation equation with its undamped natural frequency.',
      'Compare exact and linear force increments at ±5 mm and ±2.5 mm around the equilibrium.',
      'Select the larger of those two symmetric ranges that meets the error criterion. Explain whether the same model addresses a large command starting from zero.',
    ],
    review: [
      {
        text: 'The holding force is 15 N. The derivative 200 + 120000x² is 500 N/m at the operating point. Thus 2ξ̈ + 10ξ̇ + 500ξ = δu. The undamped natural frequency is √250 ≈ 15.811 rad/s.',
      },
      {
        text: 'At +5 and −5 mm the exact changes are +2.655 and −2.355 N against +2.500 and −2.500 N. At +2.5 and −2.5 mm they are +1.288125 and −1.213125 N against +1.250 and −1.250 N.',
      },
      {
        text: 'The neglected change in N is 6000ξ² + 40000ξ³ with ξ in m. Its magnitude on either small interval is bounded by 6000|ξ|² + 40000|ξ|³. The ±2.5 mm range passes with at most 0.038125 N error. The ±5 mm range fails at both endpoints, where the errors are +0.155 and +0.145 N. The asymmetry comes from the cubic remainder changing sign. Starting from zero is outside both ranges and needs a larger-range model.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · System Modeling',
      url: 'https://fbswiki.org/wiki/index.php/System_Modeling',
      lookFor:
        'Separate model states, inputs and outputs before writing coupled mechanical and electrical balances.',
    },
    {
      title: 'Åström and Murray · Linear Systems',
      url: 'https://fbswiki.org/wiki/index.php/Linear_Systems',
      lookFor:
        'Find the local matrices of a nonlinear system around an operating point and interpret the perturbation variables.',
    },
    {
      title: 'Åström and Murray · Dynamic Behavior',
      url: 'https://fbswiki.org/wiki/index.php/Dynamic_Behavior',
      lookFor: 'Compare the behavior of nearby trajectories with the stability of the chosen equilibrium.',
    },
  ],
} satisfies Week
