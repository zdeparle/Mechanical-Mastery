import figures from '../figures/controls/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Feedback loops, signs and performance requirements',

  question:
    'A position display agrees with its command, yet an independent gauge still sees an offset. Which error is the controller actually driving down?',
  goals: [
    'Identify the command, true output, measured output, disturbance and actuator in a negative feedback loop.',
    'Derive the equilibrium response to reference changes, applied loads and sensor bias.',
    'Set separate tracking and effort requirements that can be checked on a defined experiment.',
  ],
  needs: [
    'Balance forces at equilibrium and interpret a static compliance.',
    'Solve simultaneous linear equations and check physical units.',
  ],
  sections: [
    {
      title: 'Trace the loop in physical units',
      steps: [
        {
          text: 'A control system adjusts an input u to influence a physical output y. The plant is the process being controlled. Here a stationary stage moves in the positive direction when a positive force is applied. A disturbance d adds at the same force input.',
        },
        {
          text: 'The sensor produces a reading yₘ in the same units as the reference r. Suppose a sensor offset n adds to the true output. The controller sees e = r − yₘ. The physical tracking error r − y can differ from e.',
          math: String.raw`y_m=y+n,\qquad e=r-y_m,\qquad u=u_{\rm ff}+Ke`,
        },
        {
          text: 'The feedforward term anticipates the nominal effort required by the command. The proportional feedback term reacts to measured error. If e is in mm and u is in N, the gain K is in N/mm. A sensor in volts needs conversion before subtracting a reference in mm.',
        },
        {
          text: 'Check direction by perturbing the reported position upward with r fixed. For positive K the requested force falls. If the plant has positive local force-to-position gain this tends to oppose the reported rise. Delay and inertia can still make a correctly signed loop unstable.',
        },
      ],
    },
    {
      title: 'Solve the coupled equilibrium',
      steps: [
        {
          text: 'Use the static plant y = P(u + d) with compliance P > 0. Substitute the control law and collect all y terms. The dimensionless product L = PK is the static loop gain.',
          math: String.raw`(1+PK)y=P u_{\rm ff}+PKr+Pd-PKn`,
        },
        {
          text: 'With no feedforward, define S = 1/(1 + L) and T = L/(1 + L). The output response separates into reference, input disturbance and sensor contributions. This model assumes all signals remain in the linear range and the equilibrium can be reached.',
          math: String.raw`y=Tr+PSd-Tn,\qquad S+T=1`,
        },
        {
          text: 'Increasing gain reduces the static effect of a load. It also makes the output approach the reference minus the measurement offset. The controller has no independent information that identifies this offset as a sensor error. In fact r − y = e + n. If the displayed error vanishes while the sensor reads 0.2 mm high, the true position is still 0.2 mm short.',
        },
        {
          text: 'Predict the true and reported positions as gain increases with a fixed +0.2 mm sensor bias. The numbers are numerical values in mm and N.',
          program: {
            source: `P, r, n = 1, 10, .2
for_gain = []
for K in (1, 9, 99):
    y = P*K*(r-n)/(1+P*K)
    for_gain.append((round(y, 3), round(y+n, 3)))
print(for_gain)`,
            output: '[(4.9, 5.1), (8.82, 9.02), (9.702, 9.902)]',
            explain:
              'The reading approaches 10 mm as gain grows. The true position tends to 9.8 mm because the bias is included in the feedback signal.',
          },
        },
      ],
    },
    {
      title: 'Turn a performance claim into a test',
      steps: [
        {
          text: 'Specify initial state, command amplitude, load, sensor uncertainty and actuator bounds. Separate the maximum error during a transient from the error after a required settling time. Define the time window over which each limit must hold.',
        },
        {
          text: 'A static result can screen whether the required equilibrium is achievable. Check that the calculated actuator effort is allowed. If it is outside the limit, impose the candidate actuator limit, solve the plant again and recompute the controller request. A positive saturated equilibrium is consistent only if the recalculated request is at least the upper limit. Reverse the inequality at the lower limit. Reserve requirements reduce the available range further. If a test requires 15% of the positive 40 N capacity to stay unused, the largest positive demand allowed in that test is 34 N, even when the hardware could deliver more.',
        },
        {
          text: 'For a nominal constant command, a feedforward force u_ff = r/P can remove the nominal static error with an exact model. Errors in compliance, external load and sensor bias still matter. An abrupt command may call for far more force initially than at equilibrium.',
        },
        {
          text: 'Suppose the record includes both ends of a test and the largest gap is h. Each instant is at most h/2 from a sample. Let E bound the recorded error magnitude, b bound the measurement error and V bound the magnitude of the true error rate throughout. Integrate that rate from the nearest sample.',
          math: String.raw`|e_{\rm true}(t)|\le E+b+Vh/2`,
        },
        {
          text: 'For E = 0.08 mm, b = 0.015 mm, h = 0.040 s and V = 2 mm/s, the bound is 0.135 mm. A tighter limit needs stronger evidence. A rate observed only at the samples cannot justify this argument.',
        },
        {
          text: 'Use an independent output reference when evaluating a possibly biased sensor. Record requested and delivered actuator values separately. A bounded actuator can make the feedback equation inaccurate during part of a test even if its final value is feasible.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Convert the sensor before subtraction',
      prompt:
        'A sensor reports 0.4 V per mm with a 0.2 V offset at zero. The measured signal is 2.6 V. For an 8 mm command, calculate error in mm and the force request at 3 N/mm with zero feedforward.',
      steps: [
        {
          text: 'Remove the calibrated offset and divide by sensitivity. The measured position is (2.6 − 0.2)/0.4 = 6 mm.',
        },
        { text: 'The error is 8 − 6 = +2 mm. The proportional request is +6 N.' },
      ],
      check:
        'An increase in sensor voltage at fixed reference should reduce the request for this positive-gain plant.',
    },
    {
      title: 'Distinguish reference tracking from load rejection',
      prompt:
        'A stage has P = 0.5 mm/N and gain K = 6 N/mm with accurate sensing and zero feedforward. At r = 8 mm, compare equilibrium without load and with an additional −4 N input disturbance.',
      steps: [
        {
          text: 'The loop gain is 3, giving S = 1/4 and T = 3/4. Without disturbance the equilibrium is 6 mm.',
        },
        {
          text: 'The disturbance contribution is PSd = 0.5·0.25·(−4) = −0.5 mm. The new equilibrium is 5.5 mm.',
        },
        {
          text: 'The required force is 6(8 − 5.5) = 15 N. The net force into the compliance is 15 − 4 = 11 N.',
        },
      ],
      check:
        'Multiplication by 0.5 mm/N recovers 5.5 mm. The disturbance changed position by one quarter of its open-loop effect.',
    },
    {
      title: 'Catch an infeasible equilibrium',
      prompt:
        'A spring stage has P = 1 mm/N, command 12 mm, K = 5 N/mm, no bias or load, no feedforward and force limited to ±8 N. Determine the consistent equilibrium.',
      steps: [
        { text: 'Ignoring the limit gives 5·12/6 = 10 mm, which needs 10 N. That force is unavailable.' },
        {
          text: 'At the positive limit the stage is at 8 mm. The requested force is 5(12 − 8) = 20 N, so the actuator indeed remains limited to 8 N.',
        },
      ],
      check: 'The true error is 4 mm. A larger proportional gain cannot supply the missing static force.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Measured error',
      unit: 'mm',
      value: -0.3,
      abs: 0.0005,
      slips: [{ value: 0.2, feedback: 'That is the physical error before adding the positive sensor bias.' }],
      prompt:
        'The command is 5.0 mm, true position is 4.8 mm and the sensor reports 0.5 mm above true position. Find the controller error defined as command minus sensor reading.',
      hint: 'Construct the measurement first, then perform the subtraction.',
      solution: [{ text: 'The sensor reports 5.3 mm. The controller error is 5.0 − 5.3 = −0.3 mm.' }],
      check: 'The controller sees an overshoot while the true position is below target.',
    },
    {
      kind: 'choice',
      prompt:
        'A positive force raises the steady position. For a negative feedback controller with positive gain and a fixed reference, what should an upward perturbation of the measured position do immediately to an unsaturated proportional force request?',
      hint: 'Follow the minus sign at the measurement input.',
      options: [
        {
          text: 'Decrease the force request.',
          feedback: 'A larger measurement reduces the error and the command through the positive gain.',
        },
        {
          text: 'Increase the force request.',
          feedback: 'That would reinforce the indicated upward displacement at low frequency.',
        },
        {
          text: 'Leave the request unchanged.',
          feedback: 'Feedback responds to the measurement as well as the reference.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The proportional change is −K times the measurement change. With K positive the change is negative.',
        },
      ],
      check: 'This local sign check alone cannot certify dynamic stability.',
    },
    {
      kind: 'number',
      label: 'Static loop gain',
      unit: '',
      value: 4,
      abs: 0.0005,
      slips: [
        { value: 5, feedback: 'That is one plus the loop gain, the denominator of the static sensitivity.' },
      ],
      prompt:
        'A static force-to-position gain of 2 mm/N is paired with a proportional controller of 2 N/mm and a unity sensor. Find the dimensionless loop gain.',
      hint: 'Follow one complete trip from force to displacement and back to force.',
      solution: [{ text: 'Multiplying 2 mm/N by 2 N/mm cancels both units and gives 4.' }],
      check: 'The corresponding static sensitivity is 1/5.',
    },
    {
      kind: 'choice',
      prompt:
        'An independent gauge shows a steady offset despite a very small discrepancy between the controller command and its built-in position reading. Which next check directly addresses this disagreement?',
      hint: 'A common sensor can appear in both the control decision and the reported performance.',
      options: [
        {
          text: 'Increase gain until the internal error is even smaller.',
          feedback: 'High gain can make the plant follow an offset reading more closely.',
        },
        {
          text: 'Compare both sensors against known positions.',
          feedback: 'Compare zero, scale and uncertainty over the operating range. A small internal error can coexist with a biased sensor.',
        },
        {
          text: 'Use the internal display as the acceptance standard.',
          feedback: 'That would reuse the potentially biased quantity as the acceptance standard.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Check reference traceability, alignment and the conversion from raw signal to distance. Verify physical tracking with an independent measurement.',
        },
      ],
      check: 'A fixed sensor offset can persist even when the internal tracking error tends to zero.',
    },
    {
      kind: 'number',
      label: 'Signed position change',
      unit: 'mm',
      value: -0.4,
      abs: 0.0005,
      slips: [
        {
          value: -2,
          feedback: 'That is the open-loop disturbance displacement. Include feedback attenuation.',
        },
      ],
      prompt:
        'A stage has P = 0.4 mm/N and K = 10 N/mm in negative feedback. The reference stays fixed and a disturbance of −5 N is added at the plant input. Assuming a reachable linear equilibrium, find the change in position.',
      hint: 'Multiply the open-loop disturbance displacement by 1/(1 + PK).',
      solution: [
        {
          text: 'The open-loop displacement change is −2 mm. The loop gain is 4, so the equilibrium change is −2/5 = −0.4 mm.',
        },
      ],
      check: 'The sign still follows the applied disturbance in this positive-compliance model.',
    },
  ],
  assignment: {
    title: 'Check a biased positioning stage',
    brief:
      'A stage has compliance 2 mm/N, sensor bias +0.20 mm, constant external load −0.50 N and command 9 mm. Its actuator is limited to ±5 N. Compare proportional gains 4 and 8 N/mm without feedforward, then gain 4 N/mm with fixed feedforward r/P. The desired physical equilibrium error magnitude is at most 0.30 mm.',
    deliverables: [
      'Calculate true position and requested force for each candidate at equilibrium. Check actuator consistency.',
      'Compare the measured and physical errors for the feedforward case and assess the stated requirement.',
      'For an initial position of zero calculate the instantaneous requested force in that case. Identify which performance claims still need a dynamic model.',
    ],
    review: [
      {
        text: 'Without feedforward the equilibria at gains 4 and 8 are about 7.711 and 8.224 mm. The corresponding forces are 4.356 and 4.612 N. With 4.5 N feedforward and gain 4 the equilibrium is 8.711 mm and force is 4.856 N. All three equilibrium forces are feasible.',
      },
      {
        text: 'The last sensor value is about 8.911 mm, giving measured error 0.089 mm and physical error 0.289 mm. Only this case meets the stated equilibrium target under the assumed constants. The remaining physical error margin is just 0.30 − 0.289 ≈ 0.011 mm. The built-in reading alone would suggest a much larger margin.',
      },
      {
        text: 'Initially the request is 4.5 + 4(9 − 0.2) = 39.7 N, so only 5 N can be supplied. Static feasibility does not establish settling time, overshoot, dynamic stability or performance with uncertain parameters.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Feedback Principles',
      url: 'https://fbswiki.org/wiki/index.php/Feedback_Principles',
      lookFor:
        'Trace a measurement disturbance and a plant disturbance through a negative feedback connection.',
    },
    {
      title: 'Iqbal · Feedback Control System Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/03%3A_Feedback_Control_System_Models',
      lookFor:
        'Identify the relationships between commanded input, measured error and actual plant response.',
    },
  ],
} satisfies Week
