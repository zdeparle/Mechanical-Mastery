import figures from '../figures/controls/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Transient response and steady tracking error',

  question:
    'A stage reaches a stationary command accurately yet trails a target moving at constant speed. Can a larger gain remove that lag without violating the overshoot requirement?',
  goals: [
    'Extract rise time, overshoot and settling criteria from first- and second-order models.',
    'Use the final value theorem only after checking the poles of the relevant signal.',
    'Relate low-frequency loop behavior to step and ramp error for a stable unity feedback system.',
  ],
  needs: [
    'Obtain a closed-loop transfer function and invert simple Laplace transforms.',
    'Use complex conjugate poles and exponentials to describe an oscillation.',
  ],
  sections: [
    {
      title: 'Specify the transient metric',
      steps: [
        {
          text: 'For a step between two distinct equilibrium values, normalize the response by subtracting the initial value and dividing by the signed commanded change when the final value equals the command. If tracking is imperfect, state whether the reference for each metric is the commanded value or the achieved final value.',
        },
        {
          text: 'A first-order model with DC gain K and time constant τ > 0 responds from rest to a step of amplitude A as KA[1 − exp(−t/τ)]. After one time constant it has covered about 63.2% of the change. Solve for the first crossing of fraction p between zero and one. All logarithms here are natural. In the first equation the subscript p identifies that fraction. The later peak-time equation uses a separate convention.',
          math: String.raw`t_p=-\tau\log(1-p),\qquad t_{90}-t_{10}=\tau\log 9`,
        },
        {
          text: 'Settling time requires the response to enter the band and stay there. For a monotone first-order response the first crossing of the band is sufficient. With oscillations, later excursions can violate the band again.',
        },
        {
          text: 'Predict the difference between first entry and sustained entry for these sampled values in a ±2% band around one. Use the inclusive numerical limits 0.98 and 1.02.',
          program: {
            source: `y = [0, .86, .99, 1.06, 1.01, 1.0]
inside = [.98 <= v <= 1.02 for v in y]
first = inside.index(True)
last_bad = max(i for i,ok in enumerate(inside) if not ok)
print(first, last_bad+1)`,
            output: '2 4',
            explain:
              'The response first enters at sample two and leaves at sample three. From sample four through the recorded end it stays inside. Finite samples alone cannot establish all later or between-sample behavior.',
          },
        },
      ],
    },
    {
      title: 'Connect a pole pair to overshoot',
      steps: [
        {
          text: 'Consider the exact standard second-order closed-loop model below with unit DC gain, no finite zero and 0 < ζ < 1. The natural frequency ωₙ is positive. The poles are −ζωₙ ± iω_d, where ω_d = ωₙ√(1 − ζ²).',
          math: String.raw`T(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}`,
        },
        {
          text: 'For a unit step from rest, the error is exp(−ζωₙt) times [cos(ω_dt) + (ζωₙ/ω_d) sin(ω_dt)]. The output slope is (ωₙ²/ω_d) exp(−ζωₙt) sin(ω_dt). Its first positive-time zero occurs when ω_dt = π. Evaluate the response there to obtain the fractional overshoot Mₚ.',
          math: String.raw`t_p=\frac{\pi}{\omega_d},\qquad M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}`,
        },
        {
          text: 'For the same model, a fractional overshoot limit M between zero and one puts a lower bound on damping. In the underdamped range take logarithms, move the minus sign and square the two nonnegative sides.',
          math: String.raw`\frac{\pi\zeta}{\sqrt{1-\zeta^2}}\ge-\ln M\quad\Longrightarrow\quad \zeta\ge\frac{-\ln M}{\sqrt{\pi^2+(\ln M)^2}}`,
        },
        {
          text: 'A limit of exp(−π) therefore requires ζ ≥ 1/√2. Include ζ ≥ 1 as well. Those step responses are monotone because the denominator factors into two stable first-order lags, possibly equal, and the step slope is the convolution of their nonnegative impulse responses.',
        },
        {
          text: 'The absolute normalized error is bounded by exp(−ζωₙt)/√(1 − ζ²). To guarantee it stays within a fraction ε of the unit change, wait until this envelope is no larger than ε.',
          math: String.raw`t_{\rm env}=\frac{-\log(\epsilon\sqrt{1-\zeta^2})}{\zeta\omega_n}`,
        },
        {
          text: 'This envelope is sufficient and can be conservative. The common estimate 4/(ζωₙ) for a 2% band is approximate. A zero, additional slow mode, saturation or nonzero initial condition can invalidate the canonical response formulas.',
        },
      ],
    },
    {
      title: 'Ask whether the error has a final value',
      steps: [
        {
          text: 'For a rational transform E(s), the usual final value theorem gives the long-time error if all poles of sE(s) after valid simplification lie strictly in the left half-plane. Verify internal stability separately. A growing or sustained oscillatory term prevents the stated convergence.',
          math: String.raw`e_\infty=\lim_{s\to0}sE(s),\qquad E(s)=\frac{R(s)}{1+L(s)}`,
        },
        {
          text: 'The second identity assumes unity negative feedback, accurate sensing and no other inputs. For a step of amplitude A use R = A/s. A finite DC loop gain Kₚ gives error A/(1 + Kₚ). A stable loop with an uncanceled integrator can drive this step error to zero.',
        },
        {
          text: 'For a ramp of slope v use R = v/s². With a single integrator in L, define Kᵥ = lim sL(s) as s approaches zero. If Kᵥ is finite and nonzero, the ramp error tends to v/Kᵥ under the stability assumptions.',
        },
        {
          text: 'Loop type counts uncanceled poles of L at zero. Two integrators can provide zero ramp error if the closed loop is stable. More integration also changes the dynamics, so check stability and feasible effort after changing the controller. For instance, in a stable unity loop with L = 15/[s(s + 5)] the velocity constant is 3 s⁻¹. A command descending at 6 mm/s gives a steady error of −2 mm. The plant trails the decreasing target and is still 2 mm above it.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare first-order response times',
      prompt:
        'A first-order sensor has time constant 0.20 s and unit gain. For a step from rest find its 10–90% rise time and exact settling time within 2% of the final change.',
      steps: [
        { text: 'Subtract the two threshold times to get 0.20log 9 ≈ 0.4394 s.' },
        {
          text: 'The remaining fraction is exp(−t/0.20). Setting it to 0.02 gives 0.20log 50 ≈ 0.7824 s. Monotonicity guarantees it stays there.',
        },
      ],
      check:
        'The four-time-constant estimate gives 0.80 s, close to the exact result for this first-order model.',
    },
    {
      title: 'Recover damping from a denominator',
      prompt:
        'For T(s) = 100/(s² + 10s + 100) with seconds as the time unit, calculate the unit-step peak time and percentage overshoot from rest.',
      steps: [
        {
          text: 'Matching coefficients gives ωₙ = 10 rad/s and ζ = 10/(2·10) = 0.5. The damped frequency is 5√3 ≈ 8.660 rad/s.',
        },
        { text: 'The peak occurs at π/(5√3) ≈ 0.3628 s. The fractional overshoot is exp(−π/√3) ≈ 0.1630, or 16.30%.' },
      ],
      check:
        'The final value is one and the first maximum is about 1.163. A percentage should be formed from the change, not the absolute origin of a sensor.',
    },
    {
      title: 'Reject an invalid final-value shortcut',
      prompt:
        'A unit step drives the undamped model T(s) = 4/(s² + 4) from rest. A calculation uses T(0) = 1 as its settled value. Check the claim.',
      steps: [
        {
          text: 'The output transform is 4/[s(s² + 4)]. Multiplication by s leaves poles at ±2i. The required pole condition fails.',
        },
        { text: 'Inversion gives y(t) = 1 − cos(2t). The response keeps oscillating between 0 and 2.' },
      ],
      check:
        'The DC calculation identifies a static particular solution. The undamped free component prevents the step response from converging to it.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Time constant',
      unit: 's',
      value: 0.25,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback: 'Four is the decay rate in reciprocal seconds. The time constant is its reciprocal.',
        },
      ],
      prompt:
        'A first-order step has remaining normalized error exp(−4t) with t in seconds. Find its time constant.',
      hint: 'Match the exponent to −t/τ.',
      solution: [{ text: 'Solving 1/τ = 4 s⁻¹ gives τ = 0.25 s.' }],
      check: 'At 0.25 s the remaining error is exp(−1) of its starting value.',
    },
    {
      kind: 'choice',
      prompt:
        'An underdamped response first crosses into a 2% band, then rises to 8% overshoot. Which event matters to the settling-time requirement?',
      hint: 'Read “stays within” as a condition on every later time.',
      options: [
        {
          text: 'The first crossing of the final value.',
          feedback: 'The later excursion still violates the specified band.',
        },
        {
          text: 'The first entry followed by no exit.',
          feedback: 'The definition includes the entire subsequent response.',
        },
        {
          text: 'The first peak even if it is outside the band.',
          feedback: 'The peak here violates the band itself.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Check the last excursion outside the band or prove a conservative envelope bound. A finite record can establish sustained entry only over its stated horizon.',
        },
      ],
      check:
        'First entry suffices for a monotone convergent first-order response but can fail for oscillations.',
    },
    {
      kind: 'number',
      label: 'Damping ratio',
      unit: '',
      value: 0.4,
      abs: 0.0005,
      slips: [
        {
          value: 0.8,
          feedback: 'The coefficient of s equals twice the damping ratio times the natural frequency.',
        },
      ],
      prompt: 'A standard second-order denominator is s² + 4s + 25. Find ζ.',
      hint: 'First recover the positive square root of the constant coefficient.',
      solution: [{ text: 'The natural frequency is 5 rad/s. Thus ζ = 4/(2·5) = 0.4.' }],
      check: 'The ratio lies between zero and one, consistent with a complex conjugate pair.',
    },
    {
      kind: 'choice',
      prompt:
        'A stable unity feedback loop has accurate sensing, no disturbances, one uncanceled integrator and finite nonzero Kᵥ. What steady tracking errors follow for a step and a nonzero constant-slope ramp?',
      hint: 'Compare the powers of s in the two reference transforms near zero.',
      options: [
        {
          text: 'Zero step error and finite nonzero ramp error.',
          feedback:
            'One integrator removes a constant reference error while leaving a finite offset against the ramp.',
        },
        {
          text: 'Zero steady error for both inputs.',
          feedback: 'Stability alone does not give two powers of low-frequency tracking gain.',
        },
        {
          text: 'Finite nonzero step error and unbounded ramp error.',
          feedback: 'That is typical of a finite nonzero DC loop gain without an integrator.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Near zero, 1/(1 + L) behaves like s/Kᵥ. Multiplying the step and ramp transforms by this sensitivity gives the respective final errors 0 and v/Kᵥ.',
        },
      ],
      check: 'Changing the ramp slope changes the finite tracking error in the same proportion.',
    },
    {
      kind: 'number',
      label: 'Steady ramp error',
      unit: 'mm',
      value: 0.5,
      abs: 0.0005,
      slips: [
        {
          value: 0,
          feedback:
            'One integrator gives zero step error in this stable loop. The specified command is a ramp.',
        },
      ],
      prompt:
        'A stable unity loop has L(s) = 12/[s(s + 3)] in seconds. For a ramp command of +2 mm/s with accurate sensing and no disturbance, find the limiting command-minus-position error.',
      hint: 'Calculate the limit of sL(s) at zero before dividing the ramp slope by it.',
      solution: [{ text: 'Kᵥ = 12/3 = 4 s⁻¹. The limiting error is 2/4 = 0.5 mm.' }],
      check: 'Multiplying the error by Kᵥ recovers the commanded slope.',
    },
  ],
  assignment: {
    title: 'Trade ramp following against step overshoot',
    brief:
      'A unity negative feedback position loop has L(s) = K/[s(s + 6)] with time in seconds and K > 0. Assume linear unsaturated motion, zero initial state, ideal sensing and no other inputs. Require at most 12% step overshoot and a steady tracking error no larger than 0.40 mm for a +2 mm/s ramp.',
    deliverables: [
      'Compare K = 25 and K = 36 by calculating the damping ratio, first peak time, overshoot and ramp error.',
      'Find the complete permissible gain ranges from the two requirements and decide whether they intersect.',
      'Give a defensible change to the design study if the requirements conflict. Specify what should be rechecked.',
    ],
    review: [
      {
        text: 'The closed-loop denominator is s² + 6s + K. For K > 9 the damped frequency is √(K − 9) and ζωₙ = 3. At 25 the damping ratio is 0.6, first peak time 0.7854 s, overshoot 9.478% and ramp error 12/25 = 0.48 mm. At 36 they are 0.5, 0.6046 s, 16.303% and 0.3333 mm.',
      },
      {
        text: 'Here Kᵥ = K/6, so a 2 mm/s ramp leaves a positive lag of 12/K mm. Requiring 12/K ≤ 0.40 gives K ≥ 30. For K > 9, overshoot is exp[−3π/√(K − 9)]. The 12% cap requires K ≤ 9 + [3π/(−log 0.12)]² ≈ 28.759. The stable range 0 < K ≤ 9 has no overshoot and still fails the ramp target.',
      },
      {
        text: 'There is no common proportional gain. Investigate added damping or a dynamic compensator, then recompute the poles, ramp constant, step response including any added zero, noise sensitivity and required actuator effort.',
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Transfer Function Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/02%3A_Transfer_Function_Models',
      lookFor: 'Follow natural, step and sinusoidal response terms back to poles and zeros.',
    },
    {
      title: 'Iqbal · Control System Design Objectives',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/04%3A_Control_System_Design_Objectives',
      lookFor: 'Review the assumptions behind transient specifications and low-frequency tracking errors.',
    },
    {
      title: 'Åström and Murray · Dynamic Behavior',
      url: 'https://fbswiki.org/wiki/index.php/Dynamic_Behavior',
      lookFor: 'Check how sustained oscillations affect the existence of a final value.',
    },
  ],
} satisfies Week
