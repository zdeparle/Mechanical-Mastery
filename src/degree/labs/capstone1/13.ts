import drawing from '../../figures/labs/capstone1/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'

export default {
  drawing,
  title: 'Would an independent check catch a delayed exposure?',
  question:
    'A scanner log says every trigger occurred at its assigned position. An independent chart suggests that a fiducial moves in the file when cruise speed changes. Can both records be right?',
  predict:
    'A head moves toward increasing X. Each line keeps its scheduled coordinate even if the exposure starts late. Will a stationary mark appear at a larger or smaller file coordinate?',
  context: [
    t(
      'Alternate build V13 scans a flat disposable 600 × 400 mm chart along +X. Reported error e is registered file X minus reference X. Use a frozen map. The 25 mm/s pass is diagnostic. Only 50 mm/s is nominal. Pitch remains 0.100 mm and exposure duration stays 0.40 ms.',
    ),
    t(
      'Test a shared residual delay δ in the exposure midpoint. A late exposure sees a point farther forward than its assigned coordinate. A fixed mark then appears earlier in the file. Let each mark have its own speed-independent offset b. Using mm/s and ms gives micrometres directly.',
      String.raw`e_i(v)=b_i-v\delta,\qquad \delta=\frac{e_i(25)-e_i(50)}{50-25}`,
    ),
    t(
      'The independent reader bounds each reported error within ±1 μm, including rounding. Combine the bounds adversely. Use 80 μm as the absolute registered X limit and 10 μm as an internal allocation for the residual timing contribution at cruise. Treat speeds and commanded delays as exact. For the forecast, assume the exposure receives the full commanded delay at each mark.',
    ),
  ],
  record: {
    title: 'V13 · Signed X errors under the same registration map',
    method:
      'Synthetic chart readings at 22 °C with small reading deviations. The first six rows are ordinary passes at two speeds. Reserve the last three for a blinded challenge with a nominal extra delay of 0.20 ms commanded at each mark. Keep all original calibration coefficients fixed.',
    columns: ['X (mm)', 'Speed (mm/s)', 'Delay command (ms)', 'Error (μm)'],
    rows: [
      [100, 25, 0, 25],
      [100, 50, 0, 15],
      [300, 25, 0, -65],
      [300, 50, 0, -76],
      [500, 25, 0, 41],
      [500, 50, 0, 32],
      [100, 50, 0.2, 6],
      [300, 50, 0.2, -86],
      [500, 50, 0.2, 27],
    ],
  },
  tasks: [
    num(
      'Estimate the shared residual delay by averaging the three ordinary paired estimates.',
      'Mean residual delay',
      'ms',
      0.4,
      0.00051,
      'Subtract the faster reading from the slower reading at the same mark before dividing by the speed difference.',
      [
        t('The differences at 100, 300 and 500 mm are +10, +11 and +9 μm. Their mean is +10 μm.'),
        t(
          'The estimated delay is 10/25 = 0.40 ms. This is a residual in the position mapping. Its numerical equality to exposure duration is incidental.',
        ),
      ],
      'A positive delay moves the reported mark toward lower X as speed rises.',
      [
        [
          -0.4,
          'The model uses file coordinate minus reference. A later exposure shifts this mark toward lower file X.',
        ],
      ],
    ),
    num(
      'Assuming the common-delay model, what is the smallest cruise timing displacement magnitude compatible with all three ordinary pairs?',
      'Minimum timing contribution',
      'μm',
      18,
      0.005,
      'Form a bounded delay interval for each difference. Intersect the intervals before multiplying by cruise speed.',
      [
        t(
          'Each difference can move by ±2 μm. The intervals in ms are 0.32 to 0.48, 0.36 to 0.52 and 0.28 to 0.44. Their intersection runs from 0.36 to 0.44 ms.',
        ),
        t(
          'The smallest compatible positive delay is 0.36 ms. At 50 mm/s this moves the assigned coordinate by 18 μm in magnitude.',
        ),
      ],
      'All compatible values exceed the internal allocation under this model.',
      [
        [
          20,
          'That uses the central estimate. The question asks for the smallest timing magnitude consistent with every pair.',
        ],
      ],
    ),
    num(
      'Before any injection or correction, what is the largest guarded absolute X error among nominal-speed readings?',
      'Guarded maximum',
      'μm',
      77,
      0.01,
      'Keep the existing registered values. The internal timing effect is already included in them.',
      [
        t(
          'The nominal readings are +15, −76 and +32 μm. The middle mark controls the maximum magnitude.',
        ),
        t('Adding the 1 μm reading bound gives 77 μm. The three points fit inside 80 μm.'),
      ],
      'Adding a second timing term to these end-to-end readings would count that effect twice.',
    ),
    decide(
      'What should the ordinary-pass review record say?',
      [
        [
          'Refit the map to remove the apparent lag, then report the revised errors for these same points.',
          'Refitting would remove the independence of this check. A changed map needs fresh verification.',
        ],
        [
          'Use the three cruise results to approve the timing allocation.',
          'Offset cancellation can hide an overrun in one contribution.',
        ],
        [
          'Retain the passing point checks pending an independent timing trial.',
          'The pointwise result stands. The paired model flags a specific assumption worth testing.',
        ],
      ],
      2,
      'Keep the system criterion and the diagnostic hypothesis distinct.',
      [
        t(
          'The absolute point checks leave at least 3 μm of guarded margin. Under the delay model the timing allocation is exceeded by at least 8 μm.',
        ),
        t(
          'A speed-dependent mechanical shift could mimic a delay. A known timing perturbation tests whether the entire measurement path responds as predicted.',
        ),
      ],
      'A complete trigger log alone cannot establish which part of the sheet was imaged.',
    ),
  ],
  report: assignment(
    'Audit the blind injection',
    'Freeze the predicted signed change caused by a commanded 0.20 ms delay at cruise. Compare the three reserved readings with their ordinary cruise partners. Assume unchanged offsets and speed for this test.',
    [
      'Give a signed prediction and an observable acceptance interval for the paired change.',
      'Locate any incompatible pair and state how to retain the anomalous run.',
      'Propose an independent observation that can separate an undelivered injection from a mapping error.',
    ],
    [
      t(
        'The expected change is −50 × 0.20 = −10 μm. With two bounded readings the observed change should lie between −12 and −8 μm inclusive.',
      ),
      t(
        'The three changes are −9, −10 and −5 μm. The last misses the nearest limit by 3 μm. Keep the challenge record separate from normal operation. The deliberately shifted −86 μm reading belongs to this challenge.',
      ),
      t(
        'Withhold acceptance of the verification method. Compare simulated exposure midpoint times from an independent clock with the commanded delays at each mark. If those agree, examine the association between acquired lines and file coordinates. Preserve the failed case when repeating the check.',
      ),
    ],
  ),
  readings: [
    reading(
      'NASA · Product verification',
      'https://www.nasa.gov/reference/5-3-product-verification/',
      'Look for the test configuration, acceptance criteria and discrepancy records needed to make a verification result reproducible.',
    ),
  ],
} satisfies Investigation
