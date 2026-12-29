import figures from '../figures/controls/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Frequency response, margins and Nyquist stability',

  question:
    'A control loop tolerates a substantial gain increase in its nominal model. Can a much smaller change in sensor delay still drive the response toward oscillation?',
  goals: [
    'Evaluate a sinusoidal response from a transfer function and assemble gain and phase contributions.',
    'Calculate classical gain, phase and delay margins at specified crossovers.',
    'Apply a signed Nyquist count to stable and unstable open-loop models and check the result by polynomial roots.',
  ],
  needs: [
    'Calculate a complex magnitude and argument in the correct quadrant.',
    'Form a closed-loop characteristic equation and distinguish left- and right-half-plane poles.',
  ],
  sections: [
    {
      title: 'Follow the response to a sinusoid',
      steps: [
        {
          text: 'For a stable linear time-invariant system with transfer G, a sinusoidal drive of angular frequency ω produces a steady sinusoid at that frequency. Substitution s = iω gives the amplitude ratio and phase shift after transients decay.',
          math: String.raw`u(t)=A\sin\omega t,\quad y_{\rm ss}(t)=A|G(i\omega)|\sin(\omega t+\arg G(i\omega))`,
        },
        {
          text: 'A factor 1/(1 + sτ) contributes magnitude 1/√[1 + (ωτ)²] and phase −arctan(ωτ). At its corner ω = 1/τ these are 1/√2 and −45°. An integrator contributes 1/ω and −90° at positive frequency.',
        },
        {
          text: 'Products multiply magnitudes and add phase angles. For a dimensionless amplitude ratio use 20log₁₀ of its magnitude to express the ratio in decibels. Use a stated reference when a transfer carries units. A frequency f in hertz corresponds to ω = 2πf rad/s.',
        },
        {
          text: 'A Bode description tracks magnitude and continuous phase against frequency. Keep the phase unwrapped when combining multiple factors. An algebraic frequency response can also enter a loop analysis when the open loop is unstable, but a free unstable transient cannot simply be assumed to settle.',
        },
      ],
    },
    {
      title: 'Interpret distance from the critical phase and gain',
      steps: [
        {
          text: 'For a negative feedback loop L, instability can arise when 1 + L approaches zero. At a gain crossover ω_c where |L| = 1, compare the unwrapped phase to −180°. At a phase crossover ω_π where phase is −180°, compare the gain to unity.',
          math: String.raw`PM=180^\circ+\arg L(i\omega_c),\qquad GM=\frac1{|L(i\omega_\pi)|}`,
        },
        {
          text: 'The phase-margin equation uses degrees. For a loop that winds through several turns, inspect every crossing of the negative real axis, including unwrapped phases such as −540°. Use the complete encirclement count for stability. Gain margin is a positive multiplier or 20log₁₀(GM) in dB. A pure delay τ adds phase −ωτ radians and leaves magnitude unchanged. For a nominally stable loop with a single ordinary limiting crossover, the delay consuming the available phase margin is PM in radians divided by ω_c.',
        },
        {
          text: 'Predict how much phase remains at 10 rad/s after adding a 0.020 s delay to a loop with a 50° nominal phase margin.',
          program: {
            source: `from math import degrees, radians
wc = 10
remaining = 50-degrees(wc*.020)
print(round(remaining, 3), round(radians(50)/wc, 5))`,
            output: '38.541 0.08727',
            explain:
              'The delay consumes 0.2 rad of phase. The second number is the total pure delay in seconds that would consume the nominal margin at this crossover.',
          },
        },
        {
          text: 'Use the stable negative feedback example L = √65/[(s + 1)(s + 3)] in normalized time. The closed-loop polynomial s² + 4s + 3 + √65 has strictly stable roots. To locate a gain crossing put z = ω² and square the magnitude condition.',
          math: String.raw`(1+z)(9+z)=65\quad\Longleftrightarrow\quad(z-4)(z+14)=0`,
        },
        {
          text: 'Only z = 4 is admissible. At ω = 2 the phase is −arctan 2 − arctan(2/3) ≈ −97.13°. The phase margin is about 82.87°. Each lag contributes less than 90° in magnitude at any finite frequency. There is no finite −180° crossover. A delay can still make the system unstable.',
        },
        {
          text: 'Inspect every crossover when gain or phase is nonmonotone. Separate gain and phase margins do not describe arbitrary simultaneous changes. Establish nominal closed-loop stability before interpreting these numbers as allowable perturbations.',
        },
      ],
    },
    {
      title: 'Count closed-loop unstable roots with Nyquist',
      steps: [
        {
          text: 'Use a full contour enclosing the right half-plane clockwise, traveling up the imaginary axis and returning through the right half-plane at large radius. Count clockwise encirclements of −1 by L as positive. Let P be the number of right-half-plane loop poles and Z the number of right-half-plane roots of 1 + L.',
        },
        {
          text: 'The argument principle relates the net signed encirclement count N to the number of zeros and poles inside the contour. With this orientation,',
          math: String.raw`N_{\rm cw}=Z-P,\qquad Z=P+N_{\rm cw}`,
        },
        {
          text: 'For P = 0, stability requires zero net encirclements and no closed-loop roots on the boundary. For P = 1, a stable loop likewise needs no boundary roots and must have one net counterclockwise encirclement. Indeed Z = 0 requires N = −1 under this sign convention. Always state the convention because other sources may count in the opposite direction.',
        },
        {
          text: 'Loop poles on the imaginary axis require an indented contour excluding those poles and inclusion of the mapped indentations. A trace passing through −1 signals a boundary root. Check hidden internal modes independently if any cancellations occurred.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Predict a measured sinusoid',
      prompt:
        'A stable sensor has G(s) = 2/(1 + 0.1s) V/mm. A sinusoidal displacement has amplitude 0.5 mm at ω = 10 rad/s. Find the steady output amplitude and phase relative to displacement.',
      steps: [
        {
          text: 'At this frequency the denominator is 1 + i, with magnitude √2 and angle +45°. The sensor magnitude is 2/√2 V/mm and its phase is −45°.',
        },
        {
          text: 'Multiply by 0.5 mm to get peak output amplitude 1/√2 ≈ 0.7071 V. The response lags the displacement by 45°.',
        },
      ],
      check:
        'At very low frequency the same input amplitude would yield about 1 V. The corner gain is down by a factor 1/√2.',
    },
    {
      title: 'Read a gain margin in two forms',
      prompt:
        'A nominally stable conventional loop has one phase crossover, where L = −0.25. Calculate the gain multiplier and the corresponding margin in dB.',
      steps: [
        { text: 'Multiplying −0.25 by four gives −1. The gain margin is therefore 4.' },
        {
          text: 'The decibel margin is 20log₁₀4 ≈ 12.04 dB. The multiplier four is the marginal threshold under this gain-only change.',
        },
      ],
      check: 'A factor two increases gain by approximately 6.02 dB. Two such doublings give the same margin.',
    },
    {
      title: 'Stabilize an unstable first-order plant',
      prompt:
        'Take L(s) = K/(s − 1), K > 0. For K = 3, verify the required Nyquist count from the closed-loop characteristic and the full frequency trajectory.',
      steps: [
        {
          text: 'There is one right-half-plane pole in L. The characteristic numerator is s − 1 + K. At K = 3 its root is −2, so Z = 0 and the required signed clockwise count is −1.',
        },
        {
          text: 'At s = iω the real part is −3/(1 + ω²) and the imaginary part is −3ω/(1 + ω²). This describes a circle centered at −1.5 with radius 1.5.',
        },
        {
          text: 'As ω goes from negative infinity to zero, the trajectory moves from near zero through the upper half to −3. Positive frequencies return through the lower half. It encircles −1 once counterclockwise.',
        },
      ],
      check: 'At K = 1 the path passes through −1 at zero frequency and the closed-loop pole sits at zero.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Phase margin',
      unit: '°',
      value: 42,
      abs: 0.005,
      slips: [
        {
          value: 138,
          feedback: 'That is the phase lag magnitude. Find the remaining angle before reaching −180°.',
        },
      ],
      prompt:
        'A conventional unity negative loop has a single gain crossover with unwrapped loop phase −138°. Find the phase margin in degrees.',
      hint: 'Compare the current loop phase with the critical negative-real direction.',
      solution: [{ text: 'The phase margin is 180° − 138° = 42°.' }],
      check: 'An additional 42° lag at unchanged crossover would place the loop on the critical point.',
    },
    {
      kind: 'choice',
      prompt:
        'A pure time delay is added to a continuous loop. How does this factor affect magnitude and unwrapped phase?',
      hint: 'Evaluate the magnitude and argument of exp(−iωτ).',
      options: [
        {
          text: 'Magnitude grows and phase stays fixed.',
          feedback: 'The magnitude of a complex exponential with purely imaginary exponent is one.',
        },
        {
          text: 'Magnitude stays fixed and phase is constant.',
          feedback: 'A fixed delay occupies a larger fraction of each cycle as frequency increases.',
        },
        {
          text: 'Magnitude stays fixed and lag grows with frequency.',
          feedback: 'The magnitude is one and the unwrapped phase is −ωτ radians.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Multiply the original loop by exp(−iωτ). The gain crossovers remain in place, while the unwrapped phase shifts by −ωτ.',
        },
      ],
      check: 'A zero-frequency input experiences no phase change from a pure delay.',
    },
    {
      kind: 'number',
      label: 'Gain margin multiplier',
      unit: '',
      value: 2.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.4,
          feedback: 'That is the present magnitude. Take its reciprocal to reach magnitude one.',
        },
      ],
      prompt:
        'A nominally stable loop has one phase crossover. The loop magnitude there is 0.4. Find the classical gain margin as a multiplier.',
      hint: 'Solve for the multiplier that makes the new magnitude equal one.',
      solution: [{ text: 'The multiplier is 1/0.4 = 2.5.' }],
      check: 'The product 2.5·0.4 equals one.',
    },
    {
      kind: 'choice',
      prompt:
        'With clockwise encirclements counted positive, a full Nyquist trajectory makes two net counterclockwise encirclements of −1. The loop has two right-half-plane poles and no boundary singularities. How many right-half-plane zeros does 1 + L have?',
      hint: 'Use Z = P + N with the stated sign convention.',
      options: [
        { text: 'Zero.', feedback: 'The two counterclockwise turns give N = −2 and cancel the count P = 2.' },
        { text: 'Two.', feedback: 'That would require no net encirclement.' },
        { text: 'Four.', feedback: 'That count would follow from two clockwise encirclements.' },
      ],
      correct: 0,
      solution: [
        {
          text: 'With P = 2 and N = −2, Z = 0. Separately rule out any hidden unstable realizations before claiming internal stability.',
        },
      ],
      check:
        'A stable result for this open-loop pole count requires precisely two net counterclockwise turns.',
    },
    {
      kind: 'number',unitWords:'v1',
      label: 'Pure delay boundary',
      unit: 'ms',
      value: (1000 * Math.PI) / 24,
      abs: 0.00055,
      slips: [
        { value: 7500, feedback: 'Convert the 60° margin to radians before dividing by angular frequency.' },
      ],
      prompt:
        'A nominally stable loop has one limiting gain crossover at 8 rad/s and 60° phase margin. Find the added pure delay that would consume the entire margin, in milliseconds to three decimal places.',
      hint: 'Convert degrees to radians and divide by the crossover angular frequency.',
      solution: [{ text: 'The delay is (π/3)/8 = π/24 s, or approximately 130.900 ms.' }],
      check: 'At the crossover this delay contributes exactly −π/3 radians.',
    },
  ],
  assignment: {
    title: 'Check a three-lag loop with an added delay',
    brief:
      'A nominal unity negative loop has L(s) = K/(1 + s)³ with time in seconds, K = 2√2 and no hidden modes. Investigate a proposed additional pure sensor delay of 0.20 s. Require at least 35° phase margin.',
    deliverables: [
      'Derive the gain crossover and phase margin. Find the phase crossover and gain margin before the delay.',
      'Verify the nominal gain stability boundary independently with the cubic characteristic.',
      'Recalculate phase margin with the delay and assess the requirement. State the total pure delay consuming the nominal margin at the gain crossover.',
    ],
    review: [
      {
        text: 'Each lag denominator has magnitude √(1 + ω²). Cubing that factor gives the complete denominator magnitude. The loop reaches unity at 1 rad/s. Phase is −3 arctan 1 = −135°, giving 45° margin. At ω = √3 rad/s the phase is −180° and the gain margin is 8/(2√2) = 2√2, about 9.031 dB.',
      },
      {
        text: 'The characteristic is s³ + 3s² + 3s + 1 + K. Positive-gain stability requires 9 > 1 + K, giving K < 8. The ratio of critical to nominal gain agrees with the frequency result.',
      },
      {
        text: 'At 1 rad/s the 0.20 s delay adds 0.20 rad or about 11.46° lag. The remaining margin is about 33.54°, below the requirement. The 35° requirement allows only 10° more lag, or π/18 ≈ 0.1745 s at this crossover. A total added delay π/4 ≈ 0.7854 s would consume all 45° of nominal phase margin.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Frequency Domain Analysis',
      url: 'https://fbswiki.org/wiki/index.php/Frequency_Domain_Analysis',
      lookFor:
        'Compare gain and phase margins with the complete Nyquist criterion and its orientation convention.',
    },
    {
      title: 'Iqbal · Transfer Function Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/02%3A_Transfer_Function_Models',
      lookFor: 'Obtain the steady sinusoidal amplitude and phase for a stable linear transfer.',
    },
    {
      title: 'Åström and Murray · Robust Performance',
      url: 'https://fbswiki.org/wiki/index.php/Robust_Performance',
      lookFor:
        'Identify limitations of classical margins when the uncertainty is more than one gain or phase perturbation.',
    },
  ],
} satisfies Week
