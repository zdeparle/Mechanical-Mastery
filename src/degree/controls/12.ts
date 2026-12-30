import figures from '../figures/controls/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Sampled-data control and discrete stability',

  question:
    'A position controller computes the right command but delivers it one sample late. How can that single delay change a well-damped sampled motion into an unstable one?',
  goals: [
    'Derive an exact discrete model for a linear plant with a zero-order input hold.',
    'Relate sampled poles, a shift-domain transfer and stability inside the unit circle.',
    'Evaluate aliasing, command timing and a one-sample delay before accepting a digital design.',
  ],
  needs: [
    'Solve a first-order linear differential equation with constant input.',
    'Find roots of a quadratic and calculate the magnitude of a complex number.',
  ],
  sections: [
    {
      title: 'Separate the sample clock from the physical dynamics',
      steps: [
        {
          text: 'Sample the state at times kh with fixed interval h in seconds. A zero-order hold keeps the delivered input uₖ constant over the interval beginning at kh. The continuous plant still moves between samples. Solving the linear differential equation over one held interval gives',
          math: String.raw`x_{k+1}=A_d x_k+B_d u_k,\quad A_d=e^{Ah},\quad B_d=\int_0^h e^{A\tau}B\,d\tau`,
        },
        {
          text: 'The integral remains defined when A is singular. For a pure integrator ẋ = bu, the exact recursion is xₖ₊₁ = xₖ + hbuₖ. For a stable first-order system ẋ = −ax + bu with a > 0, the hold model is',
          math: String.raw`x_{k+1}=e^{-ah}x_k+\frac{b}{a}(1-e^{-ah})u_k`,
        },
        {
          text: 'For a translating stage with held acceleration u, the input enters velocity immediately. Integrating velocity over the interval also changes position. The state matrix has square zero, so its exponential contains only the identity and the linear term.',
          math: String.raw`\begin{bmatrix}x_{k+1}\\v_{k+1}\end{bmatrix}=\begin{bmatrix}1&h\\0&1\end{bmatrix}\begin{bmatrix}x_k\\v_k\end{bmatrix}+\begin{bmatrix}h^2/2\\h\end{bmatrix}u_k`,
        },
        {
          text: 'Start at 0.10 m with speed 0.20 m/s and apply −3 m/s² for 0.10 s. The new velocity is −0.10 m/s and the position is 0.105 m. A forward Euler position step would give 0.120 m by holding velocity fixed instead.',
        },
        {
          text: 'These formulas describe exact samples for a constant applied input during each interval. A forward Euler approximation would use 1 − ah instead of exp(−ah), a different pole that can become unstable at large h even for a stable continuous mode.',
        },
        {
          text: 'Specify when a measurement is acquired, when a calculation finishes and which command actually acts. If a command takes effect a delay d into the interval, the old command acts for d seconds and the new command for h − d. For an integrator ẋ = bu, the exact change is b[d uₖ₋₁ + (h − d)uₖ]. At d = h this becomes a full-sample delay.',
        },
      ],
    },
    {
      title: 'Read the roots in the shift domain',
      steps: [
        {
          text: 'For the sequence xₖ define X(z) as the sum of xₖz⁻ᵏ from k = 0 to infinity where it converges. The forward shift transforms to z[X(z) − x₀]. With x₀ = 0 the scalar recurrence xₖ₊₁ = axₖ + buₖ gives',
          math: String.raw`\frac{X(z)}{U(z)}=\frac{b}{z-a}=\frac{bz^{-1}}{1-az^{-1}}`,
        },
        {
          text: 'A discrete free mode z₀ᵏ decays if |z₀| < 1. A negative real pole alternates sign. A complex pair gives oscillation at sample times. All internal poles must be strictly inside the unit circle for asymptotic stability.',
        },
        {
          text: 'Sampling a continuous free mode exp(st) gives pole z = exp(sh). Its magnitude is exp(h Re s) and its phase is h Im s modulo 2π. Closing the loop after sampling generally gives different poles from sampling an already closed continuous loop.',
        },
        {
          text: 'For a real monic quadratic p(z) = z² + a₁z + a₀, the strict second-order Jury conditions below test the open unit disk. The first condition bounds the magnitude of the root product. The other two require p(1) and p(−1) to be positive. For real roots they rule out a pair straddling either endpoint. For a conjugate pair the product is already the squared magnitude. Equality at any boundary needs inspection.',
          math: String.raw`|a_0|<1,\qquad 1+a_1+a_0>0,\qquad 1-a_1+a_0>0`,
        },
      ],
    },
    {
      title: 'Include delay and frequency ambiguity',
      steps: [
        {
          text: 'For a scaled model xₖ₊₁ = 0.5xₖ + 2uₖ and delayed negative feedback uₖ = −Kxₖ₋₁ with K ≥ 0, try xₖ = zᵏ. The quadratic and the three strict tests become',
          math: String.raw`p(z)=z^2-0.5z+2K,\qquad 2K<1,\quad 0.5+2K>0,\quad 1.5+2K>0.`,
        },
        {
          text: 'Only the product test restricts nonnegative K here. At K = 0.5 the complex roots have unit magnitude. The strict range includes K = 0 because this uncontrolled plant already decays.',
        },
        {
          text: 'A whole-sample delay multiplies a shift-domain signal by z⁻¹ for zero prior history. Equivalently, store the old command as another state. In a feedback loop this can increase the order of the characteristic polynomial.',
        },
        {
          text: 'Compare immediate and delayed pole behavior for the normalized integrator xₖ₊₁ = xₖ + uₖ with proportional feedback u = −0.6x. The delayed loop starts with its held input at zero. Predict the values after three updates.',
          program: {
            source: `now = late = 1.0
held = 0.0
for k in range(3):
    now -= .6*now
    late, held = late+held, -.6*late
print(round(now, 3), round(late, 3))`,
            output: '0.064 -0.2',
            explain:
              'Immediate feedback multiplies the state by 0.4 each step. The delayed state first stays at one, then becomes 0.4 and finally −0.2. The old command continues acting after the state changes.',
          },
        },
        {
          text: 'The sample frequency is fₛ = 1/h. Sinusoids separated by integer multiples of fₛ can produce the same samples. Real signals also fold about fₛ/2. Prevent high-frequency content from aliasing into the sensed band by using an appropriate analog filter before sampling.',
        },
        {
          text: 'Sampling above twice a band limit is a reconstruction condition for ideal band-limited signals. Feedback design must also account for phase lag, jitter, hold dynamics and between-sample motion. Verify timing and the continuous response separately.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Discretize a first-order drive',
      prompt:
        'A drive obeys ẋ = −4x + 2u with time in seconds and input held over 0.10 s. Derive its exact sample update and check the DC gain.',
      steps: [
        {
          text: 'Hold uₖ fixed. The equilibrium for that hold is uₖ/2. The deviation x − uₖ/2 decays by a factor exp(−0.4) in 0.10 s. Thus xₖ₊₁ = exp(−0.4)xₖ + [1 − exp(−0.4)]uₖ/2.',
        },
        {
          text: 'The two coefficients are about 0.670320 and 0.164840. At constant input the fixed point satisfies [1 − exp(−0.4)]x = [1 − exp(−0.4)]u/2. The DC gain is exactly 0.5.',
        },
      ],
      check: 'The continuous equilibrium from 0 = −4x + 2u gives the same gain.',
    },
    {
      title: 'Compare feedback timing on an integrator',
      prompt:
        'A sampled integrator has xₖ₊₁ = xₖ + huₖ. Use zero reference and hK = 1.2 in negative proportional feedback. Compare immediate feedback with a one-sample delay.',
      steps: [
        {
          text: 'Immediate feedback gives xₖ₊₁ = (1 − hK)xₖ and pole −0.2, which decays with alternating sign.',
        },
        {
          text: 'A delayed command gives xₖ₊₁ = xₖ − 1.2xₖ₋₁. The characteristic quadratic is z² − z + 1.2. Its conjugate roots have product 1.2 and magnitude √1.2 ≈ 1.095.',
        },
      ],
      check:
        'The delayed case is unstable. The same gain and clock do not define the same closed loop unless the actuation timing is also fixed.',
    },
    {
      title: 'Identify a folded sensor tone',
      prompt:
        'A real cosine at 65 Hz is sampled at exactly 100 Hz with zero initial phase. Which positive frequency below 50 Hz gives identical samples?',
      steps: [
        {
          text: 'At sample k the phase is 2π·65k/100 = 2πk − 2π·35k/100. Removing the integer number of cycles leaves the negative 35 Hz phase.',
        },
        { text: 'Cosine is even, so the sequence equals samples of a 35 Hz cosine.' },
      ],
      check:
        'Filtering the recorded sequence afterward cannot distinguish the two original tones. Their distinction was lost at sampling.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Sampled free pole',
      unit: '',
      value: Math.exp(-0.2),
      abs: 0.00055,
      slips: [
        { value: 0.8, feedback: 'That is the forward Euler approximation. Use the exact exponential map.' },
      ],
      prompt:
        'A continuous free mode has pole −5 s⁻¹. Sample every 0.040 s. Find the exact mapped discrete pole to three decimal places.',
      hint: 'The mode decays for one full sampling interval.',
      solution: [{ text: 'The pole is exp(−5·0.040) = exp(−0.2) ≈ 0.819.' }],
      check: 'It is positive and less than one, as expected for a sampled real decay.',
    },
    {
      kind: 'choice',
      prompt:
        'For ẋ = Ax + Bu, hold u for h seconds. Which formula gives the exact discrete input matrix for any singular A and compatible B?',
      hint: 'The original solution over one interval requires no inverse of A.',
      options: [
        {
          text: '∫₀ʰ exp(Aτ)B dτ.',
          feedback: 'This integral also handles integrators and other systems with singular A.',
        },
        {
          text: 'A⁻¹[exp(Ah) − I]B.',
          feedback: 'That rearrangement requires an inverse the stated A lacks.',
        },
        {
          text: 'The zero matrix.',
          feedback: 'An integrator with nonzero B can change substantially under a held command.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Use the integral or an equivalent block-matrix exponential method. The input’s accumulated effect can be nonzero on a singular state model.',
        },
      ],
      check: 'At A = 0 the integral reduces to hB.',
    },
    {
      kind: 'number',
      label: 'Discrete closed-loop pole',
      unit: '',
      value: -0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0.5,
          feedback: 'The magnitude is one half, but the sign records whether the response alternates.',
        },
      ],
      prompt:
        'A held integrator xₖ₊₁ = xₖ + 0.05uₖ uses immediate negative feedback uₖ = −30xₖ. Find the signed closed-loop pole.',
      hint: 'Insert the command into the same interval’s update.',
      solution: [{ text: 'The multiplier is 1 − 0.05·30 = −0.5.' }],
      check: 'The magnitude halves at every update while the sign alternates.',
    },
    {
      kind: 'choice',
      prompt:
        'A sampled feedback calculation receives each new sensor reading at the start of an interval but its output is applied only at the start of the following interval. How should the discrete model represent that timing?',
      hint: 'Identify which computed command acts during the present interval.',
      options: [
        {
          text: 'Apply the newly calculated command in the current interval.',
          feedback: 'That idealization omits the stated delay.',
        },
        {
          text: 'Advance the measured state by one unknown future sample.',
          feedback: 'The future measurement is unavailable at the time of computation.',
        },
        {
          text: 'Apply each computed command one interval later.',
          feedback: 'The stored command represents what the actuator actually receives this interval.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Introduce the old command as an additional state or include a z⁻¹ factor with the correct prior history.',
        },
      ],
      check: 'The characteristic polynomial can gain one order after this timing is included.',
    },
    {
      kind: 'number',
      label: 'Alias frequency',
      unit: 'Hz',
      value: 18,
      abs: 0.005,
      slips: [
        {
          value: 22,
          feedback:
            'The distance to half the sample rate gives the amount of folding. Reflect the tone across that halfway point.',
        },
      ],
      prompt:
        'A real 62 Hz cosine with zero phase is sampled at 80 Hz. Find the positive frequency below 40 Hz that yields the identical sequence.',
      hint: 'Subtract the signal frequency from one complete sampling frequency.',
      solution: [
        {
          text: 'At sample instants 62 Hz is equivalent to −18 Hz. The zero-phase cosine is even, so the folded frequency is 18 Hz.',
        },
      ],
      check: 'The result is inside the first 0–40 Hz band.',
    },
  ],
  assignment: {
    title: 'Audit one clock of servo delay',
    brief:
      'In a scaled kinematic stage the held velocity input gives xₖ₊₁ = xₖ + huₖ with position in mm and time in seconds. The computed command is 15(r − xₖ) mm/s for a 1 mm step. Start at x₀ = 0 with previous command zero. Compare immediate application with application one sample late at h = 0.050 s. Ignore limits.',
    deliverables: [
      'Calculate both closed-loop characteristic polynomials and their poles.',
      'Tabulate positions for the first four updates and quantify the maximum sampled overshoot in that window for each timing model.',
      'Derive both strict stability ranges for h > 0. Decide whether h = 0.080 s is acceptable for each timing model.',
    ],
    review: [
      {
        text: 'The immediate pole is 1 − 15h = 0.25. The delayed polynomial is z² − z + 0.75, with roots 0.5 ± 0.7071i of magnitude √0.75 ≈ 0.8660.',
      },
      {
        text: 'Immediate positions are 0.75, 0.9375, 0.984375 and 0.99609375 mm with no overshoot. Delayed positions are 0, 0.75, 1.50 and 1.6875 mm. The largest overshoot over those four updates is 68.75%.',
      },
      {
        text: 'Immediate stability requires 0 < 15h < 2. For the delayed polynomial z² − z + 15h, the endpoint checks give 15h > 0 and 2 + 15h > 0. The product condition adds 15h < 1. Thus the delayed loop requires 0 < h < 1/15 s, half the upper limit for immediate control. At 0.080 s the product is 1.2, stable only with immediate application. The comparison concerns the modeled timing and does not establish real actuator performance.',
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Design of Sampled-Data Systems',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/07%3A_Design_of_Sampled-Data_Systems',
      lookFor: 'Identify where the sample clock, zero-order hold and discrete controller enter the loop.',
    },
    {
      title: 'Iqbal · Pulse transfer function',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/07%3A_Design_of_Sampled-Data_Systems/7.02%3A_Pulse_Transfer_Function',
      lookFor: 'Follow the conversion of a sampled recurrence into a pulse transfer function.',
    },
    {
      title: 'Iqbal · State variable models of sampled-data systems',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/10%3A_Controllers_for_Discrete_State_Variable_Models/10.01%3A_State_Variable_Models_of_Sampled-Data_Systems',
      lookFor: 'Derive the discrete state-transition and input matrices for a held command.',
    },
    {
      title: 'Iqbal · Controllers for Discrete State Variable Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/10%3A_Controllers_for_Discrete_State_Variable_Models',
      lookFor: 'Compare continuous and discrete stability conditions when controller states are included.',
    },
  ],
} satisfies Week
