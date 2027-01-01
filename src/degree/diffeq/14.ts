import figures from '../figures/diffeq/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Traveling waves, standing waves and initial velocity',

  question:
    'A data logger watches the midpoint of a taut cable after release. Could the trace show a single frequency while the cable carries energy in two different modes?',
  goals: [
    'Derive the small-slope wave equation and distinguish wave speed from material velocity.',
    'Recover a fixed-string motion from independent initial displacement and velocity profiles.',
    'Use characteristic travel, boundary reflection and an energy balance to check what a sensor can observe.',
  ],
  needs: [
    'Balance transverse components of tension on a short segment.',
    'Expand a profile in an orthogonal sine basis.',
    'Differentiate functions of x ± ct and integrate a piecewise initial velocity.',
  ],
  sections: [
    {
      title: 'Model the transverse motion of an ideal string',
      steps: [
        {
          text: 'Take a flexible string with constant tension T, mass per length μ and transverse displacement u(x, t). Assume small slopes, negligible bending stiffness, no drag and no external transverse force. To first order, the vertical component of the tension along increasing x is T uₓ.',
        },
        {
          text: 'The net transverse force on a short segment is the difference of those endpoint components. Its mass is μ times the segment length. Dividing by length and taking the limit gives',
          math: String.raw`\mu u_{tt}=T u_{xx},\qquad c=\sqrt{T/\mu}`,
        },
        {
          text: 'The wave speed c has units m/s along the reference string. The material’s transverse velocity uₜ also has velocity units, but its size depends on amplitude. For release from rest, doubling a small initial displacement doubles the response and leaves c unchanged. With a nonzero initial velocity, both initial profiles must be doubled to scale the entire motion by two.',
        },
        {
          text: 'Because the equation is second order in time, specify u(x, 0) = f(x) and uₜ(x, 0) = g(x). Fixed endpoints require zero displacement throughout the motion. For a smooth compatible release, the endpoint velocities are also zero.',
        },
      ],
    },
    {
      title: 'Calculate which parts of the initial record can arrive',
      steps: [
        {
          text: 'On an infinite string, F(x − ct) moves to the right because a fixed value of its argument requires x to increase at rate c. G(x + ct) moves left. Both solve the wave equation.',
        },
        {
          text: 'At time zero, F + G = f and c(G′ − F′) = g. Integrate the latter from x − ct to x + ct. Half the difference of G − F at these endpoints, added to the average of the two f values, leaves F(x − ct) + G(x + ct). This gives d’Alembert’s formula.',
          math: String.raw`u(x,t)=\frac{f(x-ct)+f(x+ct)}2+\frac1{2c}\int_{x-ct}^{x+ct}g(\xi)\,d\xi`,
        },
        {
          text: 'The two arguments and the interval between them identify the domain of dependence. A disturbance outside it cannot yet affect the reading. Unlike diffusion, the ideal wave model has finite propagation speed.',
        },
        {
          text: 'To enforce a fixed endpoint, extend the data oddly across it. Opposite signs cancel displacement at the boundary and produce an inverted reflection. An even extension corresponds to zero slope and reflection without inversion. For two fixed ends, repeat the odd extension with period 2L.',
        },
      ],
    },
    {
      title: 'Recover the same motion as standing modes',
      steps: [
        {
          text: 'On a length L with fixed ends, separate variables. The spatial frequencies are kₙ = nπ/L. Their temporal equations are oscillators with ωₙ = ckₙ.',
        },
        {
          text: 'Let aₙ and gₙ be the ordinary sine-series coefficients of initial displacement and velocity. To turn an initial speed into a sine displacement coefficient, divide by angular frequency.',
          math: String.raw`u(x,t)=\sum_{n\ge1}\left[a_n\cos(\omega_n t)+\frac{g_n}{\omega_n}\sin(\omega_nt)\right]\sin(k_nx)`,
        },
        {
          text: 'A sensor at a zero of one spatial factor records none of that mode in its local displacement. The ideal string can still store kinetic and elastic energy in that mode.',
        },
        {
          text: 'Multiply the wave equation by uₜ and integrate by parts. Fixed ends have no boundary power because their velocity is zero. The total energy below stays constant.',
          math: String.raw`E=\frac12\int_0^L\left(\mu u_t^2+T u_x^2\right)\,dx,\qquad \dot E=[T u_x u_t]_0^L`,
        },
      ],
    },
    {title:'Account for energy when a mode starts in motion',steps:[
      {text:'Write one fixed-end mode as u = q(t) sin(kx), with k = nπ/L for a positive integer n and ω = ck. At release let q = A and q′ = V. The velocity profile is V sin(kx) while the slope is kA cos(kx).'},
      {text:'The squared sine and squared cosine each integrate to L/2. In the elastic term use Tk² = μω². Keeping both halves of the energy gives',
        math:'E_n=\\frac{\\mu L}{4}\\left(V^2+\\omega^2 A^2\\right)'},
      {text:'Take L = 0.80 m, tension 40 N and linear density 0.025 kg/m. For n = 2 the wave speed is 40 m/s and ω = 100π rad/s. At release take A = 0.003 m and V = 0.40π m/s.'},
      {text:'The speed contribution V/ω is 0.004 m. The modal displacement amplitude is 0.005 m. Using this amplitude at a turning point gives the same energy as the mixed release.',
        math:'E_2=\\frac{(0.025)(0.80)}4(100\\pi)^2(0.005)^2\\approx0.01234\\,\\mathrm J'},
      {text:'At the midpoint the second mode has zero displacement at every instant. Its initial slope there is nonzero. For several modes, cross terms disappear from the full-span energy integral by orthogonality even though they can matter locally.'}
    ]},
  ],
  worked: [
    {
      title: 'A pulse splits in two',
      prompt:
        'An effectively infinite string has c = 4 m/s. Initial displacement is a triangular bump f(x) = 6 max(1 − |x|, 0) mm with x in meters. Initial velocity is zero. Find the displacement at x = 2 m, t = 0.5 s.',
      steps: [
        {
          text: 'The two initial positions that contribute are 2 − 4·0.5 = 0 m and 2 + 4·0.5 = 4 m. Their original displacements are 6 and 0 mm.',
        },
        {
          text: 'Take their average because the velocity integral vanishes. The observation is 3 mm. The other half-amplitude pulse has traveled left.',
        },
      ],
      check:
        'At the original center the two arguments are now −2 and 2 m. Both lie outside the initial bump, so the center has returned to zero.',
    },
    {
      title: 'A kick with no initial deflection',
      prompt:
        'An infinite string with c = 5 m/s starts flat. Its initial velocity is 0.2 m/s on −1 < x < 1 m and zero elsewhere. Find u(0, 0.1 s) and u(0, 0.4 s).',
      steps: [
        {
          text: 'At 0.1 s, the domain of dependence is [−0.5, 0.5] m. Integrating 0.2 m/s over 1 m and dividing by 2c gives 0.020 m.',
        },
        {
          text: 'At 0.4 s, the interval is [−2, 2] m. The nonzero part has width 2 m, giving 0.040 m. Larger intervals collect no additional initial velocity.',
        },
      ],
      check:
        'The initial growth at the origin is linear with slope 0.2 m/s until the edges of the velocity patch reach it.',
    },
    {
      title: 'Fit a standing mode from a velocity field',
      prompt:
        'A fixed string has L = 2 m and c = 20 m/s. Its initial displacement is zero and g(x) = 0.3 sin(πx/L) m/s. Find the midpoint amplitude and first positive peak time.',
      steps: [
        {
          text: 'Only the fundamental is present. Its angular frequency is cπ/L = 10π rad/s. The displacement coefficient is 0.3/(10π) m, about 9.549 mm.',
        },
        {
          text: 'At the midpoint the spatial factor is one. The temporal sine reaches its first maximum at 10πt = π/2, or t = 0.05 s.',
        },
      ],
      check:
        'The initial derivative of the midpoint displacement is 0.3 m/s. At the peak, all the energy in this mode is stored in string slope.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Wave speed',
      unit: 'm/s',
      value: 40,
      abs: 0.0005,
      slips: [
        { value: 1600, feedback: 'Tension divided by linear density has dimensions of squared speed.' },
      ],
      prompt:
        'An ideal string carries 80 N of tension and has mass per length 0.05 kg/m. Find the transverse wave propagation speed.',
      hint: 'Take the positive square root of tension divided by linear density.',
      solution: [{ text: 'The quotient is 80/0.05 = 1600 m²/s². Its square root is 40 m/s.' }],
      check: 'Increasing tension by a factor of four at the same linear density would double the speed.',
    },
    {
      kind: 'choice',
      prompt:
        'A right-moving wave reaches a perfectly fixed endpoint. Which reflected displacement enforces the boundary condition?',
      hint: 'The incident and reflected values must sum to zero right at the end.',
      options: [
        {
          text: 'A left-moving wave with opposite displacement sign.',
          feedback: 'The inverted return cancels incident displacement at the fixed point.',
        },
        {
          text: 'A left-moving wave with the same displacement sign.',
          feedback: 'That combination can cancel the spatial derivative at a free end.',
        },
        {
          text: 'No reflection.',
          feedback: 'The incident displacement generally does not vanish by itself at the endpoint.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'An odd extension across the endpoint generates an oppositely signed returning waveform. Their sum vanishes at the boundary for every t.',
        },
      ],
      check: 'A fixed end can exert force but does no mechanical work because its velocity is zero.',
    },
    {
      kind: 'number',unitWords:'v1',
      label: 'Frequency',
      unit: 'Hz',
      value: 75,
      abs: 0.0005,
      slips: [{ value: 150, feedback: 'Three half-wavelengths fit the length. Include the factor of two.' }],
      prompt:
        'A different string spans 0.90 m between fixed ends. A pulse travels along it at 45 m/s. Find the third natural frequency in hertz.',
      hint: 'Use three half-wavelengths over the string length.',
      solution: [{ text: 'The third frequency is 3c/(2L) = 135/1.80 = 75 Hz.' }],
      check: 'The fundamental is 25 Hz. The third harmonic has three times that frequency.',
    },
    {
      kind: 'number',
      label: 'Maximum displacement',
      unit: 'mm',
      value: 4,
      abs: 0.0005,
      slips: [{ value: 80, feedback: 'That number is a speed in mm/s. Divide by the angular frequency.' }],
      prompt:
        'At an antinode of one pure mode, initial displacement is zero and initial velocity is +80 mm/s. The angular frequency is 20 rad/s. What is the displacement amplitude?',
      hint: 'Differentiate A sin(ωt) at zero.',
      solution: [{ text: 'Initial velocity equals Aω, so the amplitude is 80/20 = 4 mm.' }],
      check: 'The mode’s speed is largest at zero displacement and vanishes at either displacement extreme.',
    },
    {
      kind: 'choice',
      prompt:
        'An ideal fixed string has only its first and second spatial modes excited. Which displacement sensor can observe both modes separately over time?',
      hint: 'Evaluate sin(πx/L) and sin(2πx/L) at each location.',
      options: [
        { text: 'At x = 0.', feedback: 'Every fixed-end mode is zero there.' },
        { text: 'At x = L/2.', feedback: 'The second mode has a node at the midpoint.' },
        {
          text: 'At x = L/4.',
          feedback:
            'The two spatial factors are √2/2 and 1. The distinct frequencies can both appear with adequate sampling.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The quarter-length position has nonzero sensitivity to both modes. The time record must also be long enough and sampled fast enough to distinguish their frequencies.',
        },
      ],
      check:
        'A missing spectral line at a known node gives little information about the global mode amplitude.',
    },
  ],
  assignment: {
    title: 'Design a two-position cable check',
    brief:
      'A 1.5 m cable is fixed at both ends. Model it as an ideal string of tension 72 N and linear density 0.02 kg/m. It is released from rest with initial displacement 4 sin(πx/L) + 2 sin(2πx/L) mm. Treat slopes as small. Displacement probes can be placed at L/2 and L/4.',
    deliverables: [
      'Write the complete two-mode motion and both expected probe signals.',
      'Find the two initial modal energies in joules. Explain why equal or unequal amplitude alone cannot rank modal energies.',
      'Predict both readings at t = 0.0125 s. Recommend which probe would reveal a missing second mode.',
    ],
    review: [
      {
        text: 'Wave speed is 60 m/s. Multiply the two initial terms by cos(40πt) and cos(80πt). In mm the midpoint sees 4 cos(40πt). The quarter point sees 2√2 cos(40πt) + 2 cos(80πt).',
      },
      {
        text: 'At release the kinetic energy vanishes. For amplitude Aₙ in meters, the initial slope is (nπ/L)Aₙ cos(nπx/L). The integral of the squared cosine over the cable is L/2. Multiplying the integrated squared slope by T/2 gives modal energy T n²π² Aₙ²/(4L). Both equal about 0.001895 J because doubling the wavenumber compensates for halving amplitude. The slope cross term integrates to zero.',
      },
      {
        text: 'At 0.0125 s the temporal factors are 0 and −1. The midpoint reads zero while the quarter point reads −2 mm. The latter distinguishes this motion from a pure fundamental. Adequate timing and resolution remain necessary.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.7 · One-dimensional wave equation',
      url: 'https://www.jirka.org/diffyqs/html/we_section.html',
      lookFor: 'Recover the two sets of modal coefficients from initial position and velocity.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.8 · D’Alembert solution of the wave equation',
      url: 'https://www.jirka.org/diffyqs/html/dalemb_section.html',
      lookFor:
        'Use characteristic travel to find the part of the initial data contributing to an observation.',
    },
  ],
} satisfies Week
