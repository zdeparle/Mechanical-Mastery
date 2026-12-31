import drawing from '../../figures/labs/physics2/02'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Did the film change charge at the second pass?',
  question:
    'A web of insulating film passes between two electric field probes. The upper reading changes when a nearby electrode moves. Should the operator change the charge correction?',
  predict:
    'Sketch signed fields above and below a negatively charged sheet. Predict how a uniform background would change each probe and which combination would reject that change.',
  context: [
    t(
      'Each station samples the same patch of a broad film in air. Both probes report the component along the upward z axis, including its sign. The field on each face is uniform over the central patch. Ignore fringing and polarization.',
    ),
    t(
      'A thin Gaussian box has opposite outward normals. The side flux vanishes. Use the air permittivity 8.85 pF/m and a patch 200 mm by 100 mm.',
      String.raw`Q=\epsilon A(E_{\rm top}-E_{\rm bottom})`,
    ),
    t(
      'Represent the film alone by equal and opposite fields on its two faces. A distant source adds the same background to both. Use the first four stations to estimate the film contribution. Keep that correction if each held pair differs from the fitted signed jump by at most 30 V/m.',
    ),
  ],
  record: {
    title: 'Two probes on one moving patch',
    method:
      'Synthetic paired fields combine a film term, a changing background and small probe offsets. Use printed readings to the nearest 10 V/m. Reserve stations 5 and 6 for the electrode shift.',
    columns: ['Station', 'Top (V/m)', 'Bottom (V/m)'],
    rows: [
      [1, -700, 1290],
      [2, -690, 1320],
      [3, -730, 1280],
      [4, -710, 1280],
      [5, 120, 2110],
      [6, 110, 2130],
    ],
  },
  tasks: [
    num(
      'What is the mean signed jump from bottom to top across stations 1 through 4?',
      'Field jump',
      'V/m',
      -2000,
      0.5,
      'Subtract the lower reading in the same row before averaging.',
      [
        t(
          'The four jumps are −1990, −2010, −2010 and −1990 V/m. A sum of field magnitudes would lose the orientation of the box.',
        ),
        t(
          'The mean is −2000 V/m. Its sign agrees with inward flux on the two faces after background subtraction.',
        ),
      ],
      'A uniform 100 V/m addition to both columns leaves each difference unchanged.',
      [[2000, 'The top face points up. Reverse the subtraction to recover its sign.']],
    ),
    num(
      'Estimate the signed charge on the patch using that mean.',
      'Patch charge',
      'pC',
      -354,
      0.1,
      'A picofarad per metre times volts per metre gives picocoulombs per square metre.',
      [
        t(
          'The area is 0.200 × 0.100 = 0.0200 m². The inferred charge density is 8.85 × (−2000) = −17,700 pC/m².',
        ),
        t('Multiplication by 0.0200 m² gives −354 pC.'),
      ],
      'Doubling just the patch length would double the enclosed charge at fixed jump.',
      [[-177, 'One face accounts for half the film field. The box has two contributing faces.']],
    ),
    num(
      'How much did the estimated background increase from the mean of stations 1–4 to the mean of stations 5–6?',
      'Background increase',
      'V/m',
      825,
      0.5,
      'The sheet terms cancel in the half sum of a pair.',
      [
        t(
          'Background estimates at the first four stations are 295, 315, 275 and 285 V/m. Their mean is 292.5 V/m.',
        ),
        t(
          'The two later estimates are 1115 and 1120 V/m. Subtracting the earlier mean from 1117.5 gives an increase of 825 V/m.',
        ),
      ],
      'Both raw readings rise, even though the inferred film field remains nearly steady.',
      [[1650, 'The paired sum includes the same background twice.']],
    ),
    decide(
      'What action follows from the reserved pairs of probe readings?',
      [
        [
          'Reverse the charge correction because the upper probe changed sign.',
          'A background can overwhelm the negative sheet field at one face.',
        ],
        [
          'Keep the correction because the field jump still fits.',
          'The held jumps remain within the original gate while the pair means rise.',
        ],
        [
          'Double the correction because the bottom field now exceeds 2000 V/m.',
          'The lower probe alone cannot separate the background from the film.',
        ],
      ],
      1,
      'Check each held difference against the fitted jump independently.',
      [
        t('Held jumps of −1990 and −2020 V/m miss the estimate by +10 and −20 V/m.'),
        t(
          'Both clear the 30 V/m gate. The background shift provides a consistent explanation for the changed upper sign.',
        ),
      ],
      'A spatially varying background across the probe gap could imitate a charge change.',
    ),
  ],
  report: assignment(
    'Specify the monitor calculation',
    'Give a signed two-channel calculation and a conservative check on the gate if only digit rounding is uncertain. Bound each printed field by ±5 V/m and allow all rounding errors to align.',
    [
      'Orient the box and report patch charge.',
      'Give the two held discrepancies with worst-case rounding.',
      'Separate the printed decision from any request for better resolution.',
    ],
    [
      t(
        'Subtract bottom from top. The fitted jump gives −354 pC. A ±10 V/m bound on that jump changes this by at most 1.77 pC.',
      ),
      t(
        'The four-pair mean may shift by 10 V/m even after averaging. Add another 10 V/m for the held pair. The absolute discrepancies could reach 30 and 40 V/m.',
      ),
      t(
        'The printed readings pass. Station 6 cannot certify the gate under these rounding bounds. Request finer paired readings before treating that pass as robust.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax University Physics 2 · 6.1 Electric Flux',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electric-flux/',
      'Trace the signs of the two face normals in the flux integral.',
    ),
    reading(
      'OpenStax University Physics 2 · 6.3 Applying Gauss’s Law',
      'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/applying-gausss-law/',
      'Compare the field of a large sheet with the flux through a thin box.',
    ),
  ],
} satisfies Investigation
