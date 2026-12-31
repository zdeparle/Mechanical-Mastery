import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title:'When does the turntable actually stop?',
  weeks:['04','10','11','14'],
  setup:'A time integrator steps from a positive wheel speed to a negative one. How would you decide whether a reversal occurred or a boundary event was missed inside the step?',
  main:{
    brief:'A model turntable of inertia I = 0.240 kg·m² starts at +30.0 rad/s. A brake supplies opposing torque of constant magnitude T = 2.16 N·m plus viscous resistance bω with b = 0.480 N·m·s/rad. For positive speed, use Iω′ = −T − bω. At the first zero the brake holds the turntable at rest, with no further motion. Use classical fourth-order Runge–Kutta with fixed step h = 0.250 s. To test an event finder, continue the positive-speed equation mathematically through the first negative trial endpoint. Use the sign change to bracket the event and both signed trial speeds to interpolate linearly within that step. The required absolute event-time accuracy is 2 ms.',
    math:String.raw`u=\omega+T/b,\qquad u_{n+1}=R(-bh/I)u_n,\qquad R(z)=1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}`,
    tasks:[
      num('What angular speed does the specified integration produce at 1.000 s?','Computed speed','rad/s',.1764670824976946,.00035,
        'Start the shifted state at ω₀ + T/b. Four equal steps advance the shifted variable, then undo the shift.',
        [t('The shift removes the constant term. With z = −0.5 the amplification factor is 0.6067708333. Apply it four times.',String.raw`\omega_4=34.5R(-0.5)^4-4.5=0.176467\ \mathrm{rad/s}`)],
        'The shifted variable must decay monotonically. Its positive value does not imply that the unshifted speed remains positive forever.',
        [[.16906727166,'This is the analytical speed at one second. The question asks for the finite-step value.'],[4.6764670825,'Undo the constant shift after stepping the homogeneous equation.']]),
      num('Interpolate between the two trial endpoints surrounding zero. At what elapsed time does that straight segment cross zero?','Interpolated time','s',1.0239905447567688,.00012,
        'Take one additional trial step. Divide the last positive speed by the full speed drop to obtain a fraction of the interval.',
        [t('At 1.250 s the unrestrained trial speed is −1.662456 rad/s. Use the signed values before imposing the lock.',String.raw`t_{\rm lin}=1+0.250\frac{0.176467}{0.176467+1.662456}=1.023991\ \mathrm{s}`)],
        'The crossing is much nearer the positive endpoint. Its magnitude is only about a tenth of the full drop.',
        [[1.25,'This is the first step endpoint beyond the stop. It supplies an upper bound rather than an event time.']]),
      decide('Does this event estimate meet the stated timing requirement?',[
        ['Yes, because the shifted-state method is stable at this step.','Stability controls growth of perturbations. The crossing can still be located too late.'],
        ['Yes, because any zero inside the final step satisfies the physical model.','The interval is 250 ms wide. A sign change alone provides a much weaker guarantee than the required accuracy.'],
        ['No, the estimate is more than 5 ms late.','The analytical zero is near 1.01844 s. The endpoint interpolation misses the specified accuracy.']
      ],2,'Solve the shifted first-order decay exactly up to the stop. Compare absolute time error in milliseconds.',
        [t('At the true stop u = T/b. Solve the exponential for elapsed time. The straight-line result exceeds it by 5.55 ms.',String.raw`t_*=\frac I b\ln\left(1+\frac{b\omega_0}{T}\right)=1.018441\ \mathrm s`)],
        'The positive-speed solution is convex. Even a chord joining exact endpoints lies above this curve and crosses zero too late.')
    ],
    defend:'How would you distinguish integration error from interpolation error in the stopping time? Describe a refinement check that respects the locking condition.',
    review:[
      t('Compare the computed speed at 1 s with the exact 0.169067 rad/s. A positive endpoint bias already delays the estimated stop.'),
      t('Repeat the interpolation using exact endpoint speeds from the smooth continuation. Its remaining timing error belongs to the straight-line event model.'),
      t('Subdivide the bracket and evaluate shorter steps from a sufficiently accurate earlier state. Verify the first-zero time against the independent solution. Set speed to zero thereafter. A negative continuation is never a physical trajectory here.')
    ]
  },
  transfer:{
    brief:'A revised brake must stop the same inertia from the same initial speed within 0.950 s. Select a constant T between 1.50 and 4.00 N·m in 0.10 N·m increments. During any run b is constant but unknown between 0.460 and 0.480 N·m·s/rad. Total opposing torque T + bω may never exceed 17.0 N·m. One command must cover every permitted b. Check against the continuous model.',
    tasks:[
      num('Before rounding to a command, what is the least constant torque magnitude that meets the time limit for all b?','Required brake term','N·m',2.6656345078173924,.001,
        'At the same positive speed a smaller viscous coefficient gives less deceleration. Apply the time limit to that extreme.',
        [t('Use b = 0.460 for the longest stop. Invert the analytical first-zero time at the limiting duration.',String.raw`T_{\min}=\frac{b\omega_0}{\exp(bt_{\max}/I)-1}=2.66563\ \mathrm{N\,m}`)],
        'At T = 2.60 N·m the slowest stop takes about 0.961 s. The limiting value must be larger.',
        [[2.53258306959,'This uses the strongest viscous braking. Check the longest stopping time across the allowed interval.']]),
      decide('What command can the design search return?',[
        ['2.60 N·m, using the full initial torque allowance','The torque cap holds, but the low-viscosity case stops late.'],
        ['2.70 N·m, rounding the continuous time requirement upward','The time limit holds, but the high-viscosity case exceeds the initial torque cap.'],
        ['No feasible command under these limits','The time requirement imposes a lower bound above the upper bound imposed by initial torque.']
      ],2,'The largest total torque and the longest stop occur at different values of b. Compare both bounds before applying the grid.',
        [t('The highest initial drag is 0.480 × 30 = 14.40 N·m. This leaves at most 2.60 N·m for the constant term. Even continuous adjustment cannot meet both constraints.')],
        'Finer torque increments alone leave the conflicting bounds unchanged.')
    ],
    defend:'If viscous resistance could be identified before each run, would these two endpoint cases still force the same rejection? Distinguish that possibility from a guarantee over the full range.',
    review:[
      t('At b = 0.460, T = 2.70 N·m stops in 0.9444 s with peak torque 16.50 N·m. At b = 0.480, T = 2.60 N·m stops in 0.9389 s with peak torque 17.0 N·m.'),
      t('With exact b, one schedule uses 2.70 N·m through b = 0.476 N·m·s/rad and 2.60 N·m above it. At the switch the larger command peaks at 16.98 N·m and the smaller stops in 0.9432 s. Monotonicity covers each interval. A real estimate of b would need an error allowance.')
    ]
  },
  rubric:[
    'Did I undo the speed shift and distinguish a trial negative endpoint from physical reversal?',
    'Did I verify the event time with an independent continuous solution and state the error in milliseconds?',
    'Did I derive both extreme resistance cases before deciding whether one command can satisfy the brief?'
  ]
} satisfies StudyCase
