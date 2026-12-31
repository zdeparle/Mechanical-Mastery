import drawing from '../../figures/labs/linear/14'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which way was the diagonal brace fitted?',
  question:
    'Two linear frame models reproduce every single-axis energy reading. Can combined displacement records identify the installed diagonal and establish whether the in-plane mechanism is removed?',
  predict:
    'Predict whether squaring a bar extension can hide the sign of a direction cosine. Which simultaneous displacements would restore the missing sign information?',
  context: [
    t(
      'Two fixed base pins are 3 m apart. Vertical posts rise 4 m from them to left and right top joints joined by a horizontal bar. All joints are ideal pins. Positive x points right and positive y upward. The four supplied top displacements are in mm. Use small motions and axial elasticity only.',
    ),
    t(
      'The unbraced extension vector has components yₗ, yᵣ and xᵣ − xₗ. All three original bars share stiffness k in N/mm. Elastic energy is one half stiffness times extension squared, summed over bars. The numerical energy unit N·mm is mJ.',
      String.raw`U_0=\frac{k}{2}\left[y_L^2+y_R^2+(x_R-x_L)^2\right]`,
    ),
    t(
      'A fourth bar runs from the right top joint to a fixed anchor 4 m lower. The anchor lies 3 m to the left or 3 m to the right of that joint. The left location is the left base pin. Denote its stiffness by k_d. Its extension is e = ±0.6xᵣ + 0.8yᵣ. Require the predicted energy increment to agree with both combined checks within 0.5 mJ.',
    ),
  ],
  record: {
    title: 'Elastic energy under prescribed joint displacements',
    method:
      'The synthetic records are exact outputs of ideal axial energy models. Use the first four trials, each with one nonzero displacement component, to identify stiffness magnitudes. Hold out the last two simultaneous xᵣ and yᵣ motions to test diagonal orientation.',
    columns: ['xL (mm)', 'yL (mm)', 'xR (mm)', 'yR (mm)', 'Bare (mJ)', 'Braced (mJ)'],
    rows: [
      [1, 0, 0, 0, 50, 50],
      [0, 1, 0, 0, 50, 50],
      [0, 0, 1, 0, 50, 68],
      [0, 0, 0, 1, 50, 82],
      [0, 0, 2, -1, 250, 258],
      [0, 0, -4, 3, 1250, 1250],
    ],
  },
  tasks: [
    num(
      'Use both pure right-joint tests to estimate the brace stiffness. Enter the mean of the two estimates.',
      'Brace stiffness',
      'N/mm',
      100,
      0.005,
      'Subtract the unbraced energy. Divide twice the increase by the square of the projected displacement.',
      [
        t(
          'Pure horizontal motion adds 18 mJ with squared projected extension 0.6² mm². Pure vertical motion adds 32 mJ with squared projection 0.8² mm².',
        ),
        t('The stiffness estimates are 36/0.36 and 64/0.64, both 100 N/mm. Their mean is 100 N/mm.'),
      ],
      'The unbraced single-axis tests also give 100 N/mm for k.',
      [
        [
          50,
          'Elastic energy contains a factor of one half. Recover stiffness by multiplying energy by two before dividing by squared extension.',
        ],
      ],
    ),
    num(
      'For the first combined check, calculate the increase predicted with the anchor to the right minus that with the anchor to the left.',
      'Right minus left energy',
      'mJ',
      192,
      0.005,
      'An anchor to the right gives a negative horizontal component in the unit vector pointing from anchor to top joint.',
      [
        t(
          'For xᵣ = 2 and yᵣ = −1 mm the extensions are −2.0 mm for the right anchor and +0.4 mm for the left.',
        ),
        t('The added energies are 50·4 = 200 mJ and 50·0.16 = 8 mJ. The difference is 192 mJ.'),
      ],
      'Only the sign of the cross term changes between the two quadratic forms.',
      [[-192, 'The requested order is the right-anchor prediction minus the left-anchor prediction.']],
    ),
    num(
      'Using the orientation supported by the first combined check, predict the full braced energy in the last trial.',
      'Last braced energy',
      'mJ',
      1250,
      0.005,
      'Check whether the right-joint displacement is perpendicular to the selected brace. Retain the original bars in the total.',
      [
        t(
          'The first combined record adds 8 mJ, selecting the left anchor. Its last extension is 0.6·(−4) + 0.8·3 = 0 mm.',
        ),
        t('Only the bare-frame energy remains. It is 50(3² + 4²) = 1250 mJ, matching the last record.'),
      ],
      'The brace contributes zero in this particular motion while the right post and top bar both stretch or shorten.',
      [[0, 'That is the extra brace energy only. Include energy in the original three bars.']],
    ),
    decide(
      'Does the zero energy increment in the final trial demonstrate a remaining in-plane mechanism?',
      [
        [
          'Yes, zero extension in one bar establishes a free mode.',
          'A mechanism needs zero first-order extension in every active bar.',
        ],
        [
          'Yes, a shared horizontal motion remains free.',
          'A shared horizontal movement of the top joints extends the diagonal against its fixed anchor.',
        ],
        [
          'No, the brace restrains the original free motion.',
          'This follows from the original three zero-extension equations plus the brace equation.',
        ],
      ],
      2,
      'Set all three original extensions to zero before adding the brace constraint.',
      [
        t(
          'Zero bare extension gives yₗ = yᵣ = 0 and xₗ = xᵣ. The two top joints can only translate horizontally together.',
        ),
        t(
          'Then the selected diagonal extension is 0.6xᵣ, forcing xᵣ = 0 as well. All four displacements vanish.',
        ),
      ],
      'This rules out a linear in-plane mechanism under ideal supports. Out-of-plane stability is outside the model.',
    ),
  ],
  report: assignment(
    'Document the brace identification',
    'Approve the model orientation only if both reserved energy increments pass. Check the consequence for a prescribed common horizontal shift of the two top joints.',
    [
      'Compare the two candidate errors for both held-out motions.',
      'Identify the rank before and after adding the diagonal and compute the effective stiffness along the former null motion.',
      'Explain why single-axis tests alone cannot identify the orientation.',
    ],
    [
      t(
        'The left-anchor increments are 8 and 0 mJ, with zero discrepancies. The right-anchor predictions are 200 and 1152 mJ, so both miss the 0.5 mJ allowance.',
      ),
      t(
        'The bare extension matrix has rank three on four coordinates. Adding the diagonal raises the rank to four. A shared horizontal shift q stores 50·0.6²q² = 18q² mJ, giving effective stiffness 36 N/mm.',
      ),
      t(
        'The two orientations have equal squared direction components. Only a motion with both right-joint components nonzero can reveal the cross-term sign. Preserve those combined checks alongside the calibration.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT 3.11 · Trusses and axial member forces',
      'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/c41082eb8e8022644f8de9a9f6f91c2c_MIT3_11F99_truss.pdf',
      'Relate each member’s axial extension to the component of relative joint motion along its axis.',
    ),
    reading(
      'MIT 18.06SC · The Four Fundamental Subspaces',
      'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/',
      'Use rank and null space to test the effect of an additional independent compatibility row.',
    ),
  ],
} satisfies Investigation
