import drawing from '../../figures/labs/diffeq/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Identify a hidden shift in an insulated-bar record',
  question:
    'The end-to-end temperature difference decays exactly as the diffusion model predicts. Does the same model account for the stored heat inferred from all three probes?',
  predict:
    'Predict what a spatially uniform loss of temperature would do to the end-to-end difference. Identify one quantity that should stay constant for a perfectly insulated bar.',
  context: [
    t(
      'A uniform bar of length L = 200 mm is modeled by one-dimensional diffusion with no sources and insulated ends. Use the two spatial modes and uniform term shown below, with temperature in °C. There are no higher modes in the assumed initial shape.',
      String.raw`T(x,t)=C(t)+A(t)\cos(\pi x/L)+B(t)\cos(2\pi x/L)`,
    ),
    t(
      'Each cosine satisfies the zero-gradient end conditions. Substitution into the heat equation predicts constant C and exponential decay of A and B. The second mode decays four times as fast as the first.',
      String.raw`A(t)=A(0)e^{-kt},\qquad B(t)=B(0)e^{-4kt},\qquad k=\alpha\pi^2/L^2`,
    ),
    t(
      'Use left, midpoint and right temperatures to separate the spatial components. Fit decay only from the first and third rows. Check both nonuniform modes and the constant-mean prediction separately. Require magnitude errors at most 0.02 K per component at every reserved time.',
    ),
  ],
  record: {
    title: 'Simultaneous temperatures at three axial stations',
    method:
      'Synthetic temperatures were formed from two spatial cosine components and a shared temperature level. Times are exact. Temperatures were rounded to 0.0001 °C, with trailing zeroes omitted. Calibrate at 0 and 10 s. Use 5 s for an intermediate check and reserve every later row for verification.',
    columns: ['Time (s)', 'Left (°C)', 'Middle (°C)', 'Right (°C)'],
    rows: [
      [0, 62, 46, 46],
      [5, 56.6569, 49, 45.3431],
      [10, 54.25, 49.75, 46.25],
      [15, 52.8909, 49.9375, 47.2341],
      [20, 51.4156, 49.3844, 47.4156],
      [30, 49.801, 48.799, 47.801],
    ],
  },
  tasks: [
    num(
      'Estimate the thermal diffusivity from the first-mode amplitude ratio at the prescribed calibration times. Report in mm²/s to two decimals.',
      'Diffusivity',
      'mm²/s',
      (4000 * Math.LN2) / Math.PI ** 2,
      0.0055,
      'The first cosine has opposite endpoint signs while the second has the same value at both ends.',
      [
        t(
          'The first amplitude is half the left-minus-right difference. It falls from 8 K at time zero to 4 K at 10 s. The decay rate is ln 2 divided by 10 s.',
        ),
        t('Multiply the rate by L²/π² using millimeters. The fitted diffusivity is about 280.92 mm²/s.'),
      ],
      'At 5 s the prediction 8/√2 ≈ 5.65685 K agrees with half the observed endpoint difference.',
      [[4000 * Math.LN2, 'This omits the π² factor from differentiating the spatial cosine twice.']],
    ),
    num(
      'Recover the initial second-mode amplitude and predict its value at 20 s without refitting. Give kelvin of temperature difference to five decimals.',
      'Predicted second mode',
      'ΔK',
      0.015625,
      0.0000055,
      'The mean of the two ends is C + B and the middle is C − B. Use half their difference.',
      [
        t('Initially the two ends average 54 °C and the midpoint is 46 °C. Thus B(0) = 4 K.'),
        t(
          'Over 20 s the first mode decays by a factor of four. The second mode decays by 4⁴ = 256, giving 4/256 = 0.015625 K.',
        ),
      ],
      'The 20 s record gives about 0.0156 K after subtracting the common level.',
      [
        [
          1,
          'Applying the first-mode rate to the second component misses the factor of four in its exponent.',
        ],
      ],
    ),
    num(
      'From the full three-probe reconstruction, determine the signed change in spatial mean from the initial to the final row.',
      'Mean temperature change',
      'ΔK',
      -1.2,
      0.0005,
      'Average the midpoint temperature with the mean of the two ends. The cosine integrals vanish across the full length.',
      [
        t('The uniform component is (left + 2·middle + right)/4. At time zero this gives 50 °C.'),
        t('At 30 s the same weighted sum gives 48.800 °C. The final-minus-initial change is −1.200 K.'),
      ],
      'The ordinary mean of the three probes leaves part of the second mode in the result.',
      [[1.2, 'The reported change is final minus initial. The later uniform level is lower.']],
    ),
    decide(
      'Which model conclusion follows from the reserved readings?',
      [
        [
          'Insulation is verified because the end difference matches.',
          'A common temperature change drops out of that difference.',
        ],
        [
          'Reject insulation because the mean changes despite matching shape decay.',
          'The shared level falls despite matching modal decay. The insulated model with stable probes fails this check. The readings alone cannot distinguish heat loss from a drifting reference.',
        ],
        [
          'The declining level proves a specific defect at the left end.',
          'A shared sensor drift or a distributed loss could also shift the apparent mean.',
        ],
      ],
      1,
      'Compare C, A and B independently with their predictions.',
      [
        t(
          'The final first and second amplitudes are 1 K and approximately 0.001 K, both within the tolerance. The inferred uniform level instead differs by −1.2 K.',
        ),
        t(
          'The constant-mean condition also fails at 20 s. Retain the decay estimate as conditional and flag the energy balance.',
        ),
      ],
      'Three probe readings suffice to reconstruct the assumed three coefficients. They cannot exclude arbitrary higher spatial modes.',
    ),
  ],
  report: assignment(
    'Separate an energy discrepancy from a calibration shift',
    'The model bar has uniform total heat capacity 600 J/K. Report the apparent energy change if the inferred mean is physical. Propose an independent check before attributing heat loss.',
    [
      'Derive the weighted mean from the two endpoint values and the midpoint.',
      'List all three held-out mean residuals and quantify apparent energy change through 30 s.',
      'Explain why a common calibration error remains plausible and how a separate reference could test it.',
    ],
    [
      t(
        'Endpoint averaging cancels A. Averaging that result with the center cancels B. The remaining C equals the length average only under the stated spatial model.',
      ),
      t(
        'At 15, 20 and 30 s the mean residuals are 0, −0.6 and −1.2 K. The corresponding final apparent stored-energy change is 600·(−1.2) = −720 J.',
      ),
      t(
        'The isolated diffusion model fails the uniform-level check. Compare the channels against an independently referenced temperature observation and inspect heat paths and other axial stations before assigning a cause.',
      ),
    ],
  ),
  readings: [
    reading(
      'Jiří Lebl, Notes on Diffy Qs 4.6 · PDEs, separation of variables, and the heat equation',
      'https://www.jirka.org/diffyqs/html/heateq_section.html',
      'Derive the decay rate of each spatial mode under insulated boundary conditions.',
    ),
    reading(
      'Jiří Lebl, Notes on Diffy Qs 4.4 · Sine and cosine series',
      'https://www.jirka.org/diffyqs/html/sec_scs.html',
      'Check the spatial average of cosine modes and distinguish their contributions to a point reading.',
    ),
  ],
} satisfies Investigation
