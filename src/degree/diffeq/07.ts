import figures from '../figures/diffeq/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Impulse response and convolution',

  question:
    'A short hammer strike and a longer pulse deliver the same impulse to a fixture. How much of the subsequent vibration can their common area predict?',
  goals: [
    'Derive a velocity jump by integrating a force balance across an ideal impulse.',
    'Recover the causal impulse response of a linear time-invariant system and use convolution for a general load.',
    'Check units, separate initial motion and quantify when a finite pulse differs from the impulse approximation.',
  ],
  needs: [
    'Use continuity and one-sided limits at a change in forcing.',
    'Invert simple Laplace transforms and shift a signal in time.',
    'Find a natural frequency and its damped counterpart.',
  ],
  sections: [
    {
      title: 'Replace a narrow load by its area',
      steps: [
        {
          text: 'Let a rectangular force pulse of duration ε have fixed nonzero signed area J as ε shrinks. Its constant force is J/ε. For other pulse shapes, area divided by duration gives only the average force. In the ideal limit Jδ(t − a) represents a concentrated impulse at a. Delta is specified by what it does under an integral.',
        },
        {
          text: 'For a continuous test function g and an interior point a of the integration interval, the delta selects one value. A time delta carries inverse-time units.',
          math: String.raw`\int_{a-b}^{a+b} g(t)\delta(t-a)\,dt=g(a)\qquad (b>0)`,
        },
        {
          text: 'Integrate mx″ + cx′ + kx = Jδ(t − a) across a shrinking interval. For finite one-sided velocities and continuous position, the ordinary damping and spring terms contribute vanishing impulse. The mass term supplies the momentum change.',
          math: String.raw`x(a^+)=x(a^-),\qquad x'(a^+)-x'(a^-)=J/m`,
        },
        {
          text: 'A real impact takes finite time and can excite modes outside a single-coordinate model. Compare contact duration to the relevant periods and decay times. An impulse model cannot recover peak contact force from its area.',
        },
      ],
    },
    {
      title: 'Build the response from one unit impulse',
      steps: [
        {
          text: 'For a causal linear time-invariant system initially at rest, the impulse response h is its output per unit impulse. For a second-order force-to-displacement system compute h for positive time as a free motion beginning at zero displacement with velocity per impulse 1/m.',
        },
        {
          text: 'In an underdamped case let α = c/(2m) and ωd² = k/m − α². Applying those initial data gives the impulse response.',
          math: String.raw`h(t)=\frac{e^{-\alpha t}\sin(\omega_d t)}{m\omega_d}\quad(t\ge0),\qquad h(t)=0\quad(t<0)`,
        },
        {
          text: 'A strike of signed area J at a contributes J h(t − a). Multiple strikes add in this linear model. If the system was already moving, add the unforced response to its initial conditions separately.',
        },
        {
          text: 'In the transform domain the zero-initial-state transfer function from force to displacement is H(s) = 1/(ms² + cs + k). It is also the transform of h. A delayed strike contributes the factor J exp(−as).',
        },
      ],
    },
    {
      title: 'Account for every earlier input once',
      steps: [
        {
          text: 'Approximate an ordinary force over a narrow interval near τ by an impulse F(τ)Δτ. At time t it has aged t − τ. Sum all such contributions from the start up to t, then take the limit.',
          math: String.raw`x_{\rm forced}(t)=(h*F)(t)=\int_0^t h(t-\tau)F(\tau)\,d\tau`,
        },
        {
          text: 'This operation is convolution. Exchanging integration order in the Laplace transform, where the integrals converge absolutely, gives the product H(s)F(s). Multiplying two time signals point by point would ignore the stored response.',
        },
        {
          text: 'For displacement output, h has units m/(N·s). Multiplication by newtons and integration over seconds return meters. A unit step response is the integral of h. Differentiating a step response can therefore recover h when no instantaneous algebraic term is present.',
        },
      ],
    },
    {title:'Recover an input from a smooth output',steps:[
      {text:'In normalized time a causal filter starts from rest. Its impulse response is h(t) = t exp(−t) for t ≥ 0. An exact output model gives y(t) = t² exp(−t). What continuous input produces this trace?'},
      {text:'Multiply the convolution by exp(t) to remove the factor depending only on the observation time. The integration limit still moves.',
        math:'z(t)=e^t y(t)=\\int_0^t(t-s)e^s f(s)\\,ds'},
      {text:'Increasing t admits a new sliver at s = t and changes the weight of every earlier contribution. The new endpoint has zero weight in the first derivative. In the second derivative its weight is no longer zero.',
        math:'z\'(t)=\\int_0^t e^s f(s)\\,ds,\\qquad z\'\'(t)=e^t f(t)'},
      {text:'Here z = t², so f(t) = 2 exp(−t). Substitution leaves exp(−t) times the integral of 2(t − s) from zero to t, recovering the given output.'},
      {text:'For a smooth causal kernel with h(0⁺) nonzero, the first derivative already includes h(0⁺)f(t). This inversion used a smooth formula. Differentiating noisy samples twice can magnify very small recording errors.'}
    ]},
  ],
  worked: [
    {
      title: 'An impact on a moving fixture',
      prompt:
        'A 2 kg fixture with k = 50 N/m and c = 12 N·s/m crosses equilibrium at −0.3 m/s. A short strike contributes +2 N·s at the crossing. Set the post-impact clock to zero. Find its subsequent displacement.',
      steps: [
        {
          text: 'The added velocity is +2/2 = +1 m/s. The post-impact velocity is +0.7 m/s and the displacement remains zero.',
        },
        {
          text: 'The free response has α = 3 s⁻¹ and ωd = 4 rad/s. The zero initial displacement removes the cosine term.',
          math: String.raw`x(t)=0.175e^{-3t}\sin(4t)\ \mathrm{m}\quad(t\ge0)`,
        },
        {
          text: 'The initial negative velocity has reduced the response to the strike. Treating the fixture as stationary would have given a sine coefficient of 0.25 m.',
        },
      ],
      check:
        'The right derivative at zero is 0.175·4 = 0.7 m/s. The momentum change is 2(0.7 + 0.3) = 2 N·s.',
    },
    {
      title: 'A ramp filtered by a first-order system',
      prompt: 'In normalized time, y′ + 2y = t with y(0) = 0. Compute the response by convolution.',
      steps: [
        {
          text: 'The impulse response is h(t) = exp(−2t) for positive t. Each earlier input τ receives the weight exp[−2(t − τ)].',
        },
        {
          text: 'Factor out exp(−2t). Integration by parts gives exp(2τ)(τ/2 − 1/4) as an antiderivative. Subtracting the value −1/4 at zero supplies the last decaying term.',
          math: String.raw`y(t)=\int_0^t e^{-2(t-\tau)}\tau\,d\tau=\frac t2-\frac14+\frac14e^{-2t}`,
        },
      ],
      check:
        'The result and its initial slope both vanish at zero. Differentiation gives y′ + 2y = t exactly.',
    },
    {
      title: 'Two strikes half a period apart',
      prompt:
        'An undamped 1 kg slider with stiffness 16 N/m starts at rest. Two positive impulses of 2 N·s act one half of its natural period apart. Does the second one add vibration?',
      steps: [
        {
          text: 'Take the slider to start at equilibrium with zero velocity. The first strike raises its speed to 2 m/s, giving x = 0.5 sin(4t) m relative to the time of that strike. At π/4 s the position is zero and the velocity is −2 m/s.',
        },
        {
          text: 'The second impulse adds +2 m/s. Position and velocity are now both zero. The slider remains at rest.',
        },
      ],
      check:
        'If the strikes were a full period apart, the second would instead raise the velocity from +2 to +4 m/s. Timing matters even with equal impulse areas.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Post-impact velocity',
      unit: 'm/s',
      value: -0.5,
      abs: 0.0005,
      slips: [{ value: -1.5, feedback: 'That is the velocity change. Add the incoming velocity.' }],
      prompt:
        'A 4 kg mass moves at +1 m/s immediately before an impulse of −6 N·s. Other forces stay bounded. Find its signed velocity afterward.',
      hint: 'Write momentum after minus momentum before as the signed impulse.',
      solution: [{ text: 'Momentum changes from +4 to −2 kg·m/s. Dividing by 4 kg gives −0.5 m/s.' }],
      check: 'The impulse exceeds the magnitude needed to stop the mass, so reversal is consistent.',
    },
    {
      kind: 'choice',
      prompt:
        'The net force pulse along x has signed area +3 N·s. Only this integral is known. What does the ideal impulse model determine for a 1.5 kg mass?',
      hint: 'Which term survives integration over a shrinking contact duration?',
      options: [
        { text: 'The peak force along x.', feedback: 'Peak force depends on pulse width and shape.' },
        {
          text: 'A velocity jump of +2 m/s.',
          feedback: 'The momentum increment divided by mass gives the velocity jump.',
        },
        {
          text: 'A position jump of +2 m.',
          feedback: 'Finite post-impact velocity gives continuous displacement in this model.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The impulse gives Δv = 3/1.5 = 2 m/s. Without the incoming velocity, the absolute velocity after impact is unknown.',
        },
      ],
      check:
        'Many rectangular pulses with different heights have the same area and ideal velocity increment.',
    },
    {
      kind: 'number',
      label: 'Displacement',
      unit: 'm',
      value: 0.2,
      abs: 0.0005,
      slips: [
        {
          value: 1,
          feedback:
            'That is the velocity jump. Convert it to a sinusoidal displacement coefficient using the natural angular frequency.',
        },
      ],
      prompt:
        'A 2 kg undamped mass with k = 50 N/m starts at equilibrium at rest. Apply +2 N·s and evaluate displacement π/10 s after the impulse.',
      hint: 'The natural angular frequency is 5 rad/s. Determine the sine coefficient from initial velocity.',
      solution: [
        {
          text: 'The velocity jump is 1 m/s. The ensuing motion is x = 0.2 sin(5t) m. At t = π/10 s the sine is one, giving 0.2 m.',
        },
      ],
      check: 'Initial kinetic energy is 1 J. The spring stores 50·0.2²/2 = 1 J at this turning point.',
    },
    {
      kind: 'choice',
      prompt:
        'A causal linear time-invariant system has impulse response h and nonzero stored energy at the start. For a later input u, what gives the total response?',
      hint: 'Which initial data were assumed when deriving the impulse response?',
      options: [
        {
          text: 'Add the free response to the convolution of h and u.',
          feedback: 'Each contribution satisfies its own part of the linear problem.',
        },
        {
          text: 'Multiply the initial output by u at each instant.',
          feedback: 'A pointwise product ignores the history of both the initial state and the input.',
        },
        {
          text: 'Convolve u with a second copy of u.',
          feedback: 'That expression does not contain the system dynamics.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Compute the homogeneous response to the prescribed initial state. The convolution adds the forced contribution with zero initial state. By linearity their sum has the correct input and initial data.',
        },
      ],
      check:
        'With input identically zero the formula must still reproduce the motion from the stored energy.',
    },
    {
      kind: 'number',
      label: 'Output at t = 2',
      unit: '',
      value: 1 - Math.exp(-2),
      abs: 0.00055,
      slips: [
        {
          value: Math.exp(-2),
          feedback:
            'That value belongs to the impulse kernel. Integrate the kernel to get the step response.',
        },
      ],
      prompt:
        'A normalized system starts at rest and has causal impulse response exp(−t) for t ≥ 0. A constant input of one begins at zero. Compute its output at t = 2 to three decimals.',
      hint: 'Integrate the kernel over all ages from zero through two.',
      solution: [
        { text: 'The convolution is the integral of exp(−u) from 0 to 2, which equals 1 − exp(−2) ≈ 0.865.' },
      ],
      check: 'The output starts at zero and approaches one under a sustained input.',
    },
  ],
  assignment: {
    title: 'Decide whether a finite pulse acts like a strike',
    brief:
      'An undamped 1 kg fixture with k = 100 N/m starts at rest. Compare a 1 N·s ideal impulse at time zero with a rectangular +5 N force applied for 0.2 s. Judge the models by the free displacement amplitude after the pulse. The test permits a difference of at most 10% of the ideal amplitude.',
    deliverables: [
      'Compute the impulse prediction. Derive displacement and velocity during the finite pulse.',
      'Use continuity at switch-off to calculate the finite-pulse free amplitude. Apply the test.',
      'Derive the amplitude ratio for a general positive duration T at fixed impulse. Explain the short-pulse limit.',
    ],
    review: [
      {
        text: 'The natural angular frequency is 10 rad/s. The impulse predicts 1/10 = 0.1 m amplitude. During the finite pulse x = 0.05[1 − cos(10t)] m and x′ = 0.5 sin(10t) m/s.',
      },
      {
        text: 'At switch-off the free amplitude is √(x² + (x′/10)²) ≈ 0.08415 m. The reduction is about 15.85%, exceeding the 10% allowance.',
      },
      {
        text: 'For duration T and force F = J/T, the squared amplitude is (F/k)²[(1 − cos ωT)² + sin² ωT]. The bracket equals 4 sin²(ωT/2). Taking a nonnegative square root and dividing by |J|/(mω) gives the ratio below. It approaches one because sin u/u tends to one. For a full period, the ratio is zero even with nonzero impulse. The rectangular pulse spans enough of the cycle here to partially cancel its own earlier contributions.',
        math: String.raw`\frac{A_{\rm pulse}}{A_{\rm impulse}}=\frac{|\sin(\omega T/2)|}{\omega T/2}`,
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 6.3 · Convolution',
      url: 'https://www.jirka.org/diffyqs/html/convolution_section.html',
      lookFor: 'Connect a transfer function product to a time integral over the earlier forcing history.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 6.4 · Dirac delta and impulse response',
      url: 'https://www.jirka.org/diffyqs/html/diracdelta_section.html',
      lookFor: 'Follow the area normalization of a narrow pulse and its effect on initial velocity.',
    },
  ],
} satisfies Week
