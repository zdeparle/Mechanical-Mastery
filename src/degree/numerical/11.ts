import figures from '../figures/numerical/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Stability, stiffness and implicit time steps',

  question:
    'A model contains a fast electrical mode that settles in milliseconds and a mechanical response lasting seconds. Why can a numerical solution grow after the fast physical disturbance has disappeared?',
  goals: [
    'Derive the amplification factors of explicit and implicit time integrators.',
    'Separate boundedness, decay, sign preservation and accuracy.',
    'Recognize a stiff system and formulate a nonlinear implicit step with a checked residual.',
  ],
  needs: [
    'Evaluate real and complex eigenmodes of a linear system.',
    'Advance an initial-value problem and apply a Newton correction.',
  ],
  sections: [
    {
      title: 'Test a decaying mode before integrating the whole system',
      steps: [
        {
          text: 'For y′ = λy set z = hλ. The exact step multiplies the solution by exp(z). A one-step numerical method often substitutes a function R(z). A perturbation in that mode changes by the same factor each step.',
          math: String.raw`y_{n+1}=R(z)y_n,\qquad |R(z)|<1\ \text{for strict decay}`,
        },
        {
          text: 'Forward Euler has R = 1 + z. Its absolute stability region is the disk |1 + z| ≤ 1. On the real negative axis strict decay requires 0 < h|λ| < 2. For a positive initial value to remain nonnegative, the upper limit tightens to h|λ| ≤ 1.',
        },
        {
          text: 'At h|λ| = 2 the sign flips and the magnitude never decays. For 1 < h|λ| < 2 the factor is negative with magnitude below one. The numerical solution alternates while decaying, although the real exponential never changes sign. Stability alone cannot justify the computed trajectory.',
        },
        {
          text: 'For a complex λ = −3 + 4i per second and h = 0.2 s, the forward Euler multiplier is 0.4 + 0.8i. Its magnitude is below one, yet the exact solution decays considerably faster.',
          math: String.raw`|1+h\lambda|=\sqrt{0.4^2+0.8^2}\approx0.894,\qquad |e^{h\lambda}|=e^{-0.6}\approx0.549`,
        },
        {
          text: 'For a purely imaginary nonzero λ the real part of 1 + hλ stays at one and its imaginary part adds to the squared magnitude. Every positive forward Euler step then amplifies the oscillation.',
        },
        {
          text: 'For a diagonalizable constant matrix, test the factors of the individual eigenvalues. Strongly nonorthogonal modes can combine into large transient amplification. A scalar stability check alone does not bound the size of every intermediate state.',
        },
      ],
    },
    {
      title: 'Trade an algebraic solve for a wider stability region',
      steps: [
        {
          text: 'Backward Euler evaluates the rate at the unknown new state. For y′ = λy move that term to the left to derive its amplification. The trapezoidal method averages the old and new rates. For this scalar mode the result is yₙ₊₁ = yₙ + z(yₙ + yₙ₊₁)/2. Collect the new-state terms on the left to read off the ratio.',
          math: String.raw`R_{\rm BE}(z)=\frac{1}{1-z},\qquad R_{\rm trap}(z)=\frac{1+z/2}{1-z/2}`,
        },
        {
          text: 'Both methods are A-stable. Their stability regions contain the full left half-plane. As z becomes large and negative, backward Euler drives its factor to zero, a property called L-stability together with A-stability. The trapezoidal factor approaches −1 and can preserve a spurious alternating transient.',
        },
        {
          text: 'A stiff problem often forces an explicit step much smaller than the scale required by the output of interest. Implicit methods remove some stability restrictions. They still need accuracy checks and time resolution for any initial layer the application needs.',
        },
        {
          text: 'Predict which integrator leaves the largest residual from a unit disturbance when h is ten decay times.',
          program: {
            source: `z = -10.0
factors = [1+z, 1/(1-z), (1+z/2)/(1-z/2)]
print([round(r**3, 6) for r in factors])`,
            output: '[-729.0, 0.000751, -0.296296]',
            explain:
              'After three steps the exact value is exp(−30). The explicit solution grows and the trapezoidal solution still alternates. The more dissipative backward step suppresses this fast component.',
          },
        },
      ],
    },
    {
      title: 'Solve each implicit step to an appropriate tolerance',
      steps: [
        {
          text: 'For a linear system y′ = Ay + b(t), backward Euler requires a solve with matrix I − hA. A fixed step and constant A allow reuse of the factorization. Construct the right-hand side from the old state and the new-time forcing.',
          math: String.raw`(I-hA)y_{n+1}=y_n+hb(t_{n+1})`,
        },
        {
          text: 'Consider two dimensionless inventories that exchange material at net rate x − 2y from the first to the second. With initial amounts (6, 0) and a unit step, backward Euler uses the same unknown transfer in both balances.',
          math: String.raw`2x^+-2y^+=6,\qquad -x^++3y^+=0`,
        },
        {
          text: 'Adding the rows gives x⁺ + y⁺ = 6. Combining this with x⁺ = 3y⁺ gives (4.5, 1.5). The final rate is 1.5, exactly the amount transferred over the unit step. Substituting the initial rate in either balance would change the method.',
        },
        {
          text: 'For nonlinear f, seek a root of the implicit step residual. Newton’s method solves a linearized equation for an increment and adds it to the current trial state w.',
          math: String.raw`g(w)=w-y_n-hf(t_{n+1},w),\quad (I-hJ_f(w))\delta=-g(w)`,
        },
        {
          text: 'Scale unknowns and residuals so incompatible units do not hide a failed component. Check the residual and correction relative to the step accuracy budget. If the algebraic solver stalls, report the failed step or retry from the last accepted state with a smaller step.',
        },
        {
          text: 'An accurate algebraic solve only establishes that the discrete update was followed. Independently refine h or use a known exact solution to test time accuracy.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Diagnose a fast mechanical mode',
      prompt:
        'A velocity perturbation satisfies v′ = −80v in seconds. Compare explicit Euler steps of 0.010, 0.020 and 0.025 s for a positive initial perturbation.',
      steps: [
        { text: 'The factors are 1 − 0.8 = 0.2, 1 − 1.6 = −0.6 and 1 − 2 = −1.' },
        {
          text: 'The first decays without a sign change. The second alternates while decaying. The third alternates forever in exact arithmetic and fails to reproduce the settling.',
        },
      ],
      check:
        'For 0.010 s the physical factor is exp(−0.8) ≈ 0.4493. Even the nonnegative numerical update dissipates too much.',
    },
    {
      title: 'Resolve a forced implicit step',
      prompt:
        'A sensor follows y′ = −40(y − u) per second. The input is already constant at 3 V. Starting at 1 V, use backward Euler over 0.10 s.',
      steps: [
        { text: 'The new state w satisfies w = 1 − 4(w − 3), so 5w = 13. The calculated output is 2.6 V.' },
        {
          text: 'The initial error relative to 3 V is −2 V. Multiplying by 1/(1 + 4) gives the remaining −0.4 V.',
        },
      ],
      check:
        'The exact value is 3 − 2exp(−4) ≈ 2.9634 V. The implicit result stays between the initial and equilibrium values but trails the response.',
    },
    {
      title: 'Inspect one Newton iteration',
      prompt:
        'For dimensionless y′ = −y², take a backward step from y = 1 with h = 0.5. Start Newton at w = 1. Choose the physically continuous nonnegative branch.',
      steps: [
        {
          text: 'The residual is g(w) = w − 1 + 0.5w², with derivative 1 + w. The first correction is −0.5/2 = −0.25, giving w = 0.75. On the nonnegative branch g′ ≥ 1, so the remaining absolute residual also bounds the algebraic error in w.',
        },
        {
          text: 'The remaining residual is 0.75 − 1 + 0.5·0.75² = 0.03125. Continue until the solve criterion is met. The positive root of this discrete equation is √3 − 1 ≈ 0.73205.',
        },
      ],
      check:
        'The exact differential equation gives y(0.5) = 2/3. Solving the discrete quadratic to more digits cannot remove the time error.',
    },
  ],
  practice: [
    {
      kind: 'number',unitWords:'v1',
      label: 'Upper endpoint of the step range',
      unit: 'ms',
      value: 8,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback:
            'That is the limit for a nonnegative factor. The strict decay boundary permits an alternating factor.',
        },
      ],
      prompt:
        'A stable scalar mode has λ = −250 s⁻¹. Find the upper boundary of forward Euler’s strict decay range in milliseconds. Report the boundary itself, which is excluded.',
      hint: 'Set 1 + hλ equal to −1 at the negative real boundary.',
      solution: [{ text: 'Solving 1 − 250h = −1 gives h = 2/250 = 0.008 s, or 8 ms.' }],
      check: 'At the boundary the factor is exactly −1 and a nonzero perturbation does not decay.',
    },
    {
      kind: 'choice',
      prompt:
        'A method has amplification (1 + z/2)/(1 − z/2). As a real negative z moves toward negative infinity, what happens to a fast initial disturbance after one step?',
      hint: 'Divide numerator and denominator by z.',
      options: [
        {
          text: 'The disturbance decays to zero.',
          feedback: 'Both leading terms have the same degree, so the ratio tends to a nonzero limit.',
        },
        {
          text: 'The magnitude grows without limit.',
          feedback: 'The denominator grows at the same rate as the numerator.',
        },
        {
          text: 'The multiplier approaches −1.',
          feedback: 'The limiting ratio is −1, so a very fast physical component can persist numerically.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The leading term ratio is (1/2)/(−1/2) = −1. For finite real negative z the factor magnitude is still less than one.',
        },
      ],
      check: 'At z = −100 the factor is −49/51, already close to that limit.',
    },
    {
      kind: 'number',
      label: 'Updated excess',
      unit: 'ΔK',
      value: 6,
      abs: 0.0005,
      slips: [
        {
          value: -18,
          feedback:
            'That is the forward Euler update. Backward Euler evaluates the cooling rate at the new state.',
        },
      ],
      prompt:
        'A temperature excess of 18 K obeys θ′ = −10θ with time in seconds. Find the backward Euler estimate after a 0.20 s step.',
      hint: 'Move the new-state decay term to the left.',
      solution: [{ text: 'The new excess w solves w = 18 − 2w. Thus 3w = 18 and w = 6 K.' }],
      check: 'The sign is retained, as expected from a positive backward Euler factor.',
    },
    {
      kind: 'choice',
      prompt:
        'An implicit time step converges to a residual near machine precision. Which evidence would test whether the computed response has small time-discretization error?',
      hint: 'Separate accuracy of the algebraic solve from the differential model.',
      options: [
        {
          text: 'Iterate the same algebraic solve to a tighter residual.',
          feedback: 'The discrete root has already been resolved to high precision.',
        },
        {
          text: 'Compare matching times on a finer time grid.',
          feedback: 'Refinement changes the discretization while preserving the physical test.',
        },
        {
          text: 'Verify A-stability of the time integration method.',
          feedback:
            'A-stability concerns amplification of a test equation and gives no endpoint accuracy guarantee.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Repeat the calculation at smaller steps with comparably tight nonlinear solves. Check endpoint changes, event times and any fast response relevant to the decision.',
        },
      ],
      check: 'Backward Euler can remain bounded even with a step much longer than the decay time.',
    },
    {
      kind: 'number',
      label: 'Amplification magnitude',
      unit: '',
      value: Math.sqrt(1.04),
      abs: 0.00055,
      slips: [
        {
          value: 1,
          feedback: 'That is the exact undamped magnitude. Evaluate the numerical factor 1 + iωh.',
        },
      ],
      prompt:
        'An undamped mode has λ = 10i s⁻¹. Find the forward Euler amplification magnitude at h = 0.02 s to three decimal places.',
      hint: 'Take the modulus of the complex number 1 + 0.2i.',
      solution: [{ text: 'The modulus is √(1² + 0.2²) = √1.04 ≈ 1.020.' }],
      check: 'Any fixed positive step gives a magnitude above one for this purely imaginary nonzero mode.',
    },
  ],
  assignment: {
    title: 'Choose an integrator for a two-mode sensor',
    brief:
      'The output in volts is y = a + b. In seconds, a′ = −a and b′ = −1000b. Initially a = 1 V and b = 0.05 V. Only the output at 0.10 s must agree with the exact value within 0.001 V. Compare constant 0.020 and 0.010 s steps.',
    deliverables: [
      'Derive the two exact factors and diagnose forward Euler for each step.',
      'Tabulate backward Euler and trapezoidal endpoint voltages for both step sizes. State which meet the tolerance.',
      'Recommend a tested method and step for the stated endpoint. Reassess if the first millisecond becomes part of the requirement.',
    ],
    review: [
      {
        text: 'The exact output is exp(−0.1) + 0.05exp(−100) ≈ 0.9048374 V. Forward Euler gives fast factors −19 and −9. Both grow in magnitude.',
      },
      {
        text: 'Raise each mode’s factor to the appropriate fifth or tenth power before combining. Backward Euler gives 0.9057308 and 0.9052870 V. The trapezoidal method gives 0.8865020 and 0.9057037 V.',
      },
      {
        text: 'The endpoint errors are about 0.000893 and 0.000450 V for backward Euler and 0.01834 and 0.000866 V for the trapezoidal method, in decreasing step-size order. Both backward estimates and only the finer trapezoidal estimate pass. Backward Euler at 0.020 s uses only five steps and is a defensible endpoint choice here. It provides no sample inside the first millisecond. A transient requirement would demand smaller early steps and a separate accuracy check there.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Stiffness',
      url: 'https://fncbook.com/python/stiffness/',
      lookFor:
        'Compare the fast and slow scales of a stiff test problem with the steps taken by different methods.',
    },
    {
      title: 'Driscoll & Braun · Implementation of multistep methods',
      url: 'https://fncbook.com/python/implicit/',
      lookFor:
        'Inspect the equation that an implicit step must solve and how the old state enters its residual.',
    },
    {
      title: 'Driscoll & Braun · Absolute stability',
      url: 'https://fncbook.com/python/absstab-diffusion/',
      lookFor: 'Relate eigenvalues with large negative real parts to absolute stability restrictions.',
    },
  ],
} satisfies Week
