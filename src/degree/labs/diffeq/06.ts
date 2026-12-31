import drawing from '../../figures/labs/diffeq/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Does a reverse pulse bring the carriage home?',
  question:
    'A drive applies two force pulses with equal and opposite impulses. Has the carriage returned to its starting position at the instant the second pulse ends?',
  predict:
    'Predict whether the velocity must change sign as soon as the command reverses. When the drive switches off, must the carriage have traveled equally far in each direction?',
  context: [
    t(
      'A synthetic carriage starts at rest at x = 0. The drive model is m times acceleration plus cv equal to commanded force, with c = 3 N·s/m. The mass m is positive and constant. The drive applies +6 N from 0 to 1 s, zero until 2 s, −6 N from 2 to 3 s and zero thereafter.',
    ),
    t(
      'The printed force is the command immediately after each timestamp. A finite switch preserves position and velocity. With constant force F from time a, the shifted solution approaches F/c at rate λ = c/m.',
      String.raw`v(t)=\frac{F}{c}+\left[v(a)-\frac{F}{c}\right]e^{-\lambda(t-a)}`,
    ),
    t(
      'Infer λ during the coast from 1 to 2 s, when drag acts alone. Reserve all later velocities to check the switched model. Require deviations no larger than 0.005 m/s. The position request is to be within 0.05 m of the origin at exactly 3 s.',
    ),
  ],
  record: {
    title: 'Velocity and command at the switching instants',
    method:
      'Synthetic velocities follow a linear drag model with small verification deviations. The first three velocities, times and force levels are treated as exact. Later velocities are rounded to 0.001 m/s. Use the entries after 2 s only to check predictions and timing.',
    columns: ['Time (s)', 'Force after (N)', 'Velocity (m/s)'],
    rows: [
      [0, 6, 0],
      [1, 0, 1],
      [2, -6, 0.5],
      [2.25, -6, 0.104],
      [2.5, -6, -0.234],
      [3, 0, -0.749],
      [4, 0, -0.376],
      [5, 0, -0.188],
    ],
  },
  tasks: [
    num(
      'Estimate the unknown mass from the exact coasting velocities. Give kilograms to three decimals.',
      'Mass',
      'kg',
      3 / Math.LN2,
      0.00055,
      'During the coast, the ratio of final velocity to initial velocity equals exp(−λΔt).',
      [
        t('With the drive off, drag reduces the speed from 1 to 0.5 m/s in one second, so λ = ln 2 per second.'),
        t('From λ = c/m, the mass is 3/ln 2 ≈ 4.328 kg.'),
      ],
      'The first forced interval then predicts 2(1 − 1/2) = 1 m/s from rest.',
      [[3, 'A one-second half-life is different from a one-second exponential time constant.']],
    ),
    num(
      'Predict the absolute time at which velocity crosses zero during the reverse pulse. Give seconds from the original start to three decimals.',
      'Reversal time',
      's',
      2 + Math.log2(1.25),
      0.00055,
      'Carry the positive coasting velocity into the interval beginning at 2 s.',
      [
        t(
          'At 2 s the command changes the equilibrium velocity to −2 m/s. With the initial 0.5 m/s, velocity becomes −2 + 2.5·2⁻⁽ᵗ⁻²⁾ for time entered in seconds.',
        ),
        t('Set this to zero. The local delay is ln(1.25)/ln 2, giving an absolute time about 2.322 s.'),
      ],
      'The held-out readings at 2.25 and 2.50 s have opposite signs and bracket the predicted event.',
      [[Math.log2(1.25), 'This is the time after the second pulse begins. Add the two-second start offset.']],
    ),
    num(
      'Predict the displacement at 3 s from the fitted model. Give meters to three decimals.',
      'Position at switch-off',
      'm',
      0.75 / Math.LN2,
      0.00055,
      'Integrate the entire motion equation. The command impulse cancels and the drag integral is c times net displacement.',
      [
        t(
          'The reverse-pulse solution gives v(3) = −2 + 2.5/2 = −0.75 m/s. The integrated balance is m[v(3) − v(0)] + c[x(3) − x(0)] = 0.',
        ),
        t('Thus x(3) = 0.75/ln 2 ≈ +1.082 m. The carriage is moving back while still on the positive side.'),
      ],
      'The initial velocity and displacement are both zero. The remaining negative velocity is essential to the balance.',
      [[0, 'Zero command impulse does not eliminate the momentum term at switch-off.']],
    ),
    decide(
      'What should the review conclude about return to origin?',
      [
        [
          'It returns at 3 s and stays there.',
          'That would require final velocity also to vanish in the integrated balance.',
        ],
        [
          'It misses at 3 s and then stays at that offset.',
          'At 3 s the drive switches off while the carriage still moves in the negative direction. Drag slows it over the next interval.',
        ],
        [
          'It misses at 3 s and tends to zero after release.',
          'The coasting displacement tends to exactly the remaining distance in this ideal model.',
        ],
      ],
      2,
      'Compare the state at drive switch-off with the limiting state during the coast. Drag still acts while the carriage moves.',
      [
        t(
          'At 3 s the position magnitude exceeds 0.05 m. For later time the velocity is −0.75·2⁻⁽ᵗ⁻³⁾ m/s, with t entered in seconds.',
        ),
        t(
          'Its integral from 3 s to infinity equals −0.75/ln 2 m. The ideal asymptotic return does not meet the requested deadline.',
        ),
      ],
      'A changed stopping time or pulse sequence would require a new comparison.',
    ),
  ],
  report: assignment(
    'Distinguish the fit check from the motion requirement',
    'Verify all reserved velocities and calculate the first time after switch-off at which the modeled position enters the 0.05 m band.',
    [
      'Tabulate predicted and observed values from 2.25 through 5 s.',
      'Derive the post-pulse position and entry time.',
      'Report which checks pass and name a missing observation that could directly verify the position inference.',
    ],
    [
      t(
        'Predictions are approximately +0.10224, −0.23223, −0.750, −0.375 and −0.1875 m/s. The largest absolute discrepancy is below 0.002 m/s and still meets the 0.005 m/s screen after allowing half a display increment.',
      ),
      t(
        'At 3 s the two drive impulses cancel. The modeled velocity is −0.750 m/s, compared with a recorded −0.749 m/s. The model gives a drag impulse of −cx ≈ −3.246 N·s, equal to the change in momentum.',
      ),
      t(
        'From switch-off onward mv = −cx, so x = −mv/c. The position decays from 0.75/ln 2 m by a factor of two each second. The 0.05 m entry occurs at 3 + ln[(0.75/ln 2)/0.05]/ln 2 ≈ 7.436 s.',
      ),
      t(
        'The model agrees with the reserved velocity record. It fails the requested return at 3 s. An independently referenced displacement record near switch-off and during the later coast would directly test this inference.',
      ),
    ],
  ),
  readings: [
    reading(
      'Jiří Lebl, Notes on Diffy Qs 6.1 · The Laplace transform',
      'https://www.jirka.org/diffyqs/html/laplace_section.html',
      'Recall how the time shift places the start of a forced response at the actual switch time.',
    ),
    reading(
      'Jiří Lebl, Notes on Diffy Qs 6.2 · Transforms of derivatives and ODEs',
      'https://www.jirka.org/diffyqs/html/transformsofders_section.html',
      'Use the transformed derivative to track which initial conditions survive a switch.',
    ),
  ],
} satisfies Investigation
