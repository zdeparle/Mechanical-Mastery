import figures from '../figures/diffeq/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Fourier coefficients and half-range expansions',

  question:
    'A cam applies a constant torque for half a turn and then releases. Which frequencies can drive a resonance, and what does a truncated Fourier series predict exactly at the release?',
  goals: [
    'Compute real Fourier coefficients with a consistent constant-term convention.',
    'Select a sine or cosine expansion on a finite interval using the intended extension and boundary conditions.',
    'Interpret mean-square error, endpoint behavior and overshoot near a jump.',
  ],
  needs: [
    'Integrate by parts and use the parity of elementary functions.',
    'Project onto an orthogonal basis with nonunit lengths.',
    'Distinguish ordinary frequency, angular frequency and a spatial wavenumber.',
  ],
  sections: [
    {
      title: 'Project one full period',
      steps: [
        {
          text: 'Choose a real signal f of period T and let ω₀ = 2π/T. In this convention the constant term is a₀/2. Each integer n ≥ 1 labels a harmonic at n times the fundamental frequency.',
          math: String.raw`f(t)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left[a_n\cos(n\omega_0 t)+b_n\sin(n\omega_0t)\right]`,
        },
        {
          text: 'Over any full period the sine and cosine functions of different frequencies are orthogonal. A nonconstant harmonic has squared length T/2 while the constant function has squared length T.',
        },
        {
          text: 'Integrate over any one period, denoted I. The factor two in the coefficients cancels the half attached to the constant term.',
          math: String.raw`a_n=\frac2T\int_I f(t)\cos(n\omega_0t)\,dt,\qquad b_n=\frac2T\int_I f(t)\sin(n\omega_0t)\,dt`,
        },
        {
          text: 'A signal even about the chosen origin has no sine terms. An odd signal has neither cosine terms nor a mean. A change of time origin can redistribute the sine and cosine coefficients at a given frequency while preserving their combined amplitude.',
        },
      ],
    },
    {
      title: 'Choose what happens beyond a physical interval',
      steps: [
        {
          text: 'A profile specified on 0 < x < L has no built-in period. An odd extension about zero followed by periodic repetition with period 2L yields a sine series. Every sine basis function vanishes at the endpoints.',
          math: String.raw`b_n=\frac{2}{L}\int_0^L f(x)\sin(n\pi x/L)\,dx\quad(n\ge1)`,
        },
        {
          text: 'An even extension yields the cosine series, with a₀/2 equal to the mean on [0, L]. Each basis function has zero slope at both endpoints. This is useful for insulated ends.',
          math: String.raw`a_n=\frac{2}{L}\int_0^L f(x)\cos(n\pi x/L)\,dx\quad(n\ge0)`,
        },
        {
          text: 'A mixed endpoint problem can require half-integer wavenumbers. Derive those modes from the boundary problem before projecting. A convenient periodic extension must respect the chosen spatial operator.',
        },
      ],
    },
    {
      title: 'Read a partial sum honestly',
      steps: [
        {
          text: 'For a piecewise smooth periodic signal, the Fourier series converges at a jump to the average of the two one-sided limits. At an endpoint of one period, take the other side from the periodic extension.',
        },
        {
          text: 'Near a jump a finite sum exhibits the Gibbs phenomenon. As more harmonics are kept, the oscillatory overshoot concentrates near the jump but its largest relative height need not approach zero. Pointwise recovery away from the jump and uniform recovery across the jump are different claims.',
        },
        {
          text: 'Let S_N denote the projection onto the mean and first N harmonics. Orthogonality gives the captured mean square. Angle brackets denote averaging over one period.',
          math: String.raw`\langle S_N^2\rangle=(a_0/2)^2+\tfrac12\sum_{n=1}^N(a_n^2+b_n^2)`,
        },
        {
          text: 'The omitted part f − S_N is orthogonal to every retained mode. In the square of f = S_N + (f − S_N), the mean cross term therefore vanishes. The mean squared error equals the original mean square minus the captured amount. A small root-mean-square error may coexist with large local error near a switch. Match the measure of accuracy to the physical decision.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A reversing force with no mean',
      prompt:
        'A 2π-periodic signal of dimensionless phase θ equals +5 N for 0 < θ < π and −5 N for −π < θ < 0. Find its nonzero coefficients.',
      steps: [
        {
          text: 'The signal is odd, leaving only sine terms. The product with a sine is even. Double the positive half integral.',
          math: String.raw`b_n=\frac{10}{\pi}\int_0^\pi\sin(n\theta)\,d\theta=\frac{10[1-(-1)^n]}{n\pi}\ \mathrm{N}`,
        },
        {
          text: 'Only odd indices remain. The fundamental amplitude is 20/π ≈ 6.366 N. A single harmonic can exceed the plateau because the other harmonics help flatten the sum.',
        },
      ],
      check: 'At θ = 0 each sine vanishes and the midpoint of the two levels is zero.',
    },
    {
      title: 'An initial string profile',
      prompt:
        'A string on 0 ≤ x ≤ 1 has the dimensionless profile f = x(1 − x) with both ends held at zero. Obtain the sine coefficients.',
      steps: [
        {
          text: 'Let k = nπ. The first integration by parts has zero boundary term because f vanishes at both ends. What remains is (2/k) times the integral of (1 − 2x) cos(kx).',
        },
        {
          text: 'Integrate by parts again. The endpoint sine terms vanish. The remaining integral is elementary.',
          math: String.raw`b_n=\frac4{k^2}\int_0^1\sin(kx)\,dx=\frac{4[1-(-1)^n]}{(n\pi)^3}`,
        },
        {
          text: 'The profile is symmetric about its midpoint. Even-indexed sine modes are antisymmetric there and receive zero coefficient.',
        },
      ],
      check:
        'The first term predicts 8/π³ ≈ 0.258 at the midpoint, close to the exact 0.25. The third harmonic corrects downward.',
    },
    {
      title: 'An even extension with a nonzero mean',
      prompt:
        'Find the half-range cosine series coefficients for f(x) = x on 0 < x < 1. State the endpoint values of its even periodic extension.',
      steps: [
        {
          text: 'The mean is 1/2, so a₀ = 1. Integrate x cos(nπx) by parts. The sine endpoint terms vanish.',
        },
        {
          text: 'The resulting coefficients vanish for even n. For odd n they are −4/(nπ)².',
          math: String.raw`a_n=\frac{2[(-1)^n-1]}{(n\pi)^2}\quad(n\ge1)`,
        },
        {
          text: 'Choose endpoint values by continuity. The even periodic extension rises from zero at x = 0 to one at x = 1 and then decreases. Those are also the Fourier limits. The integrals alone cannot determine values assigned at isolated points.',
        },
      ],
      check:
        'Every finite cosine sum has zero endpoint derivative. The extended ramp has corners there, so convergence of values cannot justify differentiating the series at those corners.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Mean force',
      unit: 'N',
      value: 3,
      abs: 0.0005,
      slips: [{ value: 6, feedback: 'That is a₀ under the half-constant convention. The mean is a₀/2.' }],
      prompt:
        'A periodic force equals 12 N for one quarter of each cycle and zero otherwise. Find the mean force.',
      hint: 'Integrate one period, then divide by the period length.',
      solution: [
        { text: 'A quarter period contributes 12T/4 N·s when T is in seconds. Dividing by T gives 3 N.' },
      ],
      check: 'The mean times the period equals the impulse of one cycle.',
    },
    {
      kind: 'choice',
      prompt:
        'A uniform rod on [0, L] is insulated at both ends. Which family both satisfies the zero-slope conditions mode by mode and spans general smooth insulated profiles with arbitrary mean?',
      hint: 'Differentiate each proposed mode with respect to position.',
      options: [
        {
          text: 'A constant and cos(nπx/L), n ≥ 1.',
          feedback: 'The derivative contains sin(nπx/L), zero at both ends. The constant carries the mean.',
        },
        {
          text: 'The sines sin(nπx/L), n ≥ 1.',
          feedback: 'These modes prescribe endpoint values rather than endpoint derivatives.',
        },
        {
          text: 'The cosines cos(nπx/L) for odd n.',
          feedback: 'That set cannot represent an arbitrary mean or all zero-slope profiles.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Zero flux gives zero slope when conductivity is positive. The Neumann eigenfunctions include cosine modes and the constant zero mode.',
        },
      ],
      check: 'A uniform nonzero initial temperature must be representable by the chosen basis.',
    },
    {
      kind: 'number',
      label: 'Limit at the jump',
      unit: 'N',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 6,
          feedback: 'That is the right limit only. Include the left limit when evaluating the series.',
        },
      ],
      prompt:
        'A piecewise smooth periodic force jumps from −2 N to +6 N. What value does its Fourier series approach at that jump?',
      hint: 'Average the two one-sided limits with signs intact.',
      solution: [
        {
          text: 'The midpoint is (−2 + 6)/2 = 2 N. Assigning a different isolated value to the source signal would leave the coefficients unchanged.',
        },
      ],
      check: 'The midpoint lies 4 N from each plateau.',
    },
    {
      kind: 'number',
      label: 'Root mean square',
      unit: 'N',
      value: Math.sqrt(21.5),
      abs: 0.00055,
      slips: [
        {
          value: Math.sqrt(34),
          feedback:
            'The squared sine and cosine each have average one half. The constant has average square equal to its full square.',
        },
      ],
      prompt:
        'A force is 3 + 4 cos θ + 3 sin(2θ) N, where phase θ advances uniformly through 2π each cycle. Find its time root-mean-square value over one cycle to three decimals.',
      hint: 'The cross products have zero mean over one full cycle.',
      solution: [
        { text: 'Mean square is 3² + (4² + 3²)/2 = 21.5 N². Taking the square root gives about 4.637 N.' },
      ],
      check:
        'The RMS magnitude exceeds the absolute mean of 3 N because the oscillating terms contribute 12.5 N² to the mean square. Mechanical energy would require information about the motion as well.',
    },
    {
      kind: 'choice',
      prompt:
        'A discontinuous periodic command is reconstructed by adding more unfiltered Fourier harmonics. Which observation is consistent with Gibbs behavior?',
      hint: 'Separate the width of the affected region from its maximum overshoot.',
      options: [
        {
          text: 'Each finite sum recovers the jump exactly.',
          feedback: 'Finite trigonometric sums are continuous.',
        },
        {
          text: 'Overshoot persists in a narrowing region.',
          feedback: 'A shrinking oscillatory region is consistent with persistent maximum overshoot.',
        },
        {
          text: 'The largest local error tends to zero.',
          feedback: 'Uniform convergence of continuous functions to a discontinuous limit is impossible.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Increasing the harmonic count improves resolution away from the jump and compresses the region of ringing. It need not remove the largest local overshoot.',
        },
      ],
      check: 'A cycle-average error can keep decreasing even if the peak local error remains large.',
    },
  ],
  assignment: {
    title: 'Report the forcing spectrum of a cam',
    brief:
      'A cam turns at constant 600 rpm. In each revolution its prescribed torque on the shaft is +6 N·m from phase 0 to π and zero from π to 2π. Treat changes as ideal steps. A separate torsional model has a lightly damped natural frequency of 30 Hz.',
    deliverables: [
      'Derive the mean and first three nonzero harmonic torque amplitudes and their physical frequencies.',
      'Find the exact RMS torque and the RMS error from keeping just the mean and fundamental.',
      'Identify the harmonic to investigate near resonance, state the series value at release and explain why the torque spectrum alone cannot predict shaft motion.',
    ],
    review: [
      {
        text: 'The rotation frequency is 10 Hz. Subtracting the mean 3 N·m leaves an odd square wave of amplitude 3 N·m. Its nonzero coefficients are 12/(nπ) N·m at odd n. The first three amplitudes are 12/π, 4/π and 12/(5π) N·m at 10, 30 and 50 Hz, respectively. The second and fourth harmonics vanish.',
      },
      {
        text: 'The torque mean square is 18 (N·m)², so RMS torque is √18 ≈ 4.243 N·m. Keeping the mean and fundamental captures 9 + 72/π². The RMS error is √(9 − 72/π²) ≈ 1.306 N·m.',
      },
      {
        text: 'The third harmonic lies at 30 Hz and has amplitude 4/π N·m. At release θ = π. Each sine vanishes there, so every finite sum that retains the mean already gives 3 N·m, also the midpoint limit. Near release the oscillations can remain large. Shaft displacement requires a transfer function or equivalent inertia, damping, stiffness and output definition.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.2 · The trigonometric series',
      url: 'https://www.jirka.org/diffyqs/html/ts_section.html',
      lookFor:
        'Derive coefficient factors for the constant, cosine and sine functions from their squared lengths.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.4 · Sine and cosine series',
      url: 'https://www.jirka.org/diffyqs/html/sec_scs.html',
      lookFor: 'Compare the odd and even extensions of the same interval data.',
    },
    {
      title: 'MIT ES.1803 · Gibbs’ phenomenon',
      url: 'https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_gibbs_phenom.pdf#page=2',
      lookFor:
        'Examine why improved approximation away from a discontinuity can coexist with persistent local overshoot.',
    },
  ],
} satisfies Week
