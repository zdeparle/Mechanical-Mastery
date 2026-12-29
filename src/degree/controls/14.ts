import figures from '../figures/controls/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Servo design and independent acceptance tests',

  question:
    'Three candidate gains all look good on a nominal position step. Which one still meets the error, overshoot and actuator limits after a gain change, a late command and a noisy measurement?',
  goals: [
    'Translate a servo requirement into reproducible physical-output and actuator checks.',
    'Implement a held-command model with explicit sampling, saturation, noise and delay conventions.',
    'Select a candidate on declared design cases and challenge the locked design on a separate acceptance case.',
  ],
  needs: [
    'Form one-step sampled models and check discrete pole stability.',
    'Separate sensor error, physical output and delivered actuator effort.',
    'Compute maxima over a specified window and trace a short recurrence.',
  ],
  sections: [
    {
      title: 'Define the decision and the measurement first',
      steps: [
        {
          text: 'For a point-to-point move, specify the initial position, command, time horizon, allowed peak position, late tracking band and delivered actuator effort. Define indices precisely. A state at sample k is observed before the command for interval k is calculated.',
        },
        {
          text: 'Suppose the command is a positive position step r from zero. Score overshoot in position units as the maximum excursion above r, with a minimum of zero. For a late window beginning at sample m, score the largest absolute true position error, including the final state xₙ.',
          math: String.raw`O=\max(0,\max_{0\le k\le n}x_k-r),\qquad E=\max_{m\le k\le n}|r-x_k|`,
        },
        {
          text: 'For n held intervals the delivered commands have indices 0 through n − 1. A late effort bound from interval m excludes the initial move. A rate limit or an energy budget would require additional checks beyond a peak velocity or force.',
        },
        {
          text: 'For thermal loading in a constant resistance R, a trial of duration T dissipates energy R times the integral of current squared. A constant current with the same heating defines the RMS value. Each held interval contributes its duration times its squared level.',
          math: String.raw`I_{\rm rms}^2=\frac1T\int_0^T i(t)^2dt,\qquad I_{\rm rms}^2=\frac{\sum_j I_j^2\,\Delta t_j}{\sum_j\Delta t_j}\quad\text{for held levels}`,
        },
        {
          text: 'Use the integral during a ramp. A current rising linearly from 0 to 12 A in 0.30 s and then falling instantly to zero for the remaining 0.70 s gives mean square 12² × 0.30/3 = 14.4 A². The factor one third comes from integrating the squared normalized ramp. The RMS current is about 3.795 A.',
        },
        {
          text: 'In a simulated model the true state is available. In a physical acceptance study use an independent measurement channel with known accuracy and timing. Never certify the physical position solely from an intentionally corrupted feedback signal.',
        },
      ],
    },
    {
      title: 'Write the recurrence in execution order',
      steps: [
        {
          text: 'Consider a simplified inner drive that converts a held velocity request uₖ to actual velocity buₖ + d. The factor b is dimensionless and d is a signed drift in mm/s. For fixed b and d, integration over a held interval is exact.',
          math: String.raw`x_{k+1}=x_k+h(bu_k+d),\qquad y_{m,k}=x_k+n_k`,
        },
        {
          text: 'First sample the position, then compute vₖ = K(r − yₘ,ₖ). Clip this request to ±U to get cₖ. Apply cₖ immediately or apply the previous clipped command cₖ₋₁ if there is a one-sample delay. Store the current cₖ even if delayed.',
        },
        {
          text: 'The following routine accepts a signed amplitude a for the deterministic alternating sensor perturbation a(−1)ᵏ. Predict the first three positions in the short delayed trial. The returned state list includes its initial value.',
          program: {
            source: `def run(K, b, d, a, late, h=.02, n=25):
    x, u, held = [0.0], [], 0.0
    for k in range(n):
        y = x[-1] + a*(-1)**k
        c = max(-10, min(10, K*(1-y)))
        u.append(held if late else c)
        held = c
        x.append(x[-1]+h*(b*u[-1]+d))
    return x, u
x, u = run(10, 1, 0, 0, True, n=3)
print([round(v, 4) for v in x])`,
            output: '[0.0, 0.0, 0.2, 0.4]',
            explain:
              'The delayed actuator starts with zero. The first two computed commands are both 10 mm/s because the position has not moved at the second sampling instant.',
          },
        },
        {
          text: 'Read the printed positions as samples 0 through 3. The increments of 0, 0.2 and 0.2 mm over 0.020 s imply delivered velocities 0, 10 and 10 mm/s. The request calculated at sample 2 is 8 mm/s. It has been stored for the next interval and has yet to affect this record. Extending the same trial by one update would place the stage at 0.56 mm.',
        },
        {
          text: 'Test the implementation against a hand step, a zero-gain case and a known unsaturated pole before relying on a comparison. Reset every state and delay buffer for each run. An alternating tone represents one repeatable stress case, not a stochastic noise model.',
        },
      ],
    },
    {
      title: 'Build a defensible verification record',
      steps: [
        {
          text: 'For the local unsaturated error dynamics without disturbances, immediate feedback has pole 1 − hbK. With one-sample delay the polynomial is z² − z + hbK. These provide analytic stability screens and checks on sign and timing.',
        },
        {
          text: 'Run a nominal case and separate changes that test load, gain, delay, sensor uncertainty and clipping. Preserve initial conditions, time step, command order, exact settings and score definitions. Compare against predeclared limits before ranking the acceptable candidates.',
        },
        {
          text: 'Hold back an independent case from tuning. Freeze the candidate and its thresholds before evaluating it. If the case fails and a gain is changed, retain the failed record and reserve fresh evidence for the revised design.',
        },
        {
          text: 'State the limits of the model. With a truly constant velocity over each interval, position is linear between samples and its extreme values occur at interval ends. Additional drive inertia, rate limits or structural modes can introduce peaks absent from this recurrence.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Score a short recorded move',
      prompt:
        'Use a separate synthetic record to practice scoring, without assuming the constant-velocity model above. For a command of 1 mm, positions at samples 0 through 5 are 0, 0.7, 1.09, 1.03, 0.98 and 1.01 mm. Delivered commands over the five intervals are 8, 6, −2, −1 and 0.6 mm/s. Find overshoot, late position error and late peak absolute command from index three.',
      steps: [
        {
          text: 'The maximum position is 1.09 mm, giving 0.09 mm overshoot. From sample three the absolute errors are 0.03, 0.02 and 0.01 mm, whose maximum is 0.03 mm.',
        },
        {
          text: 'The late commands are u₃ = −1 and u₄ = 0.6 mm/s. The largest magnitude is 1 mm/s. There is no interval command u₅ in this record.',
        },
      ],
      check: 'The late position maximum need not occur at the same index as the all-time position maximum.',
    },
    {
      title: 'Derive a feasibility bound before tuning',
      prompt:
        'An axis obeys ẋ = bu + d with b = 0.8, |u| ≤ 10 mm/s and d = −0.1 mm/s. Starting from zero, can any controller reach the lower edge of a 1.00 ± 0.02 mm band in 0.10 s?',
      steps: [
        {
          text: 'Even a continuously maximal positive request gives speed at most 0.8·10 − 0.1 = 7.9 mm/s. In 0.10 s the best possible displacement is 0.79 mm.',
        },
        {
          text: 'The lower edge is 0.98 mm. Reaching it requires at least 0.98/7.9 ≈ 0.1241 s in the idealized model.',
        },
      ],
      check:
        'Changing feedback gain cannot overcome this velocity limit. An initial command delay only lengthens the earliest possible arrival.',
    },
    {
      title: 'Screen a candidate locally before running a step',
      prompt:
        'Use h = 0.025 s, b = 1.2 and K = 25 s⁻¹. Compare local stability for immediate and one-sample-late proportional control. Ignore clipping and noise for this calculation.',
      steps: [
        { text: 'The dimensionless product hbK is 0.75. The immediate pole is 0.25, which is stable.' },
        {
          text: 'The delayed polynomial is z² − z + 0.75. The complex pair has magnitude √0.75 ≈ 0.866, also below one.',
        },
        {
          text: 'The delayed loop has oscillatory modes even though the immediate one is monotone in this local model.',
        },
      ],
      check:
        'Local stability permits proceeding to a large-step evaluation. It cannot certify a peak limit during command clipping.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'First updated position',
      unit: 'mm',
      value: 0.158,
      abs: 0.000005,
      slips: [
        {
          value: 0.198,
          feedback: 'The delivered command is clipped before multiplication by the plant gain 0.8.',
        },
      ],
      prompt:
        'A stage starts at zero. An immediate controller requests 14 mm/s with clipping at ±10 mm/s. The actual velocity law is ẋ = 0.8u − 0.1 in mm/s. Use one interval of 0.020 s. Find the new position.',
      hint: 'Use the clipped input and add the signed drift before multiplying by the interval.',
      solution: [
        {
          text: 'The delivered request is 10 mm/s. The actual speed is 0.8·10 − 0.1 = 7.9 mm/s. The displacement is 0.020·7.9 = 0.158 mm.',
        },
      ],
      check:
        'It is less than both the ideal requested displacement and the displacement for a unit-gain undisturbed drive.',
    },
    {
      kind: 'choice',
      prompt:
        'A test requires physical position error within 0.02 mm. A known perturbation was deliberately added to the feedback reading in a simulated trial. Which record supports this specific check?',
      hint: 'The controller acts on the measurement, while the requirement is written for physical position.',
      options: [
        {
          text: 'The perturbed sensor position at the check times.',
          feedback: 'It can differ from true position by the injected error.',
        },
        {
          text: 'The simulated true position at the check times.',
          feedback: 'This distinguishes actual modeled tracking from what the controller observed.',
        },
        {
          text: 'The controller command at the final check time.',
          feedback: 'A small final command need not imply a small position error.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Calculate the physical tracking metric from the model state. Retain the measured signal to explain why the actuator responded as it did.',
        },
      ],
      check: 'An independent reference and its own uncertainty would be needed in a real measurement.',
    },
    {
      kind: 'number',
      label: 'Largest late absolute error',
      unit: 'mm',
      value: 0.03,
      abs: 0.00005,
      slips: [
        {
          value: 0.01,
          feedback: 'That is the final error magnitude. The requirement covers every listed sample.',
        },
      ],
      prompt:
        'A command is fixed at 2 mm. Late-window positions are 2.02, 1.97, 2.00 and 1.99 mm. Find the maximum absolute position error in this window.',
      hint: 'Form the absolute departure from 2 mm for every sample.',
      solution: [{ text: 'The magnitudes are 0.02, 0.03, 0 and 0.01 mm. Their maximum is 0.03 mm.' }],
      check:
        'The largest deviation is a shortfall below the target, even though the first reading is above it. No acceptance limit is given in this example.',
    },
    {
      kind: 'choice',
      prompt:
        'The locked controller fails its reserved acceptance case. The team changes the gain until that case passes. What should happen before claiming independent confirmation?',
      hint: 'Ask whether the failed case has now influenced the controller selection.',
      options: [
        {
          text: 'Test the frozen revision on a fresh reserved case.',
          feedback: 'Keep the failed run. Once used for tuning, that case is development evidence. A new reserved case can check the frozen revision independently.',
        },
        {
          text: 'Remove the failed trial from the revised report.',
          feedback: 'Preserving failed trials is important for explaining how the design evolved.',
        },
        {
          text: 'Repeat the same deterministic run with the final gains.',
          feedback: 'Repeated evaluation of identical data creates no new independent evidence.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Document the changed design and retain the formerly reserved case as a regression test. Set fresh acceptance evidence aside before further tuning.',
        },
      ],
      check:
        'Reproducibility of a calculation and independence of a validation case are different properties.',
    },
    {
      kind: 'number',
      label: 'Maximum attainable displacement',
      unit: 'mm',
      value: 0.72,
      abs: 0.0005,
      slips: [
        {
          value: 0.9,
          feedback: 'The command limit must be converted into actual velocity using the given drive gain.',
        },
      ],
      prompt:
        'A kinematic stage has ẋ = 0.8u in mm/s with |u| ≤ 9 mm/s and no delay. What is the greatest positive displacement possible over 0.10 s?',
      hint: 'Use the largest allowed positive velocity over the whole interval.',
      solution: [{ text: 'The maximum actual speed is 0.8·9 = 7.2 mm/s, giving 0.72 mm in 0.10 s.' }],
      check: 'A larger displacement requirement would need a changed time allowance or actuator model.',
    },
  ],
  assignment: {
    title: 'Qualify a gain against a reserved servo case',
    brief:
      'Use the exact recurrence in this lesson at h = 0.020 s for 25 intervals, x₀ = 0 mm, r = 1 mm, previous command zero, and clipping at ±10 mm/s. Noise is a(−1)ᵏ mm. Compare K = 15, 18 and 20 s⁻¹ on cases (b,d,a,delay in samples) of (1,0,0,0), (0.8,−0.1,0.004,0) and (1.2,0,0.004,1), with d in mm/s. Require peak x ≤ 1.100 mm, maximum |1 − x| over samples 15–25 ≤ 0.020 mm and maximum |u| over intervals 15–24 ≤ 0.400 mm/s. Reserve (1.15,−0.05,−0.005,1) for the final check.',
    deliverables: [
      'Derive the local stability checks and verify one update by hand. Compute the three performance metrics for each gain in each design case.',
      'Choose and freeze one gain using only the design cases. Report each rejected gain’s limiting case.',
      'Run the reserved case once on the chosen gain. State the result and identify a limitation that would matter before any physical application.',
    ],
    review: [
      {
        text: 'For immediate control |1 − hbK| < 1 requires 0 < hbK < 2. With one delayed sample the quadratic test reduces the upper bound to 1. Across the design cases hbK ranges from 0.24 to 0.48, within both limits. In the slow case all three initial requests clip at +10 mm/s, giving x₁ = 0.158 mm. In the delayed case x₁ = 0 because the previous command is zero.',
      },
      {
        text: 'Each row below gives (peak x in mm, late error in mm, late command magnitude in mm/s). Within each gain group the cases follow the order nominal, slower drive, delayed drive. Compare unrounded scores with the limits.',
        math: String.raw`\begin{array}{r|rrr}K&x_{\max}&E&|u|_{\rm late}\\\hline 15&0.99984&0.00581&0.08720\\15&0.99059&0.02808&0.48122\\15&1.04233&0.00084&0.06462\\\hline18&0.99998&0.00189&0.03400\\18&0.99331&0.01642&0.36749\\18&1.09050&0.00245&0.09727\\\hline20&0.99999&0.00087&0.01741\\20&0.99435&0.01222&0.32446\\20&1.11360&0.00647&0.14317\end{array}`,
      },
      {
        text: 'Gain 15 fails the slow case with late error about 0.02808 mm and command 0.48122 mm/s. Gain 20 reaches 1.11360 mm in the delayed case. Gain 18 passes all three. Its worst design-case peak is 1.09050 mm, late error 0.01642 mm and late command 0.36749 mm/s.',
      },
      {
        text: 'For the frozen gain 18 the reserved case gives peak 1.07393 mm, late error 0.00344 mm and late command 0.15905 mm/s. The three model checks pass. The tightest design-case margins for the selected gain are about 0.00950 mm on peak position, 0.00358 mm on late error and 0.03251 mm/s on late effort. Additional drive dynamics or a different noise spectrum could consume these margins.',
        program: {
          source: `x, u, last = [0.0], [], 0.0
for k in range(25):
    err = 1-x[-1]+.005*(-1)**k
    cmd = max(-10, min(10, 18*err))
    u.append(last)
    x.append(x[-1]+.02*(1.15*last-.05))
    last = cmd
score = [max(x), max(abs(1-p) for p in x[15:]), max(map(abs,u[15:]))]
print([round(v, 5) for v in score])`,
          output: '[1.07393, 0.00344, 0.15905]',
          explain:
            'The delayed drive uses last before updating it. The noise amplitude is negative in this reserved case, so its sign is positive inside the measured-error expression.',
        },
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Design of Sampled-Data Systems',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/07%3A_Design_of_Sampled-Data_Systems',
      lookFor: 'Track the time at which a computed command reaches the hold and the state is sampled.',
    },
    {
      title: 'Åström and Murray · Robust Performance',
      url: 'https://fbswiki.org/wiki/index.php/Robust_Performance',
      lookFor: 'Compare nominal stability and performance with performance under explicit model variations.',
    },
    {
      title: 'Åström and Murray · Fundamental Limits',
      url: 'https://fbswiki.org/wiki/index.php/Fundamental_Limits',
      lookFor: 'Identify pressure on control effort, noise and tracking when raising feedback gain.',
    },
  ],
} satisfies Week
