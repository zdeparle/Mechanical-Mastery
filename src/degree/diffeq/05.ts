import figures from '../figures/diffeq/05'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Forced response, resonance and superposition',

  question:
    'A machine meets its displacement limit when tested at the undamped natural frequency. Could a slightly slower drive produce a larger steady motion?',
  goals: [
    'Separate the particular response from the free motion needed to satisfy initial data.',
    'Select a trial function, modify it for resonance and recognize when variation of parameters is useful.',
    'Calculate harmonic displacement amplitude, phase lag and the possible peak over a frequency interval.',
  ],
  needs: [
    'Solve a constant-coefficient homogeneous second-order equation.',
    'Use complex arithmetic and quadrant-aware trigonometry.',
    'Locate a minimum of a one-variable function.',
  ],
  sections: [
    {
      title: 'Represent the input separately from the initial data',
      steps: [
        {
          text: 'Let L be the linear operator defined by Ly = my″ + cy′ + ky. If one particular function satisfies Lyₚ = F, subtracting it from any other solution leaves the homogeneous equation. Thus every solution has the form y = yₚ + yₕ.',
        },
        {
          text: 'The particular solution usually carries its own initial position and velocity. Require the homogeneous correction to supply the differences between the prescribed data and those particular values.',
        },
        {
          text: 'For constant coefficients, polynomial, exponential and sinusoidal inputs suggest trial functions whose derivatives remain in a small family. Include both sine and cosine whenever differentiation mixes them. Match each independent coefficient after substitution.',
        },
        {
          text: 'If the trial overlaps a homogeneous solution, differentiation through L can erase the needed term. For a forcing proportional to exp(rt) times a polynomial, multiply the whole polynomial-exponential trial by t to the multiplicity of r as a characteristic root. Complex r covers sine and cosine by taking real or imaginary parts.',
        },
      ],
    },
    {
      title: 'Obtain a response without guessing the trial',
      steps: [
        {
          text: 'For the normalized equation y″ + py′ + qy = g choose independent homogeneous solutions y₁ and y₂. Variation of parameters seeks yₚ = u₁y₁ + u₂y₂ with changing coefficients.',
        },
        {
          text: 'Choose the extra condition that cancels the coefficient derivatives from the first derivative of yₚ. Then yₚ′ = u₁y₁′ + u₂y₂′. Differentiate once more. In the differential equation the terms multiplying u₁ and u₂ vanish because y₁ and y₂ solve the homogeneous equation. The two remaining terms must supply g.',
          math: String.raw`u_1'y_1+u_2'y_2=0,\qquad u_1'y_1'+u_2'y_2'=g`,
        },
        {
          text: 'Solve using the nonzero Wronskian W = y₁y₂′ − y₂y₁′ and integrate both derivatives. Using the initial time for both lower limits gives a particular solution with zero initial state.',
          math: String.raw`u_1'=-\frac{y_2g}{W},\qquad u_2'=\frac{y_1g}{W}`,
        },
        {
          text: 'This approach permits a general continuous forcing history. It can yield a useful definite integral even when there is no convenient elementary antiderivative.',
        },
      ],
    },
    {title:'Carry variation of parameters through both integrals',steps:[
      {text:'For normalized time t ≥ 0, start with y and y′ both zero. The input below contains a reciprocal, so a polynomial times an exponential offers no obvious finite trial.',
        math:'y\'\'+2y\'+y=\\frac{e^{-t}}{1+t}'},
      {text:'The repeated root gives y₁ = exp(−t) and y₂ = t exp(−t). In the Wronskian the two terms containing t cancel, leaving W = exp(−2t). Substitute the forcing into the two rate formulas.',
        math:'u_1\'=-\\frac{t}{1+t},\\qquad u_2\'=\\frac{1}{1+t}'},
      {text:'Integrate each from zero so the coefficient functions start at zero. The first integrand is −1 + 1/(1 + t).',
        math:'\\begin{aligned}u_1&=-t+\\ln(1+t),\\qquad u_2=\\ln(1+t)\\\\y&=e^{-t}\\big[(1+t)\\ln(1+t)-t\\big]\\end{aligned}'},
      {text:'For a direct check call the bracket z. Then z(0) = z′(0) = 0 and z″ = 1/(1 + t). Substituting y = exp(−t)z makes the left side exp(−t)z″, exactly the input. At t = 1 the response is about 0.1421.'}
    ]},
    {
      title: 'Find what survives after the transient decays',
      steps: [
        {
          text: 'For m, k and c positive, a sustained load F₀ cos(Ωt) with F₀ > 0 has a steady response X cos(Ωt − φ). Substitute a complex amplitude multiplying exp(iΩt). The two derivatives contribute iΩ and −Ω².',
          math: String.raw`\tilde X=\frac{F_0}{k-m\Omega^2+i c\Omega}`,
        },
        {
          text: 'Take its magnitude and the negative of its argument. The lag for Ω ≥ 0 is given by the quadrant-aware angle of the denominator.',
          math: String.raw`X=\frac{F_0}{\sqrt{(k-m\Omega^2)^2+c^2\Omega^2}},\qquad \phi=\operatorname{atan2}(c\Omega,k-m\Omega^2)`,
        },
        {
          text: 'To maximize X minimize the squared denominator as a function of Ω². With z = Ω² the squared denominator is (k − mz)² + c²z. Its derivative is −2m(k − mz) + c². The second derivative 2m² is positive, so the minimum of the quadratic lies at z = k/m − c²/(2m²). If it is positive, its square root is the steady displacement peak frequency. Otherwise the largest amplitude occurs at zero frequency.',
        },
        {
          text: 'This is a force-driven displacement criterion. A speed response, a base excitation or a load amplitude varying with drive frequency can peak elsewhere. With zero damping at exact resonance the bounded harmonic assumption breaks down.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A polynomial drive and an initial correction',
      prompt: 'Solve y″ + 3y′ + 2y = 4t + 6 for y(0) = 1 and y′(0) = 0 in normalized units.',
      steps: [
        { text: 'Try yₚ = At + B. Matching powers gives 2A = 4 and 3A + 2B = 6, hence yₚ = 2t.' },
        {
          text: 'The homogeneous roots are −1 and −2. Their coefficients a and b obey a + b = 1 and −a − 2b = −2 because the particular derivative already contributes 2.',
        },
        {
          text: 'The solution is y = 2t + exp(−2t). The coefficient of the slower free mode happens to be zero.',
        },
      ],
      check:
        'At t = 0 the equation requires y″ = 6 − 2 = 4, agreeing with the second derivative of the exponential.',
    },
    {
      title: 'An undamped resonant input',
      prompt:
        'In normalized units a slider obeys y″ + 9y = 6 cos(3t). Start with zero displacement and speed. Find a solution and describe its envelope.',
      steps: [
        {
          text: 'Both cos(3t) and sin(3t) solve the homogeneous equation. Try yₚ = At sin(3t). Differentiate twice and add 9yₚ.',
          math: String.raw`\frac{d^2}{dt^2}[At\sin(3t)]+9At\sin(3t)=6A\cos(3t)`,
        },
        {
          text: 'Set A = 1. The particular function and its first derivative vanish at zero, so y = t sin(3t) already fits both initial conditions.',
        },
        {
          text: 'The bounding lines ±t grow without limit in this ideal linear model. A real system may leave the linear range or dissipate energy before reaching such amplitudes.',
        },
      ],
      check:
        'A constant-amplitude trial at frequency 3 cannot produce a nonzero forcing after application of this operator.',
    },
    {
      title: 'Resolve amplitude and lag',
      prompt:
        'A 2 kg test mass has k = 200 N/m and c = 8 N·s/m. A sinusoidal force of amplitude 12 N acts at 8 rad/s. Find the steady displacement amplitude and phase lag.',
      steps: [
        {
          text: 'The real stiffness contribution is 200 − 2·8² = 72 N/m. The imaginary contribution is 8·8 = 64 N/m.',
        },
        {
          text: 'Divide 12 N by √(72² + 64²) N/m to obtain X ≈ 0.12457 m. The lag atan2(64, 72) is about 0.727 rad.',
        },
      ],
      check:
        'The drive is below the 10 rad/s undamped natural frequency. The positive real denominator makes the lag less than π/2.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'For y″ − 4y′ + 4y = exp(2t), which trial can produce the forcing with a constant coefficient A?',
      hint: 'Factor the characteristic polynomial and count how many times the input exponent appears.',
      options: [
        { text: 'A exp(2t).', feedback: 'This is already a homogeneous solution.' },
        { text: 'At exp(2t).', feedback: 'The repeated root supplies this second homogeneous solution too.' },
        {
          text: 'At² exp(2t).',
          feedback:
            'The extra quadratic produces a nonzero second derivative after factoring out the exponential.',
        },
      ],
      correct: 2,
      solution: [
        { text: 'Writing y = exp(2t)u reduces the left side to exp(2t)u″. Taking u = At² requires 2A = 1.' },
      ],
      check:
        'The trial gives A = 1/2. Any further constant or linear term in u belongs to the free response.',
    },
    {
      kind: 'number',
      label: 'Steady amplitude',
      unit: 'm',
      value: 0.05,
      abs: 0.00005,
      slips: [
        {
          value: 0.02,
          feedback: 'That is the static deflection. At this frequency inertia cancels the elastic term.',
        },
      ],
      prompt:
        'A 1 kg stage with k = 100 N/m and c = 4 N·s/m receives a force of amplitude 2 N at 10 rad/s. Find the steady displacement amplitude.',
      hint: 'Evaluate k − mΩ² before computing the denominator.',
      solution: [
        { text: 'The real part vanishes. The denominator magnitude is cΩ = 40 N/m, so X = 2/40 = 0.05 m.' },
      ],
      check: 'The velocity amplitude is ΩX = 0.5 m/s, giving a damping force amplitude of 2 N.',
    },
    {
      kind: 'number',
      label: 'Initial free-response velocity',
      unit: 'mm/s',
      value: -7,
      abs: 0.0005,
      slips: [
        {
          value: 7,
          feedback: 'The total must start from rest, so the two velocity contributions have opposite signs.',
        },
      ],
      prompt:
        'A particular response in mm is 4 cos(2t) + 3.5 sin(2t) with t in seconds. What velocity must the homogeneous correction have at zero if the total motion starts from rest?',
      hint: 'Differentiate the entire specified response first.',
      solution: [
        {
          text: 'The cosine term has zero derivative at zero. The sine contributes +7 mm/s. The free correction must supply −7 mm/s.',
        },
      ],
      check: 'Adding the two initial derivatives gives the required zero speed.',
    },
    {
      kind: 'choice',
      prompt:
        'A mass on a linear spring with positive viscous damping is driven by a cosine force above its undamped natural frequency. How far does steady displacement lag the force?',
      hint: 'Locate the complex denominator using the signs of its real and imaginary parts.',
      options: [
        { text: 'Between 0 and π/2.', feedback: 'That would require positive k − mΩ².' },
        {
          text: 'Between π/2 and π.',
          feedback:
            'The real part is negative and the damping part positive. The denominator lies in quadrant two.',
        },
        {
          text: 'Exactly π radians.',
          feedback: 'A finite positive damping contribution prevents an exactly real negative denominator.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The response is the reciprocal of the dynamic stiffness times a positive real force amplitude. Its phase is the negative of the denominator angle, so the positive lag lies in quadrant two.',
        },
      ],
      check:
        'At the undamped natural frequency the lag is exactly π/2. At very high frequency it approaches π.',
    },
    {
      kind: 'number',
      label: 'Particular value',
      unit: '',
      value: 1 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 1,
          feedback:
            'One is the velocity y′(1). Integrate once more for displacement. With variation of parameters, include both u₁ and t u₂ before evaluating at one.',
        },
      ],
      prompt:
        'Use variation of parameters or two integrations to find y(1) for y″ = 2t, y(0) = y′(0) = 0. Round to three decimals.',
      hint: 'For the homogeneous basis 1 and t, the Wronskian is one. Equivalently integrate acceleration twice.',
      solution: [
        {
          text: 'Direct integration gives y′ = t² and y = t³/3. With variation of parameters, u₁′ = −2t² and u₂′ = 2t give the same sum −2t³/3 + t³.',
        },
        { text: 'At t = 1 the result is 1/3 ≈ 0.333.' },
      ],
      check: 'Acceleration at zero vanishes, which rules out any uncanceled quadratic term.',
    },
  ],
  assignment: {
    title: 'Specify a frequency sweep for a mount',
    brief:
      'A 1 kg mounted component has k = 100 N/m and c = 6 N·s/m. A test applies a 4 N force amplitude at each fixed angular frequency between 4 and 14 rad/s. Let transients decay at each setting. The steady displacement amplitude limit is 68 mm.',
    deliverables: [
      'Evaluate the response at the undamped natural frequency and decide whether that single point passes.',
      'Minimize the squared denominator over the full interval, including the endpoints. Report the actual worst frequency and amplitude.',
      'Apply the requirement and describe one change that would invalidate this sweep calculation.',
    ],
    review: [
      {
        text: 'The undamped frequency is 10 rad/s. At that frequency the displacement is 4/60 m ≈ 66.67 mm, inside the limit.',
      },
      {
        text: 'Let z = Ω². The squared denominator is (100 − z)² + 36z = (z − 82)² + 3276. The minimum lies at z = 82 in [16, 196]. At 4 and 14 rad/s the squared denominators are 7632 and 16272 in squared SI units, both greater than 3276.',
      },
      {
        text: 'At Ω = √82 ≈ 9.055 rad/s, amplitude is 4/√3276 m ≈ 69.886 mm. The full requirement fails. A drive force increasing with speed or a rapid sweep through transient states would need a different calculation.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 2.5 · Nonhomogeneous equations',
      url: 'https://www.jirka.org/diffyqs/html/sec_nonhom.html',
      lookFor:
        'Compare a coefficient-matching trial with variation of parameters for a general right-hand side.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 2.6 · Forced oscillations and resonance',
      url: 'https://www.jirka.org/diffyqs/html/forcedo_section.html',
      lookFor:
        'Relate the steady amplitude and lag to the natural frequency and the actual displacement peak.',
    },
  ],
} satisfies Week
