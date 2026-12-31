import drawing from '../../figures/labs/physics2/09'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Why does the flux drift after a round trip?',
  question:
    'A pickup coil returns to the same position in a static field. Integration of its raw voltage suggests that the linked flux changes on every trip. Should the motion model be revised?',
  predict:
    'Assume the flux returns exactly to its starting value. What signed area should the induced emf have over that cycle? Could unequal positive and negative peaks satisfy this condition? What if the recorder adds a constant offset?',
  context: [
    t(
      'The open-circuit coil has 80 identical turns. Choose the positive normal using the right-hand rule around the positive winding direction. The recorder displays the emf in this direction plus an unknown constant offset. Neglect lead pickup.',
    ),
    t(
      'Flux is per turn. The mechanism is stationary from 4 to 6 ms and the field is fixed. Estimate the offset from the mean of the two stationary endpoint samples. Interpolate voltage linearly in time between rows.',
      String.raw`\Delta\Phi=-\frac{1}{N}\int_{t_1}^{t_2}(V_{\rm raw}-b)\,dt`,
    ),
    t(
      'The starting and ending poses coincide by design. Use a corrected full-cycle flux discrepancy no larger than 0.005 μWb per turn as the consistency criterion. A millivolt times a millisecond is one microweber.',
    ),
  ],
  record: {
    title: 'One excursion with a dwell',
    method:
      'Synthetic piecewise-linear emf with a constant recorder offset. Times are exact in this model and voltages are printed to 0.1 mV. Reserve times after 6 ms for the return check.',
    columns: ['Time (ms)', 'Raw (mV)'],
    rows: [
      [0, 2],
      [1, -6],
      [2.5, -10],
      [4, 2],
      [6, 2],
      [7, 13.2],
      [8, 13.2],
      [10, 2],
    ],
  },
  tasks: [
    num(
      'Estimate the offset and find the corrected voltage integral over the outward motion from 0 to 4 ms.',
      'Outward integral',
      'μWb',
      -28,
      0.01,
      'Subtract the dwell level from each voltage. Use the actual widths of the three time intervals.',
      [
        t(
          'The two dwell readings agree at 2 mV. Corrected values on the outward stroke are 0, −8, −12 and 0 mV.',
        ),
        t('Trapezoids of widths 1, 1.5 and 1.5 ms contribute −4, −15 and −9 μWb, for −28 μWb total.'),
      ],
      'Before removing the 2 mV offset the signed area is larger by 8 μWb.',
      [[-20, 'The apparent area contains the offset integrated for 4 ms.']],
    ),
    num(
      'What signed change in magnetic flux occurs in one turn during the outward stroke?',
      'Per-turn change',
      'μWb',
      0.35,
      0.0005,
      'The emf is the negative time derivative of the sum of all turn fluxes.',
      [
        t(
          'The integral gives the negative change of the total flux linkage. Reverse the sign to obtain a linkage increase of 28 μWb.',
        ),
        t('All 80 turns share that change equally. The per-turn flux increases by 0.350 μWb.'),
      ],
      'An increasing positive flux induces negative emf in this orientation.',
      [
        [-0.35, 'Check the direction of the induced emf for increasing positive flux.'],
        [28, 'The integrated voltage accounts for all 80 turns.'],
      ],
    ),
    num(
      'If the offset were ignored over the whole 10 ms, what signed flux change per turn would the recorder infer?',
      'Apparent change',
      'μWb',
      -0.25,
      0.0005,
      'Integrate the raw return and include the raw dwell interval before dividing by the turn count.',
      [
        t(
          'The corrected return areas are 5.6, 11.2 and 11.2 μWb. They cancel the −28 μWb from the outward stroke.',
        ),
        t(
          'The 2 mV offset supplies 20 μWb of extra area over 10 ms. The inferred per-turn change is −20/80 = −0.250 μWb.',
        ),
      ],
      'A spurious constant voltage accumulates in proportion to total elapsed time, including the dwell.',
      [[0, 'The corrected integral closes. Here the recorder uses the raw signal.']],
    ),
    decide(
      'Which statement belongs in the motion review?',
      [
        [
          'The flux can return without a unique final position.',
          'Flux can repeat at different poses. The return check tests only this scalar integral.',
        ],
        [
          'The lower return peak rules out a closed trip.',
          'A broader voltage pulse can compensate for a smaller maximum.',
        ],
        [
          'The drift proves a permanent field change.',
          'A recorder offset also creates a drift. The dwell supplies independent evidence for that offset.',
        ],
      ],
      0,
      'Ask what the time integral measures and whether two positions could share it.',
      [
        t('The corrected net change is zero to printed precision and clears the 0.005 μWb criterion.'),
        t(
          'Different field histories and even different poses can share the same endpoint flux. A separate position reference is needed to verify travel.',
        ),
      ],
      'A completely uniform field could give no flux signal at all for translation with a fixed normal.',
    ),
  ],
  report: assignment(
    'Set a recorder offset requirement',
    'State what the integral verifies. Determine the largest constant residual offset compatible with the flux gate over 10 ms when all other errors vanish. Compare it with a ±0.05 mV rounding bound on the dwell mean alone.',
    [
      'List both corrected stroke areas and explain their signs.',
      'Calculate the allowable residual offset in millivolts.',
      'Recommend an independent check and explain what averaging cannot guarantee.',
    ],
    [
      t(
        'The areas −28 and +28 μWb imply equal and opposite changes in per-turn flux. They support endpoint flux closure.',
      ),
      t(
        'The allowed error in the linkage integral is 80 × 0.005 = 0.4 μWb. Over 10 ms that leaves 0.040 mV for a constant residual.',
      ),
      t(
        'Holding the raw integral fixed, a separate 0.05 mV zero error would cause a flux error of 10 × 0.05/80 = 0.00625 μWb per turn.',
      ),
      t(
        'The recorded dwell voltages also enter the integral. Their trapezoidal weights are 1.75 and 1.50 ms. Subtracting their mean over 10 ms takes 5 ms off each weight. Rounding just these samples by up to 0.05 mV contributes at most (3.25 + 3.50) × 0.05/80 ≈ 0.00422 μWb per turn. With rounding at every sample the bound rises to 0.00844 μWb per turn, above the limit. Check the zero independently and repeat at finer resolution.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax University Physics 2 · 13.1 Faraday’s Law',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/faradays-law/',
      'Use the signed flux change and winding count in Faraday’s law.',
    ),
  ],
} satisfies Investigation
