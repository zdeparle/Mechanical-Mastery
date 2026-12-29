import figures from '../figures/diffeq/06'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Laplace transforms and switched inputs',

  question:
    'A controller sends a finite pulse after a delay. How do you calculate the response at switch-off and carry the accumulated state into the next interval?',
  goals: [
    'Derive the unilateral Laplace transform of a derivative, retaining all initial values.',
    'Invert proper rational transforms using partial fractions, repeated roots and completed squares.',
    'Represent delayed loads with step functions and verify the joining conditions of a switched response.',
  ],
  needs: [
    'Evaluate an improper integral with an exponential weight.',
    'Use partial fractions and complete a square.',
    'Separate a forced response from the correction for initial data.',
  ],
  onPaper: {
    after:"Give a delayed command its own clock",
    title:"Stop a lens carriage with a second force step",
    ask:"A 5 kg lens carriage rests at x = 0 on an ideal linear spring of stiffness 2000 N/m. Ignore damping and friction. At time zero the motor applies a positive constant force F. At time a > 0 it adds a positive force G and then holds both. Use a transformed step response to choose F, G and the earliest switch time that leave the carriage exactly at rest at +6 mm from the switch onward. The forces contain no impulses.",
    steps:[
      {text:"The final force must balance the spring at the target. The natural angular frequency fixes the clock.",
        math:"F+G=2000(0.006)\\ \\mathrm N=12\\ \\mathrm N,\\quad\\omega=\\sqrt{2000/5}=20\\ \\mathrm{rad/s}"},
      {text:"With zero initial data, factor the transformed input out of the response. Inverting the parenthesis gives one minus a cosine.",
        math:"X(s)=\\frac{F+Ge^{-as}}{2000}\\left(\\frac1s-\\frac{s}{s^2+400}\\right)"},
      {text:"Just before the second step only the first response contributes. Velocity is continuous, so the switch has to occur at a zero of the sine. Its first positive zero is a = π/20 s, about 0.157 s.",
        math:"x(a)=\\frac F{2000}(1-\\cos20a),\\qquad \\dot x(a)=\\frac F{100}\\sin20a"},
      {text:"At that instant the carriage has traveled twice the first static deflection. Requiring 6 mm gives F = 6 N and G = 6 N. The second step establishes equilibrium at the turning point."},
    ],
    verify:"For t ≥ a the two cosine terms cancel because their arguments differ by π. The remaining displacement is 12/2000 m. The first force has done 0.036 J of work, exactly the energy in the spring at rest.",
  },
  sections: [
    {
      title: 'Replace differentiation with an algebraic relation',
      steps: [
        {
          text: 'For a function of nonnegative time, the one-sided Laplace transform weights its future by a decaying exponential. The variable s has inverse-time units so the exponent is dimensionless.',
          math: String.raw`F(s)=\mathcal L\{f\}(s)=\int_0^\infty e^{-st}f(t)\,dt`,
        },
        {
          text: 'For piecewise continuous f of exponential order, the integral exists for sufficiently large real part of s. The convergence condition matters. For exp(at) the transform 1/(s − a) comes from an integral converging for Re(s) > a when a is real.',
        },
        {
          text: 'Integration by parts moves a derivative to the exponential. For the first derivative, integrate to a finite upper limit R. The boundary contribution is exp(−sR)y(R) − y(0), and the integral contributes s times the truncated transform of y. For continuous y with piecewise continuous y′, both of exponential order, the upper term vanishes for sufficiently large Re(s). Apply the same argument to y′ for the second formula when y′ is continuous and y″ satisfies the corresponding conditions.',
          math: String.raw`\mathcal L\{y'\}=sY-y(0),\qquad\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)`,
        },
        {
          text: 'Here y and y′ have ordinary initial values and there is no impulse at the starting instant. For a finite jump in the input at a later time, transform the complete forcing history with the same initial data.',
        },
      ],
    },
    {
      title: 'Recognize a small set of inverse transforms',
      steps: [
        {
          text: 'The constant one transforms to 1/s. Differentiating an exponential transform with respect to a gives the transform of t exp(at). A repeated linear denominator therefore introduces a factor of time.',
          math: String.raw`\mathcal L\{t^n e^{at}\}=\frac{n!}{(s-a)^{n+1}}\quad(n=0,1,\dots)`,
        },
        {
          text: 'Resolve a pair of complex exponentials into sine and cosine. In a shifted quadratic denominator, split the numerator into a multiple of the shifted s and a constant.',
          math: String.raw`\mathcal L\{e^{-at}\cos bt\}=\frac{s+a}{(s+a)^2+b^2},\qquad\mathcal L\{e^{-at}\sin bt\}=\frac{b}{(s+a)^2+b^2}`,
        },
        {
          text: 'For a proper rational function, decompose each real linear factor into partial fractions and include all powers of a repeated factor. Keep a linear numerator above an irreducible quadratic. Recombine the fractions to check the algebra before inversion.',
        },
      ],
    },
    {
      title: 'Give a delayed command its own clock',
      steps: [
        {
          text: 'Let H(t − a) be zero before a and one after a, with a > 0. For ordinary integrals its value at the switching instant has no effect. In the transform, replace t by u + a and move the lower integration limit to zero.',
          math: String.raw`\mathcal L\{H(t-a)f(t-a)\}=e^{-as}F(s)`,
        },
        {
          text: 'A delayed unit ramp H(t − a)(t − a) starts at height zero at t = a. Its right-hand slope is one. A gate applied to an existing ramp, H(t − a)t, turns on at height a. Rewrite t = (t − a) + a to keep the two cases distinct.',
        },
        {
          text: 'A rectangular pulse is a step up followed by an equal step down. Subtract the delayed step responses. In a first-order storage model with finite input and nonsingular storage coefficient, the state is continuous across each step. Its derivative may change abruptly.',
        },
        {
          text: 'For a second-order mass model with nonzero mass, a bounded force step leaves position and velocity continuous. Verify those joins and the differential equation separately on each open interval.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Do the initial values survive?',
      prompt:
        'Solve y″ + 3y′ + 2y = 0 with y(0) = 2 and y′(0) = −1 in normalized time by transforming the equation.',
      steps: [
        {
          text: 'Substitute the derivative formulas. Combining the initial contributions gives (s² + 3s + 2)Y = 2s + 5.',
        },
        {
          text: 'Use two simple fractions and invert each exponential term.',
          math: String.raw`Y=\frac{3}{s+1}-\frac1{s+2},\qquad y(t)=3e^{-t}-e^{-2t}`,
        },
        {
          text: 'The motion includes two decays. The coefficient of the faster exponential is negative, which reduces the magnitude of the initial negative slope.',
        },
      ],
      check:
        'At zero, y = 3 − 1 = 2 and y′ = −3 + 2 = −1. Both exponents solve the homogeneous characteristic equation.',
    },
    {
      title: 'Complete a square to recover the phase',
      prompt: 'An instrument model gives Y = (2s + 7)/(s² + 4s + 13). Recover the time signal.',
      steps: [
        {
          text: 'Write the denominator as (s + 2)² + 9 and the numerator as 2(s + 2) + 3. The first term matches the cosine transform, and 3 is the required sine numerator.',
        },
        {
          text: 'The signal is exp(−2t)[2 cos(3t) + sin(3t)]. Both contributions have the same decay rate and frequency.',
        },
      ],
      check:
        'The initial signal is 2 and its initial derivative is −4 + 3 = −1. The transformed numerator for this homogeneous oscillator is then 2s + (−1 + 4·2) = 2s + 7.',
    },
    {
      title: 'A delayed valve command',
      prompt:
        'A normalized actuator starts at zero and obeys y′ + 2y = 6H(t − 1) with t in seconds. Find y at 1 s and 2 s.',
      steps: [
        {
          text: 'The transform is a one-second delay times the unshifted step transform.',
          math: String.raw`Y=e^{-s}\frac{6}{s(s+2)}=3e^{-s}\left(\frac1s-\frac1{s+2}\right)`,
        },
        {
          text: 'The response is zero through 1 s. After that, y = 3[1 − exp(−2(t − 1))]. At 2 s it is about 2.594.',
        },
      ],
      check:
        'The right derivative at 1 s is 6, while the value remains continuous at zero. The long-time equilibrium is 3.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Transform value',
      unit: '',
      value: 7,
      abs: 0.0005,
      slips: [
        { value: 12, feedback: 'That is sY. Include the lower endpoint term from integration by parts.' },
      ],
      prompt:
        'A differentiable normalized signal has y(0) = 5 and Y(3) = 4. Assume the derivative transform exists and the weighted upper endpoint vanishes. Evaluate the Laplace transform of y′ at s = 3.',
      hint: 'Write the first-derivative transform before substituting s = 3.',
      solution: [{ text: 'The transform equals 3·4 − 5 = 7.' }],
      check: 'Integrating the derivative by parts yields the same boundary term with a minus sign.',
    },
    {
      kind: 'choice',
      prompt:
        'A ramp is already at height 4 when a gate opens at t = 4. For later normalized times its height equals t. What is the transform of this gated signal, which was zero before t = 4?',
      hint: 'Use local time u = t − 4. What is the height expressed in u?',
      options: [
        { text: 'exp(−4s)/s².', feedback: 'That describes a ramp starting at zero when the gate opens.' },
        {
          text: 'exp(−4s)(1/s² + 4/s).',
          feedback: 'The local signal is u + 4, so the initial height contributes a delayed step.',
        },
        {
          text: '1/(s + 4)².',
          feedback: 'That corresponds to a decaying exponential multiplying a ramp from the start.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Substitute t = u + 4 in the defining integral from 4 onward. The weight supplies exp(−4s). The remaining integral transforms u + 4.',
        },
      ],
      check: 'Just after switch-on the reconstructed time signal must approach 4.',
    },
    {
      kind: 'number',
      label: 'Signal at t = 1',
      unit: '',
      value: 3 * Math.exp(-2),
      abs: 0.00055,
      slips: [
        {
          value: 6 * Math.exp(-2),
          feedback: 'A third-order pole corresponds to t² with a factorial of 2 in the transform.',
        },
      ],
      prompt:
        'For normalized time, invert Y = 6/(s + 2)³ and evaluate the result at t = 1 to three decimals.',
      hint: 'Match n + 1 to the power of the denominator in the transform of tⁿ exp(at).',
      solution: [
        {
          text: 'With n = 2 and a = −2, the transform numerator is 2!. Multiplying the time function by 3 gives y = 3t² exp(−2t), so y(1) ≈ 0.406.',
        },
      ],
      check: 'The inverse has zero starting value and slope. Its first nonzero term near zero is 3t².',
    },
    {
      kind: 'choice',
      prompt:
        'A mass with finite positive inertia is subjected to a bounded force step at t = 2 s. Other forces stay bounded. Which quantity may have a finite jump right then?',
      hint: 'Integrate Newton’s equation over a shrinking time interval around the switch.',
      options: [
        { text: 'Displacement.', feedback: 'A bounded acceleration keeps velocity and position continuous.' },
        { text: 'Velocity.', feedback: 'A velocity jump needs finite impulse over a vanishing duration.' },
        {
          text: 'Acceleration.',
          feedback: 'The net force can jump at fixed mass, giving a corresponding acceleration jump.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The integral of a bounded force tends to zero with interval length. Momentum and velocity are continuous. At fixed mass acceleration follows the instantaneous net force.',
        },
      ],
      check: 'This result assumes no impact or idealized impulsive contribution at the switch.',
    },
    {
      kind: 'number',
      label: 'Pulse area',
      unit: 'command-seconds',
      value: 12,
      abs: 0.0005,
      slips: [{ value: 18, feedback: 'Exclude the two seconds before switch-on.' }],
      prompt:
        'A command is 3 from t = 2 s through t = 6 s and zero elsewhere. What is the value of its transform at s = 0?',
      hint: 'At s = 0 the transform weight is one. Use the finite support directly.',
      solution: [{ text: 'The time integral of the command is 3(6 − 2) = 12 command-seconds.' }],
      check: 'The transform 3[exp(−2s) − exp(−6s)]/s has the same limit as s approaches zero.',
    },
  ],
  assignment: {
    title: 'Predict a finite heating pulse',
    brief:
      'An initially ambient sensor has heat capacity 10 J/K and conductance 2 W/K to its bath. A 20 W heater turns on at 2 s and off at 7 s. Away from the switching instants model excess temperature θ using 10θ′ + 2θ = P(t).',
    deliverables: [
      'Write the transform of the forcing and the resulting temperature transform.',
      'Find the peak time and peak excess temperature. Show that the state joins continuously at both switches.',
      'Compute the excess at 12 s and check the energy balance over the entire heating and cooling history.',
    ],
    review: [
      {
        text: 'Power transforms to 20[exp(−2s) − exp(−7s)]/s. Divide by 10s + 2 for the temperature transform. The single-step response at local time u ≥ 0 is 10[1 − exp(−u/5)] K.',
      },
      {
        text: 'Subtract the step response beginning at 7 s from the one beginning at 2 s. Each starts at zero, ensuring continuity. The rising temperature peaks at 7 s with 10(1 − 1/e) ≈ 6.321 K.',
      },
      {
        text: 'For another five seconds the excess decays freely, reaching about 2.325 K at 12 s. At switch-off, 10θ ≈ 63.21 J remains in the sensor. During heating, integrating 2θ gives 20[5 − 5(1 − 1/e)] ≈ 36.79 J lost to the bath. During cooling, integrating the decaying loss rate gives 2θ(7)·5 ≈ 63.21 J. Together the losses recover the full 100 J input.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 6.1 · The Laplace transform',
      url: 'https://www.jirka.org/diffyqs/html/laplace_section.html',
      lookFor: 'Locate where convergence enters the transform of a delayed or exponential signal.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 6.2 · Transforms of derivatives and ODEs',
      url: 'https://www.jirka.org/diffyqs/html/transformsofders_section.html',
      lookFor:
        'Check how the lower endpoint in integration by parts carries the initial data into the transformed equation.',
    },
  ],
} satisfies Week
