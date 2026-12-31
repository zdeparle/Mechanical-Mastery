import drawing from '../../figures/labs/capstone2/08'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Do two outer tracks predict the middle of the field?',
  question:
    'Two repeat images of a drawing agree closely along its outer fiducial tracks. Can a translation and a small yaw account for the X errors across the full width?',
  predict:
    'Imagine rotating a coordinate grid slightly counterclockwise about its center. Which outer track should move toward smaller X? Identify one error that would move both tracks together.',
  context: [
    t(
      'Alternate build G8 moves a noncontact line head along X over a stationary 600 × 400 mm disposable chart. Two passes use 50 mm/s, 22 °C air and the same frozen registration map. Take +X rightward and +Y upward from the sheet midline. Each reading is reported X minus reference X. Require absolute error at every specified mark no greater than 80 μm.',
    ),
    t(
      'The reference has one common additive X error bounded by ±3 μm across both passes. Each indication adds its own error bounded by ±2 μm. Use adverse combinations for absolute error. A signed comparison cancels a common term only when its coefficients sum to zero.',
    ),
    t(
      'Test a local model at each X. A small counterclockwise rotation θ in reported coordinates sends positive Y toward smaller X. Using one length unit throughout, the outer tracks at Y = ±a predict a central offset b and an apparent yaw in radians. This diagnostic never changes the file.',
      String.raw`e_x(y)\simeq b-y\theta,\qquad b=\frac{e_-+e_+}{2},\qquad \theta=\frac{e_--e_+}{2a}`,
    ),
  ],
  record: {
    title: 'G8 · Registered X errors at three transverse tracks',
    method:
      'Synthetic paired passes with a shared datum and local deviations. The bounds include rounding. Use both passes on the outer tracks at Y = −180 and +180 mm first. Reserve the Y = 0 column for the report. The same five X stations were specified before either pass.',
    columns: ['Pass', 'X (mm)', 'At −180 (μm)', 'At +180 (μm)', 'At 0 (μm)'],
    rows: [
      [1, 20, 31, -13, 8],
      [1, 160, 43, -49, -4],
      [1, 300, 72, -54, 10],
      [1, 440, 67, 49, 56],
      [1, 580, 73, 69, 87],
      [2, 20, 32, -12, 10],
      [2, 160, 46, -50, -1],
      [2, 300, 73, -53, 9],
      [2, 440, 66, 50, 56],
      [2, 580, 75, 67, 88],
    ],
  },
  tasks: [
    num(
      'Among all outer marks on both passes, find the greatest absolute X error allowed by the readings and their bounds.',
      'Outer guarded maximum',
      'μm',
      80,
      0.01,
      'Start with the largest individual magnitude on the two outer tracks. This is an absolute comparison with the reference.',
      [
        t('The controlling indication is +75 μm at X = 580 mm on the negative Y track of pass 2.'),
        t(
          'The common reference and local bounds can add, giving 75 + 3 + 2 = 80 μm. Equality satisfies the stated outer-point rule.',
        ),
      ],
      'There is no remaining guarded margin at that point.',
      [
        [
          77,
          'The shared datum uncertainty still affects an absolute error, even though it cancels from a paired difference.',
        ],
      ],
    ),
    num(
      'At X = 300 mm, estimate the signed apparent yaw in radians by averaging the two pass estimates.',
      'Mean apparent yaw',
      'rad',
      0.00035,
      1e-8,
      'Subtract the positive Y indication from the negative Y indication. The track separation is 360,000 μm.',
      [
        t('The two signed differences are 72 − (−54) = 126 μm and 73 − (−53) = 126 μm.'),
        t(
          'Each estimate is 126/360,000 = +0.000350 rad. A rotation of the reported grid is one explanation for this gradient.',
        ),
      ],
      'A calibration shear can also produce a nearly linear transverse gradient.',
      [
        [
          -0.00035,
          'With positive rotation the upper track shifts left. Check the order of subtraction.',
        ],
        [0.0007, 'Use the full distance between tracks, twice the offset from the midline.'],
      ],
    ),
    num(
      'Compare matched outer marks between passes. What is the largest observed absolute repeat difference?',
      'Largest repeat difference',
      'μm',
      3,
      0.01,
      'Compare the two readings at the same X and Y. Do not average the two tracks before comparing.',
      [
        t(
          'The magnitudes of the changes along negative Y are 1, 3, 1, 1 and 2 μm. Along positive Y they are 1, 1, 1, 1 and 2 μm.',
        ),
        t('The largest is 3 μm. Two local reading errors alone can differ by up to 4 μm.'),
      ],
      'These differences could fit unchanged physical errors. Two passes provide little information about long-term variation.',
    ),
    num(
      'Before checking the center column, set the maximum absolute discrepancy between a center reading and the outer average if the local linear model is exact.',
      'Allowed discrepancy',
      'μm',
      4,
      0.01,
      'Write the center residual as a weighted sum of three readings. Track how often the shared reference enters.',
      [
        t(
          'The residual is center minus half of each outer reading. Its common contribution is proportional to 1 − 0.5 − 0.5 = 0.',
        ),
        t('The remaining local terms allow 2 + 0.5 × 2 + 0.5 × 2 = 4 μm in magnitude.'),
      ],
      'The bound on a mean of two indications can still reach 2 μm when both errors point the same way.',
      [
        [
          10,
          'Adding two absolute bounds counts the same reference shift on both sides. It cancels from this residual.',
        ],
      ],
    ),
    decide(
      'Before opening the center record, how should the team use the inferred yaw?',
      [
        [
          'Rotate each pass to make the two outer tracks agree before grading.',
          'That would fit the test observations and change the agreed registration.',
        ],
        [
          'Use the outer passes to approve the full width.',
          'The prediction between tracks rests on a model that has not been checked.',
        ],
        [
          'Predict the center readings from the outer pair and keep the registration fixed.',
          'Independent center observations can expose a shape that two outer observations alone cannot identify.',
        ],
      ],
      2,
      'Two parameters can fit two outer readings exactly. Ask where a new observation could contradict that fit.',
      [
        t(
          'At each X the outer pair determines both b and θ, leaving no outer residual to test linearity.',
        ),
        t(
          'Freeze the predicted center and the 4 μm discrepancy bound. The absolute 80 μm limit still applies independently at every center mark.',
        ),
      ],
      'Agreement with a local shape model and conformity with a position limit answer different questions.',
    ),
  ],
  report: assignment(
    'Open the center track',
    'Classify the held-out center observations using both the discrepancy bound and the project position rule. A bounded interval wholly outside the project tolerance demonstrates a failure.',
    [
      'Give predicted centers at all five X locations for both passes.',
      'Identify the strongest contradiction and classify the absolute errors there using the correct bounds.',
      'Explain what repeats establish and propose an independent check before changing the calibration.',
    ],
    [
      t(
        'The outer averages in micrometres are 9, −3, 9, 58 and 71 on pass 1. They are 10, −2, 10, 58 and 71 on pass 2.',
      ),
      t(
        'At X = 580 mm, center residuals are +16 and +17 μm. Both exceed 4 μm. Elsewhere the magnitudes stay within 2 μm. At the suspect center the absolute-reading intervals are +82 to +92 and +83 to +93 μm. Both lie beyond +80 μm.',
      ),
      t(
        'Repeated readings differ there by only 1 μm, yet the error persists. Hold the build. A second independent chart with additional transverse marks could distinguish a reference feature discrepancy from a scanner-fixed distortion. A revised map would require fresh verification.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT · Errors in precision machines',
      'https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/6587342c5f6ffe66f4da3e4e634891a2_topic4errorsinprecisionmachines.pdf',
      'Relate the direction and lever arm of a small angular error to an apparent translation at the point of interest.',
    ),
    reading(
      'JCGM 106 · Measurement uncertainty in conformity assessment',
      'https://www.bipm.org/en/doi/10.59161/JCGM106-2012',
      'Distinguish the measured interval from the specification interval before deciding whether a result is conclusive.',
    ),
  ],
} satisfies Investigation
