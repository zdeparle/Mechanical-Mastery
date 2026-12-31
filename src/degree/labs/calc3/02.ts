import drawing from '../../figures/labs/calc3/02'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Check clearance between two skew shafts',
  question:
    'Two shaft centerlines cross in the plan view. Does the shortest three-dimensional separation leave the specified running gap once the allowed location and radius changes are included?',
  predict:
    'Two nonparallel centerlines cross in plan at different heights. Imagine one climbing along its length. Could a vertical connector at the crossing be perpendicular to both lines? What if both lines were horizontal?',
  context: [
    t(
      'All coordinates use the same right-handed frame in mm. The station parameter is a coordinate label in mm along each line, not arc length. Fit each line through its first and last calibration stations. Check the remaining intermediate station. Include only station ranges covered by calibration.',
    ),
    t(
      'For lines A = a + tu and B = b + sv, a shortest connector between unrestricted nonparallel lines is perpendicular to both directions. Set the two dot products with B − A to zero. Check whether the resulting stations lie on the finite shafts.',
      String.raw`d=\frac{|(\mathbf b-\mathbf a)\cdot(\mathbf u\times\mathbf v)|}{\|\mathbf u\times\mathbf v\|}`,
    ),
    t(
      'When both closest points are interior the nominal surface gap for circular cylinders equals the centerline distance minus the radii. Use radii 2.50 and 3.50 mm. Require at least 0.80 mm after allowing independent rigid translations up to 0.05 mm per shaft and radius increases up to 0.02 mm each. Directions remain fixed.',
    ),
  ],
  record: {
    title: 'Center coordinates by shaft and station',
    method:
      'Synthetic coordinates were created on two exact lines. Shaft 1 is A and shaft 2 is B. Printed values define the nominal geometry exactly. Use Check = 0 to recover the lines. Reserve Check = 1 as an independent check on the computed closest stations. Assembly allowances apply separately to the nominal geometry.',
    columns: ['Shaft ID', 'Station (mm)', 'x (mm)', 'y (mm)', 'z (mm)', 'Check'],
    rows: [
      [1, 0, 0, 0, 0, 0],
      [1, 6, 6, 6, 0, 0],
      [1, 10, 10, 10, 0, 0],
      [2, -4, 7, -4, 1, 0],
      [2, 0, 7, 0, 5, 0],
      [2, 8, 7, 8, 13, 0],
      [1, 3, 3, 3, 0, 1],
      [2, -1, 7, -1, 4, 1],
    ],
  },
  tasks: [
    num(
      'From the calibration data compute the centerline separation for the unrestricted lines. Give millimeters to three decimals.',
      'Line separation',
      'mm',
      4 * Math.sqrt(3),
      0.00055,
      'Divide endpoint coordinate changes by station changes. Take the absolute projection of the anchor separation on a unit common normal.',
      [
        t(
          'The lines are A = (t,t,0) and B = (7,s,5 + s). Their directions are (1,1,0) and (0,1,1), giving cross product (1,−1,1).',
        ),
        t(
          'The zero-station separation (7,0,5) has dot product 12 with this normal. Dividing by √3 gives about 6.928 mm.',
        ),
      ],
      'The plan-view crossing at t = s = 7 has a much larger vertical separation.',
      [
        [
          12,
          'The common normal from the cross product still needs normalization. The vertical difference at the projected crossing is also 12 mm here.',
        ],
      ],
    ),
    num(
      'Solve the two perpendicularity equations for the closest stations. Enter the signed B station.',
      'B station',
      'mm',
      -1,
      0.0005,
      'Use B − A = (7 − t,s − t,5 + s). The station labels have different origins.',
      [
        t('The two zero dot products give 7 + s − 2t = 0 and 5 + 2s − t = 0.'),
        t('Solving gives t = 3 mm and s = −1 mm. These lie strictly within the listed calibration ranges.'),
      ],
      'The reserved B point has z = 4 mm. The negative station does not mean a negative distance.',
      [[3, 'This is the closest A station. Solve for the independent B parameter.']],
    ),
    num(
      'Find the smallest guaranteed gap including the stated assembly allowances. Give millimeters to three decimals.',
      'Worst surface gap',
      'mm',
      4 * Math.sqrt(3) - 6.14,
      0.00055,
      'Both centerlines can shift toward each other along their common normal while each radius grows.',
      [
        t(
          'The nominal gap is 6.928203 − 2.50 − 3.50 ≈ 0.928203 mm. Opposing translations can remove 0.10 mm.',
        ),
        t('The two radius increases remove another 0.04 mm, leaving about 0.788 mm.'),
      ],
      'The adverse shifts can occur along the shortest connector without moving its station parameters.',
      [[4 * Math.sqrt(3) - 6, 'That is the nominal gap. The full allowance must also be applied.']],
    ),
    decide(
      'Should the assembly be released against the 0.80 mm minimum in this geometric model?',
      [
        [
          'Yes, because the axes do not intersect in space.',
          'Disjoint lines need not leave enough space for cylinders of the specified radii.',
        ],
        [
          'No, because one allowed combination violates the gap limit.',
          'The nominal gap passes but the full allowance exceeds the available margin.',
        ],
        [
          'No, because the plan-view crossing proves contact.',
          'The projection removes a dimension and cannot establish contact.',
        ],
      ],
      1,
      'Compare the specified minimum with the smallest attainable gap under the stated assumptions.',
      [
        t('A gap of about 0.7882 mm is possible. The minimum is missed by about 0.0118 mm.'),
        t('Hold the clearance claim pending a smaller allowance or more nominal separation.'),
      ],
      'This conclusion concerns the specified geometry only. Deflection or changes in angle would need additional analysis.',
    ),
  ],
  report: assignment(
    'Issue a dimensional review',
    'Use the reserved points to verify the connector. Propose a symmetric location allowance that satisfies the minimum with both radius allowances unchanged.',
    [
      'Show both dot products for the reserved connector and compare its norm to the projected distance.',
      'Calculate the largest common per-shaft translation allowance.',
      'Recommend a value on a 0.01 mm increment and report its resulting worst gap.',
    ],
    [
      t(
        'The reserved vector from A to B is (4,−4,4) mm. Dotting with either direction gives zero and its norm is 4√3 mm, matching the projection.',
      ),
      t(
        'If each translation bound is h, require 4√3 − 6 − 0.04 − 2h ≥ 0.80. Thus h must be at most about 0.04410 mm.',
      ),
      t(
        'Choose 0.04 mm per shaft on the stated increment. The modeled worst gap rises to about 0.8082 mm. Verify the achievable assembly variation before adopting the revised allocation.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 3, 2.4 · The Cross Product',
      'https://openstax.org/books/calculus-volume-3/pages/2-4-the-cross-product',
      'Use the cross product to identify a common normal to two independent directions.',
    ),
    reading(
      'OpenStax Calculus Volume 3, 2.5 · Equations of Lines and Planes in Space',
      'https://openstax.org/books/calculus-volume-3/pages/2-5-equations-of-lines-and-planes-in-space',
      'Keep separate parameters on two spatial lines and test whether the projected crossing is a spatial intersection.',
    ),
  ],
} satisfies Investigation
