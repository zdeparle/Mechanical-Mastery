import figures from '../figures/diffeq/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Second-order systems and free vibration',

  question:
    'A suspended stage passes its rest position after release. Was it underdamped, or could a nonoscillatory stage also cross equilibrium once?',
  goals: [
    'Translate displacement, speed and a force balance into a second-order initial value problem.',
    'Construct the independent real solutions for distinct, repeated and complex characteristic roots.',
    'Classify viscous damping and determine what a measured crossing can actually establish.',
  ],
  needs: [
    'Differentiate exponentials multiplied by polynomials or sinusoids.',
    'Solve a quadratic with complex roots and use Euler’s identity.',
    'Resolve forces along a signed displacement axis.',
  ],
  sections: [
    {
      title: 'Measure from the correct equilibrium',
      steps: [
        {
          text: 'Let x describe a small translation of a mass m about its static equilibrium. The spring force increment is −kx and the viscous force is −cx′. For a vertical spring the equilibrium extension has already accounted for the constant weight.',
        },
        {
          text: 'With no additional forcing, Newton’s law gives the free vibration equation. Specify both position and velocity at one time. A finite slope alone leaves the initial displacement undetermined.',
          math: String.raw`mx''+cx'+kx=0,\quad x(0)=x_0,\quad x'(0)=v_0`,
        },
        {
          text: 'Assume m > 0, k > 0 and c ≥ 0. Define an undamped natural angular frequency and a dimensionless damping ratio.',
          math: String.raw`\omega_n=\sqrt{k/m},\qquad \zeta=\frac{c}{2\sqrt{km}},\qquad \alpha=\frac{c}{2m}=\zeta\omega_n`,
        },
        {
          text: 'An energy check follows by multiplying the equation by velocity. With c > 0, energy falls whenever the stage moves. At an isolated turning point the instantaneous power is zero. With c = 0, the energy stays constant throughout the motion.',
          math: String.raw`\frac{d}{dt}\left(\tfrac12 m(x')^2+\tfrac12 kx^2\right)=-c(x')^2`,
        },
      ],
    },
    {
      title: 'Build a basis from the characteristic equation',
      steps: [
        {
          text: 'For constant coefficients substitute exp(rt). Since the exponential never vanishes, its factor must be zero.',
          math: String.raw`mr^2+cr+k=0,\qquad r=-\alpha\pm\sqrt{\alpha^2-\omega_n^2}`,
        },
        {
          text: 'Two different real roots give two independent exponentials. The free solution is a linear combination. For the physical assumptions above, ζ > 1 gives two negative real roots and overdamping.',
        },
        {
          text: 'At ζ = 1 the two roots coincide at −α. Substituting x = u exp(−αt) cancels the terms involving u and u′, leaving u″ = 0. The second solution acquires a factor of t.',
          math: String.raw`x=(A+Bt)e^{-\alpha t}`,
        },
        {
          text: 'For 0 ≤ ζ < 1 the roots are −α ± iωd. The real and imaginary parts of a complex solution supply the two real basis functions.',
          math: String.raw`\omega_d=\sqrt{\omega_n^2-\alpha^2},\quad x=e^{-\alpha t}(A\cos\omega_dt+B\sin\omega_dt)`,
        },
      ],
    },
    {
      title: 'Fit the two initial conditions',
      steps: [
        {
          text: 'For any pair of candidate solutions y₁ and y₂, the initial data give a two-by-two system. Its determinant is the Wronskian at the starting time.',
          math: String.raw`W(t)=y_1(t)y_2'(t)-y_2(t)y_1'(t)`,
        },
        {
          text: 'A nonzero Wronskian there means a unique pair of coefficients for every initial state. Linear superposition keeps the combination a solution. For a regular second-order homogeneous linear equation with continuous coefficients this pair spans the solution space.',
        },
        {
          text: 'For the underdamped form, differentiation gives x′(0) = −αA + ωdB. Thus the sine coefficient includes an initial displacement contribution even when the stage is released from rest.',
        },
        {
          text: 'Sufficient initial velocity toward equilibrium can produce a single crossing even with critical or heavy damping. For distinct real roots, divide the response by its slower exponential. A constant plus a single decaying exponential has at most one zero unless the motion vanishes identically. The repeated-root case reduces to a straight line. Repeated sign changes in a truly free constant-coefficient response provide stronger evidence of complex roots.',
        },
      ],
    },
    {title:'Read decay from alternating extrema',steps:[
      {text:'A freely decaying mode has consecutive displacement extrema +9 mm and −3 mm, separated by 0.40 s. Assume an underdamped linear system with fixed coefficients. How do these readings determine the exponential decay rate?'},
      {text:'The response is an exponential times a sinusoid. Its derivative has the same form with a different phase. Successive zeros of the derivative are half a damped period apart. In that time the displacement sinusoid reverses sign, while the exponential shrinks.',
        math:'\\Delta t=\\frac{\\pi}{\\omega_d},\\qquad x(t+\\Delta t)=-e^{-\\alpha\\Delta t}x(t)'},
      {text:'Use the ratio of magnitudes. No estimate of the phase at the first peak is needed.',
        math:'\\alpha=\\frac{\\ln(9/3)}{0.40}=2.747\\,\\mathrm{s^{-1}},\\qquad\\omega_d=\\frac{\\pi}{0.40}=7.854\\,\\mathrm{rad/s}'},
      {text:'The next extremum should be +1 mm. Comparing the two positive peaks would use twice the elapsed time and a magnitude ratio of nine, giving the same decay rate. A drifting equilibrium or unresolved second mode can spoil the comparison.'}
    ]},
  ],
  worked: [
    {
      title: 'A release from rest',
      prompt:
        'A 2 kg stage has k = 50 N/m and c = 12 N·s/m. Release it at x₀ = 10 mm with v₀ = 0. Find x(t) in mm, using seconds.',
      steps: [
        {
          text: 'The undamped angular frequency is 5 rad/s. The decay rate is 3 s⁻¹, so ζ = 0.6 and ωd = 4 rad/s.',
        },
        {
          text: 'The displacement fixes A = 10 mm. The velocity equation −3·10 + 4B = 0 gives B = 7.5 mm.',
          math: String.raw`x(t)=e^{-3t}\,[10\cos(4t)+7.5\sin(4t)]\ \mathrm{mm}`,
        },
        {
          text: 'The damped period is 2π/4 ≈ 1.571 s. The exponential multiplies a sinusoid with amplitude √(10² + 7.5²) = 12.5 mm.',
        },
      ],
      check:
        'Initial acceleration is −(50/2)·10 = −250 mm/s². Both the equation and the differentiated response initially accelerate the stage back toward zero.',
    },
    {
      title: 'A critical crossing',
      prompt:
        'In numerical SI units x″ + 4x′ + 4x = 0, x(0) = 0.03 m and x′(0) = −0.10 m/s. Does the mass cross zero?',
      steps: [
        {
          text: 'The repeated root is −2 s⁻¹. Write x = (A + Bt) exp(−2t). The data give A = 0.03 and B − 2A = −0.10, so B = −0.04.',
        },
        {
          text: 'The exponential stays positive. The linear factor vanishes once, at t = 0.03/0.04 = 0.75 s. The displacement then remains negative and approaches zero.',
        },
      ],
      check:
        'A release from rest at the same displacement would give B = 0.06, leaving the linear factor positive for all forward times.',
    },
    {
      title: 'A slow return hidden by a fast start',
      prompt:
        'A normalized state obeys x″ + 6x′ + 5x = 0. At zero it has displacement 3 and velocity 1. Identify the dominant late-time term.',
      steps: [
        {
          text: 'The roots are −1 and −5. Let the corresponding coefficients be A and B. Then A + B = 3 and −A − 5B = 1.',
        },
        {
          text: 'Subtract the equations after reversing the sign of the second to get B = −1 and A = 4. The solution is 4 exp(−t) − exp(−5t). The first term dominates late in the return.',
        },
      ],
      check:
        'At t = 0 the derivative is −4 + 5 = 1. Both exponentials decay even though displacement initially increases.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Critical damping coefficient',
      unit: 'N·s/m',
      value: 24,
      abs: 0.0005,
      slips: [{ value: 12, feedback: 'The repeated-root condition uses twice the square root of km.' }],
      prompt:
        'A 3 kg mass is attached to a 48 N/m spring. Find the nonnegative viscous damping coefficient that gives a repeated characteristic root.',
      hint: 'Set the discriminant of mr² + cr + k to zero.',
      solution: [
        {
          text: 'Critical damping requires c² = 4mk = 576 in squared SI units. The nonnegative root is 24 N·s/m.',
        },
      ],
      check:
        'The roots then coincide at −c/(2m) = −4 s⁻¹, equal to the negative natural angular frequency in numerical SI units.',
    },
    {
      kind: 'choice',
      prompt:
        'Two functions exp(−3t) and 5 exp(−3t) both solve a homogeneous second-order equation. Can their combination match arbitrary initial displacement and velocity?',
      hint: 'Check the determinant of their initial values and derivatives.',
      options: [
        {
          text: 'Yes, two solutions provide two coefficients.',
          feedback: 'Two coefficients do not guarantee two independent directions.',
        },
        {
          text: 'No, displacement fixes initial velocity.',
          feedback: 'The columns of the initial-data matrix are proportional.',
        },
        {
          text: 'Only when both coefficients are equal.',
          feedback: 'That would add another restriction without changing the dependence.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Every combination is a constant multiple of exp(−3t). The Wronskian vanishes. A second independent solution is needed to fit arbitrary data.',
        },
      ],
      check: 'Initial displacement zero and initial velocity one are impossible with this pair.',
    },
    {
      kind: 'number',
      label: 'Damped angular frequency',
      unit: 'rad/s',
      value: 12,
      abs: 0.0005,
      slips: [
        {
          value: 13,
          feedback: 'That is the undamped value. Subtract the squared decay rate inside the square root.',
        },
      ],
      prompt:
        'A translation follows x″ + 10x′ + 169x = 0 with time in seconds. Find its damped angular frequency.',
      hint: 'The decay rate is half the coefficient of x′ in this normalized equation.',
      solution: [
        {
          text: 'The undamped angular frequency is 13 rad/s and α = 5 s⁻¹. Thus ωd = √(169 − 25) = 12 rad/s.',
        },
      ],
      check: 'The complex roots −5 ± 12i sum to −10 and have product 169 in consistent time units.',
    },
    {
      kind: 'choice',
      prompt:
        'A vertical spring extends 20 mm under a mass at rest. A technician measures motion from this resting position. How should constant gravity enter the linear incremental equation?',
      hint: 'Subtract the force balance at rest from the force balance at a displaced position.',
      options: [
        {
          text: 'It cancels against the static part of the spring force.',
          feedback: 'Only changes in spring and damper forces remain in the free incremental equation.',
        },
        {
          text: 'Add the weight to the incremental restoring force each time.',
          feedback: 'That counts the constant offset twice.',
        },
        {
          text: 'Increase the damping coefficient by the weight.',
          feedback: 'Force and viscous coefficient have different dimensions.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'For downward positive motion, the spring force magnitude is k times the sum of the static extension and x. At rest the static part equals the weight. Their difference leaves −kx.',
        },
      ],
      check: 'At x = 0 with zero speed, the incremental acceleration must be zero.',
    },
    {
      kind: 'number',
      label: 'Coefficient B',
      unit: 'mm/s',
      value: 14,
      abs: 0.0005,
      slips: [{ value: -6, feedback: 'Differentiate both the linear factor and the exponential at zero.' }],
      prompt:
        'A critically damped position in mm is x = (A + Bt) exp(−4t) with t in seconds. Initial position is 5 mm and signed velocity is −6 mm/s. Find the signed coefficient B.',
      hint: 'Write the initial velocity as B − 4A.',
      solution: [{ text: 'From the initial position A = 5 mm. Apply the product rule before setting t = 0. The velocity there is B − 4A, so in mm/s the balance is B − 20 = −6. Hence B = 14 mm/s.' }],
      check: 'At zero, the envelope term contributes −20 mm/s and the prefactor contributes +14 mm/s.',
    },
  ],
  assignment: {
    title: 'Identify a damping coefficient from successive peaks',
    brief:
      'A 0.50 kg instrument package rings freely after a small displacement. Two consecutive positive maxima are 8 mm and 4 mm, exactly 0.50 s apart. Assume a linear spring and viscous damper with fixed coefficients. Use the first peak as t = 0.',
    deliverables: [
      'Determine ωd, α, the undamped angular frequency, c and k. Derive how the peak ratio enters.',
      'Write the response from the first peak, including the sine coefficient required by zero velocity. Predict the next positive peak.',
      'Give one observation that would challenge the constant-coefficient interpretation and explain why.',
    ],
    review: [
      {
        text: 'At each maximum the velocity vanishes. One damped period later both trigonometric factors repeat, so the velocity is again zero and the displacement has been multiplied by exp(−αT). Consecutive positive peaks give T = 0.50 s and exp(−0.5α) = 4/8. Thus α = 2 ln 2 ≈ 1.386 s⁻¹ and ωd = 4π rad/s.',
      },
      {
        text: 'The undamped angular frequency is √(ωd² + α²) ≈ 12.643 rad/s. Then c = 2mα ≈ 1.386 N·s/m and k = m(ωd² + α²) ≈ 79.918 N/m.',
      },
      {
        text: 'Use x = exp(−αt)[8 cos(4πt) + (8α/4π) sin(4πt)] mm. The next positive peak after the two given occurs at 1 s with amplitude 2 mm.',
      },
      {
        text: 'A systematic change in period or in successive positive peak ratios at comparable noise levels would challenge this model. Check for external forcing and amplitude-dependent stiffness or friction.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 2.1 · Second-order linear ODEs',
      url: 'https://www.jirka.org/diffyqs/html/solinear_section.html',
      lookFor: 'Explain why an initial-value matrix for two independent solutions is invertible.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 2.2 · Constant-coefficient second-order linear ODEs',
      url: 'https://www.jirka.org/diffyqs/html/sec_ccsol.html',
      lookFor: 'Match the three types of characteristic roots to independent real basis functions.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 2.4 · Mechanical vibrations',
      url: 'https://www.jirka.org/diffyqs/html/sec_mv.html',
      lookFor: 'Trace damping, angular frequency and initial conditions into a mechanical response.',
    },
  ],
} satisfies Week
