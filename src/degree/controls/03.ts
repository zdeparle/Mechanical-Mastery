import figures from '../figures/controls/03'
import {reported} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Transfer functions, interconnections and modes',

  question:
    'A command-to-position transfer function appears stable after canceling a factor. Could a small load disturbance still excite a growing internal motion?',
  goals: [
    'Obtain a zero-state transfer function from a differential equation or state model.',
    'Derive command, disturbance and noise paths from a negative feedback connection.',
    'Interpret poles, zeros and cancellations and verify internal modes before accepting a reduced model.',
  ],
  needs: [
    'Apply the Laplace transform to a derivative and invert simple rational functions.',
    'Solve linear equations and factor a polynomial.',
  ],
  onPaper: {
    after:"Derive each path at its actual injection point",
    title:"A sensor that picks up its own command",
    ask:"Does the feedback calculation give one command at this instant? The sensor voltage is y = x − au and the controller sets u = 2(r − y), all signals in volts. The mechanical contribution x is momentarily fixed at 0.30 V. Set r = 0.32 V. Compare instantaneous pickup factors a = 0.45 and 0.50, ignoring delays and limits.",
    steps:[
      {text:"The sensor sees the present command, so both equations must hold at once. Carry the pickup sign through the subtraction.",
        math:"(1-2a)u=2(r-x)=0.040\\ \\mathrm V"},
      {text:"At a = 0.45 the small remaining coefficient amplifies the difference. Substitute the command back into the sensor equation.",
        math:"u=0.40\\ \\mathrm V,\\qquad y=0.12\\ \\mathrm V"},
      {text:"At a = 0.50 the left side vanishes for every finite command. No value can produce the required 0.040 V. Resolve the instantaneous model before asking whether a trajectory settles."},
    ],
    verify:"Set r = x with a = 0.50. Now u = 0 V and u = 0.40 V both satisfy the equations, as does every other command. Removing the offset restores consistency but still leaves the command undetermined.",
  },
  sections: [
    {
      title: 'Separate the initial condition from the input response',
      steps: [
        {
          text: 'For a linear time-invariant system, a transfer function relates a selected input to a selected output with all initial perturbations zero and other independent inputs set to zero. A nonzero initial state adds a separate response.',
        },
        {
          text: 'For a mass on a spring and damper, transform each derivative. The initial position and velocity appear on the right when the equation is collected. Here x₀ and v₀ are values at the start of the motion.',
          math: String.raw`(ms^2+cs+k)X(s)=U(s)+(ms+c)x_0+mv_0`,
        },
        {
          text: 'Setting the initial terms to zero gives P(s) = X/U = 1/(ms² + cs + k). With k positive, P(0) = 1/k is the static compliance. A constant input reaches that equilibrium only if the dynamics permit settling.',
        },
        {
          text: 'For ẋ = Ax + Bu and y = Cx + Du, solve the transformed state equation for X and substitute into the output. D represents direct feedthrough. A strictly proper transfer has numerator degree below denominator degree.',
          math: String.raw`P(s)=C(sI-A)^{-1}B+D`,
        },
      ],
    },
    {
      title: 'Derive each path at its actual injection point',
      steps: [
        {
          text: 'Use sensor output Hy + n, error e = r − Hy − n, controller command u = Ce and plant output y = P(u + d). Here C denotes the controller transfer function, d adds at the plant input and n adds after the sensor transfer H.',
        },
        {
          text: 'Substitute the error and control equations into the plant. Collect terms multiplying y on the left. Scalar transfer functions commute under the assumed zero-state linear model.',
          math: String.raw`(1+PCH)Y=PC R+P D-PC N`,
        },
        {
          text: 'Thus the measured feedback path includes H in the denominator. A disturbance added directly at the physical output instead of the plant input would have numerator one for its path to y. A block’s location relative to the summing point matters.',
        },
        {
          text: 'A series chain multiplies transfer functions when each stage drives the next without unmodeled loading. Parallel outputs add with their assigned signs. Feedback paths require a well-defined simultaneous solution. If all three scalar blocks have direct feedthrough gains p, c and h, the instantaneous feedback equation has coefficient 1 + pch. A zero coefficient makes the instantaneous solution nonunique or inconsistent, depending on the other terms.',
        },
      ],
    },
    {
      title: 'Look for modes that a single output can miss',
      steps: [
        {
          text: 'For unity negative feedback suppose each block has a minimal proper realization. Write its reduced transfer as numerator N over denominator D, using subscripts p for the plant and c for the controller. With a well-defined instantaneous connection, the closed-loop characteristic polynomial is proportional to',
          math: String.raw`D_pD_c+N_pN_c.`,
        },
        {
          text: 'Retain its full degree. A factor that disappears from one reduced input-output path may still govern a response to an initial condition or a disturbance elsewhere. If either block has hidden states, check the full state model.',
        },
        {
          text: 'Poles of a reduced scalar transfer are roots of its denominator. Zeros are roots of its numerator. A simple pole p can generate a term proportional to exp(pt). Repeated poles can add powers of time. A right-half-plane pole produces a growing contribution if excited and observed.',
        },
        {
          text: 'In a realization, a mode can be invisible at a particular output or unreachable from a particular input. An exact pole-zero cancellation can therefore hide an unstable internal state. Check the unreduced dynamics, relevant disturbance paths and initial-condition response.',
        },
        {
          text: 'Predict the two outputs of a diagonal state model with initial state (1,1), no drive and modes −2 and +1 per second. Only the first state appears on the display.',
          program: {
            source: `from math import exp
t = 2
display = exp(-2*t)
hidden = exp(t)
print(round(display, 4), round(hidden, 4))`,
            output: '0.0183 7.3891',
            explain:
              'The observed component has nearly settled to zero while the unobserved component has increased by a factor above seven. An output trace alone can conceal an internal instability.',
          },
        },
        {
          text: 'For a second example consider a scaled model with ẋ₁ = −3x₁ + 4x₂ + u, ẋ₂ = −2x₂ + d and y = x₁. With zero initial conditions solve the second row first and substitute it into the first.',
          math: String.raw`Y=\frac{U}{s+3}+\frac{4D}{(s+2)(s+3)}`,
        },
        {
          text: 'A test using u alone cannot excite the mode at −2. A pulse on d can reveal it on the same display. In the preceding program the missing mode was instead invisible at the display even when excited.',
        },
        {
          text: 'A right-half-plane zero can coexist with stable poles. For the inverse step response below, the output initially moves away from its eventual value even though all free modes decay. Canceling a zero with an unstable controller pole can create the hidden-mode problem in another part of the loop.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recover the omitted initial response',
      prompt:
        'A stage satisfies 2ẍ + 6ẋ + 4x = u in SI units. Find the force-to-position transfer and the response from x₀ = 0.10 m, v₀ = 0 with u = 0.',
      steps: [
        {
          text: 'With zero initial conditions the transfer is 1/[2(s + 1)(s + 2)]. The zero-input transform for the stated initial state is (0.2s + 0.6)/[2(s + 1)(s + 2)].',
        },
        {
          text: 'Partial fractions give 0.2/(s + 1) − 0.1/(s + 2). The position is 0.2exp(−t) − 0.1exp(−2t) m with t in seconds.',
        },
      ],
      check:
        'At t = 0 the position is 0.10 m and its derivative is zero. Multiplying the transfer by the zero input alone would miss this motion.',
    },
    {
      title: 'Include a nonunity sensor',
      prompt:
        'In scaled units P = 2/(s + 3), C = 4 and H = 0.5. Use negative feedback with d at the plant input and n added after H. Find the three paths to y.',
      steps: [
        { text: 'The loop transfer is PCH = 4/(s + 3). The denominator factor 1 + PCH is (s + 7)/(s + 3).' },
        {
          text: 'The command path is 8/(s + 7), the disturbance path is 2/(s + 7) and the noise path is −8/(s + 7).',
        },
      ],
      check:
        'At zero frequency the measured feedback response to reference is H times 8/7, or 4/7. Its value differs from the physical output gain.',
    },
    {
      title: 'Find a response that starts in the wrong direction',
      prompt:
        'A stable scaled plant has P(s) = (1 − s)/(s + 1)². Determine the initial slope and final value of its response to a unit step from rest.',
      steps: [
        {
          text: 'The step transform is (1 − s)/[s(s + 1)²]. Partial fractions yield 1/s − 1/(s + 1) − 2/(s + 1)².',
        },
        {
          text: 'The response is 1 − exp(−t) − 2t exp(−t). Its initial slope is −1 per time unit and its final value is +1.',
        },
      ],
      check:
        'The zero at +1 produces an initial motion opposite the final response even though both poles lie at −1.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Static compliance',
      unit: 'mm/N',
      value: 2,
      abs: 0.005,
      slips: [
        {
          value: 0.002,
          feedback: 'That value is in meters per newton. Convert displacement to millimeters for this field.',
        },
      ],
      prompt:
        'A stable spring stage obeys 3ẍ + 12ẋ + 500x = F with SI units. Find its zero-frequency displacement per unit force in mm/N.',
      hint: 'At equilibrium both derivative terms vanish.',
      solution: [{ text: 'The DC gain is 1/500 m/N = 0.002 m/N = 2 mm/N.' }],
      check: 'A 5 N constant load would produce 10 mm of equilibrium deflection.',
    },
    {
      kind: 'choice',
      prompt:
        'A transfer function from applied force to position is multiplied by a zero input transform. A spring was initially displaced. Why can the observed motion still be nonzero?',
      hint: 'Review the initial terms in the derivative transform.',
      options: [
        {
          text: 'Zero input implies a nonzero forced response.',
          feedback: 'The forced response from the stated zero-state input is zero.',
        },
        {
          text: 'The transfer function has an unstable pole.',
          feedback: 'A stable free response can arise from nonzero stored energy.',
        },
        {
          text: 'The initial-state response was left out.',
          feedback: 'Transfer multiplication alone describes a zero-initial-condition response.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Include the initial-condition terms in the transformed equation or propagate the initial state in time. Superpose the zero-input and zero-state solutions.',
        },
      ],
      check: 'A damped spring released from rest can move and settle with no continued external force.',
    },
    reported({
      kind: 'number',unitWords:'v1',
      label: 'Closed-loop pole',
      unit: 's⁻¹',
      value: -9,
      abs: 0.005,
      slips: [
        {
          value: 1,
          feedback:
            'That sign would result from positive feedback. The specified negative loop adds the controller contribution to the denominator.',
        },
      ],
      prompt:
        'A scaled plant P(s) = 1/(s + 4) has a proportional controller of gain 5 and unity negative feedback. With s in reciprocal seconds, find the signed closed-loop pole.',
      hint: 'Form 1 + PC and clear the open-loop denominator.',
      solution: [{ text: 'The characteristic equation is s + 4 + 5 = 0. Its root is −9 s⁻¹.' }],
      check: 'The predicted transient contains a decaying factor exp(−9t).',
    },'nonperiodic rate'),
    {
      kind: 'choice',
      prompt:
        'A nominal controller zero cancels an unstable plant pole in the command-to-output transfer. Which test addresses the largest missing internal-stability issue?',
      hint: 'A disturbance at the plant input can bypass the controller numerator.',
      options: [
        {
          text: 'Inspect the unreduced dynamics for unstable modes.',
          feedback:
            'The canceled mode can remain reachable from a disturbance or appear from an initial condition.',
        },
        {
          text: 'Use only the reduced command transfer at zero frequency.',
          feedback: 'A DC calculation cannot reveal all modes of an unreduced realization.',
        },
        {
          text: 'Increase the number of digits used to represent the canceled pole.',
          feedback: 'Even an exact symbolic cancellation in one transfer can hide an internal state.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Retain the original states and determine whether every free internal mode decays. Inspect responses to independent inputs at distinct locations.',
        },
      ],
      check:
        'A cancellation can change what a selected experiment sees without changing the unstable internal mode.',
    },
    {
      kind: 'number',
      label: 'DC output disturbance gain',
      unit: '',
      value: 0.25,
      abs: 0.0005,
      slips: [
        {
          value: 0.75,
          feedback:
            'That is the reference response at loop gain three. This disturbance enters directly at the output.',
        },
      ],
      prompt:
        'A stable scaled unity negative feedback loop has static loop gain 3. A disturbance adds to the physical output before it is measured. Find the steady output change per unit of that disturbance.',
      hint: 'Write y = 3(r − y) + d with reference held fixed.',
      solution: [{ text: 'Collect output terms to obtain 4y = 3r + d. At fixed r the gain from d to y is 1/4 = 0.25.' }],
      check: 'At zero loop gain the direct output disturbance would pass unchanged.',
    },
  ],
  assignment: {
    title: 'Audit a cancellation in an unstable position model',
    brief:
      'Use scaled variables and unity negative feedback. The plant is P(s) = 1/(s − 1). Two controllers are proposed, A = (s − 1)/(s + 2) and B = (s + 3)/(s + 2). Let an independent disturbance add at the plant input. Assume minimal plant and controller realizations.',
    deliverables: [
      'For each controller form the characteristic polynomial before canceling any factors. Derive the command-to-output transfer.',
      'For A derive the disturbance-to-output transfer and invert it for a unit impulse disturbance from rest.',
      'Select the candidate satisfying internal stability. Check whether it also gives unity DC reference tracking without further adjustment.',
    ],
    review: [
      {
        text: 'A gives (s − 1)(s + 2) + (s − 1) = (s − 1)(s + 3). The command numerator is s − 1, so this selected path reduces to 1/(s + 3). B gives (s − 1)(s + 2) + (s + 3) = (s + 1)² and command transfer (s + 3)/(s + 1)².',
      },
      {
        text: 'For A the disturbance transfer is (s + 2)/[(s − 1)(s + 3)]. For a unit impulse, multiply by s − 1 and evaluate at s = 1 to find the growing residue 3/4. The other residue is 1/4 at s = −3. The impulse response is 0.75exp(t) + 0.25exp(−3t) for t ≥ 0. The growing term remains exposed.',
      },
      {
        text: 'Only B has both internal poles strictly in the left half-plane. Its DC reference gain is 3, so a unit command settles to three output units. A separate reference scale of 1/3 would correct this nominal static gain but would need its own performance checks.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Transfer Functions',
      url: 'https://fbswiki.org/wiki/index.php/Transfer_Functions',
      lookFor:
        'Separate the zero-state transfer response from initial-state dynamics and inspect interconnection rules.',
    },
    {
      title: 'Iqbal · Transfer Function Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/02%3A_Transfer_Function_Models',
      lookFor: 'Compare poles, zeros and natural transient terms in a rational system model.',
    },
    {
      title: 'Iqbal · Feedback Control System Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/03%3A_Feedback_Control_System_Models',
      lookFor: 'Check how a disturbance input location changes the numerator of its transfer path.',
    },
  ],
} satisfies Week
