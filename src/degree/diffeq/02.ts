import figures from '../figures/diffeq/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Separation, equilibria and phase lines',

  question:
    'Two brakes give the same initial deceleration. One model predicts a stop in finite time, while the other predicts motion forever. How can the rate law settle the difference?',
  goals: [
    'Separate a differential equation while retaining all constant solutions and checking signs.',
    'Read direction of motion, stability and accessible intervals from an autonomous rate law.',
    'Calculate the time to a target by a definite integral and decide whether the target is ever reached.',
  ],
  needs: [
    'Integrate reciprocal and power functions and apply partial fractions.',
    'Analyze the sign of a factored expression on consecutive intervals.',
    'Determine convergence of a basic improper integral.',
  ],
  onPaper: {
    after:"Ask how long the motion takes",
    title:"Which reservoir drains first?",
    ask:"Two test reservoirs start full at depth H = 0.90 m. At depth h the flared tank has horizontal area A₀(1 + h/H), with A₀ a positive area. A straight tank has the same initial volume and depth. Both discharge at volume rate A₀v√(h/H), where v = 0.050 m/s. Assume no inflow and use this law until empty. Compare their initial rates of level drop and their emptying times. Do the two comparisons agree?",
    steps:[
      {text:"An increment dh adds volume A(h) dh. Integrating the varying area gives the common initial volume and hence the straight tank’s constant area.",
        math:"V_0=\\int_0^H A_0(1+h/H)\\,dh=\\tfrac32 A_0 H,\\quad A_{\\rm straight}=\\tfrac32 A_0"},
      {text:"Balance the volume change against outflow. At full depth the flared tank drops at 0.025 m/s and the straight one at about 0.033 m/s.",
        math:"A(h)\\dot h=-A_0v\\sqrt{h/H}"},
      {text:"Separate and reverse the falling limits. With u = h/H both time integrals have an integrable singularity at zero.",
        math:"T_{\\rm flare}=\\frac H v\\int_0^1\\frac{1+u}{\\sqrt u}\\,du=18(2+2/3)\\ \\mathrm s=48\\ \\mathrm s"},
      {text:"The straight tank takes 54 s. The flare starts slower but has less water to expel through the low-flow part of the run.",
        math:"T_{\\rm straight}=\\frac{3H}{2v}\\int_0^1 u^{-1/2}\\,du"},
    ],
    verify:"With constant volume flow both times would agree because both initial volumes match. Here the area difference changes sign halfway down. At equal distances above and below that depth the lower slice carries more time per unit volume.",
  },
  sections: [
    {
      title: 'Check for stationary states before dividing',
      steps: [
        {
          text: 'A separable equation has a product of a time-only term and a state-only term on its right side. Every allowed root of the state factor gives a constant solution.',
        },
        {
          text: 'On an interval where the state factor stays nonzero, divide by it. The chain rule turns the quotient into a derivative of an antiderivative. Integrate from the initial data.',
          math: String.raw`y'=a(t)g(y),\qquad \int_{y_0}^{y(t)}\frac{du}{g(u)}=\int_{t_0}^{t}a(s)\,ds`,
        },
        {
          text: 'This definite-integral form includes the initial condition automatically. A logarithm of a physical variable should appear as a dimensionless ratio. Retain absolute values in logarithms until you choose the branch containing the initial state.',
        },
        {
          text: 'An implicit solution can be sufficient. If you invert it, check for extraneous roots and state the interval on which the inverse represents the original dynamics.',
        },
      ],
    },
    {
      title: 'Read a phase line from the rate',
      steps: [
        {
          text: 'For an autonomous equation y′ = f(y), draw conclusions using the sign of f at each state. Mark its zeros and any boundaries of the physical domain. On intervals of positive rate the state increases, and on intervals of negative rate it decreases.',
        },
        {
          text: 'For a continuous rate law, arrows pointing toward an isolated equilibrium from both sides indicate attraction. To see why, follow a nearby increasing trajectory below the equilibrium. If it leveled off short of the root, its limiting rate would still be positive, which prevents it from leveling off. If they point away, it is unstable. A state attracting from only one side can still be unstable to an arbitrarily small disturbance on the other side.',
        },
        {
          text: 'At a differentiable equilibrium y*, a small disturbance η obeys the following first-order approximation.',
          math: String.raw`\eta'\approx f'(y_*)\eta`,
        },
        {
          text: 'A negative derivative implies local attraction and a positive derivative implies instability. A zero derivative leaves the test silent. Use the signs of the original function. When local uniqueness holds, a trajectory cannot cross an equilibrium at a finite time.',
        },
      ],
    },
    {
      title: 'Ask how long the motion takes',
      steps: [
        {
          text: 'Suppose speed v decreases with v′ = −g(v), where g is positive on the open travel interval. Reverse the integration limits to express positive elapsed time.',
          math: String.raw`t_1-t_0=\int_{v_1}^{v_0}\frac{dv}{g(v)}`,
        },
        {
          text: 'For g(v) = kvᵖ with k > 0, inspect the lower limit as v₁ tends to zero. The integral of v⁻ᵖ converges exactly when p < 1. Linear drag reaches any positive threshold in finite time but never reaches exact zero.',
        },
        {
          text: 'A finite time to zero specifies the end of the positive-speed branch. A physical rule must say what happens afterward. Extending a friction law written for forward motion into reverse can introduce an artificial acceleration.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Same initial slope, different stopping times',
      prompt:
        'At 4 m/s a test carriage decelerates at 2 m/s². Compare constant braking of 2 m/s² while moving forward with linear drag v′ = −0.5v in SI units. Find the time to 1 m/s and to zero.',
      steps: [
        {
          text: 'With constant braking v = 4 − 2t on the forward branch. The carriage reaches 1 m/s at 1.5 s and stops at 2 s. Assume it then remains at rest.',
        },
        {
          text: 'For linear drag the positive branch gives ln(v/4) = −0.5t when v is in m/s. Hence v = 4 exp(−0.5t). Reaching 1 m/s takes 2 ln 4 ≈ 2.773 s.',
        },
        {
          text: 'As the requested threshold tends to zero the logarithmic time grows without bound. Both laws agreed at the initial instant, yet their later predictions differ.',
        },
      ],
      check:
        'At t = 2 s the exponential model still predicts 4/e ≈ 1.472 m/s. Both models have initial slope −2 m/s².',
    },
    {
      title: 'A nonlinear approach to capacity',
      prompt:
        'A normalized occupied fraction y obeys y′ = 0.8y(1 − y) with time in minutes. Start at y = 0.2. Find the time to y = 0.8 and classify the two equilibria.',
      steps: [
        {
          text: 'The roots are zero and one. For 0 < y < 1 the rate is positive. Within the physical range from zero to one, small positive disturbances grow away from zero and solutions below one rise toward it. Extending the mathematical law just above one gives a negative rate, although occupancy there has no physical meaning.',
        },
        {
          text: 'Separate within the interval (0, 1). Partial fractions give the ratio of occupied to unoccupied fraction.',
          math: String.raw`\frac1{y(1-y)}=\frac1y+\frac1{1-y},\qquad \ln\frac{y}{1-y}=0.8t+\ln\frac{0.2}{0.8}`,
        },
        {
          text: 'The ratio rises from 1/4 to 4, a factor of 16. The elapsed time is ln(16)/0.8 ≈ 3.466 min.',
        },
      ],
      check:
        'The rate peaks at y = 1/2. The logarithm of the ratio reaches zero there, halfway through the calculated time.',
    },
    {
      title: 'A vanishing linear term',
      prompt: 'In scaled coordinates classify y = 0 for y′ = −y³. Find the solution from y(0) = 2.',
      steps: [
        {
          text: 'The derivative of the rate vanishes at zero. The original rate is positive below zero and negative above, so both sides approach zero.',
        },
        {
          text: 'On the positive branch the derivative of 1/y² is 2. Integrating gives 1/y² = 1/4 + 2t, or y = 2/√(1 + 8t).',
        },
        {
          text: 'Decay is algebraic. The solution stays positive for all forward times. The maximal mathematical interval containing zero begins just above −1/8.',
        },
      ],
      check:
        'Substituting a negative sign in front would also satisfy the differential equation but violate the given initial condition.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Threshold time',
      unit: 's',
      value: 4 * Math.log(5),
      abs: 0.00055,
      slips: [
        {
          value: Math.log(5),
          feedback: 'The logarithm gives a dimensionless number. Divide by the decay rate to recover time.',
        },
      ],
      prompt:
        'A sensor’s positive excess temperature obeys θ′ = −0.25θ with time in seconds. Starting at 30 K above ambient, when is the excess 6 K? Round to three decimals.',
      hint: 'Divide the final excess by the initial excess before taking a logarithm.',
      solution: [{ text: 'The excess ratio is 6/30 = 0.2. Thus −0.25t = ln(0.2) and t = 4 ln 5 ≈ 6.438 s.' }],
      check: 'After one time scale of 4 s the excess is still about 11 K, so a longer time is necessary.',
    },
    {
      kind: 'choice',
      prompt:
        'A derivation for y′ = t(y − 3) divides by y − 3. Which initial condition requires a separate check?',
      hint: 'Identify the factor removed by division.',
      options: [
        { text: 'y(0) = 0.', feedback: 'The divided factor is −3 here and can be used locally.' },
        {
          text: 'y(1) = 4.',
          feedback: 'The state factor equals one, so this point poses no division problem.',
        },
        {
          text: 'y(2) = 3.',
          feedback: 'The divided factor vanishes. The constant trajectory y = 3 solves the original IVP.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Substitution shows y = 3 has derivative zero and zero right side at every t. The separated equation cannot represent this trajectory because its denominator vanishes.',
        },
      ],
      check:
        'The time factor t vanishes at an instant for every trajectory, a different situation from a constant state factor.',
    },
    {
      kind: 'number',
      label: 'Drain time',
      unit: 's',
      value: 6,
      abs: 0.0005,
      slips: [
        {
          value: 3,
          feedback:
            'Holding the initial drain speed fixed underestimates the time. The level falls more slowly as it approaches zero.',
        },
      ],
      prompt:
        'For positive liquid height h in meters, the idealized rate is dh/dt = −0.2√h with t in seconds. Starting from 0.36 m, how long until the height first reaches zero?',
      hint: 'Integrate h to the power −1/2, or differentiate √h directly.',
      solution: [
        {
          text: 'While h > 0, d√h/dt = −0.1. The square root begins at 0.6 in the stated units, so it reaches zero after 6 s.',
        },
      ],
      check:
        'The formula h = (0.6 − 0.1t)² is valid up to 6 s. Continuing it beyond then would predict a rising level.',
    },
    {
      kind: 'choice',
      prompt: 'For the autonomous equation y′ = (y − 2)² on the real line, what happens near y = 2?',
      hint: 'Test one point on each side of the squared factor.',
      options: [
        {
          text: 'States approach from below and escape from above.',
          feedback:
            'The rate is positive on both sides. States below rise toward two and states above rise away.',
        },
        { text: 'States from below and above approach 2.', feedback: 'An initial value just above two increases.' },
        {
          text: 'States below and above 2 stay fixed.',
          feedback: 'Only the zero of the squared factor has zero rate.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The derivative of the rate at two is zero. The original signs show attraction only from the lower side. Local uniqueness rules out crossing at finite time.',
        },
      ],
      check:
        'The explicit solution for an initial offset d is y = 2 + d/(1 − dt) while the denominator remains positive.',
    },
    {
      kind: 'number',
      label: 'State at t = 2',
      unit: '',
      value: 1 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 3,
          feedback: 'The separated variable is the reciprocal of the state. Invert it after integrating.',
        },
      ],
      prompt: 'For y′ = −ty² and y(0) = 1, compute y(2) to three decimals.',
      hint: 'Find the derivative of 1/y along a positive solution.',
      solution: [
        {
          text: 'The reciprocal derivative is t. Integrating gives 1/y = 1 + t²/2. At t = 2 this is 3, hence y = 1/3 ≈ 0.333.',
        },
      ],
      check: 'The solution is positive and decreases for positive time, in agreement with the rate.',
    },
  ],
  assignment: {
    title: 'Choose a coast-down model from two observations',
    brief:
      'A small rotor starts at 12 rad/s. The initial angular acceleration is −6 rad/s². At t = 2 s a second reading is 6.1 rad/s with absolute error at most 0.2 rad/s. Compare ω′ = −aω and ω′ = −bω² for positive speed. Treat the initial data as exact and assume no drive torque.',
    deliverables: [
      'Fit each positive coefficient with its units and derive both trajectories.',
      'Test each model against the bounded second reading. Explain what passing this single check establishes.',
      'Predict the first time each model reaches 3 rad/s and discuss whether it predicts a finite stop.',
    ],
    review: [
      {
        text: 'The initial slope gives a = 0.5 s⁻¹ and b = 1/24 rad⁻¹ with angle in radians. For the linear law, d ln(ω/ω₀)/dt = −a, so ω = 12 exp(−t/2) in rad/s. For the quadratic law, d(1/ω)/dt = b. Thus 1/ω = 1/12 + t/24 and ω = 12/(1 + t/2) when t is in seconds.',
      },
      {
        text: 'At 2 s the predictions are about 4.415 and 6 rad/s. Only 6 lies in [5.9, 6.3] rad/s. This observation rules out the first fitted law under the stated assumptions, while more data are needed to validate the second over other speeds.',
      },
      {
        text: 'The threshold times are 2 ln 4 ≈ 2.773 s and 6 s. Neither model reaches zero in finite time. A bearing friction law that changes near rest could alter that conclusion.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.3 · Separable equations',
      url: 'https://www.jirka.org/diffyqs/html/separable_section.html',
      lookFor: 'Identify which solutions are set aside when dividing by a state-dependent factor.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.6 · Autonomous equations',
      url: 'https://www.jirka.org/diffyqs/html/auteq_section.html',
      lookFor: 'Classify fixed points with phase-line directions, then compare with the derivative test.',
    },
  ],
} satisfies Week
