import drawing from '../../figures/labs/capstone2/05'
import {withWords} from '../../unitWords'
import {reported} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Can the first exposure tolerate a ringing head?',
  question:
    'The encoder reaches a steady 50 mm/s at the field edge. The optical head still vibrates relative to it. Does the 25 μm travel limit hold during a 0.40 ms exposure for every possible vibration phase?',
  predict:
    'A head at a displacement peak is about to reverse its relative motion. Would you expect the greatest image travel near this peak or near a zero crossing? Explain what the encoder alone would miss.',
  context: [
    t(
      'Simulation D5 uses a noncontact line head moving along +X above a stationary drawing facsimile. Take t = 0 when the encoder reaches cruise at X = 0. After fixed trigger compensation, the first exposure is centered at encoder X = 0.050 mm, or t = 1.00 ms. It opens at 0.80 ms. Later lines are spaced 0.100 mm apart.',
    ),
    t(
      'Model head displacement relative to the encoder by a single damped mode. Use seconds and micrometres. In each identification trace the first positive maximum P occurs at t = 0. Subsequent positive maxima are one period T apart. For future passes hold the envelope A fixed and let phase vary freely.',
      String.raw`q(t)=A e^{-\alpha t}\cos(\omega t+\phi),\qquad \omega=\frac{2\pi}{T}`,
    ),
    t(
      'Setting the derivative to zero at an identification peak gives tan φ = −α/ω. Thus P is slightly smaller than A. The derivative also bounds the relative speed, so check that the combined motion always goes forward.',
      String.raw`A=P\sqrt{1+(\alpha/\omega)^2},\qquad |\dot q(t)|\le A e^{-\alpha t}\sqrt{\alpha^2+\omega^2}`,
    ),
    t(
      'Subtract the two endpoint displacements for an exposure of duration D. The cosine and sine coefficients are r cos(ωD) − 1 and −r sin(ωD), with r = exp(−αD). The largest possible increase over all phases is the length of this coefficient pair times the starting envelope.',
      String.raw`B(t)=A e^{-\alpha t}\sqrt{1+r^2-2r\cos(\omega D)}`,
    ),
  ],
  record: {
    title: 'D5 · Consecutive positive peaks of optical displacement',
    method:
      'Synthetic noiseless identification from the decay model at 22 °C. The clock records successive positive maxima without missing a cycle. Use revision 1 to establish the motion screen. Reserve revision 2, a proposed reduction in initial excitation, for a separate decision. Treat printed peak values as exact here.',
    columns: ['Revision', 'Time (ms)', 'Peak (μm)'],
    rows: [
      [1, 0, 60],
      [1, 20, 48],
      [1, 40, 38.4],
      [1, 60, 30.72],
      [1, 80, 24.576],
      [2, 0, 40],
      [2, 20, 32],
      [2, 40, 25.6],
      [2, 60, 20.48],
    ],
  },
  tasks: [
    withWords(reported(num(
      'Find the exponential decay rate α of revision 1 using the first and last peaks. Enter the value in inverse seconds.',
      'Decay rate',
      's⁻¹',
      Math.log(1.25) / 0.02,
      0.00055,
      'Divide the natural logarithm of the first-to-last amplitude ratio by the elapsed seconds.',
      [
        t(
          'Four complete cycles occupy 0.080 s. The positive maxima shrink by a factor 0.8 each cycle.',
        ),
        t(
          'The rate is ln(60/24.576)/0.080 = 11.1572 per second. The 20 ms period gives 50 Hz and ω = 314.159 rad/s.',
        ),
      ],
      'This decay rate is positive because a minus sign already appears in the exponent.',
      [
        [
          Math.log(1.25),
          'That is the logarithmic decrement for one cycle. Divide by the period in seconds.',
        ],
      ],
    ),'nonperiodic rate')),
    num(
      'At cruise entry, what relative speed bound does the fitted envelope give for revision 1?',
      'Initial speed bound',
      'mm/s',
      18.87333034902678,
      0.00055,
      'Distinguish peak displacement from envelope amplitude before converting micrometres per second to millimetres per second.',
      [
        t('The identification peak gives A = 60√(1 + (11.1572/314.159)²) ≈ 60.0378 μm.'),
        t('The bound at t = 0 is about 18,873.3 μm/s, or 18.8733 mm/s. It then decreases.'),
      ],
      'The 50 mm/s encoder speed always exceeds this bound. Head travel during an exposure equals the forward endpoint difference.',
    ),
    num(
      'For revision 1, what is the greatest total travel over the first exposure when phase is free?',
      'Worst first travel',
      'μm',
      27.460666055118914,
      0.00055,
      'Evaluate the endpoint expression with t = 0.0008 s and D = 0.0004 s. Add the encoder travel.',
      [
        t(
          'The coefficient length is about 0.1253802. Multiplying by the envelope at opening gives 7.4607 μm of possible additional travel.',
        ),
        t('The encoder contributes 50,000 × 0.0004 = 20 μm. The sum is 27.4607 μm.'),
      ],
      'The first exposure has the largest phase envelope because all later exposures start after more decay.',
      [
        [
          20,
          'That is the contribution measured by the encoder. The optical head has a second displacement.',
        ],
        [7.460666055118914, 'That is only the extra travel relative to the encoder.'],
      ],
    ),
    num(
      'Keep the same frequency and decay. What is the greatest permitted identification peak P at time zero for all first-exposure phases?',
      'Maximum initial peak',
      'μm',
      40.21088704193696,
      0.00055,
      'Only the additional travel scales with excitation. Subtract the 20 μm cruise contribution from the limit.',
      [
        t(
          'The motion budget available to the vibration is 25 − 20 = 5 μm. With frequency, decay and timing fixed, the extra travel is proportional to P.',
        ),
        t(
          'The threshold is 60 × 5/7.460666 ≈ 40.2109 μm. Compare unrounded values at the boundary.',
        ),
      ],
      'The reduced excitation also preserves forward motion.',
    ),
    decide(
      'How should the review classify revision 1?',
      [
        [
          'Clear motion because the first measured peak has zero relative velocity.',
          'That condition belongs to the identification trace. Future phase is free and the first exposure opens later.',
        ],
        [
          'Hold the design because a permitted phase exceeds the travel limit.',
          'The endpoint expression gives an attainable phase maximum, and it exceeds the limit.',
        ],
        [
          'Report a travel violation for every initial phase.',
          'Changing phase can also subtract travel from the encoder contribution.',
        ],
      ],
      1,
      'Distinguish failure of an all-phase guarantee from failure on every pass.',
      [
        t(
          'The predicted maximum travel exceeds 25 μm. Reversing the phase changes the sign of the extra displacement.',
        ),
        t(
          'An all-phase requirement fails on even one allowed counterexample. A single favorable trace cannot close it.',
        ),
      ],
      'Delaying the first trigger at the same field edge would shift coverage. A revised trajectory needs a new position check.',
    ),
  ],
  report: assignment(
    'Review the reduced-excitation revision',
    'Apply the same model to revision 2. Then challenge the decision by allowing its initial identification peak to be 0.50 μm larger with all other inputs fixed.',
    [
      'Check frequency and decay before transferring the threshold.',
      'Calculate the nominal first-exposure bound and margin for revision 2.',
      'Repeat the limit check with the proposed amplitude increase and identify what the design still needs to demonstrate.',
    ],
    [
      t(
        'The new positive maxima remain 20 ms apart and retain a factor 0.8 each cycle. The threshold transfers under the single-mode assumption.',
      ),
      t('A 40 μm peak gives 20 + 7.460666 × 40/60 ≈ 24.9738 μm. The model leaves only 0.0262 μm.'),
      t(
        'At 40.50 μm the result rises to about 25.036 μm. Hold the claim unless the excitation variation is bounded more tightly or the design gains margin. Seek independent optical motion evidence across loads and check registered position separately.',
      ),
    ],
  ),
  readings: [
    reading(
      'Idema · Damped harmonic oscillator',
      'https://phys.libretexts.org/Bookshelves/University_Physics/Mechanics_and_Relativity_%28Idema%29/08%3A_Oscillations/8.02%3A_Damped_Harmonic_Oscillator',
      'Compare the decaying sinusoid with its envelope. Differentiate the underdamped solution to locate a displacement peak and relate it to the measured period.',
    ),
  ],
} satisfies Investigation
