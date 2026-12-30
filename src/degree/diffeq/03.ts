import figures from '../figures/diffeq/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Linear first-order balances and exact equations',

  question:
    'A mixing tank receives more liquid than it discharges. How do you predict the outlet concentration without treating the changing volume as constant?',
  goals: [
    'Derive an integrating factor using the product rule and apply it to time-varying data.',
    'Track a stored amount separately from a concentration when volume changes.',
    'Identify an exact first-order equation and reconstruct its implicit solution from a potential.',
  ],
  needs: [
    'Integrate exponentials and reciprocals.',
    'Differentiate products of time-dependent variables.',
    'Compute partial derivatives and interpret a total differential.',
  ],
  sections: [
    {
      title: 'Turn two terms into a single derivative',
      steps: [
        {
          text: 'Put a first-order linear equation in standard form on an interval where the coefficient of y′ can be divided out. Assume the resulting p and q are continuous there.',
          math: String.raw`y'+p(t)y=q(t),\qquad y(t_0)=y_0`,
        },
        {
          text: 'Multiplying by μ should turn the left side into the derivative of μy. The product rule requires μ′ = pμ. Choose a positive factor with value one at the initial time.',
          math: String.raw`\mu(t)=\exp\left(\int_{t_0}^{t}p(s)\,ds\right),\qquad (\mu y)'=\mu q`,
        },
        {
          text: 'Integrate and divide by the current factor. The weight on an input at time s is μ(s)/μ(t). The initial value carries weight 1/μ(t) because μ(t₀) = 1. A constant multiplier in the factor would cancel.',
          math: String.raw`y(t)=\frac{y_0+\int_{t_0}^t\mu(s)q(s)\,ds}{\mu(t)}`,
        },
        {
          text: 'For constant positive p, an input at time s contributes in proportion to exp[−p(t − s)]. Recent inputs have decayed less. If p changes with time, integrate it over the whole intervening interval.',
        },
      ],
    },
    {
      title: 'Decide which quantity crosses the boundary',
      steps: [
        {
          text: 'Let V be liquid volume, A stored solute mass and c = A/V the tank concentration. Inflow u has concentration cᵢ, while mixed liquid leaves at rate w. Assume instantaneous mixing, additive volumes, no reaction and consistent rate units.',
        },
        {
          text: 'The amount balance counts mass per time crossing each boundary. The volume balance counts volume per time.',
          math: String.raw`A'=u c_i-w\frac{A}{V},\qquad V'=u-w`,
        },
        {
          text: 'Substitute A = Vc and expand its derivative. The explicit outflow term cancels in the concentration equation because a mixed outlet removes liquid and solute in their local proportion.',
          math: String.raw`Vc'+(u-w)c=uc_i-wc,\qquad c'=\frac{u}{V}(c_i-c)`,
        },
        {
          text: 'Outflow still influences the volume and therefore the rate of dilution. End the calculation at overflow, emptying or a change in the flow law. When the volume is variable, an inlet concentration approached over time need not imply a steady solute inventory.',
        },
      ],
    },
    {
      title: 'Recognize a hidden conserved quantity',
      steps: [
        {
          text: 'Write an equation as M(t, y) dt + N(t, y) dy = 0. If M and N are partial derivatives of one scalar F, the derivative of F(t, y(t)) along a solution is zero. The solution lies on a level curve.',
        },
        {
          text: 'With continuous first partial derivatives on a rectangle, equality of the mixed derivatives is sufficient for exactness there.',
          math: String.raw`M_y=N_t,\qquad F_t=M,\qquad F_y=N`,
        },
        {
          text: 'Integrate M with respect to t, holding y fixed. Include an unknown function of y. Differentiate the result with respect to y and match N to recover that function. Apply initial data to the level value.',
        },
        {
          text: 'Where N is nonzero the level curve locally gives y as a function of t. At a vanishing N, inspect the original relation. A vertical tangent or a branch choice can invalidate an explicit solution obtained by simple division.',
        },
      ],
    },
    {title:'Can a multiplier restore exactness?',steps:[
      {text:'For M dt + N dy = 0, suppose the partials disagree. Try multiplying both terms by a nonzero function μ of y alone. Differentiating the new coefficients gives an equation for that multiplier.',
        math:'\\mu\'M+\\mu M_y=\\mu N_t,\\qquad\\frac{\\mu\'}{\\mu}=\\frac{N_t-M_y}{M}'},
      {text:'Where M is nonzero, this works if the right side depends on y alone, including a constant. Integrate with respect to y and exponentiate. A remaining dependence on t rules out this particular construction.'},
      {text:'In dimensionless variables take M = 2ty and N = t²(1 + y) + 1 on t > 0, y > 0. The numerator is 2t(1 + y) − 2t = 2ty. The ratio is one, giving μ = exp(y).'},
      {text:'Integrate the new t coefficient, then match the y coefficient. The resulting conserved function and its two derivatives are',
        math:'F=e^y(t^2y+1),\\qquad F_t=e^yM,\\quad F_y=e^yN'},
      {text:'Through (1, 1), select the level F = 2e. Its local slope is −Fₜ/Fᵧ = −2/3, agreeing with the original form. The multiplier stays positive, so that step preserves the curves.'}
    ]},
  ],
  worked: [
    {
      title: 'A ramp arrives at a lagging sensor',
      prompt:
        'For normalized time the output obeys y′ + 2y = 4t with y(0) = 1. Find the response and the long-time difference from the instantaneous equilibrium 2t.',
      steps: [
        {
          text: 'The factor exp(2t) gives (exp(2t)y)′ = 4t exp(2t). Integration by parts gives the antiderivative exp(2t)(2t − 1).',
        },
        {
          text: 'Adding a constant and dividing by exp(2t) gives y = 2t − 1 + C exp(−2t). The initial value requires C = 2.',
        },
        {
          text: 'The difference y − 2t approaches −1. A persistent ramp leaves a persistent lag even after the initial transient decays.',
        },
      ],
      check:
        'The derivative is 2 − 4 exp(−2t). Adding twice the response cancels both the constant and exponential terms, leaving 4t.',
    },
    {
      title: 'A tank that fills while it mixes',
      prompt:
        'Start with 50 L at 0.02 kg/L. Feed 4 L/min at 0.08 kg/L and withdraw 2 L/min. There is room for more than 100 L. Find the concentration and mass at 25 min.',
      steps: [
        {
          text: 'Assume instantaneous mixing and no reaction. The volume V = 50 + 2t in liters. Solute balance gives (Vc)′ = 4(0.08) − 2c. Subtract cV′ = 2c to obtain Vc′ = 4(0.08 − c). Thus d = 0.08 − c starts at 0.06 kg/L and satisfies d′ = −4d/(50 + 2t).',
        },
        {
          text: 'Integrate 4/(50 + 2t) from zero to t to get 2 ln[(50 + 2t)/50]. Exponentiating gives the square of the volume ratio as the integrating factor. Its product with d stays constant.',
          math: String.raw`d(t)=0.06\left(\frac{50}{50+2t}\right)^2`,
        },
        {
          text: 'At 25 min the volume has doubled. The difference is 0.015 kg/L. Thus c = 0.065 kg/L and A = 6.5 kg.',
        },
      ],
      check:
        'Initial mass plus inflow is 1 + 8 = 9 kg. The implied discharge is 2.5 kg in 50 L, an average outlet concentration between the initial and final values.',
    },
    {
      title: 'Recover a potential before solving for a branch',
      prompt: 'Use normalized variables to solve (2ty + 1) dt + (t² + 2y) dy = 0 through (0, 2).',
      steps: [
        {
          text: 'Both cross partials equal 2t. Integrating the first coefficient with respect to t gives F = t²y + t + g(y).',
        },
        {
          text: 'The y derivative must equal t² + 2y, so g(y) = y² up to a constant. The initial data give t²y + t + y² = 4.',
        },
        {
          text: 'The implicit form defines the desired branch near (0, 2) because Fᵧ = 4 there. Solving the quadratic would also give a branch through (0, −2), excluded by the initial data.',
        },
      ],
      check: 'Differentiating the level equation gives the original relation and the initial slope −1/4.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Normalized integrating factor',
      unit: '',
      value: 9,
      abs: 0.0005,
      slips: [
        {
          value: 1 / 9,
          feedback: 'The factor must have logarithmic derivative +2/t to build the product derivative.',
        },
      ],
      prompt: 'For y′ + (2/t)y = t on t > 0, choose the integrating factor with μ(1) = 1. Find μ(3).',
      hint: 'Integrate the coefficient of y from 1 to 3 before exponentiating.',
      solution: [{ text: 'The integral is 2 ln 3. Its exponential is 9, consistent with μ = t².' }],
      check: 'Multiplying the left side by t² produces t²y′ + 2ty = (t²y)′.',
    },
    {
      kind: 'choice',
      prompt:
        'A perfectly mixed tank drains at a constant rate with no inflow or reaction. While liquid remains, what happens to a positive solute concentration?',
      hint: 'Apply the product rule to solute mass Vc.',
      options: [
        {
          text: 'It retains its initial value.',
          feedback: 'The outlet removes solute and liquid in exactly their current proportion.',
        },
        {
          text: 'It falls at a constant rate.',
          feedback: 'The solute mass falls, but the available volume falls with it.',
        },
        {
          text: 'It rises as the remaining volume falls.',
          feedback: 'This would require preferential removal of solvent.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'With u = 0, the concentration equation gives Vc′ = 0. Until the tank empties, V > 0 and c′ = 0.',
        },
      ],
      check:
        'At zero volume the ratio A/V is undefined. Do not assign an outlet concentration after the tank has emptied.',
    },
    {
      kind: 'number',
      label: 'Stored solute',
      unit: 'kg',
      value: 8 * Math.exp(-1),
      abs: 0.00055,
      slips: [
        {
          value: 0,
          feedback:
            'Perfect mixing progressively lowers the outlet concentration. One tank volume of fresh water does not displace every original molecule.',
        },
      ],
      prompt:
        'A 40 L tank contains 8 kg of dissolved solute. Fresh water enters at 2 L/min and an equal mixed flow leaves. How much solute remains at 20 min? Round to three decimals.',
      hint: 'Write the outlet solute rate as flow times current mass divided by volume.',
      solution: [
        {
          text: 'The balance is A′ = −2A/40 per minute. The solution A = 8 exp(−t/20) gives 8/e ≈ 2.943 kg.',
        },
      ],
      check:
        'The residence time is 20 min. After one residence time the fraction remaining is approximately 0.368.',
    },
    {
      kind: 'choice',
      prompt: 'For (y + 2t) dt + (t + 3y²) dy = 0, which function is constant along a solution?',
      hint: 'Differentiate each candidate with respect to both variables.',
      options: [
        { text: 'ty + 2t² + y³.', feedback: 'Its t derivative contains 4t in place of 2t.' },
        { text: 'ty + t² + y³.', feedback: 'Both partial derivatives match the corresponding coefficients.' },
        {
          text: 'ty + t² + 3y².',
          feedback: 'The y derivative of 3y² is 6y. An antiderivative of 3y² is required.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Integrating y + 2t in t gives ty + t² + g(y). Matching the second coefficient forces g′(y) = 3y², hence g(y) = y³ up to a constant.',
        },
      ],
      check: 'The two cross partials equal one everywhere.',
    },
    {
      kind: 'number',
      label: 'State at t = 2',
      unit: '',
      value: 3.5,
      abs: 0.0005,
      slips: [
        { value: 7, feedback: 'The boundary calculation gives the product ty. Divide by the current t.' },
      ],
      prompt: 'Solve ty′ + y = 2t for t > 0 with y(1) = 4. Find y(2).',
      hint: 'Recognize the derivative of ty on the left.',
      solution: [{ text: 'Integrating from 1 to 2 gives 2y(2) − 4 = 4 − 1. Thus y(2) = 7/2 = 3.5.' }],
      check: 'The explicit solution is t + 3/t. Its value at t = 1 recovers 4.',
    },
  ],
  assignment: {
    title: 'Find the speed peak under a tapering drive',
    brief:
      'A rotor has inertia 0.50 kg·m², viscous torque −0.25ω N·m and speed 4 rad/s at t = 0. The applied torque is 3 − 0.25t N·m for 0 ≤ t ≤ 8 s with t measured in seconds. No other torque acts.',
    deliverables: [
      'Derive and solve the first-order speed equation on the specified interval.',
      'Locate the maximum speed analytically and verify the torque balance there.',
      'Report the final speed and explain whether a decreasing applied torque necessarily means immediate deceleration.',
    ],
    review: [
      {
        text: 'The equation is ω′ + 0.5ω = 6 − 0.5t. Multiply by exp(0.5t). The left side becomes the derivative of exp(0.5t)ω, and an antiderivative on the right is (14 − t) exp(0.5t). Division gives ω = 14 − t + C exp(−0.5t). At t = 0, 4 = 14 + C, so C = −10 in numerical SI units.',
      },
      {
        text: 'Differentiate to get −1 + 5 exp(−0.5t). The derivative changes from positive to negative at 2 ln 5 ≈ 3.219 s. The speed there is 12 − 2 ln 5 ≈ 8.781 rad/s. Applied and resisting torque magnitudes are both about 2.195 N·m.',
      },
      {
        text: 'At 8 s the speed is 6 − 10 exp(−4) ≈ 5.817 rad/s. Initially the drive exceeds viscous resistance by 2 N·m, giving positive acceleration even as the drive begins to decrease.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.4 · Linear equations and the integrating factor',
      url: 'https://www.jirka.org/diffyqs/html/intfactor_section.html',
      lookFor: 'Recover the integrating factor directly by matching coefficients in the product rule.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 1.8 · Exact equations',
      url: 'https://www.jirka.org/diffyqs/html/exact_section.html',
      lookFor:
        'Work backward from two partial derivatives to a potential and identify where an explicit branch can fail.',
    },
  ],
} satisfies Week
