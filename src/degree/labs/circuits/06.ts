import drawing from '../../figures/labs/circuits/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which pulse first reaches the logic thresholds?',
  question:
    'An RC input follows a square wave. The first pulse misses the high threshold, yet the same circuit later recognizes every pulse. Is that consistent with one fixed time constant?',
  predict:
    'Sketch the end of the first discharge. If a positive voltage remains on the capacitor, predict how it changes the end of the next high interval.',
  context: [
    t(
      'An ideal source alternates between 4 V and 0 V through a fixed resistance into a capacitor. Each level lasts 2.00 ms, beginning high. The capacitor starts discharged. The sensing input draws no current. Voltage is continuous at each transition.',
    ),
    t(
      'Let a be the fraction of the initial voltage difference still present after one level. With the source held at U, the same first-order update applies to charging and discharge.',
      String.raw`v_{\rm end}=U+(v_{\rm start}-U)a,\qquad a=e^{-2.00\,\mathrm{ms}/\tau}`,
    ),
    t(
      'A cycle counts as valid if the end of its high interval is at least 2.60 V and the end of its following low interval is at most 1.40 V. The application requires every cycle from power-up to count.',
    ),
  ],
  record: {
    title: 'Capacitor voltage at each level boundary',
    method:
      'Synthetic exact endpoint samples. Each row after time zero is the last value of the level just completed. Use the first three rows to infer one time constant. Reserve all later samples to test the recurrence.',
    columns: ['Time (ms)', 'Capacitor (V)'],
    rows: [
      [0, 0],
      [2, 2],
      [4, 1],
      [6, 2.5],
      [8, 1.25],
      [10, 2.625],
      [12, 1.3125],
      [14, 2.65625],
      [16, 1.328125],
    ],
  },
  tasks: [
    num(
      'Estimate the common time constant from the first high and low intervals.',
      'Time constant',
      'ms',
      2 / Math.log(2),
      0.00055,
      'During charging compare the gap from 4 V. During discharge compare the voltage itself.',
      [
        t(
          'The high interval reduces the gap from 4 V to 2 V. The low interval takes the capacitor from 2 V to 1 V. Both ratios are 0.5.',
        ),
        t('Solving 0.5 = exp(−2/τ) in milliseconds gives τ = 2/ln(2) = 2.8854 ms.'),
      ],
      'The observed 2 ms half-time is shorter than the time constant.',
      [[2, 'The observed interval halves the remaining gap. A full time constant leaves the fraction 1/e.']],
    ),
    num(
      'Use the fitted response to predict the capacitor voltage at the end of the third high interval.',
      'Third high endpoint',
      'V',
      2.625,
      0.0005,
      'Carry the voltage at 4 ms into the next high interval. Alternate the two source values until 10 ms.',
      [
        t(
          'From 1 V at 4 ms, the next high endpoint is 4 + (1 − 4)/2 = 2.5 V. Discharge leaves 1.25 V at 8 ms.',
        ),
        t('Charging again gives 4 + (1.25 − 4)/2 = 2.625 V. The reserved record agrees.'),
      ],
      'The following low endpoint is 1.3125 V. Both third-cycle endpoints meet their thresholds.',
      [[2, 'This would repeat the first high endpoint and discard stored charge at each new cycle.']],
    ),
    num(
      'In the limiting periodic cycle, what is the high endpoint?',
      'Periodic high',
      'V',
      8 / 3,
      0.00055,
      'Call the stable high endpoint H. The low endpoint is then aH. Use that as the next starting voltage.',
      [
        t('The fixed point satisfies H = 4(1 − a) + a²H. Solving gives H = 4/(1 + a).'),
        t('At a = 0.5 the high endpoint is 8/3 = 2.667 V. The limiting low is 4/3 = 1.333 V.'),
      ],
      'The two limiting values add to 4 V for this symmetric drive.',
      [
        [
          4,
          'Charging terminates after 2 ms on every interval. The capacitor never sees an uninterrupted infinite high level.',
        ],
      ],
    ),
    decide(
      'What does the record establish for the power-up requirement?',
      [
        [
          'Accept the design on the limiting voltage pair alone.',
          'The first two high endpoints fall short even though the eventual periodic response qualifies.',
        ],
        [
          'The first valid cycle comes too late, on cycle three.',
          'The first two high endpoints are 2.0 and 2.5 V. Later highs increase while lows stay below 1.40 V.',
        ],
        [
          'The later successes prove the physical time constant decreased.',
          'The alternating updates reproduce the entire trace using a constant value of a.',
        ],
      ],
      1,
      'Check the two endpoints of each complete cycle, including the very first.',
      [
        t('The third pair is 2.625 and 1.3125 V. The fourth pair is 2.65625 and 1.328125 V.'),
        t(
          'The low endpoint update is Lₙ₊₁ = 1 + 0.25Lₙ. Starting at zero it increases toward 4/3 V. The high endpoints rise with it, so cycles from the third onward meet the rule.',
        ),
      ],
      'A warm restart with a different initial voltage would require a separate check.',
    ),
  ],
  report: assignment(
    'Evaluate a smaller capacitor',
    'Keep R and the input timing fixed while halving C. Predict the first and periodic high and low endpoints. Determine whether every cycle from the specified zero start would meet the nominal thresholds.',
    [
      'Derive the new remaining fraction after 2 ms.',
      'Calculate both endpoint pairs and justify the behavior between them.',
      'State which timing and component assumptions require confirmation.',
    ],
    [
      t('Halving C halves τ. The new gap fraction is the square of the old one, or 0.25.'),
      t(
        'The first high reaches 4 × 0.75 = 3 V. The first low is 0.75 V. The limiting pair is 4/1.25 = 3.2 V and 0.8 V.',
      ),
      t(
        'Both endpoints increase monotonically between those pairs since the cycle multiplier is 0.25². All cycles qualify in this model. Check component variation, source resistance and the actual sampling instant before relying on those margins.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT 6.002 · Capacitors and first-order systems',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l12/',
      'Review a first-order circuit under a held source and track how its endpoint depends on the initial condition.',
    ),
    reading(
      'MIT 6.002 · State and memory',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l14/',
      'Identify the stored state that persists across an ideal switch transition.',
    ),
  ],
} satisfies Investigation
