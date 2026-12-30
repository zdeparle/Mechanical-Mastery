import figures from '../figures/computing/12'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'12', title:'Time steps and threshold events',
  question:'A simulation reports a trip at 0.6 seconds. How much of that delay belongs to the machine and how much belongs to the simulation?',
  goals:['Advance a state with forward Euler while evaluating the rate at the old state.','Bracket a threshold crossing and estimate the time inside a step.','Check stability and compare a step refinement against an independent solution.'],
  needs:['Rates, slopes and exponential decay','Python functions and loops'],workshop:'01-02',
  onPaper: {
    after: 'Look between the rows',
    title: 'The last partial step of a slide test',
    ask: 'Which runs should report a crossing? A slide starts at x = 1 m and moves at −1 m/s. Detect the first position at or below 0.10 m. Advance by 0.40 s steps, once to a horizon of 0.85 s and once to 1.00 s. Include the horizon itself.',
    steps: [
      {
        text: 'Handle an initial reading already at or below the threshold before entering the loop. Here the first three times are 0, 0.40 and 0.80 s. The positions are 1.00, 0.60 and 0.20 m.',
      },
      {
        text: 'Shorten the last step to the time remaining before updating the state. The short run ends at 0.15 m with no event. The long run reaches 0 m and brackets the crossing.',
        math: '\\begin{aligned}\\Delta t&=\\min(0.40\\ \\mathrm s,T-t)\\\\x_{\\rm next}&=x+v\\Delta t\\end{aligned}',
      },
      {
        text: 'Interpolate only inside the bracket on the long run.',
        math: 't_*=\\left[0.80+0.20\\frac{0.20-0.10}{0.20-0}\\right]\\mathrm s=0.90\\ \\mathrm s',
      },
    ],
    verify:
      'Solve 1 − t = 0.10 with t in seconds. The result lies between the two horizons. A solver that takes its last full step out to 1.20 s could report a real crossing during the wrong observation period.',
  },
  sections:[
    s('Keep the old state until the update is complete',
      t('A freely spinning rotor with viscous drag obeys I dω/dt = −bω. The inertia I is positive and b is a positive constant. Divide by I to obtain a rate in rad/s². The time constant τ = I/b tells how long the exact speed takes to drop to 1/e of its starting value.'),
      t('To check the numerical model, try a positive starting speed multiplied by an exponential. Differentiating the exponential multiplies it by −1/τ, exactly the required fractional decay rate. Set the speed equal to a target L and take the natural logarithm of the ratio.',String.raw`\omega(t)=\omega_0 e^{-t/\tau},\qquad t=\tau\ln(\omega_0/L)\quad (0<L<\omega_0)`),
      t('For a time constant of 3 s a drop to one quarter takes 3 ln 4 ≈ 4.159 s, regardless of the initial positive speed. A zero limit has no finite crossing in this continuous model.'),
      t('Forward Euler follows the tangent over a short time h and takes the end of that straight segment as the next estimate. For a vector state, compute every component of the rate from the same old state.',String.raw`\omega_{k+1}=\omega_k+h\,f(t_k,\omega_k)=\left(1-\frac h\tau\right)\omega_k`),
      py('With τ = 0.5 s, predict the first three speeds after the initial 100 rad/s. Only the third is printed.',
`speed = 100.0
tau, h = 0.5, 0.1
for k in range(3):
    rate = -speed/tau
    speed = speed + h*rate
print(round(speed, 3))`,'51.2','The step multiplier is 0.8. The exact value at 0.3 s is about 54.88 rad/s. Here the tangent at each step falls below the exponential.')),
    s('Look between the rows',
      t('Suppose the event is a downward crossing of a limit L. Test whether the old value exceeds L and the new value is at or below L. Decide how an initial value already at the limit should be treated. For the first time at or below a limit, return time zero in that case.'),
      t('A straight line between the two values gives the fraction of the step at the crossing. A strict crossing condition avoids dividing by zero along a plateau.',String.raw`t_* \approx t_k+h\frac{\omega_k-L}{\omega_k-\omega_{k+1}}`),
      py('The speed estimate passes through 60 rad/s during this step. Predict the time in seconds to five decimal places.',
`before, after = 64.0, 51.2
limit = 60.0
t, h = 0.2, 0.1
fraction = (before-limit)/(before-after)
print(round(t + h*fraction, 5))`,'0.23125','This removes a delay due to reporting at 0.3 s. The exact event occurs at 0.5 ln(100/60) ≈ 0.25541 s. The two endpoint estimates already carry integration error.'),
      t('A crossing followed by a return within one step can go undetected. Use physical bounds on the rate, denser output or smaller steps when a brief excursion matters.')),
    s('Challenge the step size',
      t('For this decay model, speed magnitudes shrink only if |1 − h/τ| < 1. That requires 0 < h < 2τ. In the upper half of this range each update reverses sign even though the true solution remains positive. Choosing h < τ preserves a positive speed for a positive start.'),
      t('Suppose three successive halvings of the step produce terminal displacements of 8.0, 8.6 and 8.9 mm at the same time. The reported changes are +0.6 and +0.3 mm. If each further change halves again, the remaining correction is 0.15 + 0.075 + … = 0.30 mm. A finer run should challenge the projected 9.2 mm limit. The first two changes alone cannot establish that pattern.'),
      t('Compare h, h/2 and h/4 at a common physical time. For smooth problems the accumulated forward Euler error typically scales like h once the steps are small enough. Check the event time separately. A decreasing error at one endpoint can conceal a missed earlier crossing.'))
  ],
  worked:[
    ex('An update order that changes the method','At the start of a step x = 0 m, v = 2 m/s and a = −4 m/s². Use a 0.1 s step. Compare forward Euler with updating speed first and using that new speed for position.',[
      t('Forward Euler gives x = 0 + 0.1 × 2 = 0.20 m and v = 1.6 m/s. Using the new speed gives x = 0.16 m.'),
      t('For constant acceleration the exact position is 0.18 m. Each approximation misses in a different direction.')],
      'Simultaneous assignment in Python can keep both right-hand sides tied to the old state.'),
    ex('Stable with the wrong sign','A thermal difference from ambient decays with τ = 4 s. Apply Euler with h = 6 s from a difference of 12 K.',[
      t('The multiplier 1 − 6/4 = −0.5 gives −6 K after one step and +3 K after two.'),
      t('The magnitude decays, but a body governed solely by this first-order model cannot cool through ambient and return.')],
      'Stability alone is a weak test of physical accuracy.'),
    ex('Refine a speed prediction','For dω/dt = −ω with time in seconds and initial speed 10 rad/s, compare step sizes of 0.5 and 0.25 s at t = 1 s.',[
      t('Two half-second steps give 10(0.5)² = 2.5 rad/s. Four quarter-second steps give 10(0.75)⁴ ≈ 3.1641 rad/s.'),
      t('The exact value is 10/e ≈ 3.6788 rad/s. The errors shrink from 1.1788 to about 0.5147 rad/s.')],
      'Both approximations take the same total time, which is essential for this comparison.')
  ],
  practice:[
    num('A first-order actuator has rate (8 − x)/0.4 in mm/s for x in mm. From x = 2 mm take one 0.1 s forward Euler step.','New position','mm',3.5,.001,'Multiply the initial rate by the time step.',[t('At the start of the step the rate is (8 − 2)/0.4 = 15 mm/s. Forward Euler holds that rate for 0.1 s, so the next position is 2 + 0.1(15) = 3.5 mm.')],'The position moved one quarter of the way to 8 mm.',[[1.5,'That is the increment alone.']]),
    num('A force rises from 14 to 26 N between 0.2 and 0.5 s. Estimate the time at 22 N using linear interpolation.','Time','s',.4,.0001,'Measure the fraction of the rise from the first reading.',[t('The fraction is 8/12. Add (8/12) × 0.3 s to 0.2 s to obtain 0.4 s.')],'The answer lies inside the reported step.'),
    decide('Forward Euler is applied to dy/dt = −y/τ with τ positive and step h = 2τ. Starting from a positive value, what happens in exact arithmetic?',[
      ['The state alternates between ±y₀.','The multiplier equals −1 on every step.'],['The state decays toward zero.','A multiplier with magnitude less than one would do that.'],['The first update reaches zero.','That would require h = τ.']],0,'Compute 1 − h/τ.',[t('At h = 2τ the multiplier lies exactly at the boundary of the decay interval.')],'The true viscous decay has no sign reversal.'),
    num('From an initial speed of 80 rad/s, approximate viscous decay with τ = 2 s using four forward Euler steps of 0.5 s.','Speed','rad/s',25.3125,.001,'Use the same dimensionless multiplier four times.',[t('Each step multiplies by 0.75. The result is 80 × 0.75⁴ = 25.3125 rad/s.')],'Exact exponential decay gives about 29.43 rad/s.')
  ],
  assignment:assignment('When does the speed halve?','Model a shaft with I = 0.20 kg·m², b = 0.10 N·m·s/rad and initial speed 120 rad/s. Assume only viscous drag. Find the first time at or below 60 rad/s.',[
    'Implement an Euler loop with a positive step, a maximum time and an explicit result for no crossing. Treat a start at the limit separately.',
    'For h = 0.5, 0.25 and 0.125 s, record the first sample at or below the limit and the interpolated crossing time.',
    'Derive the exact event time. Separate sampling delay from integration error and explain whether the coarsest grid is adequate for a 0.05 s target.'
  ],[
    t('The time constant is 2 s and the exact event is 2 ln 2 ≈ 1.38629 s. Use 120(1 − h/2)ᵏ as an independent check on every Euler row.'),
    t('For the three steps the first samples at or below the limit occur at 1.5, 1.5 and 1.375 s. Those rows belong to three different discrete trajectories. Even the last row can precede the exact 1.38629 s crossing. Interpolating between Euler states gives about 1.222, 1.300 and 1.343 s respectively.'),
    t('The coarsest interpolated estimate misses by about 0.164 s. The delay from rounding the coarse event up to the next row is about 0.278 s. These errors have opposite signs. The last interpolated estimate is within 0.05 s for this benchmark.'),
    py('Use the old and new states to detect a crossing. The final step is shortened if it would overrun the observation window. Here the step, horizon and starting speed are finite.',
`def crossing(h, end, speed=120.0):
    if h <= 0 or end < 0:
        raise ValueError("Check the clock")
    if speed <= 60:
        return 0.0, 0.0
    t = 0.0
    while t < end:
        dt = min(h, end-t)
        if t+dt == t:
            raise ValueError("Clock did not advance")
        after = speed - dt*speed/2
        if after <= 60:
            part = (speed-60)/(speed-after)
            return t+dt, t+dt*part
        t, speed = t+dt, after
    return None

print(crossing(0.5, 0.9), crossing(0.5, 1.5), crossing(0.5, 1.5, 60))`,'None (1.5, 1.2222222222222223) (0.0, 0.0)','An observation ending before the event gives None. Otherwise the tuple holds the first qualifying sample time and the interpolated time. Starting at the threshold is already a qualifying observation.')
  ]),
  readings:[fnc('Euler’s method','euler','Identify the old-state evaluation in the update and inspect a step refinement.'),library('Exponential and logarithmic functions','math','Use exp and log to build independent checks for the drag model.')]
} satisfies Week
