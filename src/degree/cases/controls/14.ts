import drawings from '../../figures/cases/controls/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'The stage looks still in the log',
  weeks: ['04', '12', '13', '14'],
  setup: 'A digital controller reports nearly constant position while an independent camera sees a repeating excursion. Sketch a disturbance that could move the stage between samples and return it to its starting point at every recording instant.',
  main: {
    brief: 'A simulated positioning stage has displacement x in mm and an ideal velocity input u in mm/s. A 10 Hz disturbance adds to velocity with a constant drift. Use seconds and the exact disturbance phase shown. At t = kh the controller reads position exactly and applies u = −14x(kh) immediately, holding that command until the next sample. The reference is zero. Initially h = 0.100 s. Use the linear unsaturated model. Acceptance requires stable sampled perturbations, steady periodic peak |x| ≤ 1.80 mm at every instant and peak |u| ≤ 25.0 mm/s. Ignore startup when assessing those two peaks.',
    math: String.raw`\dot x(t)=u(t)+2.50+64\sin(20\pi t)`,
    tasks: [
      num('In steady periodic operation, what signed position does the controller record at each update?',
        'Sampled position', 'mm', 2.5/14, 0.0002,
        'Integrate one full clock interval with the held velocity. Solve for a fixed sampled value only after checking the multiplier.', [
          t('The sinusoidal velocity integrates to zero over this update interval.', String.raw`x_{k+1}=(1-14h)x_k+2.50h=-0.40x_k+0.250`),
          t('The multiplier has magnitude below one. The limiting record is constant.', String.raw`x_*=0.250/1.40=0.17857\ \mathrm{mm}`),
        ], 'The held command at this value exactly offsets the constant velocity drift.', [
          [0, 'The sinusoidal term cancels over a period, but the steady drift requires a nonzero feedback command.'],
          [0.25, 'This is the drift increment during one interval, before closing the recurrence.'],
        ]),
      num('What is the largest absolute position in continuous time during one settled period?',
        'Continuous peak', 'mm', 2.5/14+6.4/Math.PI, 0.001,
        'Within the interval the controller holds its last command. Integrate velocity from that sample, retaining the integration constant.', [
          t('The holding command cancels only the constant drift. Let τ be time since the update.', String.raw`x(\tau)=x_*+\frac{64}{20\pi}\left[1-\cos(20\pi\tau)\right]`),
          t('Velocity changes from positive to negative halfway through the interval.', String.raw`\max |x|=x_*+\frac{128}{20\pi}=2.21575\ \mathrm{mm}`),
        ], 'At the end of the period the extra displacement vanishes and the original sample value returns.', [
          [2.5/14+64/(20*Math.PI), 'The integrated cosine has an offset chosen to satisfy the measured starting position. The rise spans twice its amplitude.'],
          [6.4/Math.PI, 'Include the positive drift-balancing position when taking the excursion from the zero target.'],
        ]),
      decide('What should the reviewer record for the original controller?',
        [
          ['The controller passes because every measured sample is within the displacement limit.', 'The limit applies to physical position at every instant. The synchronized clock misses the excursion.'],
          ['The sampled dynamics are unstable because the physical position keeps oscillating.', 'Periodic forcing sustains motion even though initial perturbations decay.'],
          ['The position test fails because the trajectory crosses the limit between samples.', 'The settled command is only 2.50 mm/s in magnitude, yet the position peaks above 1.80 mm.'],
        ], 2,
        'Evaluate the perturbation multiplier separately from the two forced-response bounds.', [
          t('The multiplier −0.40 implies alternating decay of perturbations. The steady controller never changes its 2.50 mm/s opposing command.'),
          t('The largest displacement occurs midway between samples. A controller log at the current rate cannot by itself establish the continuous-time requirement.'),
        ], 'An independent channel synchronized halfway between updates would capture the missed peak under the given phase.'),
    ],
    defend: 'Explain how a constant sampled position, a stable discrete recurrence and a failed physical tracking requirement can all be true. Specify an independent observation that would challenge your prediction.',
    review: [
      t('The stage integrates velocity, so equal positive and negative areas erase the disturbance contribution over a full cycle. Every controller sample sees the same disturbance phase.'),
      t('Stability describes differences between trajectories under the same input.', String.raw`\delta x_{k+1}=-0.40\,\delta x_k`),
      t('The forced motion survives. After the transient decays, a synchronized position trace should reach roughly 2.216 mm halfway between updates and return to 0.179 mm at each update.'),
    ],
  },
  transfer: {
    brief: 'Retain the physical disturbance and controller gain but halve the sample period to 0.050 s, starting at the same time origin. Each update still changes the held command immediately. Define even updates at the start of the positive velocity half-wave and odd updates at its end. Use the same settled-service limits.',
    tasks: [
      num('What is the larger absolute position at the two steady alternating sample instants?',
        'Larger sampled magnitude', 'mm', 2.5/14+6.4/(1.3*Math.PI), 0.001,
        'Subtract the drift-balancing position. Write consecutive updates with equal and opposite disturbance integrals.', [
          t('Use y = x − 2.50/14. The new multiplier is 0.30 and the half-wave displacement is J.', String.raw`J=\frac{128}{20\pi},\quad y_o=0.30y_e+J,\quad y_e=0.30y_o-J`),
          t('The periodic offsets are opposite. Restore the positive equilibrium offset.', String.raw`y_o=-y_e=J/1.30,\qquad x_o=1.74564\ \mathrm{mm}`),
        ], 'The even sample is about −1.38849 mm, so the positive sample controls.', [
          [1.567064, 'This is the alternating component relative to the steady drift offset.'],
        ]),
      num('Find the largest absolute held velocity command in that repeating sequence.',
        'Command peak', 'mm/s', 2.5+14*6.4/(1.3*Math.PI), 0.012,
        'Evaluate the actual command at both updates. The disturbance adds to the physical velocity after the controller.', [
          t('The even and odd commands act over opposite half-waves.', String.raw`u_e=-14x_e=19.439,\qquad u_o=-14x_o=-24.439\ \mathrm{mm/s}`),
          t('The negative command has the larger magnitude, about 24.439 mm/s.'),
        ], 'The two held commands average to −2.50 mm/s, cancelling the constant drift over a full period.', [
          [21.9389, 'This is the oscillatory command component. Include the constant correction in the total command.'],
        ]),
      decide('Does the faster update pass the complete screen under the given timing?',
        [
          ['Yes. The displacement extrema are sampled with the command inside its limit.', 'In this phase arrangement the constant net velocity and the sine contribution have matching signs over each half-wave.'],
          ['No. An interior speed maximum implies a larger displacement there.', 'A speed maximum marks the steepest position slope. A position extremum requires a change in slope sign.'],
          ['The result is undecidable because the controller samples exactly twice per disturbance period.', 'The continuous disturbance and its phase are supplied. Integrate the model instead of reconstructing an unknown signal.'],
        ], 0,
        'Examine the sign of the total physical velocity over both open half-periods.', [
          t('After an even update the command plus drift is positive and the sine is positive. Both are negative after the odd update.'),
          t('The peak is therefore attained at a sample. Position and command both pass, and the multiplier 0.30 ensures decay of sampled perturbations.'),
        ], 'A different clock phase would require another intersample check.'),
    ],
    defend: 'Explain why the faster update can be accepted for this phase even though two position samples per period would not determine an arbitrary continuous disturbance. Suggest a follow-up test for clock phase sensitivity.',
    review: [
      t('The prescribed disturbance makes the between-update derivatives known. Their signs establish monotonic segments, locating the true position extremes at the updates.'),
      t('The remaining margins are about 0.054 mm and 0.56 mm/s. Sweep the initial phase relative to an independent high-rate position recorder before extending the claim to asynchronous starts.'),
    ],
  },
  rubric: [
    'Did I distinguish convergence of perturbations from the sustained physical motion?',
    'Did I integrate the held command and disturbance together on each clock interval?',
    'Did I prove where the new extreme occurs and restrict that result to the stated phase?',
  ],
} satisfies StudyCase
