import drawings from '../../figures/cases/controls/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Can the pen keep up with the page?',
  weeks: ['03', '04', '05', '07'],
  setup: 'A drafting pen must follow a constant-speed page. A higher position gain should reduce tracking lag. Sketch what could prevent the highest available gain from being the best choice.',
  main: {
    brief: 'A horizontal pen carriage of mass 2.00 kg has linear drag 12.0 N·s/m. The actuator force F follows a force request u through a first-order lag with rate 18 s⁻¹. Use unity negative position feedback with accurate sensing. Let x and r be actual and requested positions in metres, and K be the positive gain in N/m. The reference advances at 25.0 mm/s. Ignore saturation, travel limits and other loads. Require asymptotic closed-loop stability, a steady ramp error magnitude no greater than 2.00 mm and phase margin at least 13.0°. A bench controller allows continuous adjustment of K. The production controller offers 140, 160 and 190 N/m. The open-loop magnitude decreases strictly with positive frequency.',
    math: String.raw`2\ddot x+12\dot x=F,\qquad \dot F=18(u-F),\qquad u=K(r-x)`,
    tasks: [
      {...num('Find the positive gain at the boundary where a complex pair first reaches the imaginary axis.',
        'Stability boundary', 'N/m', 288, 0,
        'For free motion set the reference to zero. Eliminate actuator force without dropping its derivative.', [
          t('Multiply the mechanical denominator by the actuator denominator and close the negative feedback loop.', String.raw`p(s)=2s^3+48s^2+216s+18K`),
          t('For positive K the cubic Routh inequality is strict below the crossing.', String.raw`48(216)>2(18K),\qquad K_{\rm crit}=288\ \mathrm{N/m}`),
        ], 'At equality the polynomial factors into 2(s + 24)(s² + 108). The imaginary roots prevent asymptotic decay.', [
          [576, 'The leading coefficient of the polynomial is 2. Keep it in the Routh cross product.'],
          [5184, 'The constant coefficient of the characteristic is 18K because the actuator has unity static gain.'],
        ]),
        context:'specified limit',limitFeedback:{
          below:'This gain is below the crossing. Substitute it into the characteristic equation and look for equality at nonzero frequency.',
          above:'The root pair has already crossed at this gain. Keep the actuator lag and check both parts of the equation at an imaginary root.'
        }},
      num('Calculate the phase margin at K = 166 N/m.',
        'Phase margin', '°', 14.353702677978106, 0.025,
        'Solve the unit-magnitude equation in angular frequency. Use the phase of the return ratio, including its integrator.', [
          t('At crossover the product of the denominator magnitudes equals the gain.', String.raw`166=\omega_c\sqrt{12^2+4\omega_c^2}\sqrt{1+(\omega_c/18)^2}`),
          t('The positive root is 7.76574 rad/s. The integrator contributes a quarter turn of lag.', String.raw`PM=90^\circ-\tan^{-1}(\omega_c/6)-\tan^{-1}(\omega_c/18)=14.354^\circ`),
        ], 'Crossover occurs below the imaginary-axis crossing frequency √108 rad/s, consistent with positive phase margin.', [
          [7.76574474, 'The crossing frequency locates the phase calculation. Its units are rad/s.'],
          [104.3537, 'Include the 90° lag from the mechanical position integrator.'],
        ]),
      decide('Which production gain meets the complete nominal specification?',
        [
          ['140 N/m', 'The phase margin is ample, but maintaining the required drag force takes more than 2.00 mm of lag.'],
          ['160 N/m', 'The steady lag is 1.875 mm and the phase margin is about 15.36°. Every closed-loop pole has negative real part.'],
          ['190 N/m', 'The smaller tracking error comes with a phase margin of only about 10.71°.'],
        ], 1,
        'At constant speed the actuator must supply the drag force. Use the steady force request to obtain lag at each stable gain.', [
          t('In stable constant-speed motion, proportional feedback must supply the mechanical drag.', String.raw`F=u=12(0.025)=0.300\ \mathrm N,\qquad e_\infty=0.300/K`),
          t('All three candidates are stable. Their steady lags are 2.143, 1.875 and 1.579 mm. The corresponding phase margins are 19.05°, 15.36° and 10.71°.'),
        ], 'The stable gain interval includes settings that fail either tracking or phase margin.'),
    ],
    defend: 'Show why the actuator lag disappears from the steady force balance but remains in the stability and phase checks. Explain the penalty of approximating its gain as unity at every frequency.',
    review: [
      t('A constant actuator output requires zero force derivative and therefore F = u. Constant velocity still requires a nonzero force proportional to drag.'),
      t('The harmonic force response retains a magnitude loss and phase lag.', String.raw`F/U=1/(1+\mathrm i\omega/18)`),
      t('Deleting that lag would reduce the characteristic to a positively damped quadratic for every positive gain. It would hide the finite stability boundary and overstate the phase margin.'),
    ],
  },
  transfer: {
    brief: 'A replaceable pen adds a constant opposing force d between 0.020 and 0.100 N, independent of speed over the specified motion. The controller adds a fixed 0.060 N to its force request outside the feedback term. A revised gain dial accepts every positive whole N/m. Keep the three original performance limits and require them at every permitted drag value.',
    tasks: [
      {...num('What is the smallest gain allowed by the worst steady tracking error alone?',
        'Minimum tracking gain', 'N/m', 170, 0,
        'Write the actuator force required at steady speed, subtract the fixed compensation and maximize the magnitude left for proportional action.', [
          t('The mechanical load now includes the pen resistance, while the command includes the offset.', String.raw`K e_\infty=0.300+d-0.060\in[0.260,0.340]\ \mathrm N`),
          t('The largest uncompensated force governs.', String.raw`K_{\min}=0.340/0.002=170\ \mathrm{N/m}`),
        ], 'The added term covers the middle of the new resistance range. It does not cancel the original viscous drag.', [
          [150, 'A nominal pen load hides the worst residual after fixed compensation.'],
          [200, 'The feedforward request supplies 0.060 N at steady speed before proportional correction.'],
        ]),
        context:'specified limit',limitFeedback:{
          below:'At the largest opposing load this gain leaves too much lag. Subtract the command bias before comparing forces.',
          above:'A smaller gain would still meet tracking. Use the worst residual force and the full error allowance before testing other limits.'
        }},
      decide('What is the highest setting on the new dial that meets all three requirements?',
        [
          ['287 N/m', 'Stability alone permits this upper end, but phase margin falls below its required minimum.'],
          ['175 N/m', 'At 175 N/m the phase margin is already below 13°. Compare before rounding the phase.'],
          ['174 N/m', 'The highest passing integer has about 13.076° margin. The next gives about 12.921°.'],
        ], 2,
        'Constant external forces change the equilibrium error but leave the characteristic polynomial and return ratio unchanged.', [
          t('Crossover rises with gain because the loop magnitude falls with frequency. Each lag grows with frequency, so phase margin decreases continuously.'),
          t('At 174 and 175 N/m the respective crossover frequencies are 7.9723 and 7.9977 rad/s. The respective phase margins are 13.076° and 12.921° to three decimals. The last passing gain is 174 N/m. Every whole gain from 170 through 174 N/m meets all three requirements.'),
        ], 'Verify that both endpoints also lie strictly below the stability boundary.'),
    ],
    defend: 'Why does this narrow feasible range depend on the resistance being additive and constant? Give a mechanical change that would require a fresh crossover calculation.',
    review: [
      t('The constant load and the prescribed offset enter as forcing. Neither changes the derivative of force with respect to the carriage motion.'),
      t('Velocity-dependent friction would alter the mechanical denominator. A replacement pen with appreciable moving mass would also shift the phase curve. The range 170 through 174 N/m depends on the unchanged model.'),
    ],
  },
  rubric: [
    'Did I retain actuator dynamics when deriving the cubic and computing phase margin?',
    'Did I use the force necessary for nonzero speed to explain the steady error?',
    'Did I establish both integer endpoints from the worst load and the phase trend?',
  ],
} satisfies StudyCase
