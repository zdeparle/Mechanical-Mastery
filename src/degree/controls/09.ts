import figures from '../figures/controls/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'PID control, saturation and anti-windup',

  question:
    'A force actuator reaches its upper limit. When the position error reverses, the actuator continues pushing in the original direction. How can a controller retain a command it never delivered?',
  goals: [
    'Relate proportional, integral and derivative actions to tracking, damping and noise.',
    'Separate derivative-on-measurement behavior from derivative kick on the reference.',
    'Trace a sampled PI controller through saturation and compare conditional integration with back-calculation.',
  ],
  needs: [
    'Calculate a negative feedback characteristic equation and its stability.',
    'Integrate a constant rate over a sample interval and distinguish actuator and sensor units.',
  ],
  sections: [
    {
      title: 'Assign a purpose and a unit to each term',
      steps: [
        {
          text: 'Use error e = r − yₘ. In a parallel PID controller, the proportional term reacts to present error, the integral term accumulates error and the derivative term responds to the rate of change. Let I be the integral contribution already expressed in actuator units.',
          math: String.raw`v=K_p e+I+K_d\dot e,\qquad \dot I=K_i e`,
        },
        {
          text: 'For position in mm and requested force v in N, Kₚ has units N/mm, Kᵢ has units N/(mm·s) and K_d has units N·s/mm. A gain with integral time Tᵢ written inside an overall Kₚ corresponds to Kᵢ = Kₚ/Tᵢ in the parallel convention.',
        },
        {
          text: 'At a genuine unsaturated equilibrium with Kᵢ nonzero and no additional integrator correction, İ = 0 implies e = 0. The integral state can still supply a nonzero steady force. This argument requires a feasible equilibrium, stability and an accurate sensor for true tracking.',
        },
        {
          text: 'For a mechanical second-order plant, proportional action can increase effective stiffness and measured velocity feedback can increase damping. Integral action adds dynamics and can destabilize the loop. Check a full characteristic equation each time a term is added.',
        },
      ],
    },
    {
      title: 'Manage derivative action and abrupt commands',
      steps: [
        {
          text: 'An ideal derivative of a step command produces an impulse. Applying derivative action only to the negative measurement removes this direct reference kick. If the reference is constant, ė = −ẏₘ, so derivative action on the error and negative derivative action on the measurement coincide.',
        },
        {
          text: 'Practical derivative action often includes a first-order low-pass factor. With filter time τ_f > 0 the measurement contribution to the request is',
          math: String.raw`V_D(s)=-\frac{K_d s}{1+\tau_f s}Y_m(s)`,
        },
        {
          text: 'At low frequency this resembles negative velocity feedback. At very high frequency its gain approaches K_d/τ_f rather than growing indefinitely. The remaining gain can still turn small sensor noise into significant actuator motion.',
        },
        {
          text: 'Suppose a sensor suddenly adds a constant offset b. Treat the filter as initially settled and hold every other signal fixed. The extra derivative request follows by multiplying the measurement transfer by b/s and inverting.',
          math: String.raw`\Delta v_D(t)=-\frac{K_db}{\tau_f}e^{-t/\tau_f},\qquad t\ge0`,
        },
        {
          text: 'For b = 0.08 mm, K_d = 0.5 N·s/mm and τ_f = 0.010 s, this adds −4 N just after the jump and about −1.47 N one filter time later. A constant offset can produce a brief actuator limit even on this filtered path.',
        },
        {
          text: 'Changing which path receives derivative action changes the reference numerator. A controller designed from a denominator alone may give unexpected setpoint behavior. Check the actual implementation, including filter state, units and the sample interval.',
        },
      ],
    },
    {
      title: 'Keep the integral state consistent with delivered effort',
      steps: [
        {
          text: 'Let the actuator deliver u = sat(v), constrained between its physical limits. If the integral state keeps accumulating large error while the input is clipped, stored effort can hold the actuator at the limit after the error reverses. This is integrator windup.',
        },
        {
          text: 'One conditional rule freezes the error contribution when the actuator is saturated and Kᵢe would push the request farther outside its range. Permit integration that drives it back. State how equality at a limit is treated in a sampled implementation.',
        },
        {
          text: 'Consider a current request v = 2e + I in volts, error in millimeters and delivery clipped at ±6 V. Freeze only if (v − u)e > 0. For I = −4 V and e = −1 mm the request is exactly −6 V. The rule permits an integral decrement of 0.20 V if hKᵢ = 0.20 V/mm. At the next identical error the new request is −6.20 V and clipping now freezes the integral. A different equality convention would give a different record.',
        },
        {
          text: 'Back-calculation feeds the difference between delivered and requested effort into the integral rate. For positive tracking time Tₜ the difference drives the integral toward actuator consistency. Use the actual downstream actuator if limits occur beyond the controller.',
          math: String.raw`I_{k+1}=I_k+h\left[K_i e_k+\frac{u_k-v_k}{T_t}\right]`,
        },
        {
          text: 'Predict the new integral contribution from these stored values. First form the request from the old state, then clip and update. The code stores the integral in newtons.',
          program: {
            source: `I, e, h = 4, 2, .1
kp, ki, tt = 2, 3, .2
v = kp*e+I
u = min(5, max(-5, v))
I += h*(ki*e+(u-v)/tt)
print(v, u, round(I, 3))`,
            output: '8 5 3.1',
            explain:
              'The positive error adds 0.6 N while the tracking correction removes 1.5 N. The resulting integral contribution decreases even with a positive error.',
          },
        },
        {
          text: 'With error fixed and a hard limit active, a small change in I carries to the next step multiplied by 1 − h/Tₜ. It alternates sign when h > Tₜ and stops decaying when h ≥ 2Tₜ, provided the same limit stays active. Test actuator rate limits, recovery after release, command reversal and repeated disturbances in a full closed-loop model before treating an anti-windup rule as adequate.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Check a PI characteristic',
      prompt:
        'A scaled plant P = 1/(s + 2) uses unity negative feedback with C = 4 + 8/s. Find the unreduced characteristic and steady error to a unit step from rest.',
      steps: [
        { text: 'The characteristic is s(s + 2) + 4s + 8 = s² + 6s + 8 = (s + 2)(s + 4). Both modes decay.' },
        {
          text: 'The reference transfer reduces to 4/(s + 4) because 4s + 8 contains the stable factor s + 2. Its DC gain is one, giving zero final error.',
        },
      ],
      check: 'The removed mode is stable in this realization. A plant disturbance can still expose it.',
    },
    {
      title: 'Recover velocity feedback from a force balance',
      prompt:
        'A 1 kg mass has a 9 N/m spring and 2 N·s/m viscous damper. Apply command force 7(r − x) − 4ẋ with positions in meters. Find the closed-loop natural frequency and damping ratio.',
      steps: [
        {
          text: 'Collect terms to obtain ẍ + 6ẋ + 16x = 7r. The measured velocity term adds 4 N·s/m to the damping.',
        },
        { text: 'The natural frequency is 4 rad/s and ζ = 6/(2·4) = 0.75.' },
      ],
      check:
        'The steady command gain is 7/16. A well-damped response can still have an offset because the spring requires holding effort.',
    },
    {
      title: 'Initialize for a smooth switch to automatic mode',
      prompt:
        'A manual command delivers +7 N within actuator limits. The controller about to take over has proportional contribution +3 N, filtered derivative contribution −1 N and no feedforward. Select the initial integral contribution for no command jump.',
      steps: [
        {
          text: 'Require the sum of all three initial contributions to equal the current manual command. Thus 3 + I − 1 = 7.',
        },
        {
          text: 'Set I = 5 N. Confirm the derivative filter is initialized consistently with the assumed −1 N contribution.',
        },
      ],
      check: 'Starting with I = 0 would request 2 N, creating a −5 N jump before any new plant motion.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Integral increment',
      unit: 'N',
      value: 0.6,
      abs: 0.0005,
      slips: [
        { value: 6, feedback: 'That is the rate in newtons per second. Multiply by the elapsed interval.' },
      ],
      prompt:
        'An unsaturated PI controller has Kᵢ = 3 N/(mm·s) and constant error +2 mm for 0.10 s. Find the change in its integral effort.',
      hint: 'Integrate the constant force rate Kᵢe over the specified time.',
      solution: [{ text: 'The rate is 3·2 = 6 N/s. Over 0.10 s the integral term gains 0.60 N.' }],
      check: 'With error held at zero the same integrator would retain its existing value.',
    },
    {
      kind: 'choice',
      prompt:
        'The reference jumps while the measured position is momentarily unchanged. Which implementation avoids a direct derivative kick from this reference step?',
      hint: 'Identify the signal entering the derivative branch.',
      options: [
        {
          text: 'Differentiate the full error with an ideal derivative.',
          feedback: 'The full error includes the discontinuous reference.',
        },
        {
          text: 'Subtract a filtered derivative of measured position.',
          feedback: 'This branch sees no initial change from the reference alone.',
        },
        {
          text: 'Increase Kᵢ with the derivative still on the full error.',
          feedback: 'Integral gain does not remove the reference derivative.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Use derivative action on the measurement and check the resulting reference transfer separately. Proportional action may still step at the command change.',
        },
      ],
      check: 'The derivative term still responds to subsequent plant motion and measurement noise.',
    },
    {
      kind: 'number',
      label: 'Tracking correction to integral',
      unit: 'N',
      value: -2,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback:
            'The requested force exceeds the delivered force. The correction must reduce the integral state.',
        },
      ],
      prompt:
        'At one sample a controller requests +14 N and the actuator delivers +10 N. For h = 0.05 s and Tₜ = 0.10 s, compute only the back-calculation contribution to the integral increment.',
      hint: 'Multiply the delivered-minus-requested difference by h/Tₜ.',
      solution: [{ text: 'The correction is (10 − 14)·0.05/0.10 = −2 N.' }],
      check: 'This correction vanishes as soon as delivered effort equals requested effort.',
    },
    {
      kind: 'choice',
      prompt:
        'A controller requests force above the upper saturation limit. The error becomes negative and Kᵢ is positive. Under directional conditional integration, how should this error contribution be handled?',
      hint: 'Determine whether the proposed increment increases or decreases the excessive request.',
      options: [
        {
          text: 'Freeze all integration whenever the actuator is limited.',
          feedback: 'That would also suppress motion of the integral term back toward the feasible region.',
        },
        {
          text: 'Add the absolute value of the increment.',
          feedback: 'That would increase the positive windup.',
        },
        {
          text: 'Allow the negative integral increment.',
          feedback: 'The negative contribution reduces the excessive force request.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Only freeze an increment that drives the request farther into saturation. A negative increment at the upper limit helps release the stored effort.',
        },
      ],
      check: 'At the lower limit the corresponding helpful direction is positive.',
    },
    {
      kind: 'number',
      label: 'High-frequency gain magnitude',
      unit: 'N/mm',
      value: 12,
      abs: 0.005,
      slips: [
        {
          value: 0.24,
          feedback: 'The derivative coefficient must be divided by the filter time at high frequency.',
        },
      ],
      prompt:
        'A filtered measurement derivative has transfer −K_d s/(1 + τ_f s) with K_d = 0.24 N·s/mm and τ_f = 0.020 s. Find its limiting high-frequency magnitude in N/mm.',
      hint: 'Divide numerator and denominator by s before taking the limit.',
      solution: [{ text: 'The limiting magnitude is 0.24/0.020 = 12 N/mm.' }],
      check: 'Filtering caps the high-frequency gain at a finite value.',
    },
  ],
  assignment: {
    title: 'Replay a saturated request through three PI updates',
    brief:
      'Use a prescribed error record in mm of 3, 3, 3, 3, −0.5, −0.5, 0 at h = 0.25 s. Start at I = 0 N. At each sample request v = 2e + I in N and clip to ±5 N to get u. Then update I. Compare ordinary İ = 4e, conditional integration freezing only when (v − u)e > 0, and back-calculation with Tₜ = 0.50 s. Use forward Euler for all updates.',
    deliverables: [
      'Record the requested and delivered forces and updated integral values through the first four samples.',
      'Compare all three responses on the first negative error and the final zero error.',
      'Explain what a prescribed-error replay can establish and which closed-loop test would be needed to compare recovery times.',
    ],
    review: [
      {
        text: 'All three deliver +5 N on the first four samples. Ordinary requests are 6, 9, 12, 15 N with updated I of 3, 6, 9, 12 N. Conditional requests remain 6 N and I remains zero. Back-calculation requests 6, 8.5, 9.75, 10.375 N with updated I of 2.5, 3.75, 4.375, 4.6875 N.',
      },
      {
        text: 'On the first negative error, requested forces are 11, −1 and 3.6875 N respectively. Delivered forces are 5, −1 and 3.6875 N. Each negative-error sample subtracts 0.5 N from all three integral contributions. The ordinary loop remains clipped but has no tracking correction, and the other two are within limits. At zero error the requests therefore equal the updated states of 11, −1 and 3.6875 N. The ordinary controller remains limited.',
      },
      {
        text: 'The replay distinguishes how each algorithm stores effort for the same error sequence. In a closed loop the three applied forces change the future errors differently. Compare the same reference reversal and load on a common dynamic plant with matched initial states and effort limits.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · PID Control',
      url: 'https://fbswiki.org/wiki/index.php/PID_Control',
      lookFor:
        'Compare parallel and alternative PID forms, derivative filtering and the source of integrator windup.',
    },
    {
      title: 'MathWorks · Back-calculation and clamping',
      url: 'https://www.mathworks.com/help/simulink/slref/anti-windup-control-using-a-pid-controller.html',
      lookFor:
        'Trace back-calculation and clamping through actuator saturation, including tracking when the actuator has its own dynamics.',
    },
    {
      title: 'Iqbal · Feedback Control System Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/03%3A_Feedback_Control_System_Models',
      lookFor:
        'Distinguish the command and measurement paths before changing where derivative action is applied.',
    },
  ],
} satisfies Week
