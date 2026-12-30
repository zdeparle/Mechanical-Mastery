import figures from '../figures/numerical/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Runge–Kutta integration and local error',

  question:
    'A thermal simulation reaches the right temperature after the first second but drifts by the end of a cycle. How should you choose a time step, and which error does a solver actually control?',
  goals: [
    'Build a coupled first-order state from a physical initial-value problem.',
    'Compute full Runge–Kutta stages with consistent states, times and units.',
    'Estimate local integration error, accept or reject a step and verify an endpoint independently.',
  ],
  needs: [
    'Model a first-order differential equation with a specified initial value.',
    'Use Taylor series and distinguish a slope from a finite change.',
  ],
  sections: [
    {
      title: 'Store all state variables at one time',
      steps: [
        {
          text: 'Write the problem as y′ = f(t,y), with y(t₀) given. The rate supplied to an integrator must describe the entire current state. For a mass–spring–damper with displacement x and velocity v, the acceleration follows from the signed force balance.',
          math: String.raw`\frac d{dt}\begin{bmatrix}x\\v\end{bmatrix}=\begin{bmatrix}v\\(F(t)-cv-kx)/m\end{bmatrix}`,
        },
        {
          text: 'Forward Euler multiplies each old-state rate by the same time step h. Store both increments before changing either component. Using the new velocity to advance position gives a different method with its own accuracy and stability.',
          math: String.raw`y_{n+1}=y_n+h f(t_n,y_n)`,
        },
        {
          text: 'A Taylor expansion from an exact starting state leaves an error O(h²) in one Euler update. Over a fixed interval with a smooth, Lipschitz right-hand side, the accumulated global error is generally O(h). Each halving doubles the number of updates.',
        },
      ],
    },
    {
      title: 'Improve the slope before advancing',
      steps: [
        {
          text: 'Explicit midpoint predicts a state half a step forward with the initial slope. Re-evaluate the rate there, then use that midpoint rate over the full step. Both the time and the state in the second evaluation move forward.',
          math: String.raw`k_1=f(t,y),\quad k_2=f(t+h/2,y+hk_1/2),\quad y^+=y+hk_2`,
        },
        {
          text: 'Heun’s second-order method instead predicts an endpoint with Euler and averages the initial and predicted endpoint rates. Both methods match the second-order Taylor terms for smooth problems.',
        },
        {
          text: 'For a linear test rate λy, write z = hλ. In Heun’s method the trial endpoint is (1 + z)y. Feeding that back into the second rate and taking the average gives the step multiplier directly.',
          math: String.raw`y^+=y+\frac{z}{2}[y+(1+z)y]=(1+z+z^2/2)y`,
        },
        {
          text: 'This factor is the output of one step from a unit starting value. Identical steps multiply it repeatedly. Expanding the stage equations this way also shows where the polynomial first departs from the exponential.',
        },
        {
          text: 'Classical RK4 starts with the same k₁ and k₂ as explicit midpoint. The first midpoint rate k₂ predicts a second midpoint state and that state gives k₃. The endpoint trial uses k₃. Here each k is a rate. Multiply by h only where converting that rate into a state change.',
          math: String.raw`\begin{aligned}k_3&=f(t+h/2,y+hk_2/2)\\ k_4&=f(t+h,y+hk_3)\\ y^+&=y+\tfrac h6(k_1+2k_2+2k_3+k_4)\end{aligned}`,
        },
        {
          text: 'Predict the change after one explicit midpoint step for the dimensionless equation y′ = t + y. Keep the midpoint trial state distinct from the accepted state.',
          program: {
            source: `def f(t, y):
    return t + y
t, y, h = 0, 1, 0.5
trial = y + h*f(t, y)/2
k2 = f(t+h/2, trial)
print(trial, k2, y+h*k2)`,
            output: '1.25 1.5 1.75',
            explain:
              'The time argument moves to 0.25 and the trial value to 1.25. The full increment uses the new slope but starts at y = 1.',
          },
        },
      ],
    },
    {
      title: 'Estimate, reject and verify',
      steps: [
        {
          text: 'Take one step of length h and two steps of length h/2 starting from exactly the same state. For a smooth order-p method the coarse local error scales like h to the power p + 1. Each half step contributes about 2⁻⁽ᵖ⁺¹⁾ of the coarse local error. Across both half steps their leading total is about 2 × 2⁻⁽ᵖ⁺¹⁾ = 2⁻ᵖ times the coarse error.',
        },
        {
          text: 'Estimate the signed correction to the fine result. Normalize each component by an absolute tolerance in its own units plus a dimensionless relative tolerance times a state scale. A positive absolute allowance matters near zero.',
          math: String.raw`e_i\approx\frac{y_{i,\rm fine}-y_{i,\rm coarse}}{2^p-1},\qquad r=\max_i\frac{|e_i|}{a_i+b_i\max(|y_i|,|y_{i,\rm fine}|)}`,
        },
        {
          text: 'Accept the fine state if r ≤ 1. Otherwise restore the original state and time, reduce h and retry. For r positive, raise r to −1/(p + 1) and multiply by a 0.9 safety factor to obtain a step multiplier. Cap changes, including growth when r is zero.',
          math: String.raw`h_{\rm try}=0.9h\,r^{-1/(p+1)}`,
        },
        {
          text: 'Take the dimensionless IVP y′ = t − 2y with y(0) = 1 and h = 0.5. The two RK4 midpoint evaluations share time 0.25 but use different states. The first trial state is 0.5 and the next is 0.8125. The endpoint trial uses 0.3125.',
          math: String.raw`(k_1,k_2,k_3,k_4)=(-2,-0.75,-1.375,-0.125),\qquad y^+=0.46875`,
        },
        {
          text: 'Substituting the endpoint trial as the accepted state would return 0.3125 and skip the weighted update. A quick independent check comes from the exact solution y = t/2 − 1/4 + 1.25 exp(−2t), which gives about 0.45985 at this step end.',
        },
        {
          text: 'Embedded methods reuse stages between estimates of different order. Confirm the error model before choosing the controller exponent. A small local estimate cannot certify a final event time. Split at known input changes and repeat the full simulation at tighter tolerances.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Advance a free mass and spring',
      prompt:
        'A 2 kg mass on an 8 N/m spring starts at x = 0.50 m and v = 0.20 m/s with no damping or input. Use an explicit midpoint step of 0.10 s.',
      steps: [
        {
          text: 'The first rates are v = 0.20 m/s and a = −4x = −2 m/s². The trial midpoint is x = 0.51 m, v = 0.10 m/s.',
        },
        {
          text: 'At the midpoint the acceleration is −2.04 m/s². Starting again at the initial state gives x⁺ = 0.50 + 0.10·0.10 = 0.51 m and v⁺ = 0.20 − 0.10·2.04 = −0.004 m/s.',
        },
      ],
      check:
        'Mechanical energy changes from 1.04 to 1.040416 J. The small drift can accumulate in a long undamped simulation.',
    },
    {
      title: 'Check the order of a decay step',
      prompt:
        'A signal obeys y′ = −y per second with y(0) = 1. Compare Euler, explicit midpoint and RK4 after a single 0.5 s step.',
      steps: [
        { text: 'Euler gives 1 − 0.5 = 0.5. Midpoint uses trial value 0.75, giving 1 − 0.5·0.75 = 0.625.' },
        {
          text: 'The RK4 rates are −1, −0.75, −0.8125 and −0.59375 per second. The weighted update gives 0.6067708.',
        },
        { text: 'The exact value is exp(−0.5) ≈ 0.6065307. The RK4 error here is about +0.0002401.' },
      ],
      check:
        'Matching more terms of the exponential reduces the error in this example. Compare costs over an entire interval before choosing a method.',
    },
    {
      title: 'Reject an optimistic step',
      prompt:
        'An order-four step-doubling estimate gives a largest normalized component error of 4 for h = 0.10 s. Use a 0.9 safety factor with no clipping for this trial.',
      steps: [
        {
          text: 'The error ratio exceeds one. Keep the old state and time. The estimate varies like h⁵, so set the proposed factor to 0.9 divided by the fifth root of four.',
        },
        {
          text: 'The factor is about 0.68207. Retry the same starting state with h ≈ 0.06821 s and measure the new ratio.',
        },
      ],
      check:
        'A fifth-power model predicts a new ratio of 0.9⁵ ≈ 0.5905. That prediction requires another check.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Midpoint position',
      unit: 'm',
      value: 0.44,
      abs: 0.0005,
      slips: [
        {
          value: 0.4,
          feedback: 'That uses the initial velocity. Predict the velocity halfway through the step first.',
        },
      ],
      prompt:
        'A carriage starts at x = 0, v = 2 m/s and has constant acceleration +2 m/s². Find x after one explicit midpoint step of 0.20 s.',
      hint: 'The trial velocity changes over 0.10 s. Use that velocity for the full position update.',
      solution: [
        { text: 'The trial velocity is 2 + 2·0.10 = 2.2 m/s. Multiplication by 0.20 s gives 0.44 m.' },
      ],
      check: 'Constant acceleration gives the same displacement by v₀h + ah²/2.',
    },
    {
      kind: 'choice',
      prompt:
        'An acceleration depends on displacement. During a forward Euler step the code updates x first, then evaluates the acceleration using this changed x. What happened?',
      hint: 'List the state at which each component of the derivative was evaluated.',
      options: [
        {
          text: 'The code implemented standard forward Euler twice.',
          feedback: 'Two forward Euler steps would advance both components twice.',
        },
        {
          text: 'The two component rates came from different states.',
          feedback: 'This is a sequential update. It can differ from the simultaneous forward Euler formula.',
        },
        {
          text: 'The update is automatically fourth order.',
          feedback: 'There are no fourth-order conditions imposed by this ordering.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Compute all rates from the saved old state before applying a forward Euler increment. A sequential method needs a separate analysis.',
        },
      ],
      check: 'At v ≠ 0 the first update can change the spring force used by the second.',
    },
    {
      kind: 'number',
      label: 'Signed fine correction',
      unit: 'mm',
      value: 0.003,
      abs: 0.000005,
      slips: [{ value: 0.045, feedback: 'Divide the difference by 2⁴ − 1 for fourth-order step doubling.' }],
      prompt:
        'Starting from the same state, a single RK4 step gives 2.000 mm and two half steps give 2.045 mm. Estimate the signed correction to the two-half-step result assuming leading fourth-order behavior.',
      hint: 'The two half-step errors together are about one sixteenth of the one-step error.',
      solution: [
        { text: 'The correction is (2.045 − 2.000)/15 = +0.003 mm. The extrapolated estimate is 2.048 mm.' },
      ],
      check: 'The deviations of 2.000 and 2.045 from 2.048 are in ratio sixteen.',
    },
    {
      kind: 'choice',
      prompt:
        'An actuator command jumps at a known time inside a proposed RK4 step. How should a code that assumes smooth forcing handle it?',
      hint: 'Identify the interval on which each Taylor expansion applies.',
      options: [
        {
          text: 'Force a step boundary at the jump and restart with the new input.',
          feedback:
            'Integrate the preceding segment with its own limiting input and use the new value on the following segment.',
        },
        {
          text: 'Ignore it whenever the stage weights sum to one.',
          feedback: 'Weight normalization gives constant-rate consistency only.',
        },
        {
          text: 'Keep halving the absolute tolerance while leaving all stage evaluations unchanged.',
          feedback: 'A tolerance change alone does not sample a missed discontinuity.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'End the old interval with the left-limit input, including its final RK stage. Start the next interval with the right-limit input. Carry the continuous state forward unless the physical model specifies a state jump.',
        },
      ],
      check:
        'The same treatment handles known switching times even when the forcing derivative is undefined there.',
    },
    {
      kind: 'number',
      label: 'Normalized displacement error',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback:
            'That ratio uses the absolute tolerance alone. Add the relative allowance at the stated scale.',
        },
      ],
      prompt:
        'An error estimate has magnitude 0.004 mm. The absolute allowance is 0.001 mm, the relative allowance is 0.0005 and the displacement scale is 2 mm. Find the normalized component error.',
      hint: 'First convert the relative allowance into millimeters.',
      solution: [
        {
          text: 'Use the additive scale from the lesson. The relative term contributes 0.0005 × 2 mm = 0.001 mm. With the absolute term the allowance is 0.002 mm, so the normalized error is 0.004/0.002 = 2.',
        },
      ],
      check: 'This component alone exceeds the acceptance limit of one.',
    },
  ],
  assignment: {
    title: 'Verify a cooling solver against a closed form',
    brief:
      'A well-mixed body starts at 100 °C in 20 °C air. The temperature excess θ satisfies θ′ = −θ/2 with seconds as the time unit. Compute the temperature at 2 s by classical RK4. The requested endpoint accuracy is 0.010 °C.',
    deliverables: [
      'Derive the RK4 amplification polynomial for a scalar decay and tabulate endpoint temperatures using 1, 2 and 4 equal steps.',
      'Estimate fine-grid endpoint errors by successive differences. Identify the first tested grid meeting the actual tolerance.',
      'Compare with the exact exponential and explain why the coarsest refinement pair can misestimate the error.',
    ],
    review: [
      {
        text: 'Set z = −h/2. For nonzero starting excess, divide each stage state by that excess. The four ratios are 1, 1 + z/2, 1 + z/2 + z²/4 and 1 + z + z²/2 + z³/4. Multiply their weighted average with weights (1, 2, 2, 1)/6 by z and add 1 to obtain R = 1 + z + z²/2 + z³/6 + z⁴/24. For n steps the final temperature is 20 + 80Rⁿ. The three results are 50.000000, 49.453668 and 49.431536 °C.',
      },
      {
        text: 'The estimated magnitudes from successive differences divided by fifteen are 0.036422 and 0.001475 °C. The four-step calculation meets the target by this estimate.',
      },
      {
        text: 'The exact value is 20 + 80/e ≈ 49.430355 °C. The absolute errors are about 0.569645, 0.023312 and 0.001181 °C. Only four steps qualify here. The coarsest pair includes substantial terms beyond the leading fourth-order error.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Euler’s method',
      url: 'https://fncbook.com/python/euler/',
      lookFor: 'Compare the one-step truncation estimate with the accumulated error over a fixed interval.',
    },
    {
      title: 'Driscoll & Braun · Runge–Kutta methods',
      url: 'https://fncbook.com/python/rk/',
      lookFor: 'Track stage times and state arguments through an explicit Runge–Kutta formula.',
    },
    {
      title: 'Driscoll & Braun · IVP systems',
      url: 'https://fncbook.com/python/systems/',
      lookFor: 'Write the two-component state for a mechanical oscillator and identify both rates.',
    },
  ],
} satisfies Week
