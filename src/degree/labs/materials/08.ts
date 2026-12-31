import drawing from '../../figures/labs/materials/08'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How much tensile work comes back on unloading?',
  question:
    'A coupon reaches its target load. The team needs a reusable elastic element. Can the measured extension and the work returned on unloading support that choice?',
  predict:
    'If a testing frame acts as an elastic spring in series with the specimen, predict how it affects measured stiffness and whether it changes the area of a complete loading and unloading loop.',
  context: [
    t(
      'The original gauge length is 50.00 mm and cross section is 10.00 mm². Force F is tensile and listed in kN. Crosshead travel X includes a known reversible machine compliance of 0.010 mm/kN. Assume uniform specimen deformation and neglect rate effects.',
    ),
    t(
      'Calculate specimen extension u before forming engineering stress and strain. Integrate along the measured path by connecting each pair of successive readings with a straight line. A kilonewton millimetre equals one joule.',
      String.raw`u=X-0.010 F,\qquad W=\sum_j\frac{F_j+F_{j+1}}{2}(u_{j+1}-u_j)`,
    ),
    t(
      'Take the response through 3 kN on the rising branch as linear elastic. For a preliminary prediction, assume unloading follows that elastic slope. A reusable element must retain at most 0.10% residual strain and return at least 80% of the work put into the gauge.',
    ),
  ],
  record: {
    title: 'Crosshead trace through one force excursion',
    method:
      'Synthetic quasi-static loading and unloading with exact tabulated points. Use rows 1 to 6 for the loading model and reserve rows 7 to 10 for checking recovery. Row 6 is shared by both paths.',
    columns: ['Row', 'Force (kN)', 'Travel (mm)'],
    rows: [
      [1, 0, 0],
      [2, 1, 0.035],
      [3, 2, 0.07],
      [4, 3, 0.105],
      [5, 3.5, 0.1875],
      [6, 4, 0.29],
      [7, 3, 0.255],
      [8, 2, 0.22],
      [9, 1, 0.185],
      [10, 0, 0.15],
    ],
  },
  tasks: [
    num(
      'Estimate the elastic modulus from the corrected displacement at 3 kN on loading.',
      'Elastic modulus',
      'GPa',
      200,
      0.005,
      'Subtract the displacement outside the gauge. Convert kN to newtons before dividing by the area in mm².',
      [
        t('The gauge displacement is 0.105 − 0.010 × 3 = 0.075 mm. Engineering strain is 0.075/50 = 0.0015.'),
        t('The stress is 3000/10 = 300 MPa. Its ratio to strain is 200,000 MPa, or 200 GPa.'),
      ],
      'Using uncorrected crosshead motion would give a lower apparent stiffness.',
      [[1000 / 7, 'The frame contributes 0.030 mm to the measured travel at 3 kN.']],
    ),
    num(
      'Predict the residual engineering strain after returning from 4 kN to zero, using the elastic unloading slope. Express the result as a percentage.',
      'Residual strain',
      '%',
      0.3,
      0.0005,
      'At peak load, separate the recoverable extension from the full corrected gauge extension.',
      [
        t(
          'The peak gauge extension is 0.290 − 0.040 = 0.250 mm. Elastic compliance is 0.075/3 = 0.025 mm/kN.',
        ),
        t(
          'Unloading should recover 0.100 mm, leaving 0.150 mm. Dividing by 50 mm and multiplying by 100 gives 0.300%.',
        ),
      ],
      'At zero force the machine contribution vanishes. Row 10 directly verifies the predicted residual extension.',
      [[0.5, 'The peak includes an elastic contribution that recovers as force returns to zero.']],
    ),
    num(
      'Use the full trace to compute the positive net work retained or dissipated by the gauge over this cycle.',
      'Net work',
      'J',
      0.53,
      0.0005,
      'Allow unloading displacement increments to be negative when summing trapezoids.',
      [
        t(
          'The rising gauge extensions are 0, 0.025, 0.050, 0.075, 0.1525 and 0.250 mm. Loading work is 0.1125 + 0.251875 + 0.365625 = 0.730 J.',
        ),
        t('Unloading returns 0.5 × 4 × 0.100 = 0.200 J. Net work is 0.730 − 0.200 = 0.530 J.'),
      ],
      'The zero-force return along the horizontal axis would add no mechanical work.',
      [[0.93, 'Adding both positive areas counts the returned work as if it were input.']],
    ),
    decide(
      'Which use recommendation follows from the recorded cycle?',
      [
        [
          'Accept it because the unloading line is parallel to the original elastic line.',
          'Parallel slopes can coexist with permanent extension. The zero-force intercept has shifted.',
        ],
        [
          'Accept it because the frame accounts for all of the unrecovered energy.',
          'The frame is reversible in the specified model and releases its stored energy on unloading.',
        ],
        [
          'Reject it because residual strain is too high and recovery too low.',
          'The residual strain is too large and less than one third of the gauge work returns.',
        ],
      ],
      2,
      'Compare the zero-force strain and the ratio of returned work to loading work with their separate thresholds.',
      [
        t(
          'The recorded residual strain is 0.30% against the 0.10% maximum. The work fraction is 0.200/0.730 ≈ 27.4% against an 80% minimum.',
        ),
        t(
          'Both criteria fail. The data do not establish how the element would respond under repeated cycles at a smaller peak load.',
        ),
      ],
      'Net mechanical work can include stored changes in the material as well as heat. This record gives no thermal partition.',
    ),
  ],
  report: assignment(
    'Audit the uncorrected crosshead reduction',
    'An analyst integrated force against crosshead travel without the compliance correction. Compare their loading, unloading and net work with the gauge results. Report the gauge net work per original volume.',
    [
      'Give the recoverable frame contribution at peak load.',
      'Reconcile both energy ledgers and the recovered fractions.',
      'Convert net work to energy per original volume and name a model limitation.',
    ],
    [
      t('The frame stores 0.5 × 4 kN × 0.040 mm = 0.080 J at peak. It releases this on unloading.'),
      t(
        'The crosshead ledger gives 0.810 J in and 0.280 J returned. Its recovered fraction is about 34.6%, compared with 27.4% in the gauge. The net is 0.530 J in both.',
      ),
      t(
        'The original gauge volume is 500 mm³, or 5 × 10⁻⁷ m³. The net work density is 1.06 MJ/m³. Frame friction or slip would invalidate the reversible cancellation and would require separate evidence.',
      ),
    ],
  ),
  readings: [
    reading(
      'DoITPoMS · Mechanical testing of metals',
      'https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/printall.php',
      'Identify the extension measured inside a gauge and how the unloading slope relates to permanent strain.',
    ),
    reading(
      'DoITPoMS · True and nominal stress and strain',
      'https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/necking.php/true.php',
      'Compare original-area definitions of tensile stress with quantities using the current section.',
    ),
  ],
} satisfies Investigation
