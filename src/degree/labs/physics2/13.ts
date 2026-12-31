import drawing from '../../figures/labs/physics2/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Can a rotating analyzer set the camera exposure?',
  question:
    'An optical encoder reports a fixed polarization angle. Does a single polarization axis and an angle-independent light floor account for every planned exposure?',
  predict:
    'Predict the power sum at two analyzer settings separated by 90°. What change in that sum would a misprinted zero on the angle dial produce?',
  context: [
    t(
      'A linearly polarized beam passes through an ideal analyzer to a power meter. The reference angle is fixed, positive counterclockwise as seen from the meter. Let D be a constant additive floor in milliwatts and P the peak transmitted beam power above it.',
    ),
    t(
      'Expand the squared cosine into double-angle components. The amplitude of the pair B and C is P/2, while the polar angle of the pair is twice the incident polarization angle φ measured in the same convention as the dial.',
      String.raw`I(\theta)=D+P\cos^2(\theta-\phi)=A+B\cos(2\theta)+C\sin(2\theta)`,
    ),
    t(
      'Use only 0°, 45°, 90° and 135° for the fit. Define A as the mean of those readings. Require every held power to agree within 0.050 mW before using the model to schedule exposures.',
    ),
  ],
  record: {
    title: 'Power by analyzer angle',
    method:
      'Synthetic readings combine a fixed polarized component with background and a small trial-dependent perturbation. Use exact nominal angles and powers rounded to 0.001 mW. Hold out 30°, 60°, 120° and 150°.',
    columns: ['Angle (°)', 'Power (mW)'],
    rows: [
      [0, 8.5],
      [45, 9.5],
      [90, 2.5],
      [135, 1.5],
      [30, 10.464],
      [60, 7.464],
      [120, 0.65],
      [150, 3.536],
    ],
  },
  tasks: [
    num(
      'Estimate the constant floor D from the calibration readings.',
      'Floor',
      'mW',
      0.5,
      0.001,
      'Half the difference within each orthogonal pair extracts one double-angle coefficient.',
      [
        t(
          'The four powers average 5.5 mW. The 0° and 90° readings give B = 3 mW, while 45° and 135° give C = 4 mW.',
        ),
        t(
          'The oscillation amplitude is √(3² + 4²) = 5 mW. The minimum predicted power, A minus that amplitude, is 0.5 mW.',
        ),
      ],
      'The predicted peak is 10.5 mW, 10 mW higher than the minimum.',
      [[1.5, 'The lowest calibration point need not fall exactly on the extinction axis.']],
    ),
    num(
      'Which transmission maximum lies in the half-open interval from 0° up to 180°?',
      'Axis angle',
      '°',
      (Math.atan2(4, 3) * 90) / Math.PI,
      0.0055,
      'Find the angle whose cosine and sine have the ratio 3 to 4. That is the phase of the doubled angle.',
      [
        t('Both coefficients are positive. The first-quadrant phase is arctan(4/3) = 53.1301°.'),
        t('Divide the phase by two to get 26.5651°, or 26.57° to two decimals.'),
      ],
      'A direct power maximum should lie between 0° and 45° for this fit.',
      [[53.13, 'The oscillating argument advances twice as fast as the analyzer dial.']],
    ),
    num(
      'Find the largest absolute power residual over the four held angles.',
      'Largest discrepancy',
      'mW',
      0.65 - (4 - 2 * Math.sqrt(3)),
      0.00055,
      'At 120° the doubled angle is 240°. Apply both trigonometric signs before adding the floor.',
      [
        t('Predictions at 30°, 60°, 120° and 150° are 10.4641, 7.4641, 0.5359 and 3.5359 mW.'),
        t(
          'The largest absolute difference is 0.650 − 0.5359 ≈ 0.114 mW at 120°. Each other discrepancy is below 0.001 mW.',
        ),
      ],
      'The predicted sum of perpendicular readings is always 11 mW.',
      [[0.15, 'The minimum floor is reached near 116.57°. At 120° part of the beam still passes.']],
    ),
    decide(
      'Which follow-up best tests the failed exposure prediction?',
      [
        [
          'Shift all angles by the same amount to remove the 120° residual.',
          'A constant angular offset cannot change the sum of two orthogonal powers.',
        ],
        [
          'Repeat the 30° and 120° pair with a separate dark reading and a reference for beam power.',
          'The pair sum tests the combined intensity and background independently of angle zero.',
        ],
        [
          'Remove the 120° row and commit the exposure schedule.',
          'Every held angle was required to pass. The anomalous reading deserves a repeat.',
        ],
      ],
      1,
      'Compare sums of perpendicular powers in the held set.',
      [
        t('The pair at 30° and 120° sums to 11.114 mW. The other held pair sums to 11.000 mW.'),
        t(
          'Only one pair violates the constant-sum model. Independent dark and source readings help separate a floor change from illumination drift.',
        ),
      ],
      'A change of encoder zero alone preserves the perpendicular pair sum.',
    ),
  ],
  report: assignment(
    'Issue a conditional exposure recommendation',
    'Record the inferred axis and floor. Assess a proposed single change in D that must put every held reading inside the original gate with P and φ fixed.',
    [
      'Give the fitted axis, peak and minimum.',
      'Compare allowable changes in D from the 30° and 120° readings.',
      'Decide whether the exposure schedule is ready and specify a repeat test.',
    ],
    [
      t('At 26.565° the model reaches 10.5 mW. Its minimum of 0.5 mW occurs 90° later.'),
      t(
        'At 30° the largest allowed increase in D is about 0.0499 mW. At 120° the needed increase is at least 0.0641 mW. The intervals do not intersect.',
      ),
      t(
        'Hold the schedule. Repeat orthogonal pairs in reverse time order with dark and beam references. A defect tied to an angle would follow that angle through the reversal.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax University Physics 3 · Polarization',
      'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/01%3A_The_Nature_of_Light/1.08%3A_Polarization',
      'Follow how projection of the field gives a squared cosine in the transmitted power.',
    ),
  ],
} satisfies Investigation
