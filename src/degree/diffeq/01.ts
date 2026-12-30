import figures from '../figures/diffeq/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Initial data, slope fields and Euler steps',

  question:
    'A probe takes time to respond to a sudden temperature change. What can its initial reading and its present rate tell you about the next sample, and when should you distrust that prediction?',
  goals: [
    'Translate a storage balance into an initial value problem with a stated time scale and domain.',
    'Verify a proposed trajectory and distinguish local uniqueness from global existence.',
    'Construct forward Euler steps, locate slopes in the time-state plane and assess error by refinement.',
  ],
  needs: [
    'Differentiate a product and a composite function.',
    'Read a first-order Taylor approximation and a definite integral.',
    'Convert physical rates to consistent time and quantity units.',
  ],
  sections: [
    {
      title: 'Start from what can accumulate',
      steps: [
        {
          text: 'In a well-mixed body, heat input changes a single representative temperature T. Let C be constant thermal capacity in J/K, G the thermal conductance to a bath in W/K and P a prescribed heater power in W. Count heat entering the body as positive.',
        },
        {
          text: 'A hotter body loses heat to the bath. Subtracting that loss from the input gives the instantaneous rate of increase of stored energy. Divide by C to obtain the slope of temperature.',
          math: String.raw`C\frac{dT}{dt}=P(t)-G(T-T_b),\qquad T(0)=T_i`,
        },
        {
          text: 'This is a first-order ordinary differential equation because its highest derivative is first order and there is one independent variable, time. The equation and specified starting value make an initial value problem, or IVP.',
        },
        {
          text: 'A time scale C/G, for positive G, has units of seconds. Compare C/G with the time needed for heat to spread through the body. A single temperature is credible when internal differences decay much faster than the body exchanges heat with the bath. If those times are comparable, the probe location can matter. A valid mathematical solution can still describe the wrong physical model.',
        },
      ],
    },
    {
      title: 'A local direction is a condition on a whole curve',
      steps: [
        {
          text: 'An equation y′ = f(t, y) assigns a slope at every allowed pair (t, y). A slope field records these directions. A solution must pass through its starting point and follow the assigned tangent at every point on its interval.',
        },
        {
          text: 'To verify a candidate, check the initial value, compute its derivative, substitute into both sides and state where each expression is defined. Equality at one time alone leaves the remaining trajectory open.',
        },
        {
          text: 'A useful sufficient condition for local uniqueness is continuity of f and of its partial derivative with respect to y in a rectangle around the initial point. A unique solution then exists for some interval around the start. This test is sufficient and can be inconclusive when a hypothesis fails.',
        },
        {
          text: 'Even smooth f can produce unbounded growth at finite time. A physical limit, such as an empty tank, can also end the validity of a trajectory before any algebraic singularity.',
        },
      ],
    },
    {
      title: 'Make one step with the information available',
      steps: [
        {
          text: 'Integrating the slope over one step gives the exact change. Forward Euler freezes the slope at the left endpoint of a step of length h.',
          math: String.raw`y(t+h)-y(t)=\int_t^{t+h} f(s,y(s))\,ds`,
        },
        {
          text: 'Multiply the current slope by elapsed time, add that change to the current estimate and advance the clock. Recompute the slope from both updated values.',
          math: String.raw`y_{n+1}=y_n+h f(t_n,y_n),\qquad t_{n+1}=t_n+h`,
        },
        {
          text: 'For a smooth solution, Taylor’s formula gives the missed term as h²y″(ξ)/2 for some time ξ in the step. If |y″| stays bounded, halving h cuts this one-step error bound by four. Reaching the same final time then takes twice as many steps. With suitable local regularity, including a Lipschitz bound in y along a fixed interval, accumulated error is of order h as h tends to zero.',
        },
        {
          text: 'Repeat with half the step at the same final time. In the convergent first-order range a second halving should reduce the difference between successive approximations by about half. Two agreeing estimates can still share a model error.',
        },
      ],
    },
    {title:'A decaying calculation can still cross the target',steps:[
      {text:'Let x be temperature above a bath, with x′ = −kx and k positive. The exact solution x(0) exp(−kt) keeps its initial sign. Forward Euler instead multiplies the excess by the same factor at every step.',
        math:'x_{n+1}=(1-kh)x_n'},
      {text:'Start 12 K above the bath with k = 4 s⁻¹. At h = 0.30 s the multiplier is −0.20. The next two predictions are −2.4 K and +0.48 K. Their magnitudes shrink even though the first step crosses the bath temperature.'},
      {text:'For positive steps, a multiplier strictly between −1 and 1 makes the error from equilibrium decay. To avoid alternating sides also require a nonnegative multiplier.',
        math:'\\begin{aligned}\\text{decays in magnitude:}&\\quad 0<kh<2\\\\\\text{decays without reversal:}&\\quad 0<kh\\le1\\end{aligned}'},
      {text:'At kh = 1 the estimate lands exactly at equilibrium in one step, earlier than the exact model allows. Even a step that passes both tests still needs an accuracy check at the reporting time.'}
    ]},
  ],
  worked: [
    {
      title: 'A thermometer entering a bath',
      prompt:
        'An unpowered probe has C = 30 J/K, G = 6 W/K and initial temperature 20 °C. At time zero it enters a bath held at 70 °C. Estimate the first two one-second samples with forward Euler.',
      steps: [
        {
          text: 'The initial slope is (6/30)(70 − 20) = 10 K/s. After one second the Euler estimate is 30 °C.',
        },
        { text: 'The new slope is (6/30)(70 − 30) = 8 K/s. The second estimate is 38 °C.' },
        {
          text: 'The proposed exact reading below, with t in seconds, starts at 20 °C and differentiates to 10 exp(−t/5) K/s. Substitution gives the same slope. At t = 2 it predicts about 36.484 °C.',
          math: String.raw`T(t)=70-50e^{-t/5}`,
        },
      ],
      check:
        'The positive slope decreases continuously during warming. Freezing it at the larger left-end value explains the Euler overestimate.',
    },
    {
      title: 'A smooth law with a finite lifetime',
      prompt:
        'In normalized coordinates verify y = 2/(1 − 2t) for y′ = y² with y(0) = 2. Give the maximal interval containing the starting point.',
      steps: [
        {
          text: 'The derivative is 4/(1 − 2t)², which equals y² wherever the denominator is nonzero. The initial value is 2.',
        },
        {
          text: 'As t approaches 1/2 from below, y grows without bound. The maximal interval containing zero is (−∞, 1/2). A formula value at t = 1 belongs to a disconnected branch.',
        },
      ],
      check:
        'The slope function y² is smooth at every finite y. Local uniqueness remains consistent with finite-time growth without bound.',
    },
    {
      title: 'Does the initial slope fix the trajectory?',
      prompt:
        'For normalized time t ≥ 0 consider y′ = 2√|y| with y(0) = 0. Does the initial condition determine a unique trajectory?',
      steps: [
        { text: 'The constant solution y = 0 has derivative zero and satisfies the equation.' },
        {
          text: 'The candidate y = t² has derivative 2t and right side 2√(t²) = 2t for nonnegative t. It passes through the same starting point.',
        },
        {
          text: 'One can also wait until any a ≥ 0 and follow (t − a)² thereafter. The slopes agree at the joining time. The partial derivative of the slope function in y fails at zero.',
        },
      ],
      check:
        'Two distinct verified solutions already settle the uniqueness question. Failure of a sufficient theorem by itself would be inconclusive.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Initial rate',
      unit: 'K/s',
      value: -1.5,
      abs: 0.0005,
      slips: [
        { value: 1.5, feedback: 'The body is hotter than its bath. The loss exceeds the heater input.' },
        { value: -2, feedback: 'Include the 10 W heater as a positive input.' },
      ],
      prompt:
        'A uniform body at 45 °C has C = 20 J/K and G = 2 W/K to a 25 °C room. A heater adds 10 W. Find the signed initial temperature rate.',
      hint: 'Calculate net power in watts before dividing by thermal capacity.',
      solution: [
        { text: 'The body loses 2·20 = 40 W while receiving 10 W. Net power −30 W gives −30/20 = −1.5 K/s.' },
      ],
      check: 'A 40 W heater would hold the body at its current temperature in this model.',
    },
    {
      kind: 'choice',
      prompt:
        'At (0, 1), the slope field of y′ = t − y assigns slope −1. Which statement is justified from this single slope?',
      hint: 'Distinguish a tangent from a finite step along the solution.',
      options: [
        {
          text: 'The exact solution reaches zero at t = 1.',
          feedback:
            'That would require the slope to stay equal to −1 over the whole interval, or yield that same average.',
        },
        {
          text: 'The initial tangent has equation y = 1 − t.',
          feedback: 'The line passes through the stated point with the required slope.',
        },
        {
          text: 'The point is an equilibrium.',
          feedback: 'A constant solution through the point would require zero derivative.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'At t = 0 the linear approximation is the value 1 plus the slope −1 times t. The equation assigns different slopes at later points.',
        },
      ],
      check:
        'Substituting the tangent line into t − y gives 2t − 1. Its derivative stays −1, so it fails away from the start.',
    },
    {
      kind: 'number',
      label: 'Euler estimate',
      unit: '',
      value: 1.375,
      abs: 0.0005,
      slips: [{ value: 1.5, feedback: 'The second step must recompute the slope at the new state.' }],
      prompt:
        'For y′ = 3 − 2y, y(0) = 1, use two forward Euler steps of length 0.25. Find the estimate at t = 0.5.',
      hint: 'Write a separate row of time, value and slope for each left endpoint.',
      solution: [
        {
          text: 'Initial slope 1 gives y₁ = 1.25. The next slope is 3 − 2·1.25 = 0.5, so y₂ = 1.25 + 0.25·0.5 = 1.375.',
        },
      ],
      check: 'The equilibrium is 1.5. This step size halves the difference to equilibrium on each update.',
    },
    {
      kind: 'choice',
      prompt:
        'For the equation y′ = t² + y³, what do continuity of the right side and its y derivative near (0, 1) guarantee for y(0) = 1?',
      hint: 'Pay attention to the size of the interval covered by the hypothesis.',
      options: [
        {
          text: 'A finite solution exists for all positive times.',
          feedback: 'Local smoothness alone does not control long-term growth.',
        },
        {
          text: 'The slope is constant near the initial point.',
          feedback: 'A continuous function can vary throughout that neighborhood.',
        },
        {
          text: 'A unique solution exists near t = 0.',
          feedback: 'The local existence and uniqueness conditions are met.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Both the function and 3y² are continuous in a rectangle about the data. This provides a unique local trajectory.',
        },
      ],
      check:
        'The simpler problem y′ = y² already exhibits finite-time blowup despite the same local regularity.',
    },
    {
      kind: 'number',
      label: 'Model time scale',
      unit: 's',
      value: 8,
      abs: 0.0005,
      slips: [
        {
          value: 0.125,
          feedback: 'The ratio G/C is a rate, in inverse seconds. Invert it to obtain a duration.',
        },
      ],
      prompt:
        'A first-order thermal sensor has C = 48 J/K and G = 6 W/K. What time scale C/G follows from the model?',
      hint: 'One watt is one joule per second.',
      solution: [{ text: 'Divide 48 J/K by 6 J/(s·K) to obtain 8 s.' }],
      check:
        'With a fixed bath and zero heater input, the initial slope magnitude is one eighth of the initial temperature gap per second.',
    },
  ],
  assignment: {
    title: 'Choose a time step for a spin-down estimate',
    brief:
      'A bench rotor with inertia 0.20 kg·m² has viscous torque −0.10ω N·m when ω is in rad/s. It coasts from 40 rad/s with no drive. The model prediction at 2 s must be within 1 rad/s of the exact solution. Compare forward Euler steps 1, 0.5 and 0.25 s.',
    deliverables: [
      'Write the balance, initial condition and time scale. Verify the proposed exact solution 40 exp(−t/2) by substitution.',
      'Compute all three estimates and absolute errors at 2 s. Recommend a tested step or state that none qualifies.',
      'Explain the error direction. Find the step beyond which Euler introduces an artificial reversal.',
    ],
    review: [
      {
        text: 'Angular momentum balance gives 0.20ω′ = −0.10ω and ω(0) = 40 rad/s. The time scale is 2 s. The exponential has derivative −0.5ω and gives about 14.715 rad/s at 2 s.',
      },
      {
        text: 'Each step multiplies the estimate by 1 − h/2 with h measured in seconds. Two, four and eight steps give 10, 12.65625 and about 13.744 rad/s. Absolute errors are about 4.715, 2.059 and 0.971 rad/s.',
      },
      {
        text: 'Of these trials only 0.25 s qualifies. The speed curve is convex and its tangent lies below it. At h = 2 s Euler predicts a stop in one step. For 2 s < h < 4 s the speed magnitude decays but the predicted direction flips each step. At h = 4 s it alternates at constant magnitude, and for larger steps it grows. The exact speed stays positive and decays.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.2 · Slope fields',
      url: 'https://www.jirka.org/diffyqs/html/slopefields_section.html',
      lookFor: 'Check the hypotheses of the local existence and uniqueness theorem against a slope field.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.7 · Numerical methods: Euler’s method',
      url: 'https://www.jirka.org/diffyqs/html/numer_section.html',
      lookFor:
        'Reconstruct the Euler recurrence and compare values at a shared final time as the step decreases.',
    },
  ],
} satisfies Week
